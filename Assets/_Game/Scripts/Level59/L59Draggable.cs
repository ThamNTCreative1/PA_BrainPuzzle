using System;
using System.Collections;
using UnityEngine;
using UnityEngine.EventSystems;

[RequireComponent(typeof(CanvasGroup))]
public class L59Draggable : MonoBehaviour, IBeginDragHandler, IDragHandler, IEndDragHandler
{
    public static RectTransform DragLayer;
    public static bool InputLocked;

    [SerializeField] private L59Item item;
    [SerializeField] private GameObject idleVisual;   // e.g. item hanging on the wall
    [SerializeField] private GameObject dragVisual;   // e.g. item held in hand (optional)
    [SerializeField] private float returnDuration = 0.25f;

    public L59Item Item { get { return item; } }
    public bool IsDone { get; private set; }
    public bool IsDragging { get; private set; }
    public RectTransform Rect { get { return rect; } }

    public event Action<L59Draggable> DragBegan;

    private RectTransform rect;
    private CanvasGroup group;
    private Transform homeParent;
    private int homeSibling;
    private Vector2 homePos;
    private bool hasHome;
    private Vector2 grabOffset;
    private Coroutine returnRoutine;

    private void Awake()
    {
        rect = (RectTransform)transform;
        group = GetComponent<CanvasGroup>();
    }

    private void Start()
    {
        CaptureHome();
    }

    private void CaptureHome()
    {
        if (hasHome) return;
        hasHome = true;
        homeParent = rect.parent;
        homeSibling = rect.GetSiblingIndex();
        homePos = rect.anchoredPosition;
    }

    public void OnBeginDrag(PointerEventData e)
    {
        if (IsDone || InputLocked || DragLayer == null) return;
        CaptureHome();

        if (returnRoutine != null)
        {
            StopCoroutine(returnRoutine);
            returnRoutine = null;
        }

        IsDragging = true;
        rect.SetParent(DragLayer, true);
        rect.SetAsLastSibling();

        Vector2 local;
        if (RectTransformUtility.ScreenPointToLocalPointInRectangle(DragLayer, e.position, e.pressEventCamera, out local))
        {
            grabOffset = (Vector2)rect.localPosition - local;
        }

        group.blocksRaycasts = false;
        SetDragVisual(true);
        if (DragBegan != null) DragBegan(this);
    }

    public void OnDrag(PointerEventData e)
    {
        if (!IsDragging) return;
        Vector2 local;
        if (RectTransformUtility.ScreenPointToLocalPointInRectangle(DragLayer, e.position, e.pressEventCamera, out local))
        {
            rect.localPosition = local + grabOffset;
        }
    }

    public void OnEndDrag(PointerEventData e)
    {
        if (!IsDragging) return;
        IsDragging = false;
        group.blocksRaycasts = true;

        L59Receiver target = L59Receiver.FindAt(e.position, e.pressEventCamera, item);

        rect.SetParent(homeParent, true);
        rect.SetSiblingIndex(homeSibling);

        if (target != null)
        {
            IsDone = true;
            rect.anchoredPosition = homePos;
            gameObject.SetActive(false);
            target.Receive(this);
        }
        else
        {
            returnRoutine = StartCoroutine(ReturnHome());
        }
    }

    private IEnumerator ReturnHome()
    {
        yield return L59Tween.MoveAnchored(rect, homePos, returnDuration);
        SetDragVisual(false);
        returnRoutine = null;
    }

    private void SetDragVisual(bool dragging)
    {
        if (dragVisual == null) return;
        dragVisual.SetActive(dragging);
        if (idleVisual != null) idleVisual.SetActive(!dragging);
    }
}
