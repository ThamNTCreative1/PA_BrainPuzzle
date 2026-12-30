using System.Collections;
using Spine.Unity;
using UnityEngine;
using UnityEngine.UI;

// Logic Level 55 (clone tu PA_MakeFriend_V12/L_055), viet lai bang Coroutine cho Luna.
// Luong: 10 mon keo vao hang ma (thu tu tuy y). Ket sat/cua so phai vuot mo truoc moi lay duoc vang/cho.
// Xong 10 mon -> BG Act 2, Girl Outro -> EndCard (CTA).
public class L055Game : MonoBehaviour
{
    [System.Serializable]
    public class ItemStep
    {
        public string id;
        public L055DragItem item;
        public string ghostAnim;
        public AudioClip voice;
        public string line;
        public SkeletonAnimation extraSpine;   // con cho: spine 6.1 dien song song
        public string extraAnim;
        public string extraLoop;
    }

    [System.Serializable]
    public class SwipeStep
    {
        public string id;
        public Transform area;
        public Vector2 areaSize = new Vector2(3f, 3f);
        public bool horizontalAny;              // true: vuot ngang bat ky; false: chi vuot sang phai
        public SkeletonAnimation spine;
        public string anim;
        public string loopAnim;
        public L055DragItem unlockItem;
        [HideInInspector] public bool done;
    }

    [Header("Items")]
    [SerializeField] private ItemStep[] items;
    [SerializeField] private SwipeStep[] swipes;

    [Header("Ghost queue (dau hang truoc)")]
    [SerializeField] private SkeletonAnimation[] ghosts;
    [SerializeField] private Transform target;
    [SerializeField] private Vector2 targetSize = new Vector2(4f, 8f);
    [SerializeField] private float moveDuration = 1f;

    [Header("Outro")]
    [SerializeField] private SkeletonAnimation bg;
    [SerializeField] private SkeletonAnimation girl;
    [SerializeField] private float endCardDelay = 0.5f;

    [Header("UI / Audio")]
    [SerializeField] private AudioSource voiceSource;
    [SerializeField] private AudioSource bgmSource;   // BG_Horror, loop, phat sau lan cham dau
    [SerializeField] private AudioSource sfxSource;   // SFX win/lose (PlayOneShot, khong playOnAwake)
    [SerializeField] private AudioClip winSfx;        // BG_Win
    [SerializeField] private AudioClip loseSfx;       // BG_Lose
    [SerializeField] private GameObject talkBubble;
    [SerializeField] private Text talkText;
    [SerializeField] private GameObject endCard;

    [Header("UIBrain")]
    [SerializeField] private EscapeBigHead.LevelHeaderUI header;
    [SerializeField] private GameObject winPanel;
    [SerializeField] private GameObject losePanel;
    [SerializeField] private Button[] ctaButtons;   // Hint / Next ...

    [Header("Tutorial")]
    [SerializeField] private SpriteRenderer hand;
    [SerializeField] private float idleHintDelay = 4f;
    [SerializeField] private float hintMoveTime = 1f;
    [SerializeField] private float handScale = 1f;

    // API cho LunaController
    public static L055Game Current { get; private set; }
    public event System.Action<int, int> OnStepUpdated;   // (completed, total)
    public int CompletedSteps { get { return doneCount; } }
    public int TotalSteps { get { return items.Length; } }
    public bool IsPlaying { get { return !ended; } }

    private Camera cam;
    private L055DragItem current;
    private bool busy;
    private bool started;
    private bool ended;
    private int ghostIndex;
    private int doneCount;
    private int opening;
    private float idleTimer;
    private bool hintShowing;
    private bool firstHintShown;
    private Coroutine hintCo;
    private WaitForSeconds hintPause;
    private Vector3[] ghostPos;
    private Vector3[] ghostFrom;

    private void Awake()
    {
        Current = this;
        cam = Camera.main;
        ghostPos = new Vector3[ghosts.Length];
        ghostFrom = new Vector3[ghosts.Length];
        hintPause = new WaitForSeconds(0.4f);
        if (hand != null) hand.enabled = false;
        if (talkBubble != null) talkBubble.SetActive(false);
        if (endCard != null) endCard.SetActive(false);
        if (winPanel != null) winPanel.SetActive(false);
        if (losePanel != null) losePanel.SetActive(false);
        for (int i = 0; i < ctaButtons.Length; i++)
            if (ctaButtons[i] != null) ctaButtons[i].onClick.AddListener(OnCtaClick);
        if (header != null) header.OnTimeOutEvent += OnTimeOut;
        for (int i = 0; i < swipes.Length; i++)
            if (swipes[i].unlockItem != null) swipes[i].unlockItem.gameObject.SetActive(false);
    }

    private void Start()
    {
        if (header != null) header.UpdateStepDisplay(0, items.Length, false);
    }

    private void Update()
    {
        if (ended)
        {
            if (endCard != null && endCard.activeSelf && Input.GetMouseButtonDown(0)) OnCtaClick();
            return;
        }

        Vector3 w = cam.ScreenToWorldPoint(Input.mousePosition);
        w.z = 0f;

        if (Input.GetMouseButtonDown(0))
        {
            if (!started)
            {
                started = true;
                if (bgmSource != null && !bgmSource.isPlaying) bgmSource.Play();
                Luna.Unity.LifeCycle.GameStarted();
            }
            OnDown(w);
        }
        else if (Input.GetMouseButton(0))
        {
            if (current != null) current.MoveTo(w);
        }
        else if (Input.GetMouseButtonUp(0))
        {
            OnUp(w);
        }

        UpdateHint();
    }

    private void OnDown(Vector3 w)
    {
        if (!busy)
        {
            for (int i = 0; i < items.Length; i++)
            {
                if (items[i].item.Contains(w))
                {
                    current = items[i].item;
                    current.BeginDrag(w);
                    HideHint();
                    return;
                }
            }
        }
        // Ket sat / cua so: chi can cham la mo.
        for (int i = 0; i < swipes.Length; i++)
        {
            SwipeStep s = swipes[i];
            if (!s.done && InBox(w, s.area.position, s.areaSize))
            {
                s.done = true;
                HideHint();
                StartCoroutine(SwipeRoutine(s));
                return;
            }
        }
    }

    private void OnUp(Vector3 w)
    {
        if (current != null)
        {
            L055DragItem it = current;
            current = null;
            ItemStep step = FindStep(it);
            if (!busy && step != null && InBox(w, target.position, targetSize)) StartCoroutine(DeliverRoutine(step));
            else it.Cancel();
            idleTimer = 0f;
        }
    }

    private IEnumerator SwipeRoutine(SwipeStep s)
    {
        opening++;
        yield return PlayAndWait(s.spine, s.anim);
        s.spine.AnimationState.SetAnimation(0, s.loopAnim, true);
        if (s.unlockItem != null) s.unlockItem.gameObject.SetActive(true);
        opening--;
        idleTimer = 0f;
    }

    // ---------------- Tutorial / Hint tay ----------------
    // Step dau: hien tay ngay. Cac step sau: dung yen idleHintDelay giay -> hien tay.
    private void UpdateHint()
    {
        if (hand == null) return;
        bool canHint = !busy && opening == 0 && current == null;
        if (!canHint)
        {
            if (hintShowing) HideHint();
            idleTimer = 0f;
            return;
        }
        if (hintShowing) return;
        idleTimer += Time.deltaTime;
        if (!firstHintShown || idleTimer >= idleHintDelay) ShowHint();
    }

    private void ShowHint()
    {
        firstHintShown = true;
        idleTimer = 0f;
        for (int i = 0; i < items.Length; i++)
        {
            L055DragItem it = items[i].item;
            if (!it.Consumed && it.gameObject.activeInHierarchy)
            {
                hintShowing = true;
                hintCo = StartCoroutine(HintDragRoutine(it.HintPoint, target.position));
                return;
            }
        }
        for (int i = 0; i < swipes.Length; i++)
        {
            if (!swipes[i].done)
            {
                hintShowing = true;
                hintCo = StartCoroutine(HintTapRoutine(swipes[i].area.position));
                return;
            }
        }
    }

    private void HideHint()
    {
        idleTimer = 0f;
        if (!hintShowing) return;
        hintShowing = false;
        if (hintCo != null) StopCoroutine(hintCo);
        hintCo = null;
        hand.enabled = false;
    }

    private IEnumerator HintDragRoutine(Vector3 from, Vector3 to)
    {
        hand.enabled = true;
        from.z = to.z = hand.transform.position.z;
        while (true)
        {
            hand.transform.position = from;
            yield return ScaleHand(handScale, handScale * 0.85f, 0.2f);
            float t = 0f;
            while (t < hintMoveTime)
            {
                t += Time.deltaTime;
                float k = Mathf.SmoothStep(0f, 1f, t / hintMoveTime);
                hand.transform.position = Vector3.Lerp(from, to, k);
                yield return null;
            }
            yield return ScaleHand(handScale * 0.85f, handScale, 0.2f);
            yield return hintPause;
        }
    }

    private IEnumerator HintTapRoutine(Vector3 at)
    {
        hand.enabled = true;
        at.z = hand.transform.position.z;
        hand.transform.position = at;
        while (true)
        {
            yield return ScaleHand(handScale, handScale * 0.8f, 0.2f);
            yield return ScaleHand(handScale * 0.8f, handScale, 0.2f);
            yield return hintPause;
        }
    }

    private IEnumerator ScaleHand(float a, float b, float dur)
    {
        float t = 0f;
        while (t < dur)
        {
            t += Time.deltaTime;
            float s = Mathf.Lerp(a, b, t / dur);
            hand.transform.localScale = new Vector3(s, s, 1f);
            yield return null;
        }
        hand.transform.localScale = new Vector3(b, b, 1f);
    }

    private IEnumerator DeliverRoutine(ItemStep step)
    {
        busy = true;
        step.item.Consume();
        ShowLine(step);

        SkeletonAnimation ghost = ghosts[Mathf.Min(ghostIndex, ghosts.Length - 1)];
        if (step.extraSpine != null) StartCoroutine(ExtraRoutine(step));
        yield return PlayAndWait(ghost, step.ghostAnim);

        yield return MoveQueue();
        ghostIndex++;
        doneCount++;
        if (header != null) header.UpdateStepDisplay(doneCount, items.Length, true);
        if (OnStepUpdated != null) OnStepUpdated(doneCount, items.Length);
        busy = false;

        if (doneCount >= items.Length)
        {
            if (header != null) header.StopTimer();
            StartCoroutine(OutroRoutine());
        }
    }

    private IEnumerator ExtraRoutine(ItemStep step)
    {
        yield return PlayAndWait(step.extraSpine, step.extraAnim);
        if (!string.IsNullOrEmpty(step.extraLoop)) step.extraSpine.AnimationState.SetAnimation(0, step.extraLoop, true);
    }

    // Moi con ma tien len vi tri cua con dung truoc no (giong MoveToNextPosition reverseIndex).
    private IEnumerator MoveQueue()
    {
        int n = ghosts.Length;
        for (int i = 0; i < n; i++) { ghostPos[i] = ghosts[i].transform.localPosition; ghostFrom[i] = ghostPos[i]; }
        float t = 0f;
        while (t < moveDuration)
        {
            t += Time.deltaTime;
            float k = EaseOutBack(Mathf.Clamp01(t / moveDuration));
            for (int i = 0; i < n; i++)
            {
                int to = i > 0 ? i - 1 : 0;
                ghosts[i].transform.localPosition = Vector3.LerpUnclamped(ghostFrom[i], ghostPos[to], k);
            }
            yield return null;
        }
        for (int i = 0; i < n; i++) ghosts[i].transform.localPosition = ghostPos[i > 0 ? i - 1 : 0];
    }

    private IEnumerator OutroRoutine()
    {
        if (bg != null) bg.AnimationState.SetAnimation(0, "Act 2", true);
        if (girl != null)
        {
            yield return PlayAndWait(girl, "Outro");
            girl.AnimationState.SetAnimation(0, "Outro_Loop", true);
        }
        yield return new WaitForSeconds(endCardDelay);
        ended = true;
        if (talkBubble != null) talkBubble.SetActive(false);
        if (bgmSource != null) bgmSource.Stop();
        PlaySfx(winSfx);
        if (winPanel != null) winPanel.SetActive(true);
        else if (endCard != null) endCard.SetActive(true);
        CallGameEnded();
    }

    // Het gio (header dem nguoc) -> Lose.
    private void OnTimeOut()
    {
        if (ended || doneCount >= items.Length) return;
        ended = true;
        busy = true;
        if (current != null) { current.Cancel(); current = null; }
        if (hand != null) HideHint();
        if (talkBubble != null) talkBubble.SetActive(false);
        if (bgmSource != null) bgmSource.Stop();
        if (voiceSource != null) voiceSource.Stop();
        PlaySfx(loseSfx);
        if (losePanel != null) losePanel.SetActive(true);
        CallGameEnded();
    }

    private void PlaySfx(AudioClip clip)
    {
        if (sfxSource != null && clip != null) sfxSource.PlayOneShot(clip);
    }

    // Moi nut CTA (Win/Lose/Hint/Next/Play Now) deu goi ham nay: end game + click to CTA.
    // Khong boc #if LUNA (theo yeu cau): Luna plugin co san trong project.
    private int lastCtaFrame = -1;

    public void OnCtaClick()
    {
        // Mot nut co the dang ky o nhieu noi (LunaController + UIResultPanel) -> chi xu ly 1 lan/frame.
        if (lastCtaFrame == Time.frameCount) return;
        lastCtaFrame = Time.frameCount;
        CallGameEnded();
        Debug.Log("[L055] CTA -> GameEnded + InstallFullGame");
        Luna.Unity.Playable.InstallFullGame();
    }

    private bool gameEndedSent;

    private void CallGameEnded()
    {
        if (gameEndedSent) return;
        gameEndedSent = true;
        Luna.Unity.LifeCycle.GameEnded();
    }

    private IEnumerator PlayAndWait(SkeletonAnimation sa, string anim)
    {
        Spine.TrackEntry e = sa.AnimationState.SetAnimation(0, anim, false);
        float d = e != null && e.Animation != null ? e.Animation.Duration : 0f;
        if (d > 0f) yield return new WaitForSeconds(d);
    }

    private void ShowLine(ItemStep step)
    {
        if (voiceSource != null && step.voice != null)
        {
            voiceSource.Stop();
            voiceSource.clip = step.voice;
            voiceSource.Play();
        }
        if (talkBubble != null)
        {
            bool has = !string.IsNullOrEmpty(step.line);
            talkBubble.SetActive(has);
            if (has && talkText != null) talkText.text = step.line;
        }
    }

    private ItemStep FindStep(L055DragItem it)
    {
        for (int i = 0; i < items.Length; i++) if (items[i].item == it) return items[i];
        return null;
    }

    private static bool InBox(Vector3 w, Vector3 c, Vector2 size)
    {
        return Mathf.Abs(w.x - c.x) <= size.x * 0.5f && Mathf.Abs(w.y - c.y) <= size.y * 0.5f;
    }

    private static float EaseOutBack(float x)
    {
        const float c1 = 1.70158f;
        const float c3 = c1 + 1f;
        float a = x - 1f;
        return 1f + c3 * a * a * a + c1 * a * a;
    }
}
