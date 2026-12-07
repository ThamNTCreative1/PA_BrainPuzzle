using UnityEngine;
using UnityEngine.EventSystems;

public class Level111Item : MonoBehaviour, IPointerDownHandler, IPointerUpHandler, IPointerClickHandler, IBeginDragHandler, IDragHandler, IEndDragHandler
{
    [SerializeField] private Level111Gameplay level;
    [SerializeField] private PartyItem kind;
    [SerializeField] private RectTransform dragLayer;
    [SerializeField] private UnityEngine.UI.Image icon;
    [SerializeField] private Sprite dragSprite;
    [SerializeField] private float pickupScale = 1.25f;
    private Sprite restingSprite;
    private Color restingColor;
    private RectTransform rect, home;
    private Vector2 origin, offset;
    private Vector2 restingSize;
    private Vector3 scale;
    private int sibling, pointer;
    private bool pressed, dragging;
    public bool IsPressed { get { return pressed; } }
    private bool Tap { get { return kind == PartyItem.Glasses || kind == PartyItem.Closet; } }
    private bool UseDragSpriteSize { get { return kind == PartyItem.Noodles || kind == PartyItem.Gloves; } }

    public void ResetItem()
    {
        if (pressed) Restore();
        gameObject.SetActive(true);
    }

    public void OnPointerClick(PointerEventData e)
    {
        if (Tap && level.Use(kind)) gameObject.SetActive(false);
    }

    public void OnPointerDown(PointerEventData e)
    {
        if (pressed || !level.CanUse(kind)) return;
        rect = (RectTransform)transform;
        scale = rect.localScale;
        if (!Tap) rect.localScale *= pickupScale;
        pointer = e.pointerId;
        pressed = true;
        level.SetItemHeldByPlayer(kind, true);
        if (!Tap) level.PlayPickupSound();
        if (dragSprite)
        {
            restingSprite = icon.sprite;
            restingColor = icon.color;
            icon.sprite = dragSprite;
            icon.color = Color.white;
            if (UseDragSpriteSize)
            {
                restingSize = rect.sizeDelta;
                rect.sizeDelta = dragSprite.rect.size;
            }
        }
    }

    public void OnPointerUp(PointerEventData e)
    {
        if (pressed && !dragging && pointer == e.pointerId) Restore();
    }

    public void OnBeginDrag(PointerEventData e)
    {
        if (Tap || !pressed || dragging || pointer != e.pointerId || !level.CanUse(kind)) return;
        Vector2 point;
        if (!RectTransformUtility.ScreenPointToLocalPointInRectangle(dragLayer, e.position, e.pressEventCamera, out point)) return;
        home = (RectTransform)rect.parent;
        origin = rect.anchoredPosition;
        sibling = rect.GetSiblingIndex();
        rect.SetParent(dragLayer, true);
        offset = (Vector2)rect.localPosition - point;
        dragging = true;
    }

    public void OnDrag(PointerEventData e)
    {
        Vector2 point;
        if (dragging && pointer == e.pointerId && RectTransformUtility.ScreenPointToLocalPointInRectangle(dragLayer, e.position, e.pressEventCamera, out point))
            rect.localPosition = point + offset;
    }

    public void OnEndDrag(PointerEventData e)
    {
        if (!dragging || pointer != e.pointerId) return;
        bool consumeItem = level.Drop(kind, e.position, e.pressEventCamera);
        if (pressed) Restore();
        if (consumeItem) gameObject.SetActive(false);
    }

    private void Restore()
    {
        pressed = false;
        if (level) level.SetItemHeldByPlayer(kind, false);
        if (dragSprite)
        {
            icon.sprite = restingSprite;
            icon.color = restingColor;
            if (UseDragSpriteSize) rect.sizeDelta = restingSize;
        }
        if (dragging)
        {
            rect.SetParent(home, false);
            rect.SetSiblingIndex(sibling);
            rect.anchoredPosition = origin;
            dragging = false;
        }
        rect.localScale = scale;
    }

    private void OnDisable() { if (pressed) Restore(); }
}
