using UnityEngine;

// Scales the 1080x1380 level frame to fit any screen, background fills the rest.
public class L59LevelFitter : MonoBehaviour
{
    [SerializeField] private Vector2 designSize = new Vector2(1080f, 1380f);
    [SerializeField] private float topReserve = 160f;
    [SerializeField] private float maxScale = 1.3f;
    [SerializeField] private RectTransform envelopeBackground;

    private RectTransform rt;
    private RectTransform parentRect;
    private Vector2 lastSize = new Vector2(-1f, -1f);

    private void Awake()
    {
        rt = (RectTransform)transform;
        parentRect = rt.parent as RectTransform;
    }

    private void Start() { Apply(); }

    private void Update()
    {
        if (parentRect != null && parentRect.rect.size != lastSize) Apply();
    }

    public void Apply()
    {
        if (rt == null) Awake();
        if (parentRect == null) return;
        Vector2 size = parentRect.rect.size;
        lastSize = size;

        float s = Mathf.Min(size.x / designSize.x, (size.y - topReserve) / designSize.y);
        s = Mathf.Clamp(s, 0.1f, maxScale);
        rt.sizeDelta = designSize;
        rt.localScale = new Vector3(s, s, 1f);
        rt.anchoredPosition = new Vector2(0f, -topReserve * 0.5f);

        if (envelopeBackground != null)
        {
            float e = Mathf.Max(size.x / designSize.x, size.y / designSize.y);
            envelopeBackground.sizeDelta = designSize;
            envelopeBackground.localScale = new Vector3(e, e, 1f);
        }
    }
}
