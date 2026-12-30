using System.Collections;
using System.Collections.Generic;
using Spine;
using Spine.Unity;
using UnityEngine;
using UnityEngine.UI;

/// <summary>
/// Level 65 (port logic tu PA_MakeFriend_V12 / L_065).
///
/// Co dau ma dung ben trai, mot hang 10 chang trai xep hang.
///  - Moi buoc: keo 1 mon do vao chang trai dau hang (Guong thi keo vao co dau ma),
///    hoac vuot len canh tay chang trai.
///  - Chang trai dau hang + co dau ma cung chay anim cua buoc do,
///    sau do ca hang tien len 1 vi tri (0.6s, OutQuad).
///  - Den Pin keo xong -> mo duoc Balo (vuot xuong) -> lo ra Bom Khoi.
///  - Du 10 buoc -> co dau ma chay "Outro" -> Win.
/// </summary>
public class Level65GameController : LevelControllerBase
{
    public static Level65GameController Instance { get; private set; }

    [System.Serializable]
    public class Step
    {
        public string id;
        [Tooltip("Mon do keo (de trong neu la buoc vuot)")]
        public DraggableItem item;
        [Tooltip("Vung vuot (de trong neu la buoc keo)")]
        public InteractiveZone swipeZone;
        [Tooltip("Ten skin tren Ghost/Balo chua mon do (an khi dang keo, hien lai khi tha hong)")]
        public string skinName;
        public bool skinOnBag;
        [Tooltip("Ten anim chay tren chang trai dau hang va co dau ma")]
        public string anim;
        public AudioClip voice;
        [TextArea] public string subtitle;

        [System.NonSerialized] public bool done;
    }

    [Header("Spines")]
    [SerializeField] private SkeletonAnimation bgSpine;
    [SerializeField] private SkeletonAnimation ghostSpine;
    [SerializeField] private SkeletonAnimation bagSpine;
    [SerializeField] private List<SkeletonAnimation> boys = new List<SkeletonAnimation>();
    [SerializeField] private List<string> ghostSkins = new List<string> { "lantern", "mirror", "trumpet" };
    [SerializeField] private List<string> bagSkins = new List<string> { "flashlight", "smoke_grenade" };

    [Header("Targets")]
    [SerializeField] private DropTargetZone boyTarget;
    [SerializeField] private DropTargetZone brideTarget;

    [Header("Steps (10)")]
    [SerializeField] private List<Step> steps = new List<Step>();

    [Header("Balo")]
    [SerializeField] private InteractiveZone bagSwipeZone;
    [SerializeField] private DraggableItem grenadeItem;
    [SerializeField] private string unlockBagAfterStep = "flashlight";

    [Header("Queue Move")]
    [SerializeField] private float moveDuration = 0.6f;

    [Header("Sound")]
    [SerializeField] private AudioClip voiceIntro;
    [SerializeField] private List<AudioClip> spineEventClips = new List<AudioClip>();

    [Header("Subtitle")]
    [SerializeField] private Text subtitleText;
    [Tooltip("Object goc cua phu de (nen den mo + text). De trong thi bat/tat chinh Text")]
    [SerializeField] private GameObject subtitleRoot;
    private GameObject SubtitleGO { get { return subtitleRoot != null ? subtitleRoot : (subtitleText != null ? subtitleText.gameObject : null); } }
    [SerializeField] [TextArea] private string introSubtitle = "The men I choose as husbands will stay here forever";
    [SerializeField] private float subtitleExtraTime = 0.4f;

    [Header("Last Step Hint")]
    [Tooltip("Con 1 buoc cuoi: sau bao nhieu giay thi tu hien tutorial (ke ca khi nguoi choi bam lung tung)")]
    [SerializeField] private float lastStepHintDelay = 4f;

    [Header("Flow")]
    [SerializeField] private float winDelay = 1.3f;
    [SerializeField] private float idleHintDelay = 6f;

    [Header("Tutorial & UI")]
    [SerializeField] private TutorialHand tutorialHand;
    [SerializeField] private GameObject winCanvas;
    [SerializeField] private GameObject loseCanvas;
    [SerializeField] private Button ctaButton;
    [SerializeField] private Button hintButton;

    public override int CompletedSteps { get { return doneCount; } }
    public override int RequiredStepsToWin { get { return steps.Count; } }
    public override void TriggerTimeoutLose() { TriggerLose(); }
    public override void OnCTAButtonClicked() { OnCTAClicked(); }

    private int doneCount;
    private int boyIndex;
    private bool busy;
    private bool isGameOver;
    private float idleTimer;
    private bool hintShowing;
    private readonly HashSet<string> activeGhostSkins = new HashSet<string>();
    private readonly HashSet<string> activeBagSkins = new HashSet<string>();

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

        if (SubtitleGO != null) SubtitleGO.SetActive(false);

        InitSpines();
        InitSteps();
        StartCoroutine(IntroRoutine());
    }

    // ------------------------------------------------------------------ Init

    private void InitSpines()
    {
        Loop(bgSpine, "Act 1");
        Loop(ghostSpine, "Act 1");
        Loop(bagSpine, "Act 1");
        foreach (var b in boys) Loop(b, "Act 1");

        foreach (var s in ghostSkins) activeGhostSkins.Add(s);
        foreach (var s in bagSkins) activeBagSkins.Add(s);
        ApplySkins(ghostSpine, activeGhostSkins);
        ApplySkins(bagSpine, activeBagSkins);

        HookSpineEvents(ghostSpine);
        HookSpineEvents(bagSpine);
        foreach (var b in boys) HookSpineEvents(b);
    }

    private void InitSteps()
    {
        SetTargetsOpen(true);
        if (bagSwipeZone != null)
        {
            bagSwipeZone.isOpen = false;
            bagSwipeZone.OnInteracted += HandleBagOpened;
        }
        if (grenadeItem != null) grenadeItem.gameObject.SetActive(false);

        foreach (var st in steps)
        {
            Step s = st;
            if (s.item != null)
            {
                s.item.OnDragStarted += (it) => { OnPlayerAction(); SetItemSkin(s, false); };
                s.item.OnDragEnded += (it, ok) => { if (ok) StartCoroutine(StepRoutine(s)); };
                s.item.OnReturned += (it) => SetItemSkin(s, true);
            }
            if (s.swipeZone != null)
            {
                s.swipeZone.OnInteracted += () => StartCoroutine(StepRoutine(s));
            }
        }
    }

    private IEnumerator IntroRoutine()
    {
        DraggableItem.InputLocked = true;
        if (SoundManager.Instance != null)
        {
            SoundManager.Instance.PlayBGM();
            AudioClip v = voiceIntro != null ? voiceIntro : SoundManager.Instance.voiceIntro;
            SoundManager.Instance.PlayVoice(v);
            ShowSubtitle(introSubtitle, v);
            if (v != null) yield return new WaitForSeconds(v.length);
        }
        DraggableItem.InputLocked = false;
        CurrentState = GameState.Playing;
        ShowHint();
    }

    // ------------------------------------------------------------------ Gameplay

    private void Update()
    {
        if (CurrentState != GameState.Playing || hintShowing || busy) return;
        if (Input.GetMouseButton(0)) { idleTimer = 0f; return; }
        idleTimer += Time.deltaTime;
        if (idleTimer >= idleHintDelay) ShowHint();
    }

    private void OnPlayerAction()
    {
        idleTimer = 0f;
        HideHint();
    }

    private IEnumerator StepRoutine(Step s)
    {
        if (s.done || isGameOver) yield break;
        s.done = true;
        busy = true;
        OnPlayerAction();

        // Khoa cac vung tha / vuot trong luc dang chay anim
        SetTargetsOpen(false);
        SetSwipesOpen(false);
        DraggableItem.InputLocked = true;

        doneCount++;
        RaiseStepUpdated(doneCount, steps.Count);

        if (s.voice != null && SoundManager.Instance != null) SoundManager.Instance.PlayVoice(s.voice);
        if (!string.IsNullOrEmpty(s.subtitle)) ShowSubtitle(s.subtitle, s.voice);

        // Chang trai dau hang + co dau ma cung chay anim
        SkeletonAnimation boy = (boyIndex >= 0 && boyIndex < boys.Count) ? boys[boyIndex] : null;
        float boyDur = PlayOnce(boy, s.anim, null);
        float ghostDur = PlayOnce(ghostSpine, s.anim, "Act 1");

        yield return new WaitForSeconds(boyDur);

        // Ca hang tien len 1 vi tri (giong MoveToNextPosition, reverseIndex)
        yield return StartCoroutine(MoveQueueForward());
        boyIndex++;

        float remain = ghostDur - boyDur - moveDuration;
        if (remain > 0f) yield return new WaitForSeconds(remain);

        if (s.id == unlockBagAfterStep && bagSwipeZone != null) bagSwipeZone.isOpen = true;

        busy = false;
        if (doneCount >= steps.Count)
        {
            StartCoroutine(WinRoutine());
            yield break;
        }

        DraggableItem.InputLocked = false;
        SetTargetsOpen(true);
        SetSwipesOpen(true);

        if (steps.Count - doneCount == 1) StartLastStepHint();
    }

    private IEnumerator MoveQueueForward()
    {
        int n = boys.Count;
        var from = new Vector3[n];
        var to = new Vector3[n];
        for (int i = 0; i < n; i++)
        {
            from[i] = boys[i].transform.position;
        }
        for (int i = 0; i < n; i++)
        {
            int next = Mathf.Clamp(i - 1, 0, n - 1);
            to[i] = from[next];
        }

        float t = 0f;
        while (t < moveDuration)
        {
            t += Time.deltaTime;
            float p = Mathf.Clamp01(t / moveDuration);
            float e = 1f - (1f - p) * (1f - p); // OutQuad
            for (int i = 0; i < n; i++) boys[i].transform.position = Vector3.LerpUnclamped(from[i], to[i], e);
            yield return null;
        }
        for (int i = 0; i < n; i++) boys[i].transform.position = to[i];
    }

    private void HandleBagOpened()
    {
        OnPlayerAction();
        PlayOnce(bagSpine, "Slot 10_Tap Balo", "Slot 10_Tap Balo_Loop");
        if (grenadeItem != null) grenadeItem.gameObject.SetActive(true);
    }

    private IEnumerator WinRoutine()
    {
        isGameOver = true;
        CurrentState = GameState.Win;
        DraggableItem.InputLocked = true;
        HideHint();

        Loop(ghostSpine, "Outro");
        yield return new WaitForSeconds(winDelay);

        if (SoundManager.Instance != null) SoundManager.Instance.PlaySFX(SoundManager.Instance.sfxCompleteLevel);
        yield return new WaitForSeconds(0.5f);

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
        if (loseCanvas != null) loseCanvas.SetActive(true);
        LunaPlayableAdapter.GameEnded();
    }

    public void OnCTAClicked()
    {
        LunaPlayableAdapter.InstallFullGame();
    }

    // ------------------------------------------------------------------ Subtitle

    private Coroutine subtitleRoutine;

    private void ShowSubtitle(string text, AudioClip clip)
    {
        if (subtitleText == null || string.IsNullOrEmpty(text)) return;
        float dur = (clip != null ? clip.length : 2.5f) + subtitleExtraTime;
        if (subtitleRoutine != null) StopCoroutine(subtitleRoutine);
        subtitleRoutine = StartCoroutine(SubtitleRoutine(text, dur));
    }

    private IEnumerator SubtitleRoutine(string text, float dur)
    {
        subtitleText.text = text;
        SubtitleGO.SetActive(true);
        yield return new WaitForSeconds(dur);
        SubtitleGO.SetActive(false);
        subtitleRoutine = null;
    }

    // ------------------------------------------------------------------ Last step hint

    private Coroutine lastHintRoutine;

    private void StartLastStepHint()
    {
        if (lastHintRoutine == null) lastHintRoutine = StartCoroutine(LastStepHintRoutine());
    }

    private IEnumerator LastStepHintRoutine()
    {
        while (!isGameOver && doneCount < steps.Count)
        {
            yield return new WaitForSeconds(lastStepHintDelay);
            while (!isGameOver && (busy || DraggableItem.IsAnyDragging)) yield return null;
            if (isGameOver || doneCount >= steps.Count) break;
            if (!hintShowing) ShowHint();
            // Giu tutorial cho den khi nguoi choi thuc su thao tac (keo / vuot) roi moi dem lai
            while (!isGameOver && hintShowing) yield return null;
        }
        lastHintRoutine = null;
    }

    // ------------------------------------------------------------------ Hint

    public void ShowHint()
    {
        idleTimer = 0f;
        if (tutorialHand == null || CurrentState != GameState.Playing || busy) return;

        foreach (var s in steps)
        {
            if (s.done) continue;

            if (s.item != null && s.item.gameObject.activeInHierarchy)
            {
                DropTargetZone target = s.item.matchingZone == TargetZoneType.BrideTarget ? brideTarget : boyTarget;
                if (target == null) continue;
                tutorialHand.PlayGuide(s.item.transform.position, target.transform.position);
                hintShowing = true;
                return;
            }

            if (s.swipeZone != null && s.swipeZone.isOpen && !s.swipeZone.IsSolved)
            {
                Vector3 p = s.swipeZone.transform.position;
                tutorialHand.PlayGuide(p, p + s.swipeZone.SwipeVector * 1.5f);
                hintShowing = true;
                return;
            }
        }

        // Con lai Balo chua mo
        if (bagSwipeZone != null && bagSwipeZone.isOpen && !bagSwipeZone.IsSolved)
        {
            Vector3 p = bagSwipeZone.transform.position;
            tutorialHand.PlayGuide(p + Vector3.up * 0.4f, p + Vector3.down * 0.8f); // balo: vuot xuong (cham cung duoc)
            hintShowing = true;
        }
    }

    private void HideHint()
    {
        hintShowing = false;
        if (tutorialHand != null) tutorialHand.HideGuide();
    }

    // ------------------------------------------------------------------ Helpers

    private void SetTargetsOpen(bool open)
    {
        if (boyTarget != null) boyTarget.isOpen = open;
        if (brideTarget != null) brideTarget.isOpen = open;
    }

    private void SetSwipesOpen(bool open)
    {
        foreach (var s in steps)
            if (s.swipeZone != null && !s.done) s.swipeZone.isOpen = open;
    }

    private void SetItemSkin(Step s, bool visible)
    {
        if (string.IsNullOrEmpty(s.skinName)) return;
        var set = s.skinOnBag ? activeBagSkins : activeGhostSkins;
        var spine = s.skinOnBag ? bagSpine : ghostSpine;
        if (visible) set.Add(s.skinName); else set.Remove(s.skinName);
        ApplySkins(spine, set);
    }

    private static void ApplySkins(SkeletonAnimation spine, HashSet<string> names)
    {
        if (spine == null) return;
        if (!spine.valid) spine.Initialize(false);
        SkeletonData data = spine.Skeleton.Data;
        Skin mixed = new Skin("Mixed");
        foreach (var n in names)
        {
            Skin sk = data.FindSkin(n);
            if (sk != null) mixed.AddSkin(sk);
        }
        spine.Skeleton.SetSkin(mixed);
        spine.Skeleton.SetSlotsToSetupPose();
        spine.AnimationState.Apply(spine.Skeleton);
    }

    private void HookSpineEvents(SkeletonAnimation spine)
    {
        if (spine == null) return;
        if (!spine.valid) spine.Initialize(false);
        spine.AnimationState.Event += (entry, e) =>
        {
            if (e == null || e.Data == null || SoundManager.Instance == null) return;
            string n = e.Data.Name;
            foreach (var c in spineEventClips)
            {
                if (c != null && c.name == n) { SoundManager.Instance.PlaySFX(c); return; }
            }
        };
    }

    private static void Loop(SkeletonAnimation spine, string anim)
    {
        if (spine == null) return;
        spine.gameObject.SetActive(true);
        if (!spine.valid) spine.Initialize(false);
        if (spine.Skeleton.Data.FindAnimation(anim) != null)
            spine.AnimationState.SetAnimation(0, anim, true);
    }

    /// <summary>Chay anim 1 lan (kem loop sau neu co). Tra ve thoi luong anim.</summary>
    private static float PlayOnce(SkeletonAnimation spine, string anim, string thenLoop)
    {
        if (spine == null || string.IsNullOrEmpty(anim)) return 0f;
        if (!spine.valid) spine.Initialize(false);
        Spine.Animation a = spine.Skeleton.Data.FindAnimation(anim);
        if (a == null)
        {
            Debug.LogWarning("[Level65] Khong tim thay anim '" + anim + "' tren " + spine.name);
            return 0f;
        }
        spine.AnimationState.SetAnimation(0, anim, false);
        if (!string.IsNullOrEmpty(thenLoop) && spine.Skeleton.Data.FindAnimation(thenLoop) != null)
            spine.AnimationState.AddAnimation(0, thenLoop, true, 0f);
        return a.Duration;
    }
}
