using System.Collections;
using UnityEngine;

public class L59HintHand : MonoBehaviour
{
    [SerializeField] private RectTransform hand;
    [SerializeField] private float moveDuration = 1f;
    [SerializeField] private float pause = 0.35f;

    public bool IsShowing { get; private set; }

    private RectTransform from;
    private RectTransform to;
    private Coroutine loop;

    private void Awake()
    {
        if (hand != null) hand.gameObject.SetActive(false);
    }

    public void ShowDrag(RectTransform a, RectTransform b)
    {
        Hide();
        from = a;
        to = b;
        Begin();
    }

    public void ShowTap(RectTransform a)
    {
        Hide();
        from = a;
        to = null;
        Begin();
    }

    private void Begin()
    {
        if (hand == null || from == null) return;
        IsShowing = true;
        hand.gameObject.SetActive(true);
        loop = StartCoroutine(to != null ? DragLoop() : TapLoop());
    }

    public void Hide()
    {
        if (loop != null) StopCoroutine(loop);
        loop = null;
        IsShowing = false;
        if (hand != null)
        {
            hand.localScale = Vector3.one;
            hand.gameObject.SetActive(false);
        }
    }

    private bool TargetsValid()
    {
        return from != null && from.gameObject.activeInHierarchy && (to == null || to.gameObject.activeInHierarchy);
    }

    private IEnumerator DragLoop()
    {
        WaitForSeconds wait = new WaitForSeconds(pause);
        while (TargetsValid())
        {
            hand.position = from.position;
            yield return wait;
            float t = 0f;
            while (t < moveDuration && TargetsValid())
            {
                t += Time.deltaTime;
                hand.position = Vector3.Lerp(from.position, to.position, Mathf.SmoothStep(0f, 1f, t / moveDuration));
                yield return null;
            }
            yield return wait;
        }
        loop = null;
        Hide();
    }

    private IEnumerator TapLoop()
    {
        while (TargetsValid())
        {
            hand.position = from.position;
            float s = 1f - 0.15f * Mathf.Abs(Mathf.Sin(Time.time * 4f));
            hand.localScale = new Vector3(s, s, 1f);
            yield return null;
        }
        loop = null;
        Hide();
    }
}
