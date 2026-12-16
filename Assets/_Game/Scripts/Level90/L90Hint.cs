using UnityEngine;

// Tutorial hand: slides from -> to for drags, pulses on "from" for taps (to == null),
// or swings back and forth between two buttons with a tap on each (ShowSwing).
public class L90Hint : MonoBehaviour {
    public RectTransform hand;
    RectTransform from, to; float started; bool swing;

    public bool IsShowing { get { return from != null && hand != null && hand.gameObject.activeSelf; } }
    void Awake() { if (hand != null) hand.pivot = new Vector2(.08f, .92f); }

    public void Hide() {
        from = null; to = null; swing = false;
        if (hand != null) { hand.localScale = Vector3.one; hand.gameObject.SetActive(false); }
    }

    public void Show(RectTransform a, RectTransform b) {
        Hide(); if (hand == null || a == null) return;
        from = a; to = b; started = Time.time;
        hand.position = Center(a); hand.SetAsLastSibling(); hand.gameObject.SetActive(true);
    }

    // Hand taps a, moves to b, taps b, moves back - looping.
    public void ShowSwing(RectTransform a, RectTransform b) {
        Show(a, b);
        swing = from != null && to != null;
    }

    static Vector3 Center(RectTransform r) { return r.TransformPoint(r.rect.center); }

    void Update() {
        if (from == null) return;
        if (!from.gameObject.activeInHierarchy) { Hide(); return; }
        float time = Time.time - started;
        if (swing) {
            const float tap = 0.5f, move = 0.7f, cycle = 2f * (tap + move);
            float c = time % cycle, k, tapT = -1f;
            if (c < tap) { k = 0f; tapT = c / tap; }
            else if (c < tap + move) k = (c - tap) / move;
            else if (c < tap * 2f + move) { k = 1f; tapT = (c - tap - move) / tap; }
            else k = 1f - (c - tap * 2f - move) / move;
            hand.position = Vector3.Lerp(Center(from), Center(to), Mathf.SmoothStep(0f, 1f, k));
            float s = tapT >= 0f ? 1f - 0.15f * Mathf.Sin(tapT * Mathf.PI) : 1f;
            hand.localScale = new Vector3(s, s, 1);
        } else if (to == null) {
            hand.position = Center(from);
            float s = 1f - 0.15f * Mathf.Abs(Mathf.Sin(time * 4f));
            hand.localScale = new Vector3(s, s, 1);
        } else {
            float t = Mathf.Clamp01((time % 1.95f - .55f) / 1.1f);
            hand.position = Vector3.Lerp(Center(from), Center(to), Mathf.SmoothStep(0, 1, t));
        }
    }
}
