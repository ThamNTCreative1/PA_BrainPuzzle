using System.Collections;
using Spine.Unity;
using UnityEngine;

// Mon do keo duoc: an sprite tinh, hien sprite _drag theo ngon tay; tha sai thi quay ve.
public class L055DragItem : MonoBehaviour
{
    [SerializeField] private SpriteRenderer staticRenderer;   // sprite dat trong canh (co the null sprite)
    [SerializeField] private SpriteRenderer dragRenderer;     // sprite *_drag hien khi keo
    [SerializeField] private Vector2 hitSize = new Vector2(2f, 2f);
    [SerializeField] private Vector2 hitOffset;
    [SerializeField] private Vector3 dragOffset = new Vector3(0f, 1f, 0f);
    [SerializeField] private float returnDuration = 0.1f;

    [Header("Doi skin spine khi keo (vang / cho / hut bui)")]
    [SerializeField] private SkeletonAnimation skinSpine;
    [SerializeField] private string dragSkin;
    [SerializeField] private string idleSkin = "all";

    private Transform dragTf;
    private Vector3 dragHome;
    private int dragOrder;
    private bool dragging;
    private bool consumed;

    public bool IsDragging { get { return dragging; } }
    public bool Consumed { get { return consumed; } }
    public Vector3 HintPoint { get { return transform.position + (Vector3)hitOffset; } }

    private void Awake()
    {
        dragTf = dragRenderer.transform;
        dragHome = dragTf.localPosition;
        dragOrder = dragRenderer.sortingOrder;
        dragRenderer.enabled = false;
    }

    public bool Contains(Vector3 world)
    {
        if (consumed || !gameObject.activeInHierarchy) return false;
        Vector3 c = transform.position + (Vector3)hitOffset;
        return Mathf.Abs(world.x - c.x) <= hitSize.x * 0.5f && Mathf.Abs(world.y - c.y) <= hitSize.y * 0.5f;
    }

    public void BeginDrag(Vector3 world)
    {
        dragging = true;
        if (staticRenderer != null) staticRenderer.enabled = false;
        if (skinSpine != null && !string.IsNullOrEmpty(dragSkin)) SetSkin(dragSkin);
        dragRenderer.enabled = true;
        dragRenderer.sortingOrder = 100;
        MoveTo(world);
    }

    public void MoveTo(Vector3 world)
    {
        Vector3 p = world + dragOffset;
        p.z = dragTf.position.z;
        dragTf.position = p;
    }

    public void Consume()
    {
        dragging = false;
        consumed = true;
        if (staticRenderer != null) staticRenderer.enabled = false;
        dragRenderer.enabled = false;
        dragRenderer.sortingOrder = dragOrder;
    }

    public void Cancel()
    {
        dragging = false;
        StartCoroutine(ReturnRoutine());
    }

    private IEnumerator ReturnRoutine()
    {
        Vector3 from = dragTf.localPosition;
        float t = 0f;
        while (t < returnDuration)
        {
            t += Time.deltaTime;
            dragTf.localPosition = Vector3.Lerp(from, dragHome, t / returnDuration);
            yield return null;
        }
        dragTf.localPosition = dragHome;
        dragRenderer.enabled = false;
        dragRenderer.sortingOrder = dragOrder;
        if (staticRenderer != null) staticRenderer.enabled = true;
        if (skinSpine != null && !string.IsNullOrEmpty(dragSkin)) SetSkin(idleSkin);
    }

    private void SetSkin(string skin)
    {
        skinSpine.Skeleton.SetSkin(skin);
        skinSpine.Skeleton.SetSlotsToSetupPose();
        skinSpine.AnimationState.Apply(skinSpine.Skeleton);
    }
}
