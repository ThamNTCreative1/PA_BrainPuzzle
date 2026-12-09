using System;
using System.Collections;
using System.Collections.Generic;
using DG.Tweening;
using Spine.Unity;
using UnityEngine;
using UnityEngine.EventSystems;
using UnityEngine.UI;

// Gameplay "Help Him Impress His Crush" (logic Level 6 - Still You / The One):
// 6 món đồ kéo vào Minjun + chạm mở ví + kéo ảnh vào Lee. Các bước không theo thứ tự cố định.
// Xong đủ bước -> frame Win (Next Level), hết giờ -> frame Fail (Try Again).
// Tutorial đầu game; Hint lần 1 = gợi ý 1 bước, lần 2 = CTA.
public class CrushGameController : LevelGameBase
{
    public static CrushGameController Ins;

    [Header("Level")]
    public RectTransform LevelRoot;     // khung 1080x1380, dùng để kẹp vị trí kéo
    public RectTransform DragLayer;     // món đồ đang kéo được đưa lên đây để nằm trên cùng
    public List<CrushItem> Items = new List<CrushItem>();
    public float ReactLockTime = 0.8f;  // khoá thao tác ngắn sau mỗi bước cho anim chạy
    public float ReturnTime = 0.25f;

    [Header("Nhân vật")]
    public SkeletonGraphic Minjun;
    public SkeletonGraphic Lee;
    public SkeletonGraphic SleepyBoy;

    [Header("Progress (UI giữ nguyên)")]
    public Text CurrentStepText;
    public Text MaxStepText;
    public Slider Slider;
    public bool FillSliderByProgress = true; // false = thanh move luôn full

    [Header("End")]
    public GameObject WinFrame;
    public GameObject FailFrame;
    public float FailDelay = 1f;

    [Header("Hint / Tutorial")]
    public Button HintButton;
    public Text HintCountText;
    public int HintCount = 1;
    public RectTransform Hand;
    public int TutorialItemIndex = 0;

    [Header("Sound")]
    public AudioClip DefaultPickupSfx;

    public int CurrentStep { get; private set; }
    public int MaxStep { get { return Items.Count; } }
    public bool Ended { get; private set; }

    private enum HandMode { None, Tutorial, Guide }
    private HandMode handMode = HandMode.None;
    private CrushItem guideItem;
    private Sequence handSeq;

    private CrushItem dragging;
    private Vector3 dragOffset;
    private float lockUntil;
    private readonly Dictionary<SkeletonGraphic, Coroutine> animRoutines = new Dictionary<SkeletonGraphic, Coroutine>();
    private readonly Dictionary<SkeletonGraphic, string> hiddenSlots = new Dictionary<SkeletonGraphic, string>();
    private readonly List<RaycastResult> rayResults = new List<RaycastResult>();
    private PointerEventData pointerData;

    protected override void Awake()
    {
        base.Awake();
        Ins = this;
        foreach (CrushItem item in Items)
        {
            if (item.DragImage) item.DragImage.SetActive(false);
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
        if (Ins == this) Ins = null;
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

        CrushItem item = RaycastItem(Input.mousePosition);
        if (item == null) return;
        if (item.IsTap)
        {
            CompleteItem(item);
            return;
        }
        BeginDrag(item);
    }

    private CrushItem RaycastItem([Bridge.Ref] Vector2 screenPos)
    {
        if (EventSystem.current == null) return null;
        if (pointerData == null) pointerData = new PointerEventData(EventSystem.current);
        pointerData.position = screenPos;
        rayResults.Clear();
        EventSystem.current.RaycastAll(pointerData, rayResults);
        for (int r = 0; r < rayResults.Count; r++)
        {
            GameObject hit = rayResults[r].gameObject;
            for (int i = 0; i < Items.Count; i++)
            {
                CrushItem item = Items[i];
                if (item.Available && item.Drag.gameObject == hit) return item;
            }
        }
        return null;
    }

    private void BeginDrag(CrushItem item)
    {
        dragging = item;
        item.Drag.DOKill();
        item.StartParent = item.Drag.parent;
        item.StartSibling = item.Drag.GetSiblingIndex();
        item.StartPos = item.Drag.position;
        item.Drag.SetParent(DragLayer, true);
        item.Drag.SetAsLastSibling();
        dragOffset = item.Drag.position - (Vector3)(Vector2)Input.mousePosition;

        if (item.DragImage) item.DragImage.SetActive(true);
        if (item.HideWhileDrag) item.HideWhileDrag.SetActive(false);
        if (item.PickupSkeleton && !string.IsNullOrEmpty(item.PickupAnim)) SetAnim(item.PickupSkeleton, item.PickupAnim, true);
        if (item.SlotSkeleton && !string.IsNullOrEmpty(item.SlotName)) HideSlot(item.SlotSkeleton, item.SlotName);

        if (item.PickupSfx.Count > 0) PlaySfx(item.PickupSfx);
        else if (DefaultPickupSfx) PlayClip(DefaultPickupSfx);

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
        CrushItem item = dragging;
        dragging = null;

        Vector2 screen = Input.mousePosition;
        bool hit = item.Target && item.Target.gameObject.activeInHierarchy
                   && RectTransformUtility.RectangleContainsScreenPoint(item.Target, screen, null);
        if (hit)
        {
            item.Drag.gameObject.SetActive(false);
            CompleteItem(item);
        }
        else
        {
            ReturnItem(item);
        }
        if (handMode == HandMode.Guide && guideItem != null && !guideItem.Done && Hand) Hand.gameObject.SetActive(true);
    }

    private void ReturnItem(CrushItem item)
    {
        item.Drag.DOMove(item.StartPos, ReturnTime).OnComplete(() =>
        {
            item.Drag.SetParent(item.StartParent, true);
            item.Drag.SetSiblingIndex(item.StartSibling);
            if (item.DragImage) item.DragImage.SetActive(false);
            if (item.HideWhileDrag) item.HideWhileDrag.SetActive(true);
            if (item.PickupSkeleton && !string.IsNullOrEmpty(item.RestoreAnim)) SetAnim(item.PickupSkeleton, item.RestoreAnim, true);
            if (item.SlotSkeleton && !string.IsNullOrEmpty(item.SlotName)) ShowSlot(item.SlotSkeleton);
        });
    }

    // ---------------- Bước hoàn thành ----------------
    private void CompleteItem(CrushItem item)
    {
        if (item.Done) return;
        item.Done = true;
        lockUntil = Time.time + ReactLockTime;
        if (item.IsTap && item.Drag) item.Drag.gameObject.SetActive(false);

        foreach (GameObject go in item.DisableOnDone) if (go) go.SetActive(false);
        foreach (GameObject go in item.EnableOnDone) if (go) go.SetActive(true);
        PlaySfx(item.DoneSfx);

        float now = Time.time;
        if (Minjun && !string.IsNullOrEmpty(item.MinjunAnim))
        {
            PlayTimed(Minjun, 0f, item.MinjunAnim, item.MinjunAnimTime, "idle");
            ExtendAnimEnd(now + item.MinjunAnimTime);
        }
        if (Lee && item.LeeLaugh)
        {
            PlayTimed(Lee, 0.4f, "action1", 1.6f, "idle");
            ExtendAnimEnd(now + 2f);
        }
        if (Lee && !string.IsNullOrEmpty(item.LeeFinalAnim))
        {
            PlayTimed(Lee, 0f, item.LeeFinalAnim, 0f, null);
            ExtendAnimEnd(now + AnimDuration(Lee, item.LeeFinalAnim));
        }
        if (SleepyBoy && item.BoyWake)
        {
            StopAnimRoutine(SleepyBoy);
            SleepyBoy.AnimationState.SetAnimation(0, "action", false);
            SleepyBoy.AnimationState.AddAnimation(0, "win", false, 0f);
            SleepyBoy.AnimationState.AddAnimation(0, "idle", true, 0f);
            ExtendAnimEnd(now + AnimDuration(SleepyBoy, "action") + AnimDuration(SleepyBoy, "win"));
        }

        if (guideItem == item) HideHand();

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
            ReturnItem(dragging);
            dragging = null;
        }
        RaiseGameEnd();
        if (win)
        {
            // chờ anim nhân vật của bước cuối chạy hết rồi mới sang màn truyện
            while (Time.time < animEndTime) yield return null;
        }
        else if (FailDelay > 0) yield return new WaitForSeconds(FailDelay);
        yield return ShowEndFrame(win ? WinFrame : FailFrame, win);
    }

    // ---------------- Hint / Tutorial ----------------
    private void ShowTutorial()
    {
        CrushItem item = (TutorialItemIndex >= 0 && TutorialItemIndex < Items.Count) ? Items[TutorialItemIndex] : null;
        if (item == null || !item.Available) item = FirstAvailable();
        if (item == null) return;
        PlayHandOn(item);
        handMode = HandMode.Tutorial;
    }


    public void OnHintClick()
    {
        if (Ended) return;
        if (HintCount <= 0)
        {
            ClickCTA();
            return;
        }
        CrushItem item = FirstAvailable();
        if (item == null) return;
        HintCount--;
        UpdateHintUI();
        PlayHandOn(item);
        handMode = HandMode.Guide;
        guideItem = item;
    }

    private void UpdateHintUI()
    {
        if (HintCountText) HintCountText.text = Mathf.Max(0, HintCount).ToString();
    }

    private CrushItem FirstAvailable()
    {
        for (int i = 0; i < Items.Count; i++) if (Items[i].Available) return Items[i];
        return null;
    }

    private void PlayHandOn(CrushItem item)
    {
        if (!Hand) return;
        KillHand();
        Hand.gameObject.SetActive(true);
        Hand.localScale = Vector3.one;
        Vector3 from = item.Drag.position;
        if (item.IsTap || !item.Target)
        {
            Hand.position = from;
            handSeq = DOTween.Sequence()
                .Append(Hand.DOScale(0.8f, 0.35f))
                .Append(Hand.DOScale(1f, 0.35f))
                .SetLoops(-1, LoopType.Restart);
            return;
        }
        Vector3 to = item.Target.position;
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
        guideItem = null;
    }

    private void ClickCTA()
    {
        Luna.Unity.Playable.InstallFullGame();
    }

    // ---------------- Spine helpers ----------------
    private float animEndTime; // thời điểm anim nhân vật của các bước đã làm chạy xong

    private void ExtendAnimEnd(float t)
    {
        if (t > animEndTime) animEndTime = t;
    }

    private static float AnimDuration(SkeletonGraphic sg, string anim)
    {
        if (sg == null || sg.Skeleton == null) return 0f;
        Spine.Animation a = sg.Skeleton.Data.FindAnimation(anim);
        return a != null ? a.Duration : 0f;
    }

    private void SetAnim(SkeletonGraphic sg, string anim, bool loop)
    {
        StopAnimRoutine(sg);
        sg.AnimationState.SetAnimation(0, anim, loop);
    }

    private void PlayTimed(SkeletonGraphic sg, float delay, string anim, float duration, string next)
    {
        StopAnimRoutine(sg);
        animRoutines[sg] = StartCoroutine(TimedAnim(sg, delay, anim, duration, next));
    }

    private IEnumerator TimedAnim(SkeletonGraphic sg, float delay, string anim, float duration, string next)
    {
        if (delay > 0) yield return new WaitForSeconds(delay);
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

    private void HideSlot(SkeletonGraphic sg, string slotName)
    {
        if (!hiddenSlots.ContainsKey(sg)) sg.UpdateComplete += ApplyHiddenSlot;
        hiddenSlots[sg] = slotName;
        ApplyHiddenSlot(sg);
    }

    private void ShowSlot(SkeletonGraphic sg)
    {
        string slotName;
        if (!hiddenSlots.TryGetValue(sg, out slotName)) return;
        hiddenSlots.Remove(sg);
        sg.UpdateComplete -= ApplyHiddenSlot;
        Spine.Slot slot = sg.Skeleton.FindSlot(slotName);
        if (slot != null) slot.SetToSetupPose();
    }

    private void ApplyHiddenSlot(ISkeletonAnimation anim)
    {
        SkeletonGraphic sg = anim as SkeletonGraphic;
        string slotName;
        if (sg == null || !hiddenSlots.TryGetValue(sg, out slotName)) return;
        Spine.Slot slot = sg.Skeleton.FindSlot(slotName);
        if (slot != null) slot.Attachment = null;
    }

    // ---------------- Sound ----------------
    private void PlaySfx(List<CrushSfx> list)
    {
        foreach (CrushSfx s in list)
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
