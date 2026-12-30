using System.Collections;
using System.Collections.Generic;
using UnityEngine;
using UnityEngine.UI;
using TMPro;
using EscapeBigHead;

public class LunaController : MonoBehaviour
{
    [LunaPlaygroundField("Time Play")] public float TimePlay;
    [LunaPlaygroundField("Count Play")] public int CountPlay;
    [LunaPlaygroundField("BG Color")] public Color BGColor;
    [LunaPlaygroundField("Game BG Color")] public Color GameBGColor;
    [LunaPlaygroundField("Level Text Color")] public Color LevelTextColor;
    [LunaPlaygroundField("Header Text Color")] public Color TitleTextColor;
    [LunaPlaygroundField("Sub BG Color")] public Color SubBGColor;

    [LunaPlaygroundAsset("Logo")] [SerializeField] private Texture2D _logoTexture;

    [SerializeField] private Text time;
    [SerializeField] private RawImage BGImage;
    [SerializeField] private RawImage GameBGImage;
    [SerializeField] private Image progressBar;
    [SerializeField] private Text levelText;
    [SerializeField] private Text titleText;
    [SerializeField] private RawImage subBG;
    [SerializeField] private int _maxCount;
    [SerializeField] private LevelHeaderUI _levelHeaderUI;
    [SerializeField] private Image[] logoImages;
    [SerializeField] private GameObject CTAall;

    [SerializeField] private Transform endCard;
    [SerializeField] private List<Button> CTA;

    [Header("CTA hien khi du step (gan object vao)")]
    [SerializeField] private GameObject ctaObject;

    [SerializeField] private int showCTAStep;

    [Header("CTA Fly-in (Logo bay tu trai, Nut bay tu phai)")]
    [SerializeField] private RectTransform ctaLogo;
    [SerializeField] private RectTransform ctaButton;
    [SerializeField] private Vector2 ctaLogoTarget = new Vector2(0f, 250f);
    [SerializeField] private Vector2 ctaButtonTarget = new Vector2(0f, -300f);
    [SerializeField] private float ctaFlyDuration = 0.6f;
    [SerializeField] private float ctaButtonDelay = 0.15f;
    [SerializeField] private float ctaDelayAfterStep = 0.6f;   // cho anim con ma chay xong roi moi bay CTA

    private int _currentCount;
    private bool _isCountEventTriggered = false;
    private bool _ctaShown = false;
    private Vector2 _logoStart;
    private Vector2 _buttonStart;

    public int ShowCTAStep
    {
        get { return showCTAStep; }
        set
        {
            showCTAStep = value;
            if (LevelHeaderUI.Instance != null)
            {
                LevelHeaderUI.Instance.ShowCTAStep = value;
            }
        }
    }

    void Awake()
    {
        ShowCTAStep = CountPlay;

        if (CTA != null) CTA.ForEach(b => { if (b != null) b.onClick.AddListener(ClickCTA); });

        if (ctaLogo != null) _logoStart = ctaLogo.anchoredPosition;
        if (ctaButton != null) _buttonStart = ctaButton.anchoredPosition;
        if (endCard != null) endCard.gameObject.SetActive(false);
        if (ctaObject != null) ctaObject.SetActive(false);
        if (CTAall != null) CTAall.SetActive(false);

        if (BGImage != null) BGImage.color = BGColor;
        if (GameBGImage != null) GameBGImage.color = GameBGColor;
        if (levelText != null) levelText.color = LevelTextColor;
        if (titleText != null) titleText.color = TitleTextColor;
        if (subBG != null) subBG.color = SubBGColor;

        if (logoImages != null && _logoTexture != null)
        {
            Sprite logoSprite = CreateSprite(_logoTexture);
            foreach (Image img in logoImages)
            {
                if (img != null) img.sprite = logoSprite;
            }
        }
    }

    private Sprite CreateSprite(Texture2D texture)
    {
        if (texture == null) return null;
        return Sprite.Create(texture, new Rect(0, 0, texture.width, texture.height), new Vector2(0.5f, 0.5f));
    }

    void Start()
    {
        ShowCTAStep = CountPlay;

        if (LevelControllerBase.Current != null)
        {
            LevelControllerBase.Current.OnStepUpdated += HandleStepUpdated;
        }

        // The header owns the visible countdown and timeout when present.
        // Running a second coroutine here writes competing values to the same Text.
        if (_levelHeaderUI == null) _levelHeaderUI = FindObjectOfType<LevelHeaderUI>();
        if ((_levelHeaderUI == null || !_levelHeaderUI.isActiveAndEnabled) && TimePlay > 0 && time != null)
        {
            StartCoroutine(CountdownTimerRoutine());
        }
    }

    void OnDestroy()
    {
        if (LevelControllerBase.Current != null)
        {
            LevelControllerBase.Current.OnStepUpdated -= HandleStepUpdated;
        }
    }

    /// <summary>Count Play: du so buoc (con ma da diet) -> bay CTA.</summary>
    private void HandleStepUpdated(int completed, int total)
    {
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

    private IEnumerator CountdownTimerRoutine()
    {
        float count = TimePlay;
        int round = (int)TimePlay;
        if (time != null) time.text = round.ToString();
        while (count > 0)
        {
            if (_ctaShown) yield break;
            if (LevelControllerBase.Current != null &&
                LevelControllerBase.Current.CurrentState != GameState.Playing &&
                LevelControllerBase.Current.CurrentState != GameState.Intro)
            {
                yield break;
            }

            count -= Time.unscaledDeltaTime;
            if (count < round)
            {
                if (time != null) time.text = round.ToString();
                round--;
            }
            yield return null;
        }
        if (time != null) time.text = "0";

        if (LevelControllerBase.Current != null &&
            LevelControllerBase.Current.CurrentState == GameState.Playing)
        {
            LevelControllerBase.Current.TriggerTimeoutLose();
        }
        else
        {
            ShowEndCard();
        }

        Luna.Unity.Playable.InstallFullGame();
        Luna.Unity.LifeCycle.GameEnded();
    }

    public void ShowEndCard()
    {
        ShowCTA();
        Luna.Unity.LifeCycle.GameEnded();
        Luna.Unity.Playable.InstallFullGame();
    }

    public void ClickCTA()
    {
        Luna.Unity.LifeCycle.GameEnded();
        Luna.Unity.Playable.InstallFullGame(); // click cta/ show end event count
    }

    public void EndGame()
    {
        ShowCTA();
        Luna.Unity.LifeCycle.GameEnded(); // end count event
    }

    // ------------------------------------------------------------ CTA fly-in

    private void ShowCTA()
    {
        if (_ctaShown) return;
        _ctaShown = true;

        if (CTAall != null)
        {
            CTAall.SetActive(true);
            CTAall.transform.SetAsLastSibling();
        }
        if (endCard != null)
        {
            endCard.gameObject.SetActive(true);
            endCard.SetAsLastSibling(); // CTA nam tren CTAALL (CTAALL trong suot, chi de bat click)
        }

        StartCoroutine(FlyRoutine(ctaLogo, _logoStart, ctaLogoTarget, 0f));
        StartCoroutine(FlyRoutine(ctaButton, _buttonStart, ctaButtonTarget, ctaButtonDelay));
    }

    private IEnumerator FlyRoutine(RectTransform rt, Vector2 from, Vector2 to, float delay)
    {
        if (rt == null) yield break;
        rt.anchoredPosition = from;

        float d = 0f;
        while (d < delay)
        {
            d += Time.unscaledDeltaTime;
            yield return null;
        }

        float t = 0f;
        while (t < ctaFlyDuration)
        {
            t += Time.unscaledDeltaTime;
            float p = Mathf.Clamp01(t / ctaFlyDuration);
            // EaseOutBack
            float c1 = 1.70158f;
            float c3 = c1 + 1f;
            float e = 1f + c3 * Mathf.Pow(p - 1f, 3f) + c1 * Mathf.Pow(p - 1f, 2f);
            rt.anchoredPosition = Vector2.LerpUnclamped(from, to, e);
            yield return null;
        }
        rt.anchoredPosition = to;

        // Nut CTA nhun nhe de thu hut click
        if (rt == ctaButton) StartCoroutine(PulseRoutine(rt));
    }

    private IEnumerator PulseRoutine(RectTransform rt)
    {
        Vector3 baseScale = rt.localScale;
        float t = 0f;
        while (rt != null && rt.gameObject.activeInHierarchy)
        {
            t += Time.unscaledDeltaTime;
            rt.localScale = baseScale * (1f + 0.06f * Mathf.Sin(t * 6f));
            yield return null;
        }
    }
}
