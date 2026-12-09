using System.Collections;
using System.Collections.Generic;
using DG.Tweening;
using Spine.Unity;
using UnityEngine;
using UnityEngine.EventSystems;
using UnityEngine.UI;

// Gameplay "Help the driver stay awake" (logic Level 8 - Still You / The One, BrainyV5 TheOne_L8):
// trong xe đang chạy, cho người lái uống tăng lực, kéo nắp ô tô lên (chuột nhảy ra), đút bim bim, mở ba lô lấy truyện
// cho bạn, mở ba lô lần nữa lấy máy massage, đeo tai nghe, đưa micro cho bạn hát. 9 bước, không theo thứ tự cố định
// (truyện/máy massage chỉ hiện sau khi mở ba lô). Mỗi bước khoá thao tác trong lúc nhân vật diễn.
// Xong đủ bước -> WinDelay -> frame Win (cảnh kết bãi biển + ảnh level8_win); hết giờ -> frame Fail.
public class DriveGameController : LevelGameBase
{
    [Header("Level")]
    public RectTransform LevelRoot;     // khung 1080x1380, dùng để kẹp vị trí kéo
    public RectTransform DragLayer;     // món đồ đang kéo được đưa lên đây để nằm trên cùng
    public List<DriveStep> Steps = new List<DriveStep>();
    public float ReturnTime = 0.25f;
    public string BaseSkin = "default";
    public bool StrictOrder;            // true: bước i chỉ làm được khi các bước trước đã xong (RequireSteps bên BrainyV5)

    [Header("Progress (UI giữ nguyên)")]
    public Text CurrentStepText;
    public Text MaxStepText;
    public Slider Slider;
    public bool FillSliderByProgress = true;

    [Header("End")]
    public GameObject WinFrame;
    public GameObject FailFrame;
    public float WinDelay = 3f;         // level gốc: bước cuối hát 3s rồi chuyển cảnh kết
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
    private DriveStep guideStep;
    private Sequence handSeq;

    private DriveStep dragging;
    private Vector3 dragOffset;
    private float lockUntil;
    private readonly Dictionary<SkeletonGraphic, Coroutine> animRoutines = new Dictionary<SkeletonGraphic, Coroutine>();
    private readonly Dictionary<SkeletonGraphic, List<string>> wornParts = new Dictionary<SkeletonGraphic, List<string>>();
    private readonly List<RaycastResult> rayResults = new List<RaycastResult>();
    private PointerEventData pointerData;

    protected override void Awake()
    {
        base.Awake();
        foreach (DriveStep s in Steps)
            foreach (GameObject go in s.ShowWhileDragging) if (go) go.SetActive(false);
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

    private bool Locked { get { return lockUntil < 0 || Time.time < lockUntil; } }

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
        if (Locked) return;

        DriveStep step = RaycastStep(Input.mousePosition);
        if (step == null) return;
        if (step.IsTap)
        {
            CompleteStep(step);
            return;
        }
        BeginDrag(step);
    }

    // Lấy bước còn làm được nằm trên cùng dưới ngón tay (vùng của bước đã xong thì bỏ qua, xuyên xuống dưới)
    private DriveStep RaycastStep([Bridge.Ref] Vector2 screenPos)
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
                DriveStep s = Steps[i];
                if (CanDo(i) && s.Drag.gameObject == hit) return s;
            }
        }
        return null;
    }

    private void BeginDrag(DriveStep step)
    {
        dragging = step;
        step.Drag.DOKill();
        step.StartParent = step.Drag.parent;
        step.StartSibling = step.Drag.GetSiblingIndex();
        step.StartLocalPos = step.Drag.localPosition;
        step.Drag.SetParent(DragLayer, true);
        step.Drag.SetAsLastSibling();
        dragOffset = step.Drag.position - (Vector3)(Vector2)Input.mousePosition;

        foreach (GameObject go in step.ShowWhileDragging) if (go) go.SetActive(true);
        foreach (GameObject go in step.HideWhileDragging) if (go) go.SetActive(false);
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
        DriveStep step = dragging;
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

    // Bay về chỗ cũ (chỗ cũ nằm trong khung bám xương xe nên lấy theo local của parent cũ)
    private void ReturnStep(DriveStep step)
    {
        Transform parent = step.StartParent;
        Vector3 local = step.StartLocalPos;
        step.Drag.DOMove(parent.TransformPoint(local), ReturnTime).OnComplete(() =>
        {
            step.Drag.SetParent(parent, true);
            step.Drag.SetSiblingIndex(step.StartSibling);
            step.Drag.localPosition = local;
            foreach (GameObject go in step.ShowWhileDragging) if (go) go.SetActive(false);
            foreach (GameObject go in step.HideWhileDragging) if (go) go.SetActive(true);
        });
    }

    // ---------------- Bước hoàn thành ----------------
    private void CompleteStep(DriveStep step)
    {
        if (step.Done) return;
        step.Done = true;
        lockUntil = step.LockTime < 0 ? -1f : Time.time + step.LockTime;

        foreach (DriveToggle t in step.Toggles) if (t.Target) Delayed(t.Delay, () => t.Target.SetActive(t.On));
        foreach (DriveSkinPart p in step.SkinParts) if (p.Skeleton) Delayed(p.Delay, () => SetPart(p.Skeleton, p.Part, p.Wear));
        foreach (DriveAnim a in step.Anims) if (a.Skeleton) Delayed(a.Delay, () => PlayTimed(a));
        foreach (DriveFade f in step.Fades) if (f.Target) Delayed(f.Delay, () => Fade(f));
        foreach (DriveMove mv in step.Moves) if (mv.Target) Delayed(mv.Delay, () => Move(mv));
        foreach (DriveSfx s in step.Sfx) if (s.Clip) Delayed(s.Delay, () => PlayClip(s.Clip));

        if (guideStep == step) HideHand();

        CurrentStep++;
        UpdateProgressUI();
        RaiseStepDone();
        if (CurrentStep >= MaxStep) StartCoroutine(EndRoutine(true));
    }

    private bool CanDo(int index)
    {
        if (!Steps[index].Available) return false;
        if (!StrictOrder) return true;
        for (int i = 0; i < index; i++) if (!Steps[i].Done) return false;
        return true;
    }

    private static void Fade(DriveFade f)
    {
        CanvasGroup cg = f.Target.GetComponent<CanvasGroup>();
        if (cg == null) cg = f.Target.AddComponent<CanvasGroup>();
        cg.DOKill();
        cg.DOFade(0f, f.Duration);
    }

    private static void Move(DriveMove m)
    {
        m.Target.DOKill();
        if (m.Duration <= 0f) m.Target.anchoredPosition = m.To;
        else m.Target.DOAnchorPos(m.To, m.Duration).SetEase(m.Ease);
    }

    private void Delayed(float delay, System.Action action)
    {
        if (delay <= 0f) action();
        else StartCoroutine(DelayedRoutine(delay, action));
    }

    private IEnumerator DelayedRoutine(float delay, System.Action action)
    {
        yield return new WaitForSeconds(delay);
        action();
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
        DriveStep step = (TutorialStepIndex >= 0 && TutorialStepIndex < Steps.Count) ? Steps[TutorialStepIndex] : null;
        if (step == null || !CanDo(TutorialStepIndex)) step = FirstAvailable();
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
        DriveStep step = FirstAvailable();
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
    private DriveStep FirstAvailable()
    {
        for (int i = 0; i < Steps.Count; i++) if (CanDo(i)) return Steps[i];
        return null;
    }

    private void PlayHandOn(DriveStep step)
    {
        if (!Hand) return;
        KillHand();
        Hand.gameObject.SetActive(true);
        Hand.localScale = Vector3.one;
        Transform drag = step.Drag;
        if (step.IsTap || !step.Target)
        {
            Hand.position = drag.position;
            handSeq = DOTween.Sequence()
                .Append(Hand.DOScale(0.8f, 0.35f))
                .Append(Hand.DOScale(1f, 0.35f))
                .SetLoops(-1, LoopType.Restart);
            return;
        }
        Vector3 to = step.Target.position;
        handSeq = DOTween.Sequence()
            .AppendCallback(() => { Hand.position = drag.position; Hand.localScale = Vector3.one; })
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
    // Skin = BaseSkin + các skin phụ đang mặc (muixe: nắp xe mở, headphone: tai nghe)
    private void SetPart(SkeletonGraphic sg, string part, bool wear)
    {
        if (sg == null || sg.Skeleton == null || string.IsNullOrEmpty(part)) return;
        List<string> parts;
        if (!wornParts.TryGetValue(sg, out parts)) wornParts[sg] = parts = new List<string>();
        parts.Remove(part);
        if (wear) parts.Add(part);

        var data = sg.Skeleton.Data;
        var mix = new Spine.Skin("mix");
        var baseSkin = data.FindSkin(BaseSkin);
        if (baseSkin != null) mix.AddSkin(baseSkin);
        foreach (string p in parts)
        {
            var s = data.FindSkin(p);
            if (s != null) mix.AddSkin(s);
        }
        sg.Skeleton.SetSkin(mix);
        sg.Skeleton.SetSlotsToSetupPose();
        sg.AnimationState.Apply(sg.Skeleton);
    }

    private void PlayTimed(DriveAnim a)
    {
        StopAnimRoutine(a.Skeleton);
        animRoutines[a.Skeleton] = StartCoroutine(TimedAnim(a));
    }

    private IEnumerator TimedAnim(DriveAnim a)
    {
        SkeletonGraphic sg = a.Skeleton;
        sg.AnimationState.SetAnimation(0, a.Anim, true);
        if (!string.IsNullOrEmpty(a.Then))
        {
            yield return new WaitForSeconds(a.Time);
            sg.AnimationState.SetAnimation(0, a.Then, true);
            if (string.IsNullOrEmpty(a.Next)) yield break;
            yield return new WaitForSeconds(a.ThenTime);
        }
        else
        {
            if (string.IsNullOrEmpty(a.Next)) yield break;
            yield return new WaitForSeconds(a.Time);
        }
        sg.AnimationState.SetAnimation(0, a.Next, true);
    }

    private void StopAnimRoutine(SkeletonGraphic sg)
    {
        Coroutine c;
        if (animRoutines.TryGetValue(sg, out c) && c != null) StopCoroutine(c);
        animRoutines.Remove(sg);
    }

    // ---------------- Sound ----------------
    private void PlayClip(AudioClip clip)
    {
        if (AudioController.Ins && clip) AudioController.Ins.PlaySFX(clip);
    }
}
