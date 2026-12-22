using System.Collections;
using UnityEngine;
using UnityEngine.EventSystems;

// How a drag is resolved, mirroring the L_097 nodes.
public enum L97DragKind {
    Money = 0,  // DragInMultiTargets: any spot that is still open
    DragIn = 1, // DragIn: the item centre must end INSIDE dropArea
    DragOut = 2 // DragOut: the item centre must end OUTSIDE dropArea
}

[RequireComponent(typeof(CanvasGroup))]
public class L97Draggable : MonoBehaviour, IBeginDragHandler, IDragHandler, IEndDragHandler {
    const float ReturnDuration = 0.1f;

    public string itemName;
    public L97DragKind kind;
    public GameObject idleVisual, dragVisual;
    public float dragOffsetY = 100f;
    [Header("DragIn / DragOut only")]
    public RectTransform dropArea;
    [Tooltip("Skin of the man skeleton hidden while this item is dragged.")]
    public string manSkin;

    public bool Done { get; private set; }
    public bool Dragging { get; private set; }
    RectTransform rect; CanvasGroup group; Transform home; Vector2 position; int sibling; bool returning;

    void Awake() { rect = (RectTransform)transform; group = GetComponent<CanvasGroup>(); }

    public void OnBeginDrag(PointerEventData e) {
        var level = Level97Controller.Instance;
        if (Done || Dragging || level == null || !level.CanInteract || level.DraggingItem != null) return;
        home = rect.parent; position = rect.anchoredPosition; sibling = rect.GetSiblingIndex();
        Dragging = true; returning = false;
        level.OnDragStarted(this);
        rect.SetParent(level.dragLayer, true); rect.SetAsLastSibling(); group.blocksRaycasts = false;
        if (idleVisual != null) idleVisual.SetActive(false);
        if (dragVisual != null) dragVisual.SetActive(true);
        Follow(e);
    }

    public void OnDrag(PointerEventData e) { if (Dragging && !returning) Follow(e); }

    void Follow(PointerEventData e) {
        var level = Level97Controller.Instance;
        if (level == null) return;
        Vector2 local;
        RectTransformUtility.ScreenPointToLocalPointInRectangle(level.dragLayer, e.position, e.pressEventCamera, out local);
        rect.localPosition = local + new Vector2(0, dragOffsetY);
    }

    public void OnEndDrag(PointerEventData e) {
        if (!Dragging || returning) return;
        var level = Level97Controller.Instance;
        if (level == null || !level.CanInteract) { ReturnHome(); return; }
        // Like the prefab, the drop is judged at the item (finger + offset), not at the finger.
        Vector2 center = RectTransformUtility.WorldToScreenPoint(e.pressEventCamera, rect.position);
        L97Target hit = null; bool success;
        if (kind == L97DragKind.Money) { hit = level.FindTarget(center, e.pressEventCamera); success = hit != null; }
        else {
            bool active = dropArea != null && dropArea.gameObject.activeInHierarchy;
            bool inside = active && RectTransformUtility.RectangleContainsScreenPoint(dropArea, center, e.pressEventCamera);
            success = active && (kind == L97DragKind.DragIn ? inside : !inside);
        }
        if (!success) { StartCoroutine(ReturnRoutine()); return; }
        Done = true; Release(); gameObject.SetActive(false);
        level.OnItemDropped(this, hit);
    }

    IEnumerator ReturnRoutine() {
        returning = true;
        Vector3 from = rect.position;
        for (float t = 0; t < ReturnDuration; t += Time.deltaTime) {
            rect.position = Vector3.Lerp(from, HomeWorld(), t / ReturnDuration);
            yield return null;
        }
        ReturnHome();
    }

    // The home rect uses centred anchors, so its anchored position is relative to the parent's rect centre.
    Vector3 HomeWorld() {
        var p = (RectTransform)home;
        return p.TransformPoint((Vector3)(p.rect.center + position));
    }

    void Release() {
        rect.SetParent(home, false); rect.SetSiblingIndex(sibling); rect.anchoredPosition = position;
        group.blocksRaycasts = true; Dragging = false; returning = false;
        if (idleVisual != null) idleVisual.SetActive(true);
        if (dragVisual != null) dragVisual.SetActive(false);
        if (Level97Controller.Instance != null) Level97Controller.Instance.DraggingItem = null;
    }

    public void ReturnHome() {
        if (!Dragging) return;
        StopAllCoroutines(); Release();
        if (Level97Controller.Instance != null) Level97Controller.Instance.OnItemReturned(this);
    }
}
