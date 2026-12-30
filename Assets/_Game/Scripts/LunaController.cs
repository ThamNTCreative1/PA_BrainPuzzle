using System.Collections;
using System.Collections.Generic;
using UnityEngine;
using UnityEngine.UI;
using EscapeBigHead;

// LunaController (port tu BEQ_V39) cho BM_V30 / Level 55.
// - Playground field: thoi gian choi, so step hien CTA, mau sac UI, logo.
// - Gio do LevelHeaderUI dem; het gio -> L055Game xu ly Lose (khong xu ly trung o day).
// - Step lay tu L055Game.OnStepUpdated (thay PlayableLevel cua project goc).
public class LunaController : MonoBehaviour
{
    [LunaPlaygroundField("Time Play")] public float TimePlay = 120f;
    [LunaPlaygroundField("Count Play")] public int CountPlay;
    [LunaPlaygroundField("BG Color")] public Color BGColor = Color.white;
    [LunaPlaygroundField("Game BG Color")] public Color GameBGColor = Color.white;
    [LunaPlaygroundField("Level Text Color")] public Color LevelTextColor = new Color(0.196f, 0.196f, 0.196f, 1f);
    [LunaPlaygroundField("Header Text Color")] public Color TitleTextColor = new Color(0.196f, 0.196f, 0.196f, 1f);
    [LunaPlaygroundField("Sub BG Color")] public Color SubBGColor = new Color(0f, 0f, 0f, 0.55f);

    [LunaPlaygroundAsset("Logo")] [SerializeField] private Texture2D _logoTexture;

    [SerializeField] private Text time;
    [SerializeField] private Graphic BGImage;          // RawImage hoac Image deu duoc
    [SerializeField] private Graphic GameBGImage;
    [SerializeField] private Image progressBar;
    [SerializeField] private Text levelText;
    [SerializeField] private Text titleText;
    [SerializeField] private Graphic subBG;
    [SerializeField] private int _maxCount;
    [SerializeField] private LevelHeaderUI _levelHeaderUI;
    [SerializeField] private Image[] logoImages;

    [Header("BG phu (header/footer/2 ben) cung nhan BG Color")]
    [SerializeField] private Graphic[] extraBGGraphics;
    [SerializeField] private SpriteRenderer[] extraBGSprites;
    [SerializeField] private bool applyBGToCamera = true;

    [SerializeField] private Transform endCard;
    [SerializeField] private List<Button> CTA;

    [Header("CTA hien khi du step (gan object vao)")]
    [SerializeField] private GameObject ctaObject;

    [SerializeField] private int showCTAStep;

    private int _currentCount;
    private bool _isCountEventTriggered;
    private bool _subscribed;

    public int ShowCTAStep
    {
        get { return showCTAStep; }
        set
        {
            showCTAStep = value;
            if (LevelHeaderUI.Instance != null) LevelHeaderUI.Instance.ShowCTAStep = value;
        }
    }

    private void Awake()
    {
        ShowCTAStep = CountPlay;

        if (CTA != null)
        {
            for (int i = 0; i < CTA.Count; i++)
                if (CTA[i] != null) CTA[i].onClick.AddListener(ClickCTA);
        }
        if (endCard != null) endCard.gameObject.SetActive(false);
        if (ctaObject != null) ctaObject.SetActive(false);
        ApplyColors();
    }

    // Ap mau tu Playground. Goi o Awake va Start (de chac chan sau khi Luna gan gia tri Playground).
    public void ApplyColors()
    {
        if (BGImage != null) BGImage.color = BGColor;
        if (extraBGGraphics != null)
            for (int i = 0; i < extraBGGraphics.Length; i++)
                if (extraBGGraphics[i] != null) extraBGGraphics[i].color = BGColor;
        if (extraBGSprites != null)
            for (int i = 0; i < extraBGSprites.Length; i++)
                if (extraBGSprites[i] != null) extraBGSprites[i].color = BGColor;
        if (applyBGToCamera && Camera.main != null) Camera.main.backgroundColor = BGColor;

        if (GameBGImage != null) GameBGImage.color = GameBGColor;
        if (levelText != null) levelText.color = LevelTextColor;
        if (titleText != null) titleText.color = TitleTextColor;
        if (subBG != null) subBG.color = SubBGColor;

        if (logoImages != null && _logoTexture != null)
        {
            Sprite logoSprite = CreateSprite(_logoTexture);
            for (int i = 0; i < logoImages.Length; i++)
                if (logoImages[i] != null) logoImages[i].sprite = logoSprite;
        }
    }

    private Sprite CreateSprite(Texture2D texture)
    {
        if (texture == null) return null;
        return Sprite.Create(texture, new Rect(0, 0, texture.width, texture.height), new Vector2(0.5f, 0.5f));
    }

    private void Start()
    {
        ShowCTAStep = CountPlay;
        ApplyColors();

        LevelHeaderUI header = _levelHeaderUI != null ? _levelHeaderUI : LevelHeaderUI.Instance;
        if (progressBar == null && header != null) progressBar = header.ProgressFill;

        if (TimePlay > 0)
        {
            if (header != null)
            {
                // Chi 1 bo dem gio: header dem + hien thi; het gio L055Game tu bat Lose.
                header.SetDuration(TimePlay);
            }
            else if (time != null)
            {
                StartCoroutine(CountdownTimerRoutine());
            }
        }
        TrySubscribe();
    }

    private void Update()
    {
        if (!_subscribed) TrySubscribe();
    }

    private void TrySubscribe()
    {
        L055Game game = L055Game.Current;
        if (game == null) return;
        game.OnStepUpdated += HandleStepUpdated;
        _subscribed = true;
        HandleStepUpdated(game.CompletedSteps, game.TotalSteps);
    }

    private void OnDestroy()
    {
        if (_subscribed && L055Game.Current != null) L055Game.Current.OnStepUpdated -= HandleStepUpdated;
    }

    // CountPlay = so step choi xong thi bat ctaObject (0 = tat).
    private void HandleStepUpdated(int completed, int total)
    {
        _currentCount = completed;
        if (_isCountEventTriggered || CountPlay <= 0) return;
        if (completed >= CountPlay)
        {
            _isCountEventTriggered = true;
            StartCoroutine(CountEvent());
        }
    }

    public IEnumerator CountEvent()
    {
        // Du step -> chi bat CTA object (khong goi InstallFullGame / GameEnded)
        if (ctaObject != null) ctaObject.SetActive(true);
        yield return null;
    }

    // Du phong khi khong co LevelHeaderUI.
    private IEnumerator CountdownTimerRoutine()
    {
        float count = TimePlay;
        int round = (int)TimePlay;
        if (time != null) time.text = round.ToString();
        while (count > 0f)
        {
            if (L055Game.Current != null && !L055Game.Current.IsPlaying) yield break;
            count -= Time.unscaledDeltaTime;
            if (count < round)
            {
                if (time != null) time.text = round.ToString();
                round--;
            }
            yield return null;
        }
        if (time != null) time.text = "0";
        EndGame();
    }

    public void ShowEndCard()
    {
        if (endCard != null) endCard.gameObject.SetActive(true);
        Luna.Unity.LifeCycle.GameEnded();
        Luna.Unity.Playable.InstallFullGame();
    }

    public void ClickCTA()
    {
        if (L055Game.Current != null) { L055Game.Current.OnCtaClick(); return; }
        Luna.Unity.LifeCycle.GameEnded();
        Luna.Unity.Playable.InstallFullGame();
    }

    public void EndGame()
    {
        if (endCard != null) endCard.gameObject.SetActive(true);
        Luna.Unity.LifeCycle.GameEnded();
    }
}
