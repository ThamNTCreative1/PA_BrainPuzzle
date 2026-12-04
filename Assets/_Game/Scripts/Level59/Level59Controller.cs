using System.Collections;
using Spine.Unity;
using TMPro;
using UnityEngine;
using UnityEngine.UI;

// Level 59 gameplay, same rules as the original prefab:
//  - Amulet / Web / Cross / Shoe / WaterPipe / TShirt -> drop on any zombie -> that zombie leaves.
//  - Milk -> Cereal: CerealMilk appears.  CerealMilk -> Man: next zombie (from the back) leaves.
//  - Bottle -> Sunflower: after 3s two zombies leave.  Tap Phone: after 1s front zombie leaves.
//  - 10 steps total -> man win animation -> end card.
public enum GameState
{
    Playing = 0,
    Win,
    Lose
}

public class Level59Controller : MonoBehaviour, IPlayableLevel
{
    public static Level59Controller Instance { get; private set; }

    // API used by the shared UI (LevelHeaderUI, UIResultPanel, LunaController).
    public GameState CurrentState { get; private set; }
    public int CompletedSteps { get { return step; } }
    public int RequiredStepsToWin { get { return totalSteps; } }
    public event System.Action<int, int> OnStepUpdated;

    [Header("Core")]
    [SerializeField] private RectTransform levelRoot;
    [SerializeField] private RectTransform dragLayer;
    [SerializeField] private GameObject blockInput;
    [SerializeField] private L59ZombieLine zombieLine;
    [SerializeField] private L59Audio audioPlayer;
    [SerializeField] private L59HintHand hintHand;
    [SerializeField] private L59EndCard endCard;
    [SerializeField] private GameObject winPanel;   // optional UIResultPanel (Win); falls back to endCard
    [SerializeField] private GameObject losePanel;  // optional UIResultPanel (Lose)

    [Header("Elements")]
    [SerializeField] private L59Draggable[] hintOrder = new L59Draggable[0];
    [SerializeField] private L59Touchable phone;
    [SerializeField] private GameObject phoneSkeleton;
    [SerializeField] private GameObject parentPhone;
    [SerializeField] private GameObject cerealImage;
    [SerializeField] private GameObject cerealMilk;
    [SerializeField] private SkeletonGraphic milkSkeleton;
    [SerializeField] private SkeletonGraphic flowerSkeleton;
    [SerializeField] private SkeletonGraphic manSkeleton;
    [SerializeField] private GameObject smokeFx;
    [SerializeField] private L59Receiver manReceiver;
    [SerializeField] private L59Receiver cerealReceiver;
    [SerializeField] private L59Receiver sunflowerReceiver;

    [Header("Progress")]
    [SerializeField] private Image progressFill;
    [SerializeField] private TextMeshProUGUI progressText;
    [SerializeField] private int totalSteps = 10;

    [Header("Timing")]
    [SerializeField] private float sunflowerDelay = 3f;
    [SerializeField] private float phoneDelay = 1f;
    [SerializeField] private float parentPhoneDuration = 1.5f;
    [SerializeField] private float smokeDuration = 2f;
    [SerializeField] private float winAnimDelay = 2f;
    [SerializeField] private float endCardDelay = 2f;
    [SerializeField] private float hintIdleTime = 5f;

    [Header("Audio")]
    [SerializeField] private AudioClip bgmClip;
    [SerializeField] private AudioClip titleClip;
    [SerializeField] private AudioClip correctClip;
    [SerializeField] private AudioClip webClip;
    [SerializeField] private AudioClip waterClip;
    [SerializeField] private AudioClip phoneClip;
    [SerializeField] private AudioClip winClip;          // character voice on win
    [SerializeField] private AudioClip winResultClip;    // win jingle (result panel)
    [SerializeField] private AudioClip loseClip;         // lose jingle (result panel)

    private int step;
    private bool won;
    private float idleTimer;

    private void Awake()
    {
        Instance = this;
        CurrentState = GameState.Playing;
        if (winPanel != null) winPanel.SetActive(false);
        if (losePanel != null) losePanel.SetActive(false);
        L59Draggable.DragLayer = dragLayer;
        L59Draggable.InputLocked = false;

        // Hierarchy order = draw order, used to pick the top-most receiver on drop.
        L59Receiver[] receivers = levelRoot.GetComponentsInChildren<L59Receiver>(true);
        for (int i = 0; i < receivers.Length; i++)
        {
            receivers[i].Order = i;
            receivers[i].Received += OnReceived;
        }

        L59Draggable[] draggables = levelRoot.GetComponentsInChildren<L59Draggable>(true);
        for (int i = 0; i < draggables.Length; i++)
        {
            draggables[i].DragBegan += OnDragBegan;
        }

        if (phone != null) phone.Tapped += OnPhoneTapped;
    }

    private void Start()
    {
        if (blockInput != null) blockInput.SetActive(false);
        if (audioPlayer != null)
        {
            audioPlayer.PlayBgm(bgmClip, 0.4f);
            audioPlayer.PlayVoice(titleClip);
        }
        UpdateProgress();
        ShowHint();
    }

    private void Update()
    {
        if (won || CurrentState != GameState.Playing || hintHand == null) return;
        if (Input.GetMouseButton(0) || Input.touchCount > 0)
        {
            idleTimer = 0f;
            return;
        }
        if (hintHand.IsShowing) return;

        idleTimer += Time.deltaTime;
        if (idleTimer >= hintIdleTime)
        {
            idleTimer = 0f;
            ShowHint();
        }
    }

    // ---------- Interactions ----------

    private void OnDragBegan(L59Draggable d)
    {
        idleTimer = 0f;
        if (hintHand != null) hintHand.Hide();
    }

    private void OnReceived(L59Receiver receiver, L59Draggable d)
    {
        switch (receiver.Target)
        {
            case L59Target.Zombie:
                if (receiver.Zombie != null) receiver.Zombie.Act(d.Item);
                PlaySfx(SfxFor(d.Item));
                break;

            case L59Target.Cereal:
                if (cerealImage != null) cerealImage.SetActive(false);
                if (cerealMilk != null) cerealMilk.SetActive(true);
                PlayThenLoop(milkSkeleton, "action", "win");
                PlaySfx(correctClip);
                break;

            case L59Target.Man:
                L59PuffFx puff = smokeFx != null ? smokeFx.GetComponent<L59PuffFx>() : null;
                if (puff != null) puff.Play(smokeDuration);
                else StartCoroutine(ShowFor(smokeFx, smokeDuration));
                zombieLine.SetSortFront(false);
                zombieLine.Act(L59Item.CerealMilk);
                PlaySfx(correctClip);
                break;

            case L59Target.Sunflower:
                PlayThenLoop(flowerSkeleton, "action", "win");
                PlaySfx(waterClip);
                StartCoroutine(SunflowerRoutine());
                break;
        }
        AddStep();
    }

    private void OnPhoneTapped(L59Touchable t)
    {
        if (hintHand != null) hintHand.Hide();
        if (phoneSkeleton != null) phoneSkeleton.SetActive(false);
        PlaySfx(phoneClip);
        StartCoroutine(PhoneRoutine());
        AddStep();
    }

    private IEnumerator SunflowerRoutine()
    {
        SetBlock(true);
        yield return new WaitForSeconds(sunflowerDelay);
        SetBlock(false);
        zombieLine.SetSortFront(false);
        zombieLine.Act(L59Item.Sunflower);
    }

    private IEnumerator PhoneRoutine()
    {
        if (parentPhone != null) parentPhone.SetActive(true);
        yield return new WaitForSeconds(phoneDelay);
        zombieLine.SetSortFront(true);
        zombieLine.Act(L59Item.Phone);
        float rest = parentPhoneDuration - phoneDelay;
        if (rest > 0f) yield return new WaitForSeconds(rest);
        if (parentPhone != null) parentPhone.SetActive(false);
    }

    // ---------- Progress / win ----------

    private void AddStep()
    {
        if (CurrentState != GameState.Playing) return;
        step++;
        idleTimer = 0f;
        UpdateProgress();
        if (OnStepUpdated != null) OnStepUpdated(step, totalSteps);
        if (step >= totalSteps && !won) StartCoroutine(WinRoutine());
    }

    private void UpdateProgress()
    {
        float ratio = totalSteps > 0 ? Mathf.Clamp01((float)step / totalSteps) : 0f;
        if (progressFill != null) progressFill.fillAmount = ratio;
        if (progressText != null) progressText.text = step + "/" + totalSteps;
    }

    private IEnumerator WinRoutine()
    {
        won = true;
        CurrentState = GameState.Win;
        L59Draggable.InputLocked = true;
        if (hintHand != null) hintHand.Hide();

        yield return new WaitForSeconds(winAnimDelay);
        if (manSkeleton != null) manSkeleton.AnimationState.SetAnimation(0, "win", true);

        yield return new WaitForSeconds(endCardDelay);
        if (audioPlayer != null) audioPlayer.StopBgm();
        PlaySfx(winClip);
        PlaySfx(winResultClip);
        L59Luna.GameEnded();
        if (winPanel != null) winPanel.SetActive(true);
        else if (endCard != null) endCard.Show();
    }

    // Called by LevelHeaderUI / LunaController when the timer runs out.
    public void TriggerTimeoutLose()
    {
        if (CurrentState != GameState.Playing) return;
        CurrentState = GameState.Lose;
        won = true; // stop hints / further steps
        L59Draggable.InputLocked = true;
        if (hintHand != null) hintHand.Hide();
        if (audioPlayer != null) audioPlayer.StopBgm();
        PlaySfx(loseClip);
        L59Luna.GameEnded();
        if (losePanel != null) losePanel.SetActive(true);
        else if (endCard != null) endCard.Show();
    }

    // Called by UIResultPanel CTA button.
    public void OnCTAButtonClicked()
    {
        L59Luna.InstallFullGame();
    }

    private void OnDestroy()
    {
        if (Instance == this) Instance = null;
    }

    // ---------- Hint ----------

    private void ShowHint()
    {
        if (hintHand == null || won) return;

        for (int i = 0; i < hintOrder.Length; i++)
        {
            L59Draggable d = hintOrder[i];
            if (d == null || d.IsDone || d.IsDragging || !d.gameObject.activeInHierarchy) continue;
            RectTransform target = HintTargetFor(d.Item);
            if (target == null) continue;
            hintHand.ShowDrag(d.Rect, target);
            return;
        }

        if (phone != null && !phone.IsDone && phone.gameObject.activeInHierarchy)
        {
            hintHand.ShowTap(phone.Rect);
        }
    }

    private RectTransform HintTargetFor(L59Item item)
    {
        switch (item)
        {
            case L59Item.Milk: return cerealReceiver != null ? cerealReceiver.Rect : null;
            case L59Item.CerealMilk: return manReceiver != null ? manReceiver.Rect : null;
            case L59Item.Bottle: return sunflowerReceiver != null ? sunflowerReceiver.Rect : null;
        }
        L59Zombie z = zombieLine.FindNext();
        return z != null ? z.Rect : null;
    }

    // ---------- Helpers ----------

    private AudioClip SfxFor(L59Item item)
    {
        if (item == L59Item.Web) return webClip;
        if (item == L59Item.WaterPipe) return waterClip;
        return correctClip;
    }

    private void PlaySfx(AudioClip clip)
    {
        if (audioPlayer != null) audioPlayer.PlaySfx(clip);
    }

    private static void PlayThenLoop(SkeletonGraphic sg, string first, string loop)
    {
        if (sg == null) return;
        sg.AnimationState.SetAnimation(0, first, false);
        sg.AnimationState.AddAnimation(0, loop, true, 0f);
    }

    private void SetBlock(bool on)
    {
        if (blockInput != null) blockInput.SetActive(on);
        L59Draggable.InputLocked = on || won;
    }

    private static IEnumerator ShowFor(GameObject go, float seconds)
    {
        if (go == null) yield break;
        go.SetActive(true);
        yield return new WaitForSeconds(seconds);
        go.SetActive(false);
    }
}
