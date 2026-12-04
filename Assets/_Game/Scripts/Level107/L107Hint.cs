using UnityEngine;

public class L107Hint : MonoBehaviour {
    public RectTransform hand, floorAnchor, dumbbellAnchor;
    public Level107Controller level;
    // Same order as the original hintGuideData.
    readonly string[] order = { "Bike", "Floor", "FloorDrop", "Window", "Pic", "Mirror", "PC", "Mat", "DumbbellFloor", "Shoes", "Bed", "Controller", "Boy", "Door" };
    RectTransform from, to; float started;

    public bool IsShowing { get { return from != null && hand != null && hand.gameObject.activeSelf; } }
    void Awake() { if (hand != null) hand.pivot = new Vector2(.08f, .92f); }

    public void Hide() { from = null; to = null; if (hand != null) hand.gameObject.SetActive(false); }

    public void ShowNext() {
        Hide(); if (hand == null || level == null || !level.CanInteract) return;
        for (int n = 0; n < order.Length; n++) for (int r = 0; r < level.receivers.Length; r++) {
            var receiver = level.receivers[r]; if (receiver.elementName != order[n]) continue;
            for (int i = level.items.Length - 1; i >= 0; i--) if (receiver.CanReceive(level.items[i], level)) {
                from = (RectTransform)level.items[i].transform; to = (RectTransform)receiver.transform;
                if (receiver.elementName == "Floor" && floorAnchor != null) to = floorAnchor;
                if (receiver.elementName == "FloorDrop" && dumbbellAnchor != null) to = dumbbellAnchor;
                started = Time.time; hand.position = from.TransformPoint(from.rect.center); hand.gameObject.SetActive(true); return;
            }
        }
    }

    void Update() {
        if (from == null || to == null) return;
        if (!from.gameObject.activeInHierarchy || !level.CanInteract) { Hide(); return; }
        float t = Mathf.Clamp01(((Time.time - started) % 1.95f - .55f) / 1.1f);
        hand.position = Vector3.Lerp(from.TransformPoint(from.rect.center), to.TransformPoint(to.rect.center), Mathf.SmoothStep(0, 1, t));
    }
}
