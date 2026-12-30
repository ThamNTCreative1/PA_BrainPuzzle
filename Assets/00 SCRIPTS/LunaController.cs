using System.Collections;
using System.Collections.Generic;
using UnityEngine;
using UnityEngine.UI;

// Field Luna + đồng hồ + luồng kết thúc / mở store (một nơi duy nhất cho cả playable).
// Thắng, thua (hết giờ) đều đi qua EndGame(): GameEnded() đúng 1 lần.
// AppLovin bật: chờ lần nhấn MỚI sau khi kết thúc mới InstallFullGame(); đồng hồ chỉ chạy sau lần chạm đầu.
// AppLovin tắt: InstallFullGame() ngay sau GameEnded().
public class LunaController : MonoBehaviour
{
    public static LunaController Ins;

    [LunaPlaygroundField("Countdown (seconds)", 1, "01 Gameplay")] public float TimePlay;
    // Đủ số lần nhấn vào item (kéo thả: tính lúc vừa nhấn, không đợi thả) -> cả màn hình thành CTA (chạm -> store) và kết thúc lượt; <= 0: chơi hết level
    [LunaPlaygroundField("CTA After Clicks", 2, "01 Gameplay", false, "So lan nhan vao item truoc khi ca man hinh thanh CTA (0 = choi het level)")] public int CountPlay = 1;
    [LunaPlaygroundField("Drag Time To Count (seconds)", 3, "01 Gameplay", false, "Item keo tha: nhac len giu keo du so giay nay moi tinh 1 click")] public float DragCountTime = 0.5f;
    [LunaPlaygroundField("AppLovin", 1, "02 Store")] public bool AppLovin = true;
    // Người chơi không thao tác quá số giây này -> tay hướng dẫn chỉ bước tiếp theo (không trừ lượt Hint); 0 = tắt
    [LunaPlaygroundField("Idle Hint Delay (seconds)", 1, "03 Tutorial", false, "Khong tuong tac qua so giay nay thi hien tay huong dan buoc tiep theo (0 = tat)")] public float IdleHintDelay = 2f;
    // Chữ trên Header; để trống = giữ chữ đang có trong scene
    [LunaPlaygroundField("Level Text", 1, "04 UI", false, "Chu dong Level tren cung (vd: Level 2). De trong = giu nguyen")] public string LevelTextValue = "";
    [LunaPlaygroundField("Header Text", 2, "04 UI", false, "Chu tieu de duoi dong Level. De trong = giu nguyen")] public string TitleTextValue = "";
    [LunaPlaygroundField("BG Color", 3, "04 UI")] public Color BGColor;
    [LunaPlaygroundField("Game BG Color", 4, "04 UI")] public Color GameBGColor;
    [LunaPlaygroundField("Level Text Color", 5, "04 UI")] public Color LevelTextColor;
    [LunaPlaygroundField("Header Text Color", 6, "04 UI")] public Color TitleTextColor;
    [LunaPlaygroundField("Sub BG Color", 7, "04 UI")] public Color SubBGColor;

    [SerializeField] private Text time;
    [SerializeField] private Image BGImage;
    [SerializeField] private Image GameBGImage;
    [SerializeField] private Text levelText;
    [SerializeField] private Text titleText;
    [SerializeField] private Image subBG;

    [SerializeField] private Transform endCard;
    [SerializeField] private List<Button> CTA;

    [SerializeField] private int count;
    private Coroutine timer;

    private bool ended;
    private bool storeRequested;
    private bool interacted;
    private bool paused;
    private int endFrame;

    // Mọi nút/đường mở store đều gọi qua đây (chống gọi lặp, tôn trọng AppLovin sau kết thúc)
    public static void RequestStore()
    {
        if (Ins) Ins.ClickCTA();
        else Luna.Unity.Playable.InstallFullGame();
    }

    private void UpdateCount()
    {
        count++;
        if (CountPlay <= 0 || count < CountPlay || ended) return;
        ShowEndCard();
        LevelGameBase.Current.Freeze(); // chạm sau đó không lọt xuống món đồ bên dưới
        EndGame();
    }

    void Awake()
    {
        Ins = this;
        CTA.ForEach(b => { if (b) b.onClick.AddListener(ClickCTA); });
        endCard.gameObject.SetActive(false);

        BGImage.color = BGColor;
        GameBGImage.color = GameBGColor;
        if (!string.IsNullOrEmpty(LevelTextValue)) levelText.text = LevelTextValue;
        if (!string.IsNullOrEmpty(TitleTextValue)) titleText.text = TitleTextValue;
        levelText.color = LevelTextColor;
        titleText.color = TitleTextColor;
        subBG.color = SubBGColor;
    }

    void OnEnable()
    {
        Luna.Unity.LifeCycle.OnPause += OnPause;
        Luna.Unity.LifeCycle.OnResume += OnResume;
    }

    void OnDisable()
    {
        Luna.Unity.LifeCycle.OnPause -= OnPause;
        Luna.Unity.LifeCycle.OnResume -= OnResume;
    }

    void OnDestroy()
    {
        if (Ins == this) Ins = null;
    }

    private void OnPause() { paused = true; }
    private void OnResume() { paused = false; }

    void Start()
    {
        LevelGameBase.Current.OnItemClick += UpdateCount;
        var drive = LevelGameBase.Current as DriveGameController;
        if (drive)
        {
            drive.IdleHintDelay = IdleHintDelay;
            drive.DragCountTime = DragCountTime;
        }
        LevelGameBase.Current.OnGameEnd += EndGame;
        timer = StartCoroutine(Countdown());
    }

    // Sau khi kết thúc với AppLovin: lần nhấn mới (không phải thao tác đang giữ từ trước) -> mở store 1 lần
    void Update()
    {
        bool down = Input.GetMouseButtonDown(0);
        if (!ended)
        {
            if (down) interacted = true;
            return;
        }
        if (!AppLovin || storeRequested || paused || !down || Time.frameCount == endFrame) return;
        if (!interacted) { interacted = true; return; } // kết thúc trước mọi thao tác: chạm đầu không mở store
        RequestStoreOnce();
    }

    private IEnumerator Countdown()
    {
        float remain = Mathf.Max(0f, TimePlay);
        int shown = Mathf.CeilToInt(remain);
        time.text = shown.ToString();
        // AppLovin: chưa tính giờ khi người chơi chưa chạm
        while (AppLovin && !interacted) yield return null;
        while (remain > 0f)
        {
            if (!paused) remain = Mathf.Max(0f, remain - Time.unscaledDeltaTime);
            int s = Mathf.CeilToInt(remain);
            if (s != shown)
            {
                shown = s;
                time.text = shown.ToString();
            }
            if (remain <= 0f) break;
            yield return null;
        }
        time.text = "0";
        timer = null;
        ShowEndCard();
        LevelGameBase.Current.TimeUp(); // -> OnGameEnd -> EndGame() ngay trong frame này
        EndGame();
    }

    // Điểm kết thúc chung (thắng / hết giờ)
    public void EndGame()
    {
        if (ended) return;
        ended = true;
        endFrame = Time.frameCount;
        if (timer != null) StopCoroutine(timer);
        timer = null;
        // Thao tác đang diễn ra lúc kết thúc (vd thả món đồ cuối) đã tính là tương tác
        if (Input.GetMouseButton(0) || Input.GetMouseButtonDown(0) || Input.GetMouseButtonUp(0)) interacted = true;
        Luna.Unity.LifeCycle.GameEnded();
        if (!AppLovin) RequestStoreOnce();
    }

    public void ShowEndCard()
    {
        endCard.gameObject.SetActive(true);
    }

    // Nút CTA: trước khi kết thúc = người chơi chủ động bấm tải; sau khi kết thúc thì Update xử lý (AppLovin) hoặc đã gọi rồi
    private void ClickCTA()
    {
        if (ended) return;
        RequestStoreOnce();
    }

    private void RequestStoreOnce()
    {
        if (storeRequested) return;
        storeRequested = true;
        Luna.Unity.Playable.InstallFullGame();
    }
}
