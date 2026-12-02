using UnityEngine;
using UnityEngine.EventSystems;

public enum MakeoverItem { Glasses, Makeup, Door, Dress, Trimmer, Salad, Rope, Cake }

public class Level114Item : MonoBehaviour, IPointerClickHandler, IBeginDragHandler, IDragHandler, IEndDragHandler
{
    private const float DragScaleMultiplier = 1.3f;
    [SerializeField] private Level114Gameplay level;
    [SerializeField] private MakeoverItem item;
    [SerializeField] private RectTransform area;
    [SerializeField] private RectTransform parentArea;
    [SerializeField] private RectTransform dragLayer;
    [SerializeField] private GameObject glassesIcon;

    private Vector2 origin;
    private Vector2 dragOrigin;
    private Vector3 originalScale;
    private Vector2 pointerOrigin;
    private int pointer;
    private bool dragging;
    private int sibling;

    public void OnPointerClick(PointerEventData eventData)
    {
        if (item == MakeoverItem.Glasses && !dragging && level.RemoveGlasses())
            gameObject.SetActive(false);
        if (item == MakeoverItem.Door) level.OpenDoor();
    }

    public void OnBeginDrag(PointerEventData eventData)
    {
        if (item == MakeoverItem.Door || dragging || !level.BeginItem(item)) return;
        if (!RectTransformUtility.ScreenPointToLocalPointInRectangle(dragLayer ? dragLayer : parentArea, eventData.position, eventData.pressEventCamera, out pointerOrigin))
        {
            level.CancelItem(item);
            return;
        }
        dragging = true;
        pointer = eventData.pointerId;
        origin = area.anchoredPosition;
        originalScale = area.localScale;
        sibling = area.GetSiblingIndex();
        if (dragLayer) area.SetParent(dragLayer, true);
        dragOrigin = area.anchoredPosition;
        area.localScale *= DragScaleMultiplier;
        area.SetAsLastSibling();
        if (glassesIcon) glassesIcon.SetActive(true);
    }

    public void OnDrag(PointerEventData eventData)
    {
        if (!dragging || pointer != eventData.pointerId) return;
        Vector2 point;
        if (RectTransformUtility.ScreenPointToLocalPointInRectangle(dragLayer ? dragLayer : parentArea, eventData.position, eventData.pressEventCamera, out point))
            area.anchoredPosition = dragOrigin + point - pointerOrigin;
    }

    public void OnEndDrag(PointerEventData eventData)
    {
        if (!dragging || pointer != eventData.pointerId) return;
        bool accepted = level.Drop(item, eventData.position, eventData.pressPosition, eventData.pressEventCamera);
        Restore();
        if (accepted) gameObject.SetActive(false);
    }

    private void Restore()
    {
        dragging = false;
        if (dragLayer) area.SetParent(parentArea, false);
        area.anchoredPosition = origin;
        area.localScale = originalScale;
        area.SetSiblingIndex(sibling);
        if (glassesIcon) glassesIcon.SetActive(false);
    }

    private void OnDisable()
    {
        if (!dragging) return;
        Restore();
        level.CancelItem(item);
    }
}
