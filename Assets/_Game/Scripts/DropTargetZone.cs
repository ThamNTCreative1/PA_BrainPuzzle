using UnityEngine;

public enum TargetZoneType
{
    Box,            // (cu) Hop dung Thanh Gia
    Sofa,           // Tha Cai Keo vao Sofa
    HammerTarget,   // Tha Cay Bua vao vet nut tuong
    FloorTarget,    // Keo Vien Gach ra khoi cho cu
    CrossSpot,      // Cho con ma - tha Thanh Gia vao
    BoyTarget,      // L65: chang trai dau hang
    BrideTarget     // L65: co dau ma
}

public class DropTargetZone : MonoBehaviour
{
    public TargetZoneType zoneType;
    [SerializeField] private Vector2 areaSize = new Vector2(2f, 2f);

    [Tooltip("Zone chi nhan item khi dang mo (vd: cho con ma chi mo sau khi da lat khan / mo tu...)")]
    public bool isOpen = true;

    [Tooltip("True = thanh cong khi tha item RA NGOAI vung nay (vd: keo Vien Gach ra cho khac)")]
    public bool succeedWhenOutside = false;

    public Vector2 AreaSize { get { return areaSize; } set { areaSize = value; } }

    public bool ContainsPoint(Vector2 worldPos)
    {
        Vector2 center = (Vector2)transform.position;
        Vector3 s = transform.lossyScale;
        float halfX = areaSize.x * Mathf.Abs(s.x) * 0.5f;
        float halfY = areaSize.y * Mathf.Abs(s.y) * 0.5f;

        return worldPos.x >= center.x - halfX && worldPos.x <= center.x + halfX &&
               worldPos.y >= center.y - halfY && worldPos.y <= center.y + halfY;
    }

    public Rect WorldRect
    {
        get
        {
            Vector3 s = transform.lossyScale;
            Vector2 size = new Vector2(areaSize.x * Mathf.Abs(s.x), areaSize.y * Mathf.Abs(s.y));
            return new Rect((Vector2)transform.position - size * 0.5f, size);
        }
    }

    public float OverlapFraction(Bounds b)
    {
        Rect z = WorldRect;
        float w = Mathf.Min(z.xMax, b.max.x) - Mathf.Max(z.xMin, b.min.x);
        float h = Mathf.Min(z.yMax, b.max.y) - Mathf.Max(z.yMin, b.min.y);
        if (w <= 0f || h <= 0f) return 0f;
        float area = b.size.x * b.size.y;
        return area > 0f ? (w * h) / area : 0f;
    }

    private void OnDrawGizmos()
    {
        Rect r = WorldRect;
        Vector3 c = new Vector3(r.center.x, r.center.y, transform.position.z);
        Vector3 sz = new Vector3(r.width, r.height, 0.01f);
        Color col;
        switch (zoneType)
        {
            case TargetZoneType.CrossSpot: col = Color.yellow; break;
            case TargetZoneType.Sofa: col = Color.cyan; break;
            case TargetZoneType.FloorTarget: col = new Color(1f, 0.5f, 0f); break;
            default: col = Color.magenta; break;
        }
        if (!isOpen) col *= 0.5f;
        Gizmos.color = new Color(col.r, col.g, col.b, 0.15f);
        Gizmos.DrawCube(c, sz);
        Gizmos.color = col;
        Gizmos.DrawWireCube(c, sz);
    }
}
