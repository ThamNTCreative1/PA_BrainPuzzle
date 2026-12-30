using UnityEngine;

// Cot UI tham chieu 1080x1920 (CanvasScaler Expand). Vung game (BG) nam giua header va footer.
// 100 px canvas = 1 world unit -> BG 10.8 x 12.56 = 1080 x 1256 px.
[ExecuteAlways]
[RequireComponent(typeof(Camera))]
public class L055CameraFit : MonoBehaviour
{
    [SerializeField] private Vector2 playArea = new Vector2(10.8f, 12.6f);   // giu lai (khong dung nua)
    [SerializeField] private Vector2 referenceSize = new Vector2(1080f, 1920f);
    [SerializeField] private float pixelsPerUnit = 100f;
    [SerializeField] private float gameCenterY = 9f;    // tam vung game theo canvas px (header 323, footer 341)

    private Camera cam;
    private int lastW;
    private int lastH;

    private void Awake()
    {
        cam = GetComponent<Camera>();
        Apply();
    }

    private void Update()
    {
        if (cam == null) cam = GetComponent<Camera>();
        if (Screen.width != lastW || Screen.height != lastH) Apply();
    }

    private void Apply()
    {
        // Khi Editor vua mo / Game view chua co kich thuoc, Screen = 0 -> aspect 0 -> size Infinity -> UI NaN.
        if (Screen.width <= 0 || Screen.height <= 0) return;
        lastW = Screen.width;
        lastH = Screen.height;
        float aspect = (float)lastW / lastH;
        // Expand: canvas luon chua tron 1080x1920 -> chieu cao canvas = max(1920, 1080 / aspect)
        float canvasH = Mathf.Max(referenceSize.y, referenceSize.x / aspect);
        float size = canvasH * 0.5f / pixelsPerUnit;
        if (float.IsNaN(size) || float.IsInfinity(size) || size <= 0f) return;
        cam.orthographicSize = size;
        Vector3 p = transform.position;
        p.x = 0f;
        p.y = -gameCenterY / pixelsPerUnit;
        transform.position = p;
    }
}
