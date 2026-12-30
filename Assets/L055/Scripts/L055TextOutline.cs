using UnityEngine;
using UnityEngine.UI;

// Vien chu thay cho UnityEngine.UI.Outline (Luna khong build duoc mesh effect).
// Tao cac ban sao Text lech vi tri (mau vien) nam phia sau Text goc; tu dong dong bo noi dung.
[RequireComponent(typeof(Text))]
public class L055TextOutline : MonoBehaviour
{
    [SerializeField] private Color outlineColor = new Color(0.196f, 0.196f, 0.196f, 1f);
    [SerializeField] private float distance = 3f;
    [SerializeField] private bool eightDirections = true;

    private Text source;
    private Text[] copies;
    private string lastText;
    private static readonly Vector2[] Dirs8 =
    {
        new Vector2(1f, 0f), new Vector2(-1f, 0f), new Vector2(0f, 1f), new Vector2(0f, -1f),
        new Vector2(1f, 1f), new Vector2(-1f, 1f), new Vector2(1f, -1f), new Vector2(-1f, -1f)
    };

    private void Awake()
    {
        source = GetComponent<Text>();
        int n = eightDirections ? 8 : 4;
        copies = new Text[n];
        RectTransform srcRt = source.rectTransform;
        Transform parent = srcRt.parent;
        int index = srcRt.GetSiblingIndex();

        for (int i = 0; i < n; i++)
        {
            GameObject go = new GameObject(name + "_Outline" + i, typeof(RectTransform));
            RectTransform rt = (RectTransform)go.transform;
            rt.SetParent(parent, false);
            rt.SetSiblingIndex(index);   // nam truoc (phia sau) Text goc
            rt.anchorMin = srcRt.anchorMin;
            rt.anchorMax = srcRt.anchorMax;
            rt.pivot = srcRt.pivot;
            rt.sizeDelta = srcRt.sizeDelta;
            rt.anchoredPosition = srcRt.anchoredPosition + Dirs8[i] * distance;
            rt.localScale = srcRt.localScale;

            Text t = go.AddComponent<Text>();
            t.font = source.font;
            t.fontSize = source.fontSize;
            t.fontStyle = source.fontStyle;
            t.alignment = source.alignment;
            t.horizontalOverflow = source.horizontalOverflow;
            t.verticalOverflow = source.verticalOverflow;
            t.supportRichText = false;
            t.raycastTarget = false;
            t.color = outlineColor;
            copies[i] = t;
        }
        Sync();
    }

    private void OnEnable()
    {
        SetCopiesActive(true);
    }

    private void OnDisable()
    {
        SetCopiesActive(false);
    }

    private void LateUpdate()
    {
        if (source.text != lastText) Sync();
    }

    private void Sync()
    {
        lastText = source.text;
        for (int i = 0; i < copies.Length; i++) copies[i].text = lastText;
    }

    private void SetCopiesActive(bool on)
    {
        if (copies == null) return;
        for (int i = 0; i < copies.Length; i++)
            if (copies[i] != null) copies[i].gameObject.SetActive(on);
    }
}
