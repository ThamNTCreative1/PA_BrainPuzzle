using UnityEngine;
using UnityEngine.EventSystems;

// Drag an item onto its target; shows the "drag" sprite while held and floats above the finger.
[RequireComponent(typeof(CanvasGroup))]
public class L90Draggable : MonoBehaviour, IBeginDragHandler, IDragHandler, IEndDragHandler {
    public string itemName;
    public RectTransform target;
    public GameObject idleVisual, dragVisual;
    public float dragOffsetY = 100f;
    public bool unlocked;

    public bool Done { get; private set; }
    public bool Dragging { get; private set; }
    RectTransform rect; CanvasGroup group; Transform home; Vector2 position; int sibling;

    void Awake() { rect = (RectTransform)transform; group = GetComponent<CanvasGroup>(); }

    public void OnBeginDrag(PointerEventData e) {
        var level = Level90Controller.Instance;
        if (Done || level == null || !level.CanInteract || level.DraggingItem != null) return;
        home = rect.parent; position = rect.anchoredPosition; sibling = rect.GetSiblingIndex();
        level.OnDragStarted(this); Dragging = true;
        rect.SetParent(level.dragLayer, true); rect.SetAsLastSibling(); group.blocksRaycasts = false;
        if (idleVisual != null) idleVisual.SetActive(false);
        if (dragVisual != null) dragVisual.SetActive(true);
        Follow(e);
    }

    public void OnDrag(PointerEventData e) { if (Dragging) Follow(e); }

    void Follow(PointerEventData e) {
        Vector2 local;
        RectTransformUtility.ScreenPointToLocalPointInRectangle(Level90Controller.Instance.dragLayer, e.position, e.pressEventCamera, out local);
        rect.localPosition = local + new Vector2(0, dragOffsetY);
    }

    public void OnEndDrag(PointerEventData e) {
        if (!Dragging) return;
        bool ok = false;
        if (unlocked && target != null && target.gameObject.activeInHierarchy) {
            Vector2 center = RectTransformUtility.WorldToScreenPoint(e.pressEventCamera, rect.position);
            ok = RectTransformUtility.RectangleContainsScreenPoint(target, e.position, e.pressEventCamera)
              || RectTransformUtility.RectangleContainsScreenPoint(target, center, e.pressEventCamera);
        }
        ReturnHome();
        if (ok) { Done = true; gameObject.SetActive(false); Level90Controller.Instance.OnItemDropped(this); }
    }

    public void ReturnHome() {
        if (!Dragging) return;
        rect.SetParent(home, false); rect.SetSiblingIndex(sibling); rect.anchoredPosition = position;
        group.blocksRaycasts = true; Dragging = false;
        if (idleVisual != null) idleVisual.SetActive(true);
        if (dragVisual != null) dragVisual.SetActive(false);
        if (Level90Controller.Instance != null) Level90Controller.Instance.DraggingItem = null;
    }
}
