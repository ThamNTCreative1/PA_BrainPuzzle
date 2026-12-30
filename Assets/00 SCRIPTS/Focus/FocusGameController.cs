using System.Collections;
using System.Collections.Generic;
using DG.Tweening;
using Spine.Unity;
using UnityEngine;
using UnityEngine.EventSystems;
using UnityEngine.UI;

// Gameplay "Help the boy focus on studying" (logic Level 2 - Still You / The One, BrainyV5 TheOne_L2):
// tắt TV, ấn tai nghe (tụt xuống cổ) rồi kéo lên kệ, tắt điện thoại, cất manga/robot/tay cầm lên kệ,
// đưa trà sữa cho gia sư, cài cúc áo gia sư. 9 bước, không theo thứ tự cố định (trừ kéo tai nghe cần ấn trước).
// Xong đủ bước -> chờ WinDelay -> frame Win (comic CutScene_Story1_L2_End + Next Level); hết giờ -> frame Fail.
public class FocusGameController : LevelGameBase
{
    [Header("Level")]
    public RectTransform LevelRoot;     // khung 1080x1380, dùng để kẹp vị trí kéo
    public RectTransform DragLayer;     // món đồ đang kéo được đưa lên đây để nằm trên cùng
    public List<FocusStep> Steps = new List<FocusStep>();
    public float ReactLockTime = 0.5f;  // khoá thao tác ngắn sau mỗi bước
    public float ReturnTime = 0.25f;

    [Header("Progress (UI giữ nguyên)")]
    public Text CurrentStepText;
    public Text MaxStepText;
    public Slider Slider;
    public bool FillSliderByProgress = true;

    [Header("End")]
    public GameObject WinFrame;
    public GameObject FailFrame;
    public float WinDelay = 1f;         // chờ sau bước cuối rồi hiện frame Win (level gốc 3s, playable rút còn 1s)
    public float FailDelay = 1f;

    [Header("Hint / Tutorial")]
    public Button HintButton;
    public Text HintCountText;
    public int HintCount = 1;
    public RectTransform Hand;
    public int TutorialStepIndex = 0;

    [Header("Sound")]
    public AudioClip DefaultPickupSfx;

    public int CurrentStep { get; private set; }
    public int MaxStep { get { return Steps.Count; } }
    public bool Ended { get; private set; }

    private enum HandMode { None, Tutorial, Guide }
    private HandMode handMode = HandMode.None;
    private FocusStep guideStep;
    private Sequence handSeq;

    private FocusStep dragging;
    private Vector3 dragOffset;
    private float lockUntil;
    private readonly Dictionary<SkeletonGraphic, Coroutine> animRoutines = new Dictionary<SkeletonGraphic, Coroutine>();
    private readonly List<RaycastResult> rayResults = new List<RaycastResult>();
    private PointerEventData pointerData;

    protected override void Awake()
    {
        base.Awake();
        foreach (FocusStep s in Steps)
        {
            if (s.DragImage) s.DragImage.SetActive(false);
        }
        if (HintButton) HintButton.onClick.AddListener(OnHintClick);
        if (WinFrame) WinFrame.SetActive(false);
        if (FailFrame) FailFrame.SetActive(false);
        if (Hand) Hand.gameObject.SetActive(false);
        UpdateProgressUI();
        UpdateHintUI();
    }

    private void Start()
    {
        if (AudioController.Ins) AudioController.Ins.PlayMusic();
        ShowTutorial();
    }

    protected override void OnDestroy()
    {
        base.OnDestroy();
        if (handSeq != null) handSeq.Kill();
    }

    // ---------------- Input ----------------
    private void Update()
    {
        if (Ended) return;

        if (Input.GetMouseButtonDown(0)) PointerDown();
        if (dragging != null)
        {
            MoveDrag();
            if (Input.GetMouseButtonUp(0)) PointerUp();
        }
    }

    private void PointerDown()
    {
        if (handMode == HandMode.Tutorial) HideHand();
        if (Time.time < lockUntil) return;

        FocusStep step = RaycastStep(Input.mousePosition);
        if (step == null) return;
        if (step.IsTap)
        {
            CompleteStep(step);
            return;
        }
        BeginDrag(step);
    }

    // Lấy bước còn làm được nằm trên cùng dưới ngón tay (vùng của bước đã xong thì bỏ qua, xuyên xuống dưới)
    private FocusStep RaycastStep([Bridge.Ref] Vector2 screenPos)
    {
        if (EventSystem.current == null) return null;
        if (pointerData == null) pointerData = new PointerEventData(EventSystem.current);
        pointerData.position = screenPos;
        rayResults.Clear();
        EventSystem.current.RaycastAll(pointerData, rayResults);
        for (int r = 0; r < rayResults.Count; r++)
        {
            GameObject hit = rayResults[r].gameObject;
            for (int i = 0; i < Steps.Count; i++)
            {
                FocusStep s = Steps[i];
                if (s.Available && s.Drag.gameObject == hit) return s;
            }
        }
        return null;
    }

    private void BeginDrag(FocusStep step)
    {
        dragging = step;
        step.Drag.DOKill();
        step.StartParent = step.Drag.parent;
        step.StartSibling = step.Drag.GetSiblingIndex();
        step.StartPos = step.Drag.position;
        step.Drag.SetParent(DragLayer, true);
        step.Drag.SetAsLastSibling();
        dragOffset = step.Drag.position - (Vector3)(Vector2)Input.mousePosition;

        if (step.DragImage) step.DragImage.SetActive(true);
        if (step.PickupSkeleton && !string.IsNullOrEmpty(step.PickupSkin)) SetSkin(step.PickupSkeleton, step.PickupSkin);
        if (DefaultPickupSfx) PlayClip(DefaultPickupSfx);

        if (handMode == HandMode.Guide && Hand) Hand.gameObject.SetActive(false);
    }

    private void MoveDrag()
    {
        Vector3 world = (Vector3)(Vector2)Input.mousePosition + dragOffset;
        if (LevelRoot)
        {
            Vector3 local = LevelRoot.InverseTransformPoint(world);
            Rect rect = LevelRoot.rect;
            local.x = Mathf.Clamp(local.x, rect.xMin, rect.xMax);
            local.y = Mathf.Clamp(local.y, rect.yMin, rect.yMax);
            world = LevelRoot.TransformPoint(local);
        }
        dragging.Drag.position = world;
    }

    private void PointerUp()
    {
        FocusStep step = dragging;
        dragging = null;

        Vector2 screen = Input.mousePosition;
        bool hit = step.Target && step.Target.gameObject.activeInHierarchy
                   && RectTransformUtility.RectangleContainsScreenPoint(step.Target, screen, null);
        if (hit)
        {
            step.Drag.gameObject.SetActive(false);
            CompleteStep(step);
        }
        else
        {
            ReturnStep(step);
        }
        if (handMode == HandMode.Guide && guideStep != null && !guideStep.Done && Hand) Hand.gameObject.SetActive(true);
    }

    private void ReturnStep(FocusStep step)
    {
        step.Drag.DOMove(step.StartPos, ReturnTime).OnComplete(() =>
        {
            step.Drag.SetParent(step.StartParent, true);
            step.Drag.SetSiblingIndex(step.StartSibling);
            if (step.DragImage) step.DragImage.SetActive(false);
            if (step.PickupSkeleton && !string.IsNullOrEmpty(step.ReturnSkin)) SetSkin(step.PickupSkeleton, step.ReturnSkin);
        });
    }

    // ---------------- Bước hoàn thành ----------------
    private void CompleteStep(FocusStep step)
    {
        if (step.Done) return;
        step.Done = true;
        lockUntil = Time.time + ReactLockTime;

        foreach (GameObject go in step.DisableOnDone) if (go) go.SetActive(false);
        foreach (GameObject go in step.EnableOnDone) if (go) go.SetActive(true);
        foreach (FocusSkin s in step.SkinsOnDone) if (s.Skeleton) SetSkin(s.Skeleton, s.Skin);
        foreach (FocusAnim a in step.AnimsOnDone) if (a.Skeleton) PlayTimed(a.Skeleton, a.Anim, a.Time, a.Next);
        PlaySfx(step.DoneSfx);

        if (guideStep == step) HideHand();

        CurrentStep++;
        UpdateProgressUI();
        RaiseStepDone();
        if (CurrentStep >= MaxStep) StartCoroutine(EndRoutine(true));
    }

    private void UpdateProgressUI()
    {
        if (CurrentStepText) CurrentStepText.text = CurrentStep.ToString();
        if (MaxStepText) MaxStepText.text = MaxStep.ToString();
        if (Slider) Slider.value = FillSliderByProgress ? (MaxStep > 0 ? (float)CurrentStep / MaxStep : 0f) : 1f;
    }

    // ---------------- Kết thúc ----------------
    public override void TimeUp()
    {
        if (Ended) return;
        StartCoroutine(EndRoutine(false));
    }

    private IEnumerator EndRoutine(bool win)
    {
        if (Ended) yield break;
        Ended = true;
        HideHand();
        if (dragging != null)
        {
            ReturnStep(dragging);
            dragging = null;
        }
        RaiseGameEnd();
        float delay = win ? WinDelay : FailDelay;
        if (delay > 0) yield return new WaitForSeconds(delay);
        yield return ShowEndFrame(win ? WinFrame : FailFrame, win);
    }

    // ---------------- Hint / Tutorial ----------------
    private void ShowTutorial()
    {
        FocusStep step = (TutorialStepIndex >= 0 && TutorialStepIndex < Steps.Count) ? Steps[TutorialStepIndex] : null;
        if (step == null || !step.Available) step = FirstAvailable();
        if (step == null) return;
        PlayHandOn(step);
        handMode = HandMode.Tutorial;
    }

    public void OnHintClick()
    {
        if (Ended) return;
        if (HintCount <= 0)
        {
            Luna.Unity.Playable.InstallFullGame();
            return;
        }
        FocusStep step = FirstAvailable();
        if (step == null) return;
        HintCount--;
        UpdateHintUI();
        PlayHandOn(step);
        handMode = HandMode.Guide;
        guideStep = step;
    }

    private void UpdateHintUI()
    {
        if (HintCountText) HintCountText.text = Mathf.Max(0, HintCount).ToString();
    }

    // Thứ tự gợi ý = thứ tự hint của level gốc (thứ tự trong Steps)
    private FocusStep FirstAvailable()
    {
        for (int i = 0; i < Steps.Count; i++) if (Steps[i].Available) return Steps[i];
        return null;
    }

    private void PlayHandOn(FocusStep step)
    {
        if (!Hand) return;
        KillHand();
        Hand.gameObject.SetActive(true);
        Hand.localScale = Vector3.one;
        Vector3 from = step.Drag.position;
        if (step.IsTap || !step.Target)
        {
            Hand.position = from;
            handSeq = DOTween.Sequence()
                .Append(Hand.DOScale(0.8f, 0.35f))
                .Append(Hand.DOScale(1f, 0.35f))
                .SetLoops(-1, LoopType.Restart);
            return;
        }
        Vector3 to = step.Target.position;
        handSeq = DOTween.Sequence()
            .AppendCallback(() => { Hand.position = from; Hand.localScale = Vector3.one; })
            .Append(Hand.DOScale(0.8f, 0.3f))
            .Append(Hand.DOMove(to, 1f).SetEase(Ease.InOutSine))
            .Append(Hand.DOScale(1f, 0.2f))
            .AppendInterval(0.4f)
            .SetLoops(-1, LoopType.Restart);
    }

    private void KillHand()
    {
        if (handSeq != null) handSeq.Kill();
        handSeq = null;
        if (Hand) Hand.DOKill();
    }

    private void HideHand()
    {
        KillHand();
        if (Hand) Hand.gameObject.SetActive(false);
        handMode = HandMode.None;
        guideStep = null;
    }

    // ---------------- Spine helpers ----------------
    private static void SetSkin(SkeletonGraphic sg, string skin)
    {
        if (sg == null || sg.Skeleton == null || string.IsNullOrEmpty(skin)) return;
        if (sg.Skeleton.Data.FindSkin(skin) == null) return;
        sg.Skeleton.SetSkin(skin);
        sg.Skeleton.SetSlotsToSetupPose();
        sg.AnimationState.Apply(sg.Skeleton);
    }

    private void PlayTimed(SkeletonGraphic sg, string anim, float duration, string next)
    {
        StopAnimRoutine(sg);
        animRoutines[sg] = StartCoroutine(TimedAnim(sg, anim, duration, next));
    }

    private IEnumerator TimedAnim(SkeletonGraphic sg, string anim, float duration, string next)
    {
        sg.AnimationState.SetAnimation(0, anim, true);
        if (string.IsNullOrEmpty(next)) yield break;
        yield return new WaitForSeconds(duration);
        sg.AnimationState.SetAnimation(0, next, true);
    }

    private void StopAnimRoutine(SkeletonGraphic sg)
    {
        Coroutine c;
        if (animRoutines.TryGetValue(sg, out c) && c != null) StopCoroutine(c);
        animRoutines.Remove(sg);
    }

    // ---------------- Sound ----------------
    private void PlaySfx(List<FocusSfx> list)
    {
        foreach (FocusSfx s in list)
        {
            if (!s.Clip) continue;
            if (s.Delay <= 0) PlayClip(s.Clip);
            else StartCoroutine(PlayDelayed(s.Clip, s.Delay));
        }
    }

    private IEnumerator PlayDelayed(AudioClip clip, float delay)
    {
        yield return new WaitForSeconds(delay);
        PlayClip(clip);
    }

    private void PlayClip(AudioClip clip)
    {
        if (AudioController.Ins && clip) AudioController.Ins.PlaySFX(clip);
    }
}
