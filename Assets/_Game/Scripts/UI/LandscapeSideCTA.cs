using UnityEngine;

/// <summary>
/// Man ngang: Logo nam giua khoang trong ben trai, nut PLAY NOW nam giua khoang trong ben phai
/// (cot game 1080 o giua). Man doc: an ca hai.
/// Gan len object chua Logo + ButtonCta (Canvas/CTA).
/// </summary>
[ExecuteAlways]
public class LandscapeSideCTA : MonoBehaviour
{
    [SerializeField] private RectTransform canvasRect;
    [SerializeField] private RectTransform logo;
    [SerializeField] private RectTransform playButton;

    [Tooltip("Chieu rong cot game (don vi canvas)")]
    [SerializeField] private float gameColumnWidth = 1080f;
    [Tooltip("Khoang trong moi ben toi thieu de hien Logo / Play Now")]
    [SerializeField] private float minSideWidth = 220f;
    [Tooltip("Ti le chiem cua phan tu so voi khoang trong ben canh")]
    [Range(0.3f, 1f)] [SerializeField] private float fillRatio = 0.8f;
    [SerializeField] private float logoY = 0f;
    [SerializeField] private float buttonY = 0f;

    [Header("Pulse nut Play Now")]
    [SerializeField] private bool pulse = true;
    [SerializeField] private float pulseAmount = 0.06f;
    [SerializeField] private float pulseSpeed = 6f;

    private float lastWidth = -1f;
    private float lastHeight = -1f;
    private float buttonBaseScale = 1f;

    private void OnEnable()
    {
        if (canvasRect == null)
        {
            var c = GetComponentInParent<Canvas>();
            if (c != null) canvasRect = c.rootCanvas.transform as RectTransform;
        }
        lastWidth = -1f;
        Apply();
    }

    private void Update()
    {
        if (canvasRect == null) return;
        Vector2 size = canvasRect.rect.size;
        if (!Mathf.Approximately(size.x, lastWidth) || !Mathf.Approximately(size.y, lastHeight)) Apply();

        if (pulse && Application.isPlaying && playButton != null && playButton.gameObject.activeSelf)
        {
            float s = buttonBaseScale * (1f + pulseAmount * Mathf.Sin(Time.unscaledTime * pulseSpeed));
            playButton.localScale = new Vector3(s, s, 1f);
        }
    }

    public void Apply()
    {
        if (canvasRect == null) return;
        Vector2 size = canvasRect.rect.size;
        lastWidth = size.x;
        lastHeight = size.y;

        float side = (size.x - gameColumnWidth) * 0.5f;
        bool landscape = side >= minSideWidth;
        float centerX = gameColumnWidth * 0.5f + side * 0.5f;

        Place(logo, -centerX, logoY, side, landscape, false);
        Place(playButton, centerX, buttonY, side, landscape, true);
    }

    private void Place(RectTransform rt, float x, float y, float side, bool show, bool isButton)
    {
        if (rt == null) return;
        if (rt.gameObject.activeSelf != show) rt.gameObject.SetActive(show);
        if (!show) return;

        rt.anchorMin = rt.anchorMax = new Vector2(0.5f, 0.5f);
        rt.anchoredPosition = new Vector2(x, y);

        float w = Mathf.Max(1f, rt.rect.width);
        float scale = Mathf.Min(1f, side * fillRatio / w);
        rt.localScale = new Vector3(scale, scale, 1f);
        if (isButton) buttonBaseScale = scale;
    }
}
