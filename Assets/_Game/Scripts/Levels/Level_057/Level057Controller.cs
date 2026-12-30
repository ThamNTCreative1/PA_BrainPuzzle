using System.Collections;
using System.Collections.Generic;
using UnityEngine;
using Spine.Unity;

namespace EscapeBigHead
{
    [System.Serializable]
    public class L57Container
    {
        public string id;
        public SkeletonAnimation spine;     // Slot 1_Tap Hop Do / Slot 6_Tap Cua Tu
        public string openAnim;
        public string openLoopAnim;
        public Transform tapArea;           // tam vung cham
        public Vector2 tapSize = new Vector2(2.0f, 2.0f);
        public string openSkin;             // skin hien do vat khi mo (tu: "all")
        [HideInInspector] public bool opened;
    }

    [System.Serializable]
    public class L57Item
    {
        public string id;
        public SpriteRenderer renderer;     // sprite keo (an luc dau neu nam trong Spine)
        public Sprite dragSprite;
        public string girlAnim;             // anim phan ung cua co gai khi tha dung
        public string removeGirlSkin;       // lop troi bi go khoi co gai (RemoveSkin goc)
        public int containerIndex = -1;     // -1 = khong can mo
        public SkeletonAnimation skinSpine; // Spine chua mon do (Bird/Mouse/Hop/Tu)
        public string pickSkin;             // skin khi nhac mon ra (no_hawk...)
        public int pairIndex = -1;          // mon dung chung Spine (tu: grass_killer + lighter)
        public string pickSkinAlone;        // skin khi nhac mon nay ma mon cap da xong (all_no)
        [HideInInspector] public string idleSkin;
        [HideInInspector] public Vector3 startPos;
        [HideInInspector] public Sprite idleSprite;
        [HideInInspector] public int idleOrder;
        [HideInInspector] public bool done;
    }

    /// <summary>Level 57: mo hop/tu, keo 8 mon vao co gai. Du 8 -> Outro. Het gio -> Thao Tac Sai.</summary>
    public class Level057Controller : PlayableLevel
    {
        [Header("Scene")]
        [SerializeField] private Camera cam;
        [SerializeField] private List<L57Item> items = new List<L57Item>();
        [SerializeField] private List<L57Container> containers = new List<L57Container>();
        [SerializeField] private Transform dropTarget;
        [SerializeField] private float dropRadius = 2.0f;

        [Header("Spine")]
        [SerializeField] private SkeletonAnimation girlSpine;
        [SerializeField] private SkeletonAnimation failBgSpine;   // BG x Thao Tac Sai
        [SerializeField] private string failAnim = "Slot 8_Thao Tac Sai";
        [SerializeField] private string girlBaseSkin = "all_no";   // than co gai khong troi
        [SerializeField] private string girlIdleAnim = "Act 1";

        [Header("Audio")]
        [SerializeField] private AudioSource bgmSource;
        [SerializeField] private AudioSource sfxSource;
        [SerializeField] private AudioClip sfxTap;
        [SerializeField] private AudioClip sfxPlace;
        [SerializeField] private AudioClip sfxWin;
        [SerializeField] private AudioClip sfxLose;

        [Header("Tutorial / timing")]
        [SerializeField] private Transform tutorialHand;
        [SerializeField] private float handIdleDelay = 3.0f;    // 3s khong tuong tac -> hien tuto
        [SerializeField] private float reactionTime = 1.2f;
        [SerializeField] private float winPanelDelay = 2.0f;
        [SerializeField] private float losePanelDelay = 2.0f;

        private const int DragOrder = 100;
        private L57Item dragging;
        private Vector3 dragOffset;
        private float idleTimer;
        private bool busy;
        private bool lunaStarted;
        private Coroutine handRoutine;
        private WaitForSeconds waitHalf;

        protected override void Awake()
        {
            base.Awake();
            if (cam == null) cam = Camera.main;
            waitHalf = new WaitForSeconds(0.5f);
            for (int i = 0; i < items.Count; i++)
            {
                L57Item it = items[i];
                it.startPos = it.renderer.transform.position;
                it.idleSprite = it.renderer.sprite;
                it.idleOrder = it.renderer.sortingOrder;
                if (it.skinSpine != null)
                {
                    it.renderer.enabled = false;   // mon dang ve trong Spine
                    if (it.skinSpine.Skeleton != null && it.skinSpine.Skeleton.Skin != null) it.idleSkin = it.skinSpine.Skeleton.Skin.Name;
                }
            }
            if (tutorialHand != null)
            {
                handBaseScale = tutorialHand.localScale;
                tutorialHand.gameObject.SetActive(false);
            }
        }

        private Vector3 handBaseScale = Vector3.one;

        private void Start()
        {
            requiredStepsToWin = items.Count;
            RebuildGirlSkin();
            PlayAnim(girlSpine, girlIdleAnim, true);
            PlayAnim(failBgSpine, "Act 1", true);
            if (bgmSource != null) { bgmSource.loop = true; bgmSource.playOnAwake = false; }
            CurrentState = GameState.Playing;
            ShowHand();
        }

        private void Update()
        {
            if (CurrentState != GameState.Playing) return;

            if (Input.GetMouseButtonDown(0)) OnPointerDown();
            else if (dragging != null && Input.GetMouseButton(0)) OnPointerDrag();
            else if (dragging != null && Input.GetMouseButtonUp(0)) OnPointerUp();

            // dang cam vat pham / dang chay anim dung item (busy) -> chua dem; het anim moi bat dau dem
            if (dragging != null || busy) idleTimer = 0f;
            else idleTimer += Time.deltaTime;
            if (dragging == null && !busy && idleTimer > handIdleDelay && handRoutine == null) ShowHand();
        }

        private Vector3 PointerWorld()
        {
            Vector3 p = cam.ScreenToWorldPoint(Input.mousePosition);
            p.z = 0f;
            return p;
        }

        private void OnPointerDown()
        {
            if (!lunaStarted)
            {
                lunaStarted = true;
                Luna.Unity.LifeCycle.GameStarted();
                if (bgmSource != null && bgmSource.clip != null && !bgmSource.isPlaying) bgmSource.Play();
            }
            if (busy) return;
            Vector3 p = PointerWorld();

            // 1. Mo hop/tu
            for (int i = 0; i < containers.Count; i++)
            {
                L57Container c = containers[i];
                if (c.opened || c.tapArea == null) continue;
                Vector3 cp = c.tapArea.position;
                if (Mathf.Abs(p.x - cp.x) <= c.tapSize.x * 0.5f && Mathf.Abs(p.y - cp.y) <= c.tapSize.y * 0.5f)
                {
                    idleTimer = 0f;   // cham dung hop/tu -> reset thoi gian hoi tuto
                    HideHand();
                    StartCoroutine(OpenRoutine(c));
                    return;
                }
            }

            // 2. Nhac mon do
            L57Item best = null;
            int bestOrder = int.MinValue;
            for (int i = 0; i < items.Count; i++)
            {
                L57Item it = items[i];
                if (it.done || !IsUnlocked(it)) continue;
                Sprite spr = it.idleSprite != null ? it.idleSprite : it.dragSprite;
                if (spr == null) continue;
                Transform tr = it.renderer.transform;
                Bounds sb = spr.bounds;
                Vector3 c = tr.TransformPoint(sb.center);
                Vector3 s = tr.lossyScale;
                float ex = Mathf.Abs(sb.extents.x * s.x);
                float ey = Mathf.Abs(sb.extents.y * s.y);
                if (p.x < c.x - ex || p.x > c.x + ex || p.y < c.y - ey || p.y > c.y + ey) continue;
                if (it.idleOrder > bestOrder) { best = it; bestOrder = it.idleOrder; }
            }
            if (best == null) return;

            idleTimer = 0f;   // cham dung vat pham -> reset thoi gian hoi tuto
            HideHand();
            dragging = best;
            Vector3 pos = best.renderer.transform.position;
            dragOffset = new Vector3(pos.x - p.x, pos.y - p.y, 0f);
            if (best.dragSprite != null) best.renderer.sprite = best.dragSprite;
            best.renderer.sortingOrder = DragOrder;
            best.renderer.enabled = true;
            if (best.skinSpine != null && best.skinSpine.Skeleton != null && best.skinSpine.Skeleton.Skin != null)
                best.idleSkin = best.skinSpine.Skeleton.Skin.Name;   // nho skin hien tai de tra ve dung
            SetSkin(best.skinSpine, PairDone(best) ? best.pickSkinAlone : best.pickSkin);
            PlaySfx(sfxTap);
        }

        private void OnPointerDrag()
        {
            Vector3 p = PointerWorld();
            Vector3 pos = dragging.renderer.transform.position;
            dragging.renderer.transform.position = new Vector3(p.x + dragOffset.x, p.y + dragOffset.y, pos.z);
        }

        private void OnPointerUp()
        {
            L57Item it = dragging;
            dragging = null;
            Vector3 pos = it.renderer.transform.position;
            Vector3 t = dropTarget.position;
            float dx = pos.x - t.x;
            float dy = pos.y - t.y;
            if (dx * dx + dy * dy <= dropRadius * dropRadius) StartCoroutine(CorrectRoutine(it));
            else StartCoroutine(ReturnRoutine(it));
        }

        private bool IsUnlocked(L57Item it)
        {
            return it.containerIndex < 0 || it.containerIndex >= containers.Count || containers[it.containerIndex].opened;
        }

        private IEnumerator OpenRoutine(L57Container c)
        {
            busy = true;
            c.opened = true;
            PlaySfx(sfxTap);
            SetSkin(c.spine, c.openSkin);   // hien do vat ben trong (tu)
            float len = PlayAnim(c.spine, c.openAnim, false);
            if (HasAnim(c.spine, c.openLoopAnim)) c.spine.AnimationState.AddAnimation(0, c.openLoopAnim, true, 0f);
            yield return new WaitForSeconds(len > 0.0f ? len : 0.3f);
            busy = false;
            idleTimer = 0f;
        }

        private IEnumerator CorrectRoutine(L57Item it)
        {
            if (it.done) yield break;
            busy = true;
            it.done = true;
            idleTimer = 0f;
            it.renderer.gameObject.SetActive(false);
            PlaySfx(sfxPlace);
            float len = PlayAnim(girlSpine, it.girlAnim, false);
            AddStep();
            bool win = CompletedSteps >= requiredStepsToWin;
            yield return new WaitForSeconds(len > 0.0f ? len : reactionTime);
            // Go lop troi khoi co gai (giong RemoveSkin goc) roi quay lai idle
            if (!string.IsNullOrEmpty(it.removeGirlSkin)) removedGirlSkins.Add(it.removeGirlSkin);
            RebuildGirlSkin();
            if (!win) PlayAnim(girlSpine, girlIdleAnim, true);
            busy = false;
            if (win && CurrentState == GameState.Playing) StartCoroutine(WinRoutine());
        }

        private IEnumerator ReturnRoutine(L57Item it)
        {
            yield return StartCoroutine(MoveRoutine(it.renderer.transform, it.startPos, 0.25f));
            it.renderer.sprite = it.idleSprite;
            it.renderer.sortingOrder = it.idleOrder;
            if (it.skinSpine != null)
            {
                it.renderer.enabled = false;
                // Mon cap da xong -> skin chi con mon nay = pickSkin cua mon cap
                SetSkin(it.skinSpine, PairDone(it) ? items[it.pairIndex].pickSkin : it.idleSkin);
            }
            // Tha sai -> khong hien tuto ngay, dem lai 3s tu luc mon ve cho
            idleTimer = 0f;
        }

        private bool PairDone(L57Item it)
        {
            return it.pairIndex >= 0 && it.pairIndex < items.Count && items[it.pairIndex].done;
        }

        private IEnumerator MoveRoutine(Transform tr, Vector3 target, float duration)
        {
            Vector3 from = tr.position;
            float t = 0f;
            while (t < duration)
            {
                t += Time.deltaTime;
                float k = Mathf.Clamp01(t / duration);
                k = 1f - (1f - k) * (1f - k);
                tr.position = Vector3.Lerp(from, target, k);
                yield return null;
            }
            tr.position = target;
        }

        private IEnumerator WinRoutine()
        {
            CurrentState = GameState.Win;
            HideHand();
            PlayAnim(girlSpine, "Outro", false);
            if (HasAnim(girlSpine, "Outro_Loop")) girlSpine.AnimationState.AddAnimation(0, "Outro_Loop", true, 0f);
            yield return new WaitForSeconds(winPanelDelay);
            PlaySfx(sfxWin);   // sfx chi phat khi popup hien
            ShowWinPanel();
        }

        // ---------- Lose (het gio) ----------
        public override void TriggerTimeoutLose()
        {
            if (CurrentState != GameState.Playing) return;
            CurrentState = GameState.Lose;
            StartCoroutine(LoseRoutine());
        }

        private IEnumerator LoseRoutine()
        {
            HideHand();
            if (dragging != null)
            {
                L57Item it = dragging;
                dragging = null;
                StartCoroutine(ReturnRoutine(it));
            }
            if (bgmSource != null) bgmSource.Stop();
            StartCoroutine(FailFlashRoutine());
            PlayAnim(girlSpine, failAnim, false);
            if (HasAnim(girlSpine, failAnim + "_Loop")) girlSpine.AnimationState.AddAnimation(0, failAnim + "_Loop", true, 0f);
            PlayAnim(failBgSpine, failAnim, false);
            if (HasAnim(failBgSpine, failAnim + "_Loop")) failBgSpine.AnimationState.AddAnimation(0, failAnim + "_Loop", true, 0f);
            yield return new WaitForSeconds(losePanelDelay);
            PlaySfx(sfxLose);  // sfx chi phat khi popup hien
            ShowLosePanel();
        }

        // ---------- Tutorial hand ----------
        private void ShowHand()
        {
            if (tutorialHand == null) return;
            HideHand();
            Vector3 from;
            if (!NextTarget(out from)) return;
            handRoutine = StartCoroutine(HandRoutine(from));
        }

        private void HideHand()
        {
            if (handRoutine != null) { StopCoroutine(handRoutine); handRoutine = null; }
            if (tutorialHand != null)
            {
                tutorialHand.localScale = handBaseScale;
                tutorialHand.gameObject.SetActive(false);
            }
        }

        // Muc tieu ke tiep: neu mon chua mo -> chi vao hop/tu (cham), nguoc lai keo vao co gai.
        private bool NextTarget(out Vector3 from)
        {
            from = Vector3.zero;
            for (int i = 0; i < items.Count; i++)
            {
                L57Item it = items[i];
                if (it.done) continue;
                if (!IsUnlocked(it))
                {
                    L57Container c = containers[it.containerIndex];
                    from = c.tapArea != null ? c.tapArea.position : it.startPos;
                    tapOnly = true;
                    return true;
                }
                from = it.startPos;
                tapOnly = false;
                return true;
            }
            return false;
        }

        private bool tapOnly;

        private IEnumerator HandRoutine(Vector3 from)
        {
            tutorialHand.gameObject.SetActive(true);
            Vector3 baseScale = handBaseScale;
            while (true)
            {
                tutorialHand.position = from;
                if (tapOnly)
                {
                    tutorialHand.localScale = baseScale * 0.85f;
                    yield return new WaitForSeconds(0.4f);
                    tutorialHand.localScale = baseScale;
                    yield return new WaitForSeconds(0.8f);
                }
                else
                {
                    yield return waitHalf;
                    yield return StartCoroutine(MoveRoutine(tutorialHand, dropTarget.position, 1.0f));
                    yield return waitHalf;
                }
            }
        }

        // ---------- Helpers ----------
        private void PlaySfx(AudioClip clip)
        {
            if (sfxSource != null && clip != null) sfxSource.PlayOneShot(clip);
        }

        private static bool HasAnim(SkeletonAnimation sa, string anim)
        {
            return sa != null && !string.IsNullOrEmpty(anim) && sa.AnimationState != null && sa.Skeleton != null && sa.Skeleton.Data.FindAnimation(anim) != null;
        }

        // Tra ve do dai anim (0 neu khong co).
        private static float PlayAnim(SkeletonAnimation sa, string anim, bool loop)
        {
            if (!HasAnim(sa, anim)) return 0f;
            sa.AnimationState.SetAnimation(0, anim, loop);
            return sa.Skeleton.Data.FindAnimation(anim).Duration;
        }

        // Skin co gai = base (all_no) + cac lop troi chua bi go.
        private readonly List<string> removedGirlSkins = new List<string>();
        private Spine.Skin girlMixSkin;

        private void RebuildGirlSkin()
        {
            if (girlSpine == null || girlSpine.Skeleton == null) return;
            Spine.SkeletonData data = girlSpine.Skeleton.Data;
            if (girlMixSkin == null) girlMixSkin = new Spine.Skin("girl_mix");
            girlMixSkin.Clear();
            Spine.Skin baseSkin = data.FindSkin(girlBaseSkin);
            if (baseSkin != null) girlMixSkin.AddSkin(baseSkin);
            for (int i = 0; i < items.Count; i++)
            {
                string s = items[i].removeGirlSkin;
                if (string.IsNullOrEmpty(s) || removedGirlSkins.Contains(s)) continue;
                Spine.Skin layer = data.FindSkin(s);
                if (layer != null) girlMixSkin.AddSkin(layer);
            }
            girlSpine.Skeleton.SetSkin(girlMixSkin);
            girlSpine.Skeleton.SetSlotsToSetupPose();
            girlSpine.AnimationState.Apply(girlSpine.Skeleton);
        }

        private static void SetSkin(SkeletonAnimation sa, string skin)
        {
            if (sa == null || sa.Skeleton == null || string.IsNullOrEmpty(skin)) return;
            if (sa.Skeleton.Data.FindSkin(skin) == null) return;
            sa.Skeleton.SetSkin(skin);
            sa.Skeleton.SetSlotsToSetupPose();
        }
    }
}
