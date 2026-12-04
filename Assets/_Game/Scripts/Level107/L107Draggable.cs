using UnityEngine;
using UnityEngine.EventSystems;
using Spine.Unity;

[RequireComponent(typeof(CanvasGroup))]
public class L107Draggable : MonoBehaviour, IBeginDragHandler, IDragHandler, IEndDragHandler {
    public string itemName;
    public int itemId = 1;
    [Header("Optional: dumbbell held by the boy")]
    public SkeletonGraphic dragSkeleton;
    public string dragAnimation, idleAnimation;
    public GameObject showWhileDragging;

    public bool Consumed { get; private set; }
    public bool Dragging { get; private set; }
    RectTransform rect; CanvasGroup group; Transform home; Vector2 position, offset; int sibling;

    void Awake() { rect = (RectTransform)transform; group = GetComponent<CanvasGroup>(); }

    public void OnBeginDrag(PointerEventData e) {
        var level = Level107Controller.Instance;
        if (Consumed || level == null || !level.CanInteract || level.DraggingItem != null) return;
        home = rect.parent; position = rect.anchoredPosition; sibling = rect.GetSiblingIndex();
        level.DraggingItem = this; level.HideHint(); Dragging = true;
        rect.SetParent(level.dragLayer, true); rect.SetAsLastSibling(); group.blocksRaycasts = false;
        Vector2 local; RectTransformUtility.ScreenPointToLocalPointInRectangle(level.dragLayer, e.position, e.pressEventCamera, out local);
        offset = (Vector2)rect.localPosition - local;
        if (showWhileDragging != null) showWhileDragging.SetActive(true);
        if (dragSkeleton != null && !string.IsNullOrEmpty(dragAnimation)) Level107Controller.Play(dragSkeleton, dragAnimation, true);
    }

    public void OnDrag(PointerEventData e) {
        if (!Dragging) return;
        Vector2 local; RectTransformUtility.ScreenPointToLocalPointInRectangle(Level107Controller.Instance.dragLayer, e.position, e.pressEventCamera, out local);
        rect.localPosition = local + offset;
    }

    public void OnEndDrag(PointerEventData e) {
        if (!Dragging) return;
        var level = Level107Controller.Instance;
        var receiver = level.FindAt(e.position, e.pressEventCamera, this);
        bool ok = receiver != null;
        ReturnHome(!ok);
        if (ok) level.TryReceive(receiver, this);
    }

    public void ReturnHome(bool restoreIdle = true) {
        if (!Dragging) return;
        rect.SetParent(home, false); rect.SetSiblingIndex(sibling); rect.anchoredPosition = position;
        group.blocksRaycasts = true; Dragging = false;
        if (Level107Controller.Instance != null) Level107Controller.Instance.DraggingItem = null;
        if (restoreIdle) {
            if (showWhileDragging != null) showWhileDragging.SetActive(false);
            if (dragSkeleton != null && !string.IsNullOrEmpty(idleAnimation)) Level107Controller.Play(dragSkeleton, idleAnimation, true);
        }
    }

    public void Consume() { Consumed = true; gameObject.SetActive(false); }
}
