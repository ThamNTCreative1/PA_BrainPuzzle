using System;
using UnityEngine;

public enum InteractionType
{
    Tap,
    Swipe
}

public enum SwipeDirection
{
    Any,
    Up,
    Down,
    Left,
    Right
}

public class InteractiveZone : MonoBehaviour
{
    public InteractionType interactionType = InteractionType.Tap;
    public SwipeDirection swipeDirection = SwipeDirection.Any;
    [SerializeField] private Vector2 areaSize = new Vector2(2f, 2f);
    [SerializeField] private float minSwipeDist = 0.5f;

    [Tooltip("Zone chi nhan input khi dang mo (vd: Cua So chi tap duoc sau khi da vuot Rem)")]
    public bool isOpen = true;

    [Tooltip("Vung vuot: cham nhe (khong vuot) cung tinh la hoan thanh")]
    public bool acceptTap = false;

    public event Action OnInteracted;
    public bool IsSolved { get; private set; }

    public Vector2 AreaSize { get { return areaSize; } set { areaSize = value; } }

    private Vector2 startTouchPos;
    private bool isTouching = false;
    private Camera mainCamera;

    private void Awake()
    {
        mainCamera = Camera.main;
    }

    public bool ContainsPoint(Vector2 worldPos)
    {
        Vector2 center = (Vector2)transform.position;
        Vector3 s = transform.lossyScale;
        float halfX = areaSize.x * Mathf.Abs(s.x) * 0.5f;
        float halfY = areaSize.y * Mathf.Abs(s.y) * 0.5f;

        return worldPos.x >= center.x - halfX && worldPos.x <= center.x + halfX &&
               worldPos.y >= center.y - halfY && worldPos.y <= center.y + halfY;
    }

    /// <summary>Huong vuot dung de ve tutorial hand.</summary>
    public Vector3 SwipeVector
    {
        get
        {
            switch (swipeDirection)
            {
                case SwipeDirection.Up: return Vector3.up;
                case SwipeDirection.Down: return Vector3.down;
                case SwipeDirection.Left: return Vector3.left;
                case SwipeDirection.Right: return Vector3.right;
                default: return Vector3.right;
            }
        }
    }

    private void Update()
    {
        if (IsSolved || !isOpen || DraggableItem.InputLocked || DraggableItem.IsAnyDragging)
        {
            isTouching = false;
            return;
        }

        if (Input.GetMouseButtonDown(0))
        {
            Vector2 wp = GetPointerWorldPos();
            if (ContainsPoint(wp))
            {
                isTouching = true;
                startTouchPos = wp;
            }
        }
        else if (isTouching && Input.GetMouseButtonUp(0))
        {
            isTouching = false;
            Vector2 endWp = GetPointerWorldPos();

            if (interactionType == InteractionType.Tap)
            {
                if (ContainsPoint(endWp)) TriggerInteraction();
            }
            else if (IsValidSwipe(endWp - startTouchPos))
            {
                TriggerInteraction();
            }
            else if (acceptTap && ContainsPoint(endWp) && (endWp - startTouchPos).magnitude < minSwipeDist)
            {
                TriggerInteraction();
            }
        }
    }

    private bool IsValidSwipe(Vector2 delta)
    {
        if (delta.magnitude < minSwipeDist) return false;
        switch (swipeDirection)
        {
            case SwipeDirection.Up: return delta.y > 0f && delta.y >= Mathf.Abs(delta.x) * 0.5f;
            case SwipeDirection.Down: return delta.y < 0f && -delta.y >= Mathf.Abs(delta.x) * 0.5f;
            case SwipeDirection.Right: return delta.x > 0f && delta.x >= Mathf.Abs(delta.y) * 0.5f;
            case SwipeDirection.Left: return delta.x < 0f && -delta.x >= Mathf.Abs(delta.y) * 0.5f;
            default: return true;
        }
    }

    public void TriggerInteraction()
    {
        if (IsSolved) return;
        IsSolved = true;
        if (OnInteracted != null) OnInteracted();
    }

    private Vector2 GetPointerWorldPos()
    {
        if (mainCamera == null) mainCamera = Camera.main;
        Vector3 mp = Input.mousePosition;
        mp.z = -mainCamera.transform.position.z;
        return mainCamera.ScreenToWorldPoint(mp);
    }

    private void OnDrawGizmosSelected()
    {
        Vector3 s = transform.lossyScale;
        Gizmos.color = interactionType == InteractionType.Tap ? Color.green : Color.blue;
        Gizmos.DrawWireCube(transform.position, new Vector3(areaSize.x * Mathf.Abs(s.x), areaSize.y * Mathf.Abs(s.y), 0.1f));
    }
}
