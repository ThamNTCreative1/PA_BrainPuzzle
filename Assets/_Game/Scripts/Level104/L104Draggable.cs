using UnityEngine;
using UnityEngine.UI;
using UnityEngine.EventSystems;

[RequireComponent(typeof(CanvasGroup))]
public class L104Draggable : MonoBehaviour, IBeginDragHandler, IDragHandler, IEndDragHandler {
    public string itemName;
    public int itemId;
    public bool Consumed { get; private set; }
    public bool Dragging { get; private set; }
    RectTransform rect; CanvasGroup group; Transform home; Vector2 position, offset; int sibling;
    void Awake() { rect=(RectTransform)transform; group=GetComponent<CanvasGroup>(); }
    void Start() { home=rect.parent; position=rect.anchoredPosition; sibling=rect.GetSiblingIndex(); }
    public void OnBeginDrag(PointerEventData e) {
        var level=Level104Controller.Instance;
        if (Consumed || level==null || !level.CanInteract || level.DraggingItem!=null) return;
        home=rect.parent; position=rect.anchoredPosition; sibling=rect.GetSiblingIndex();
        level.DraggingItem=this; level.HideHint(); Dragging=true;
        rect.SetParent(level.dragLayer,true); rect.SetAsLastSibling(); group.blocksRaycasts=false;
        Vector2 local; RectTransformUtility.ScreenPointToLocalPointInRectangle(level.dragLayer,e.position,e.pressEventCamera,out local);
        offset=(Vector2)rect.localPosition-local;
    }
    public void OnDrag(PointerEventData e) {
        if (!Dragging) return;
        Vector2 local; RectTransformUtility.ScreenPointToLocalPointInRectangle(Level104Controller.Instance.dragLayer,e.position,e.pressEventCamera,out local);
        rect.localPosition=local+offset;
    }
    public void OnEndDrag(PointerEventData e) {
        if (!Dragging) return;
        var level=Level104Controller.Instance;
        L104Receiver receiver=level.FindAt(e.position,e.pressEventCamera,this);
        ReturnHome();
        if (receiver!=null) level.TryReceive(receiver,this);
    }
    public void ReturnHome() {
        if (!Dragging) return;
        rect.SetParent(home,false); rect.SetSiblingIndex(sibling); rect.anchoredPosition=position;
        group.blocksRaycasts=true; Dragging=false;
        if(Level104Controller.Instance!=null) Level104Controller.Instance.DraggingItem=null;
    }
    public void Consume() { Consumed=true; gameObject.SetActive(false); }
}
