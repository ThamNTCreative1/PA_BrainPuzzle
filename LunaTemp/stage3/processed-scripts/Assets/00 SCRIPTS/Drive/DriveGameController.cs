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
    // Pool kéo dùng chung (vd 9 xấp tiền Story3 L2): bước có Drag = null là "vùng nhận", món nào trong pool thả vào cũng hoàn thành.
    // Thả trúng nhiều vùng chồng nhau -> vùng có sibling index cao nhất (vẽ sau) nhận trước.
    public List<RectTransform> DragPool = new List<RectTransform>();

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
    public float DragCountTime = 0.5f;  // item kéo thả: nhấc lên giữ kéo đủ chừng này giây mới tính 1 count. LunaController ghi đè bằng field Luna
    public float IdleHintDelay = 2f;    // không thao tác quá chừng này giây -> tay gợi ý bước kế (không trừ lượt Hint); <= 0: tắt. LunaController ghi đè bằng field Luna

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
    private DriveStep poolCarrier;      // bước tạm bọc món đang kéo từ DragPool
    private Vector3 dragOffset;
    private float lockUntil;
    private float idleTime;
    private bool frozen;
    private float dragTime;
    private bool dragCounted;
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

        // Đã phủ màn CTA: không nhận thao tác mới (món đang cầm đã bị trả về chỗ cũ trong Freeze)
        if (!frozen && Input.GetMouseButtonDown(0)) PointerDown();
        if (dragging != null)
        {
            MoveDrag();
            dragTime += Time.deltaTime;
            if (!dragCounted && dragTime >= DragCountTime)
            {
                dragCounted = true;
                RaiseItemClick();   // đủ count -> EndGame, Freeze() trả item về chỗ cũ
            }
            if (dragging != null && Input.GetMouseButtonUp(0)) PointerUp();
        }
        if (!frozen) UpdateIdleHint();
    }

    // Người chơi đứng yên IdleHintDelay giây (không chạm, không kéo, không đang chờ anim) -> hiện tay chỉ bước kế
    private void UpdateIdleHint()
    {
        if (IdleHintDelay <= 0f || handMode != HandMode.None || dragging != null || Locked || Input.GetMouseButton(0))
        {
            idleTime = 0f;
            return;
        }
        idleTime += Time.deltaTime;
        if (idleTime < IdleHintDelay) return;
        idleTime = 0f;
        DriveStep step = FirstAvailable();
        if (step == null) return;
        PlayHandOn(step);
        handMode = HandMode.Tutorial; // ẩn ở lần chạm kế tiếp
    }

    // Màn CTA đã phủ (đủ số click cấu hình): không nhận thao tác mới; món đang cầm bay về chỗ cũ ngay, anim đang chạy vẫn tiếp tục
    public override void Freeze()
    {
        if (frozen) return;
        frozen = true;
        if (dragging != null)
        {
            ReturnStep(dragging);
            dragging = null;
        }
        HideHand();
    }

    private void PointerDown()
    {
        if (handMode == HandMode.Tutorial) HideHand();
        if (Locked) return;

        DriveStep step = RaycastStep(Input.mousePosition);
        if (step == null) return;
        if (step.IsTap)
        {
            CompleteStep(step);   // item chạm: phản ứng chạy rồi mới tính click (CTA có thể phủ ngay sau)
            RaiseItemClick();
            return;
        }
        // Item kéo thả: nhấc lên rồi giữ kéo đủ DragCountTime giây mới tính 1 count (xem Update); thả sớm hơn thì không tính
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
                if (s.Drag != null && CanDo(i) && s.Drag.gameObject == hit) return s;
            }
            for (int p = 0; p < DragPool.Count; p++)
            {
                RectTransform item = DragPool[p];
                if (item == null || item.gameObject != hit || !HasPoolTarget()) continue;
                poolCarrier = new DriveStep { Name = item.name, Drag = item };
                return poolCarrier;
            }
        }
        return null;
    }

    private bool HasPoolTarget()
    {
        for (int i = 0; i < Steps.Count; i++) if (Steps[i].Drag == null && CanDo(i)) return true;
        return false;
    }

    // Vùng nhận của pool dưới điểm thả (vẽ sau = ưu tiên)
    private DriveStep PoolTargetAt([Bridge.Ref] Vector2 screen)
    {
        DriveStep best = null;
        int bestOrder = int.MinValue;
        for (int i = 0; i < Steps.Count; i++)
        {
            DriveStep s = Steps[i];
            if (s.Drag != null || !CanDo(i)) continue;
            if (!RectTransformUtility.RectangleContainsScreenPoint(s.Target, screen, null)) continue;
            int order = s.Target.GetSiblingIndex();
            if (order > bestOrder) { best = s; bestOrder = order; }
        }
        return best;
    }

    // Món trên cùng (vẽ sau cùng) còn lại trong pool
    private RectTransform TopPoolItem()
    {
        for (int p = DragPool.Count - 1; p >= 0; p--)
            if (DragPool[p] && DragPool[p].gameObject.activeInHierarchy) return DragPool[p];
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
        dragTime = 0f;
        dragCounted = false;

        foreach (GameObject go in step.ShowWhileDragging) if (go) go.SetActive(true);
        foreach (GameObject go in step.HideWhileDragging) if (go) go.SetActive(false);
        PoseSkeleton(step.PickupSkeleton, step.PickupAnim, step.PickupSkin);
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
        DriveStep done = step;
        if (step == poolCarrier)
        {
            poolCarrier = null;
            done = PoolTargetAt(screen);
        }
        bool hit = done != null && done.Target && done.Target.gameObject.activeInHierarchy
                   && RectTransformUtility.RectangleContainsScreenPoint(done.Target, screen, null);
        if (hit)
        {
            step.Drag.gameObject.SetActive(false);
            CompleteStep(done);
        }
        else
        {
            ReturnStep(step);
        }
        // Gợi ý chưa xong: chạy lại tay (bước pool: món vừa dùng đã ẩn -> tay chuyển sang món trên cùng còn lại)
        if (handMode == HandMode.Guide && guideStep != null && !guideStep.Done && Hand) PlayHandOn(guideStep);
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
            PoseSkeleton(step.PickupSkeleton, step.RestoreAnim, step.RestoreSkin);
        });
    }

    // Đổi anim (lặp) và/hoặc skin của nhân vật ngay lập tức (rỗng = giữ nguyên)
    private void PoseSkeleton(SkeletonGraphic sg, string anim, string skin)
    {
        if (sg == null || sg.Skeleton == null) return;
        if (!string.IsNullOrEmpty(skin))
        {
            sg.Skeleton.SetSkin(skin);
            sg.Skeleton.SetSlotsToSetupPose();
            sg.AnimationState.Apply(sg.Skeleton);
        }
        if (!string.IsNullOrEmpty(anim))
        {
            StopAnimRoutine(sg);
            sg.AnimationState.SetAnimation(0, anim, true);
        }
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
        foreach (DriveScale sc in step.Scales) if (sc.Target) Delayed(sc.Delay, () => Scale(sc));
        foreach (DriveSfx s in step.Sfx) if (s.Clip) Delayed(s.Delay, () => PlayClip(s.Clip));

        if (guideStep == step) HideHand();

        CurrentStep++;
        UpdateProgressUI();
        OnStepCompleted(step);
        RaiseStepDone();
        if (CurrentStep >= MaxStep) StartCoroutine(EndRoutine(true));
    }

    // Level con thêm phản ứng phụ thuộc số bước đã xong (CurrentStep đã tăng). Có thể đổi WinDelay / LockTime ở đây.
    protected virtual void OnStepCompleted(DriveStep step) { }

    // Khoá mọi thao tác tới thời điểm Time.time + seconds (< 0: khoá luôn)
    protected void LockFor(float seconds)
    {
        lockUntil = seconds < 0 ? -1f : Time.time + seconds;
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
        cg.DOFade(f.To, f.Duration);
    }

    private static void Scale(DriveScale s)
    {
        s.Target.DOKill();
        if (s.Duration <= 0f) s.Target.localScale = s.To;
        else s.Target.DOScale(s.To, s.Duration).SetEase(s.Ease);
    }

    private static void Move(DriveMove m)
    {
        m.Target.DOKill();
        if (m.Duration <= 0f) m.Target.anchoredPosition = m.To;
        else m.Target.DOAnchorPos(m.To, m.Duration).SetEase(m.Ease);
    }

    protected static void MoveTo(RectTransform target, [Bridge.Ref] Vector2 to, float duration)
    {
        Move(new DriveMove { Target = target, To = to, Duration = duration });
    }

    protected void Delayed(float delay, System.Action action)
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
        if (Ended || frozen) return;
        if (HintCount <= 0)
        {
            LunaController.RequestStore();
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
        Transform drag = step.Drag != null ? step.Drag : TopPoolItem();
        if (drag == null) return;
        KillHand();
        Hand.gameObject.SetActive(true);
        Hand.localScale = Vector3.one;
        if (step.IsTap || !step.Target)
        {
            Hand.position = drag.position;
            handSeq = DOTween.Sequence()
                .Append(Hand.DOScale(0.8f, 0.35f))
                .Append(Hand.DOScale(1f, 0.35f))
                .SetLoops(-1, LoopType.Restart);
            return;
        }
        // Lấy vị trí sống mỗi frame: xoay màn hình giữa chừng tay vẫn chỉ đúng chỗ
        Transform target = step.Target;
        handSeq = DOTween.Sequence()
            .AppendCallback(() => { Hand.position = drag.position; Hand.localScale = Vector3.one; })
            .Append(Hand.DOScale(0.8f, 0.3f))
            .Append(DOVirtual.Float(0f, 1f, 1f, t => Hand.position = Vector3.Lerp(drag.position, target.position, t)).SetEase(Ease.InOutSine))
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

    protected void PlayTimed(DriveAnim a)
    {
        StopAnimRoutine(a.Skeleton);
        animRoutines[a.Skeleton] = StartCoroutine(TimedAnim(a));
    }

    private IEnumerator TimedAnim(DriveAnim a)
    {
        SkeletonGraphic sg = a.Skeleton;
        sg.AnimationState.SetAnimation(0, a.Anim, !a.Once);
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

    protected void StopAnimRoutine(SkeletonGraphic sg)
    {
        Coroutine c;
        if (animRoutines.TryGetValue(sg, out c) && c != null) StopCoroutine(c);
        animRoutines.Remove(sg);
    }

    // ---------------- Sound ----------------
    protected void PlayClip(AudioClip clip)
    {
        if (AudioController.Ins && clip) AudioController.Ins.PlaySFX(clip);
    }
}
