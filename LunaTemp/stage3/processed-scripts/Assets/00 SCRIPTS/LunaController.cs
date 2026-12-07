using System.Collections;
using System.Collections.Generic;
using UnityEngine;
using UnityEngine.UI;

public class LunaController : MonoBehaviour
{
    [LunaPlaygroundField("Time Play")] public float TimePlay;
    [LunaPlaygroundField("Count Play")] public int CountPlay;
    [LunaPlaygroundField("Try Again Limit")] public int TryAgainLimit = 1;
    [SerializeField] private Button tryAgain;
    private int retriesUsed;
    [LunaPlaygroundField("BG Color")] public Color BGColor;
    [LunaPlaygroundField("Game BG Color")] public Color GameBGColor;
    [LunaPlaygroundField("Level Text Color")] public Color LevelTextColor;
    [LunaPlaygroundField("Header Text Color")] public Color TitleTextColor;
    [LunaPlaygroundField("Sub BG Color")] public Color SubBGColor;
    [LunaPlaygroundAsset("Logo")] public Texture2D Logo;
    [LunaPlaygroundField("Logo Scale")] public float LogoScale = 1f;
    [SerializeField] private RawImage[] logoImages = new RawImage[0];

    [SerializeField] private Text time;
    [SerializeField] private Image BGImage;
    [SerializeField] private Image GameBGImage;
    [SerializeField] private Text levelText;
    [SerializeField] private Text titleText;
    [SerializeField] private Image subBG;

    [SerializeField] private Transform endCard;
    [SerializeField] private List<Button> CTA;

    [SerializeField] private int count;
    [SerializeField] private bool complete;
    private void UpdateCount()
    {
        count++;
        if (count - 1 != Mathf.Max(0, CountPlay)) return;
        ShowEndCard();
        ClickCTA();
    }
    void Awake()
    {
        CTA.ForEach(b => b.onClick.AddListener(ClickCTA));
        if (tryAgain) tryAgain.onClick.AddListener(OnTryAgain);
        endCard.gameObject.SetActive(false);

        BGImage.color = BGColor;
        GameBGImage.color = GameBGColor;
        levelText.color = LevelTextColor;
        titleText.color = TitleTextColor;
        subBG.color = SubBGColor;
        ApplyLogo();
    }
    private void ApplyLogo()
    {
        foreach (RawImage image in logoImages)
        {
            if (!image) continue;
            if (Logo) image.texture = Logo;
            Texture texture = image.texture;
            if (!texture) continue;

            Vector2 bounds = image.rectTransform.sizeDelta;
            float fit = Mathf.Min(bounds.x / texture.width, bounds.y / texture.height);
            image.rectTransform.sizeDelta = new Vector2(texture.width, texture.height) * (fit * Mathf.Max(0f, LogoScale));
        }
    }
    void Start()
    {
        GameController.Ins.MovePlayed += UpdateCount;
        GameController.Ins.OnEnd += () => complete = true;
        if (tryAgain) GameController.Ins.OnComplete += CheckRetryLimit;
        StartCoroutine(EndGame());
    }

    private void CheckRetryLimit()
    {
        if (!GameController.Ins.HasWon && retriesUsed >= TryAgainLimit) ShowEndCard();
    }

    private void OnTryAgain()
    {
        if (endCard.gameObject.activeSelf || !GameController.Ins.IsComplete || GameController.Ins.HasWon) return;
        if (retriesUsed >= TryAgainLimit)
        {
            ShowEndCard();
            return;
        }
        retriesUsed++;
        complete = false;
        GameController.Ins.RestartAttempt();
    }

    private IEnumerator EndGame()
    {
        float count = TimePlay;
        int round = (int)TimePlay;
        SetTimeText(round.ToString());
        while (count > 0)
        {
            count -= Time.unscaledDeltaTime;
            if (count < round)
            {
                SetTimeText(round.ToString());
                round--;
            }
            yield return null;
        }
        SetTimeText("0");
        GameController.Ins.Complete(1);
        ShowEndCard();
        Luna.Unity.LifeCycle.GameEnded();
    }
    private void SetTimeText(string text)
    {
        if (complete) return;
        time.text = text;
    }
    public void ShowEndCard()
    {
        endCard.gameObject.SetActive(true);
    }
    private void ClickCTA()
    {
        Luna.Unity.Playable.InstallFullGame();
    }
}
