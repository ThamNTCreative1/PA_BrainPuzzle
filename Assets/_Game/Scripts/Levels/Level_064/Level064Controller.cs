using System.Collections;
using System.Collections.Generic;
using UnityEngine;
using UnityEngine.UI;
using Spine.Unity;

namespace EscapeBigHead
{
    [System.Serializable]
    public class StackItem
    {
        public string id;
        public SpriteRenderer renderer;   // sprite tinh, keo tha
        public Sprite dragSprite;
        public GameObject stacked;        // *_stacked trong Stack
        public GameObject hideOnPick;     // vd: Spine Dog, an khi nhac len
        [HideInInspector] public Vector3 startPos;
        [HideInInspector] public Sprite idleSprite;
        [HideInInspector] public int idleOrder;
        [HideInInspector] public bool done;
    }

    /// <summary>
    /// Level 64: keo 10 mon do vao co gai, chong theo thu tu keo, co gai leo len dan.
    /// Mot input loop duy nhat, khong cap phat trong Update.
    /// </summary>
    public class Level064Controller : PlayableLevel
    {
        [Header("Scene")]
        [SerializeField] private Camera cam;
        [SerializeField] private List<StackItem> items = new List<StackItem>();
        [SerializeField] private Transform dropTarget;        // Target_Girl
        [SerializeField] private float dropRadius = 1.6f;
        [SerializeField] private Transform[] stackSlots;      // TransformList
        [SerializeField] private Transform girlRoot;          // object co gai di chuyen
        [SerializeField] private Transform[] girlSlots;       // TransformList_GirlPos

        [Header("Spine")]
        [SerializeField] private SkeletonAnimation girlSpine;
        [SerializeField] private SkeletonAnimation brainSpine;
        [SerializeField] private SkeletonAnimation boySpine;

        [Header("Audio")]
        [SerializeField] private AudioSource bgmSource;
        [SerializeField] private AudioSource sfxSource;
        [SerializeField] private AudioSource voiceSource;
        [SerializeField] private AudioClip voiceIntro;
        [SerializeField] private AudioClip sfxTap;
        [SerializeField] private AudioClip sfxPlace;
        [SerializeField] private AudioClip sfxWin;
        [SerializeField] private AudioClip sfxLose;

        [Header("Lose")]
        [SerializeField] private Transform boyRoot;
        [SerializeField] private Vector2 boyLoseOffset = new Vector2(-1.5f, 0.0f);
        [SerializeField] private float loseShakeTime = 0.8f;
        [SerializeField] private float losePanelDelay = 0.8f;

        [Header("UI")]
        [SerializeField] private Text subtitleText;
        [SerializeField] private GameObject subtitleRoot;
        [SerializeField] private string introSubtitle = "Open the door. Why did you reject my confession?";
        [SerializeField] private Transform tutorialHand;
        [SerializeField] private float handIdleDelay = 4.0f;   // giay khong keo dung -> hien tuto
        [SerializeField] private int maxHandShows = 2;          // tuto hien toi da 2 lan
        [SerializeField] private string firstTutorialId = "Dog";
        [SerializeField] private AudioClip sfxDoorKnock;
        [SerializeField] private float knockInterval = 3.0f;
        private int handShows;

        [Header("Dog balloon")]
        [SerializeField] private GameObject dogBalloon;            // bong bong "Sorry, my dog!"
        [SerializeField] private AudioClip voiceSorryDog;
        [SerializeField] private string balloonItemId = "Dog";
        private Coroutine balloonRoutine;
        [SerializeField] private float winPanelDelay = 2.0f;

        private const int DragOrder = 100;
        private StackItem dragging;
        private bool lunaStarted;
        private Vector3 dragOffset;
        private int stackIndex;
        private float idleTimer;
        private Coroutine handRoutine;
        private Coroutine girlMoveRoutine;
        private WaitForSeconds waitHalf;

        protected override void Awake()
        {
            base.Awake();
            if (cam == null) cam = Camera.main;
            waitHalf = new WaitForSeconds(0.5f);
            for (int i = 0; i < items.Count; i++)
            {
                StackItem it = items[i];
                it.startPos = it.renderer.transform.position;
                it.idleSprite = it.renderer.sprite;
                it.idleOrder = it.renderer.sortingOrder;
                if (it.stacked != null) it.stacked.SetActive(false);
                if (it.hideOnPick != null) it.renderer.enabled = false;
            }
            if (subtitleRoot != null) subtitleRoot.SetActive(false);
            if (tutorialHand != null) tutorialHand.gameObject.SetActive(false);
            if (dogBalloon != null) dogBalloon.SetActive(false);
        }

        private void Start()
        {
            requiredStepsToWin = items.Count;
            PlayLoop(girlSpine, "Act 1");
            PlayLoop(brainSpine, "Act 1");
            PlayLoop(boySpine, "Act 1");
            // BGM KHONG phat o Start: trinh duyet chan autoplay -> mat BGM tren Luna. Phat o lan cham dau (StartBgm).
            if (bgmSource != null) { bgmSource.loop = true; bgmSource.playOnAwake = false; }
            CurrentState = GameState.Playing;
            StartCoroutine(IntroRoutine());
            ShowHand();   // tuto dau tien hien ngay khi vao PA
        }

        private IEnumerator IntroRoutine()
        {
            if (voiceSource != null && voiceIntro != null)
            {
                voiceSource.clip = voiceIntro;
                voiceSource.Play();
                if (bgmSource != null) bgmSource.volume = 0.4f;
                ShowSubtitle(introSubtitle);
                yield return new WaitForSeconds(voiceIntro.length);
                yield return waitHalf;
                HideSubtitle();
                if (bgmSource != null) bgmSource.volume = 1.0f;
            }
        }

        private void Update()
        {
            if (CurrentState != GameState.Playing) return;

            if (Input.GetMouseButtonDown(0)) OnPointerDown();
            else if (dragging != null && Input.GetMouseButton(0)) OnPointerDrag();
            else if (dragging != null && Input.GetMouseButtonUp(0)) OnPointerUp();

            // Dem thoi gian tu lan keo dung gan nhat; cham lung tung khong reset.
            idleTimer += Time.deltaTime;
            if (dragging == null && idleTimer > handIdleDelay && handRoutine == null) ShowHand();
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
                StartBgm();
                StartCoroutine(KnockRoutine());
            }
            Vector3 p = PointerWorld();
            StackItem best = null;
            int bestOrder = int.MinValue;
            for (int i = 0; i < items.Count; i++)
            {
                StackItem it = items[i];
                if (it.done) continue;
                if (it.renderer.sprite == null) continue;
                Transform tr = it.renderer.transform;
                Bounds sb = it.renderer.sprite.bounds;
                Vector3 c = tr.TransformPoint(sb.center);
                Vector3 s = tr.lossyScale;
                float ex = Mathf.Abs(sb.extents.x * s.x);
                float ey = Mathf.Abs(sb.extents.y * s.y);
                if (p.x < c.x - ex || p.x > c.x + ex || p.y < c.y - ey || p.y > c.y + ey) continue;
                if (it.renderer.sortingOrder > bestOrder) { best = it; bestOrder = it.renderer.sortingOrder; }
            }
            if (best == null) return;

            HideHand();   // chi an tay khi thuc su cam item
            dragging = best;
            Vector3 pos = best.renderer.transform.position;
            dragOffset = new Vector3(pos.x - p.x, pos.y - p.y, 0f);
            if (best.dragSprite != null) best.renderer.sprite = best.dragSprite;
            best.renderer.sortingOrder = DragOrder;
            if (best.hideOnPick != null) { best.hideOnPick.SetActive(false); best.renderer.enabled = true; }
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
            StackItem it = dragging;
            dragging = null;

            Vector3 pos = it.renderer.transform.position;
            Vector3 t = dropTarget.position;
            float dx = pos.x - t.x;
            float dy = pos.y - t.y;
            if (dx * dx + dy * dy <= dropRadius * dropRadius) ApplyCorrect(it);
            else StartCoroutine(ReturnRoutine(it));
        }

        private void ApplyCorrect(StackItem it)
        {
            it.done = true;
            idleTimer = 0f;   // chi reset khi keo dung
            if (it.id == balloonItemId) ShowDogBalloon();
            else HideDogBalloon();   // mon khac vao: chi tat bong bong, voice van chay
            it.renderer.gameObject.SetActive(false);
            if (it.stacked != null)
            {
                if (stackSlots != null && stackIndex < stackSlots.Length && stackSlots[stackIndex] != null)
                {
                    it.stacked.transform.position = stackSlots[stackIndex].position;
                }
                it.stacked.SetActive(true);
            }
            stackIndex = stackIndex + 1;
            PlaySfx(sfxPlace);

            if (girlRoot != null && girlSlots != null && stackIndex < girlSlots.Length && girlSlots[stackIndex] != null)
            {
                if (girlMoveRoutine != null) StopCoroutine(girlMoveRoutine);
                girlMoveRoutine = StartCoroutine(MoveRoutine(girlRoot, girlSlots[stackIndex].position, 0.35f));
            }

            AddStep();
            if (CompletedSteps >= requiredStepsToWin) StartCoroutine(WinRoutine());
        }

        private IEnumerator ReturnRoutine(StackItem it)
        {
            yield return StartCoroutine(MoveRoutine(it.renderer.transform, it.startPos, 0.25f));
            it.renderer.sprite = it.idleSprite;
            it.renderer.sortingOrder = it.idleOrder;
            if (it.hideOnPick != null) { it.hideOnPick.SetActive(true); it.renderer.enabled = false; }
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
            yield return waitHalf;
            PlayOutro(girlSpine);
            PlayOutro(brainSpine);
            yield return new WaitForSeconds(winPanelDelay);
            PlaySfx(sfxWin);   // sfx chi phat khi popup hien
            ShowWinPanel();
        }

        // ---------- Lose (het gio) ----------
        public override void TriggerTimeoutLose()
        {
            if (CurrentState != GameState.Playing) return;
            CurrentState = GameState.Lose;   // khoa input ngay
            StartCoroutine(LoseRoutine());
        }

        private IEnumerator LoseRoutine()
        {
            HideHand();
            if (dragging != null)
            {
                StackItem it = dragging;
                dragging = null;
                StartCoroutine(ReturnRoutine(it));
            }
            if (bgmSource != null) bgmSource.Stop();
            StartCoroutine(FailFlashRoutine());

            // Boy tien vao phong
            if (boyRoot != null)
            {
                Vector3 bp = boyRoot.position;
                StartCoroutine(MoveRoutine(boyRoot, new Vector3(bp.x + boyLoseOffset.x, bp.y + boyLoseOffset.y, bp.z), 0.6f));
            }

            // Co gai run + camera rung
            Vector3 camPos = cam.transform.position;
            Vector3 girlPos = girlRoot != null ? girlRoot.position : Vector3.zero;
            float t = 0f;
            while (t < loseShakeTime)
            {
                t += Time.deltaTime;
                float k = 1f - t / loseShakeTime;
                float sx = Mathf.Sin(t * 70.0f) * 0.12f * k;
                float sy = Mathf.Cos(t * 55.0f) * 0.08f * k;
                cam.transform.position = new Vector3(camPos.x + sx, camPos.y + sy, camPos.z);
                if (girlRoot != null) girlRoot.position = new Vector3(girlPos.x + Mathf.Sin(t * 90.0f) * 0.06f, girlPos.y, girlPos.z);
                yield return null;
            }
            cam.transform.position = camPos;
            if (girlRoot != null) girlRoot.position = girlPos;

            yield return new WaitForSeconds(losePanelDelay);
            PlaySfx(sfxLose);  // sfx chi phat khi popup hien
            ShowLosePanel();
        }

        // ---------- Bong bong "Sorry, my dog!" ----------
        private void ShowDogBalloon()
        {
            if (voiceSource != null && voiceSorryDog != null) voiceSource.PlayOneShot(voiceSorryDog);
            if (dogBalloon == null) return;
            if (balloonRoutine != null) StopCoroutine(balloonRoutine);
            dogBalloon.SetActive(true);
            balloonRoutine = StartCoroutine(BalloonRoutine(voiceSorryDog != null ? voiceSorryDog.length : 2.0f));
        }

        private void HideDogBalloon()
        {
            if (balloonRoutine != null) { StopCoroutine(balloonRoutine); balloonRoutine = null; }
            if (dogBalloon != null) dogBalloon.SetActive(false);
        }

        private IEnumerator BalloonRoutine(float duration)
        {
            yield return new WaitForSeconds(duration);
            balloonRoutine = null;
            if (dogBalloon != null) dogBalloon.SetActive(false);
        }

        // ---------- Tieng dap cua (lap trong luc choi) ----------
        private IEnumerator KnockRoutine()
        {
            if (sfxDoorKnock == null) yield break;
            WaitForSeconds wait = new WaitForSeconds(knockInterval);
            while (CurrentState == GameState.Playing)
            {
                PlaySfx(sfxDoorKnock);
                yield return wait;
            }
        }

        // ---------- Tutorial hand ----------
        private void ShowHand()
        {
            if (tutorialHand == null) return;
            if (handShows >= maxHandShows) return;   // tuto toi da N lan
            StackItem next = NextItem();
            if (next == null) return;
            handShows = handShows + 1;
            handRoutine = StartCoroutine(HandRoutine(next));
        }

        private void HideHand()
        {
            if (handRoutine != null) { StopCoroutine(handRoutine); handRoutine = null; }
            if (tutorialHand != null) tutorialHand.gameObject.SetActive(false);
        }

        private IEnumerator HandRoutine(StackItem it)
        {
            tutorialHand.gameObject.SetActive(true);
            while (true)
            {
                tutorialHand.position = it.startPos;
                yield return waitHalf;
                yield return StartCoroutine(MoveRoutine(tutorialHand, dropTarget.position, 1.0f));
                yield return waitHalf;
            }
        }

        private StackItem NextItem()
        {
            // Uu tien mon tuto dau (con cho)
            for (int i = 0; i < items.Count; i++) if (!items[i].done && items[i].id == firstTutorialId) return items[i];
            for (int i = 0; i < items.Count; i++) if (!items[i].done) return items[i];
            return null;
        }

        // ---------- Helpers ----------
        private void ShowSubtitle(string text)
        {
            if (subtitleText != null) subtitleText.text = text;
            if (subtitleRoot != null) subtitleRoot.SetActive(true);
        }

        private void HideSubtitle()
        {
            if (subtitleRoot != null) subtitleRoot.SetActive(false);
        }

        private void StartBgm()
        {
            if (bgmSource == null || bgmSource.clip == null || bgmSource.isPlaying) return;
            bgmSource.loop = true;
            bgmSource.Play();
        }

        private void PlaySfx(AudioClip clip)
        {
            if (sfxSource != null && clip != null) sfxSource.PlayOneShot(clip);
        }

        // Spine nem exception neu ten anim khong ton tai -> lam chet coroutine. Luon kiem tra truoc.
        private static bool HasAnim(SkeletonAnimation sa, string anim)
        {
            return sa != null && sa.AnimationState != null && sa.Skeleton != null && sa.Skeleton.Data.FindAnimation(anim) != null;
        }

        private static void PlayLoop(SkeletonAnimation sa, string anim)
        {
            if (!HasAnim(sa, anim)) return;
            sa.AnimationState.SetAnimation(0, anim, true);
        }

        private static void PlayOutro(SkeletonAnimation sa)
        {
            if (!HasAnim(sa, "Outro")) return;
            sa.AnimationState.SetAnimation(0, "Outro", false);
            if (HasAnim(sa, "Outro_Loop")) sa.AnimationState.AddAnimation(0, "Outro_Loop", true, 0f);
        }
    }
}
