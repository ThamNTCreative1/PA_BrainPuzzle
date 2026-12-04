using UnityEngine;
using UnityEngine.UI;

public class L59EndCard : MonoBehaviour
{
    [SerializeField] private GameObject panel;
    [SerializeField] private Button[] installButtons = new Button[0];
    [SerializeField] private RectTransform pulseTarget;

    private bool shown;

    private void Awake()
    {
        for (int i = 0; i < installButtons.Length; i++)
        {
            if (installButtons[i] != null) installButtons[i].onClick.AddListener(Install);
        }
        if (panel != null) panel.SetActive(false);
    }

    public void Show()
    {
        shown = true;
        if (panel != null) panel.SetActive(true);
    }

    private void Update()
    {
        if (!shown || pulseTarget == null) return;
        float s = 1f + 0.06f * Mathf.Sin(Time.unscaledTime * 6f);
        pulseTarget.localScale = new Vector3(s, s, 1f);
    }

    public void Install()
    {
        L59Luna.InstallFullGame();
    }
}
