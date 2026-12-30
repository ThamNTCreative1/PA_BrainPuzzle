using System.Collections;
using System.Collections.Generic;
using Spine;
using Spine.Unity;
using UnityEngine;
using UnityEngine.UI;

/// <summary>
/// Level 123 - "The exorcist priest" (port logic tu PA_MakeFriend_V12 / L_123).
///
/// Luat choi giong ban goc:
///  - Co 9 cho con ma an nap (GhostSpot), chay song song, lam theo thu tu nao cung duoc.
///  - Moi cho (tru Guong) phai "mo" truoc: Tap / Vuot / Keo dung cu (Keo, Bua, Vien Gach).
///  - Sau khi mo, keo 1 Thanh Gia (trong Hop hoac tren tay Muc Su) tha vao con ma -> anim _End.
///  - Du 9/9 con ma -> Win.
/// </summary>
public class Level123GameController : LevelControllerBase
{
    public static Level123GameController Instance { get; private set; }

    [System.Serializable]
    public class GhostSpot
    {
        public string id;

        [Header("Buoc 1 - Mo cho an nap (bo trong neu khong can)")]
        public InteractiveZone revealZone;      // Tap / Swipe
        public DraggableItem revealTool;        // Keo dung cu vao (Keo / Bua / Vien Gach)
        public string requireRevealedSpot;      // Chi mo duoc sau khi spot nay da mo (vd: Cua So sau Rem)
        public SkeletonAnimation revealSpine;
        public string revealAnim;
        public string revealLoop;
        public AudioClip revealSfx;

        [Header("Buoc 2 - Tha Thanh Gia vao con ma")]
        public DropTargetZone crossZone;
        public SkeletonAnimation endSpine;
        public string endAnim;
        public string endLoop;

        [System.NonSerialized] public bool revealed;
        [System.NonSerialized] public bool solved;

        public bool NeedsReveal { get { return revealZone != null || revealTool != null; } }
    }

    [Header("Spine Skeletons")]
    [SerializeField] private List<SkeletonAnimation> idleSpines = new List<SkeletonAnimation>();
    [SerializeField] private SkeletonAnimation priestSpine;
    [SerializeField] private string priestSkin = "";

    [Header("Ghost Spots (9)")]
    [SerializeField] private List<GhostSpot> spots = new List<GhostSpot>();

    [Header("Crosses (8 trong Hop + 1 tren tay Muc Su)")]
    [SerializeField] private List<DraggableItem> crossItems = new List<DraggableItem>();

    [Header("Flow")]
    [SerializeField] private float introDuration = 1f;      // WaitMs 1000 cua ban goc
    [SerializeField] private float winDelay = 0.5f;         // WaitMs 500 truoc Outro
    [SerializeField] private float outroDuration = 1f;
    [SerializeField] private float idleHintDelay = 6f;

    [Header("Tutorial & UI")]
    [SerializeField] private TutorialHand tutorialHand;
    [SerializeField] private GameObject winCanvas;
    [SerializeField] private GameObject loseCanvas;
    [SerializeField] private Button ctaButton;
    [SerializeField] private Button hintButton;

    public override int CompletedSteps { get { return solvedCount; } }
    public override int RequiredStepsToWin { get { return spots.Count; } }
    public override void TriggerTimeoutLose() { TriggerLose(); }
    public override void OnCTAButtonClicked() { OnCTAClicked(); }

    private int solvedCount = 0;
    private bool isGameOver = false;
    private float idleTimer = 0f;
    private bool hintShowing = false;

    private enum TutorialStep
    {
        Step1_CurtainSwipe,
        Step2_CrossToCurtain,
        Completed
    }
    private TutorialStep currentTutStep = TutorialStep.Step1_CurtainSwipe;

    private void Awake()
    {
        Instance = this;
        Current = this;
        CurrentState = GameState.Intro;
    }

    private void OnDestroy()
    {
        if (Instance == this) Instance = null;
        if (Current == this) Current = null;
    }

    private void Start()
    {
        LunaPlayableAdapter.GameStarted();

        if (winCanvas != null) winCanvas.SetActive(false);
        if (loseCanvas != null) loseCanvas.SetActive(false);
        if (ctaButton != null) ctaButton.onClick.AddListener(OnCTAClicked);
        if (hintButton != null) hintButton.onClick.AddListener(ShowHint);
        if (tutorialHand != null) tutorialHand.HideGuide();

        InitSpines();
        InitSpots();
        RegisterCrosses();

        StartCoroutine(IntroRoutine());
    }

    // ---------------------------------------------------------------- Init

    private void InitSpines()
    {
        foreach (var s in idleSpines)
        {
            if (s == null) continue;
            PlayLoop(s, string.IsNullOrEmpty(s.AnimationName) ? "Act 1" : s.AnimationName);
        }

        if (priestSpine != null)
        {
            PrepareSpine(priestSpine);
            if (!string.IsNullOrEmpty(priestSkin) && priestSpine.Skeleton != null)
            {
                Skin skin = priestSpine.Skeleton.Data.FindSkin(priestSkin);
                if (skin != null)
                {
                    priestSpine.Skeleton.SetSkin(skin);
                    priestSpine.Skeleton.SetSlotsToSetupPose();
                }
            }
            priestSpine.AnimationState.SetAnimation(0, "Act 1", true);
        }
    }

    private void InitSpots()
    {
        foreach (var spot in spots)
        {
            GhostSpot s = spot;
            s.revealed = !s.NeedsReveal;
            s.solved = false;
            if (s.crossZone != null) s.crossZone.isOpen = s.revealed;

            if (s.revealZone != null)
            {
                s.revealZone.isOpen = string.IsNullOrEmpty(s.requireRevealedSpot);
                s.revealZone.OnInteracted += () => RevealSpot(s);
            }

            if (s.revealTool != null)
            {
                s.revealTool.OnDragStarted += (item) => OnPlayerAction();
                s.revealTool.OnDragEnded += (item, success) => { if (success) RevealSpot(s); };
            }
        }
    }

    private void RegisterCrosses()
    {
        foreach (var cross in crossItems)
        {
            if (cross == null) continue;
            cross.matchingZone = TargetZoneType.CrossSpot;
            cross.OnDragStarted += (c) => OnPlayerAction();
            cross.OnDragEnded += (c, success) => { if (success) OnCrossDropped(c); };
        }
    }

    private IEnumerator IntroRoutine()
    {
        DraggableItem.InputLocked = true;

        if (SoundManager.Instance != null)
        {
            SoundManager.Instance.PlayBGM();
            SoundManager.Instance.PlayVoice(SoundManager.Instance.voiceIntro);
        }

        yield return new WaitForSeconds(introDuration);

        DraggableItem.InputLocked = false;
        CurrentState = GameState.Playing;
        ShowHint();
    }

    // ---------------------------------------------------------------- Gameplay

    private void Update()
    {
        if (CurrentState != GameState.Playing || hintShowing) return;
        if (Input.GetMouseButton(0)) { idleTimer = 0f; return; }

        idleTimer += Time.deltaTime;
        if (idleTimer >= idleHintDelay) ShowHint();
    }

    private void OnPlayerAction()
    {
        idleTimer = 0f;
        HideHint();
    }

    private void RevealSpot(GhostSpot s)
    {
        if (s.revealed || isGameOver) return;
        OnPlayerAction();
        s.revealed = true;

        if (s.crossZone != null) s.crossZone.isOpen = true;
        PlaySfx(s.revealSfx);
        if (!string.IsNullOrEmpty(s.revealAnim)) PlayAction(s.revealSpine, s.revealAnim, s.revealLoop);

        // Mo cac zone phu thuoc (vd: Cua So sau khi vuot Rem)
        foreach (var other in spots)
        {
            if (other.revealZone != null && other.requireRevealedSpot == s.id)
                other.revealZone.isOpen = true;
        }

        // Kiem tra tien trinh Tutorial
        if (currentTutStep == TutorialStep.Step1_CurtainSwipe)
        {
            if (s.id == "curtain")
            {
                // Nguoi choi thuc hien Step 1 -> Chuyen sang Step 2 (thanh gia vao rem)
                currentTutStep = TutorialStep.Step2_CrossToCurtain;
                StartCoroutine(DelayedShowCrossToCurtainTut());
            }
            else
            {
                // Nguoi choi bo qua Step 1, lam cho khac truoc -> Huy Step 2
                currentTutStep = TutorialStep.Completed;
            }
        }
    }

    private void OnCrossDropped(DraggableItem cross)
    {
        if (isGameOver) return;

        GhostSpot spot = null;
        foreach (var s in spots)
        {
            if (s.crossZone == cross.LastDropZone) { spot = s; break; }
        }
        if (spot == null || spot.solved) return;

        if (currentTutStep == TutorialStep.Step1_CurtainSwipe)
        {
            // Tha thanh gia vao cho khac truoc khi mo rem -> Bo qua Step 1, huy Step 2
            currentTutStep = TutorialStep.Completed;
        }
        else if (currentTutStep == TutorialStep.Step2_CrossToCurtain)
        {
            currentTutStep = TutorialStep.Completed;
            HideHint();
        }

        spot.solved = true;
        spot.crossZone.isOpen = false;

        if (SoundManager.Instance != null) PlaySfx(SoundManager.Instance.sfxGhostFly);
        PlayAction(spot.endSpine, spot.endAnim, spot.endLoop);

        solvedCount++;
        RaiseStepUpdated(solvedCount, spots.Count);

        if (solvedCount >= spots.Count) StartCoroutine(WinRoutine());
    }

    private IEnumerator WinRoutine()
    {
        isGameOver = true;
        CurrentState = GameState.Win;
        DraggableItem.InputLocked = true;
        HideHint();

        yield return new WaitForSeconds(winDelay);

        if (SoundManager.Instance != null) SoundManager.Instance.PlayWin();

        yield return new WaitForSeconds(outroDuration);

        if (winCanvas != null) winCanvas.SetActive(true);
        LunaPlayableAdapter.GameEnded();
    }

    public void TriggerLose()
    {
        if (isGameOver) return;
        isGameOver = true;
        CurrentState = GameState.Lose;
        DraggableItem.InputLocked = true;
        HideHint();
        if (SoundManager.Instance != null) SoundManager.Instance.PlayLose();
        if (loseCanvas != null) loseCanvas.SetActive(true);
        LunaPlayableAdapter.GameEnded();
    }

    /// <summary>Count Play da du buoc: dung gameplay (khoa input, tat hint, dung dong ho) de hien CTA.</summary>
    public void StopByCount()
    {
        if (isGameOver) return;
        isGameOver = true;
        CurrentState = GameState.Win;
        DraggableItem.InputLocked = true;
        HideHint();
        StopAllCoroutines();
    }

    public void OnCTAClicked()
    {
        LunaPlayableAdapter.InstallFullGame();
    }

    // ---------------------------------------------------------------- Hint

    public void ShowHint()
    {
        idleTimer = 0f;
        if (tutorialHand == null || CurrentState != GameState.Playing) return;

        // Step 1: Thuc hien hanh vi keo rem sang 1 ben
        if (currentTutStep == TutorialStep.Step1_CurtainSwipe)
        {
            ShowCurtainSwipeTutorial();
            return;
        }

        // Step 2: Hanh dong ban tay tu cho thanh gia den con ma o rem
        if (currentTutStep == TutorialStep.Step2_CrossToCurtain)
        {
            ShowCrossToCurtainTutorial();
            return;
        }

        foreach (var s in spots)
        {
            if (s.solved) continue;

            if (!s.revealed)
            {
                if (s.revealZone != null && s.revealZone.isOpen)
                {
                    Vector3 p = s.revealZone.transform.position;
                    Vector3 end = s.revealZone.interactionType == InteractionType.Swipe ? p + s.revealZone.SwipeVector * 1.5f : p;
                    tutorialHand.PlayGuide(p, end);
                    hintShowing = true;
                    return;
                }
                if (s.revealTool != null && s.revealTool.gameObject.activeInHierarchy)
                {
                    DropTargetZone target = FindToolTarget(s.revealTool);
                    Vector3 end = target != null ? target.transform.position + (target.succeedWhenOutside ? Vector3.left * 2f : Vector3.zero) : s.revealTool.transform.position;
                    tutorialHand.PlayGuide(s.revealTool.transform.position, end);
                    hintShowing = true;
                    return;
                }
                continue;
            }

            DraggableItem cross = FindAvailableCross();
            if (cross != null && s.crossZone != null)
            {
                tutorialHand.PlayGuide(cross.transform.position, s.crossZone.transform.position);
                hintShowing = true;
                return;
            }
        }
    }

    private void HideHint()
    {
        hintShowing = false;
        if (tutorialHand != null) tutorialHand.HideGuide();
    }

    private void ShowCurtainSwipeTutorial()
    {
        if (tutorialHand == null) return;
        GhostSpot curtain = spots.Find(s => s.id == "curtain");
        if (curtain != null && curtain.revealZone != null)
        {
            Vector3 p = curtain.revealZone.transform.position;
            Vector3 end = p + curtain.revealZone.SwipeVector * 1.5f;
            tutorialHand.PlayGuide(p, end);
            hintShowing = true;
        }
    }

    private void ShowCrossToCurtainTutorial()
    {
        if (tutorialHand == null) return;
        GhostSpot curtain = spots.Find(s => s.id == "curtain");
        if (curtain != null && curtain.crossZone != null && !curtain.solved)
        {
            DraggableItem cross = FindAvailableCross();
            if (cross != null)
            {
                tutorialHand.PlayGuide(cross.transform.position, curtain.crossZone.transform.position);
                hintShowing = true;
            }
        }
    }

    private IEnumerator DelayedShowCrossToCurtainTut()
    {
        yield return new WaitForSeconds(0.4f);
        if (currentTutStep == TutorialStep.Step2_CrossToCurtain && CurrentState == GameState.Playing && !isGameOver)
        {
            ShowCrossToCurtainTutorial();
        }
    }

    private DraggableItem FindAvailableCross()
    {
        foreach (var c in crossItems)
            if (c != null && c.gameObject.activeInHierarchy && !c.IsSolved) return c;
        return null;
    }

    private DropTargetZone FindToolTarget(DraggableItem tool)
    {
        foreach (var z in FindObjectsOfType<DropTargetZone>())
            if (z.zoneType == tool.matchingZone) return z;
        return null;
    }

    // ---------------------------------------------------------------- Helpers

    private void PlaySfx(AudioClip clip)
    {
        if (clip != null && SoundManager.Instance != null) SoundManager.Instance.PlaySFX(clip);
    }

    private static void PrepareSpine(SkeletonAnimation spine)
    {
        spine.gameObject.SetActive(true);
        if (!spine.valid) spine.Initialize(false);
    }

    private static void PlayLoop(SkeletonAnimation spine, string anim)
    {
        if (spine == null) return;
        PrepareSpine(spine);
        if (spine.AnimationState != null && spine.Skeleton.Data.FindAnimation(anim) != null)
            spine.AnimationState.SetAnimation(0, anim, true);
    }

    private static void PlayAction(SkeletonAnimation spine, string anim, string loopAnim)
    {
        if (spine == null || string.IsNullOrEmpty(anim)) return;
        PrepareSpine(spine);
        if (spine.Skeleton.Data.FindAnimation(anim) == null)
        {
            Debug.LogWarning("[Level123] Khong tim thay anim '" + anim + "' tren " + spine.name);
            return;
        }
        spine.AnimationState.SetAnimation(0, anim, false);
        if (!string.IsNullOrEmpty(loopAnim) && spine.Skeleton.Data.FindAnimation(loopAnim) != null)
            spine.AnimationState.AddAnimation(0, loopAnim, true, 0f);
    }
}
