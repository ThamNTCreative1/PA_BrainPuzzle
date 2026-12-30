using System;
using System.Collections;
using UnityEngine;

public enum ItemId
{
    Cross,
    Scissors,
    Hammer,
    Brick
}

public class DraggableItem : MonoBehaviour
{
    [Header("Item Config")]
    public ItemId itemId;
    public int crossIndex = 0;
    public TargetZoneType matchingZone = TargetZoneType.CrossSpot;

    [Header("Visuals")]
    [SerializeField] private SpriteRenderer staticRenderer;
    [SerializeField] private SpriteRenderer dragRenderer;
    [SerializeField] private int dragSortingOrder = 70;

    [Header("Drop Detection")]
    [SerializeField] private Vector2 dropHotspot = Vector2.zero;
    [Range(0f, 1f)] [SerializeField] private float minOverlap = 0.25f;
    [Tooltip("Vung cham khi khong co sprite tinh (vd mon do nam trong skin spine)")]
    [SerializeField] private Vector2 hitSizeFallback = Vector2.zero;

    private bool isDragging = false;
    private bool isSolved = false;
    private Camera mainCamera;
    private static DraggableItem activeDrag;
    public static bool IsAnyDragging { get { return activeDrag != null; } }
    public static bool InputLocked = false;

    public Action<DraggableItem> OnDragStarted;
    public Action<DraggableItem, bool> OnDragEnded;
    public Action<DraggableItem> OnReturned;

    public bool IsSolved { get { return isSolved; } }

    /// <summary>Zone ma item vua duoc tha vao thanh cong (null neu that bai).</summary>
    public DropTargetZone LastDropZone { get; private set; }

    private void Awake()
    {
        mainCamera = Camera.main;

        if (dragRenderer != null)
        {
            SetVisible(dragRenderer, false);
            dragRenderer.sortingOrder = dragSortingOrder;
        }
        SetVisible(staticRenderer, true);
    }

    private void OnDisable()
    {
        if (activeDrag == this) activeDrag = null;
    }

    private void Update()
    {
        if (isSolved) return;

        if (!isDragging && Input.GetMouseButtonDown(0))
        {
            if (!InputLocked && activeDrag == null && HitTest(GetPointerWorldPos()))
            {
                StartDrag();
            }
        }
        else if (isDragging && Input.GetMouseButton(0))
        {
            UpdateDrag();
        }
        else if (isDragging && Input.GetMouseButtonUp(0))
        {
            EndDrag();
        }
    }

    private bool HitTest(Vector3 worldPos)
    {
        if (staticRenderer != null && staticRenderer.sprite != null)
        {
            if (!staticRenderer.gameObject.activeInHierarchy) return false;
            Bounds b = staticRenderer.bounds;
            worldPos.z = b.center.z;
            return b.Contains(worldPos);
        }
        if (hitSizeFallback.x <= 0f || hitSizeFallback.y <= 0f) return false;
        Vector3 c = transform.position;
        return Mathf.Abs(worldPos.x - c.x) <= hitSizeFallback.x * 0.5f && Mathf.Abs(worldPos.y - c.y) <= hitSizeFallback.y * 0.5f;
    }

    private void SetVisible(SpriteRenderer r, bool visible)
    {
        if (r == null) return;
        if (r.gameObject == gameObject) r.enabled = visible;
        else r.gameObject.SetActive(visible);
    }

    private void StartDrag()
    {
        isDragging = true;
        activeDrag = this;
        LastDropZone = null;
        if (SoundManager.Instance != null) SoundManager.Instance.PlayTap();

        SetVisible(staticRenderer, false);
        if (dragRenderer != null)
        {
            SetVisible(dragRenderer, true);
            dragRenderer.transform.position = GetPointerWorldPos();
        }

        if (OnDragStarted != null) OnDragStarted(this);
    }

    private void UpdateDrag()
    {
        if (dragRenderer != null)
        {
            dragRenderer.transform.position = GetPointerWorldPos();
        }
    }

    private void EndDrag()
    {
        isDragging = false;
        if (activeDrag == this) activeDrag = null;

        Vector2 pointer = GetPointerWorldPos();
        Vector2 hotspot = GetHotspotWorldPos();

        DropTargetZone[] zones = FindObjectsOfType<DropTargetZone>();
        DropTargetZone hitZone = null;
        float bestDist = float.MaxValue;

        foreach (var z in zones)
        {
            if (z.zoneType != matchingZone || !z.isOpen) continue;

            bool hit;
            if (z.succeedWhenOutside)
            {
                hit = !z.ContainsPoint(pointer) && !z.ContainsPoint(hotspot);
            }
            else
            {
                hit = z.ContainsPoint(hotspot) || z.ContainsPoint(pointer);
                if (!hit && minOverlap > 0f && dragRenderer != null)
                {
                    hit = z.OverlapFraction(dragRenderer.bounds) >= minOverlap;
                }
            }

            if (!hit) continue;

            // Neu nhieu zone cung trung -> chon zone gan diem tha nhat
            float d = ((Vector2)z.transform.position - pointer).sqrMagnitude;
            if (d < bestDist)
            {
                bestDist = d;
                hitZone = z;
            }
        }

        if (hitZone != null)
        {
            isSolved = true;
            LastDropZone = hitZone;
            SetVisible(dragRenderer, false);
            SetVisible(staticRenderer, false);
            if (OnDragEnded != null) OnDragEnded(this, true);
            gameObject.SetActive(false);
        }
        else
        {
            StartCoroutine(ReturnRoutine());
            if (OnDragEnded != null) OnDragEnded(this, false);
        }
    }

    private Vector2 GetHotspotWorldPos()
    {
        if (dragRenderer == null) return GetPointerWorldPos();
        return dragRenderer.transform.TransformPoint(dropHotspot);
    }

    private IEnumerator ReturnRoutine()
    {
        if (dragRenderer != null)
        {
            Vector3 fromPos = dragRenderer.transform.position;
            float t = 0f;
            float duration = 0.2f;

            while (t < duration)
            {
                t += Time.deltaTime;
                dragRenderer.transform.position = Vector3.Lerp(fromPos, transform.position, t / duration);
                yield return null;
            }

            SetVisible(dragRenderer, false);
        }

        SetVisible(staticRenderer, true);
        if (OnReturned != null) OnReturned(this);
    }

    private Vector3 GetPointerWorldPos()
    {
        if (mainCamera == null) mainCamera = Camera.main;
        Vector3 mousePos = Input.mousePosition;
        mousePos.z = -mainCamera.transform.position.z;
        Vector3 worldPos = mainCamera.ScreenToWorldPoint(mousePos);
        worldPos.z = 0f;
        return worldPos;
    }
}
