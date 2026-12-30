using UnityEngine;
using UnityEngine.UI;

namespace EscapeBigHead
{
    /// <summary>
    /// Doc: giu nguyen bo cuc 9:16. Ngang: hien y nguyen cot 9:16 o giua (camera + UI theo chieu cao),
    /// phan du hai ben bat landscapeOnly (logo trai, PLAY NOW phai).
    /// </summary>
    [RequireComponent(typeof(Camera))]
    public class CameraFit : MonoBehaviour
    {
        [SerializeField] private float designWidth = 10.8f;
        [SerializeField] private float portraitHeight = 19.2f;
        [SerializeField] private CanvasScaler uiScaler;
        [SerializeField] private GameObject[] landscapeOnly;          // Logo trai + PLAY NOW phai

        private Camera cam;
        private float portraitMatch = -1.0f;
        private int lastW;
        private int lastH;

        private void Awake()
        {
            cam = GetComponent<Camera>();
            Apply();
        }

        private void Update()
        {
            if (Screen.width != lastW || Screen.height != lastH) Apply();
        }

#if UNITY_EDITOR
        // Tool Capture All render vao RenderTexture rieng: cap nhat theo aspect cua camera truoc khi render.
        private float lastAspect;
        private void OnPreCull()
        {
            if (cam != null && Mathf.Abs(cam.aspect - lastAspect) > 0.001f)
            {
                lastAspect = cam.aspect;
                ApplyAspect(cam.aspect);
                Canvas.ForceUpdateCanvases();
            }
        }
#endif

        private void Apply()
        {
            lastW = Screen.width;
            lastH = Screen.height;
            if (lastH <= 0) return;
            ApplyAspect((float)lastW / lastH);
        }

        private void ApplyAspect(float aspect)
        {
            if (cam == null) cam = GetComponent<Camera>();
            bool landscape = aspect > 1.0f;

            float sizeByHeight = portraitHeight * 0.5f;
            float sizeByWidth = designWidth * 0.5f / aspect;
            cam.orthographicSize = sizeByHeight > sizeByWidth ? sizeByHeight : sizeByWidth;

            if (uiScaler != null)
            {
                if (portraitMatch < 0.0f) portraitMatch = uiScaler.matchWidthOrHeight;
                uiScaler.matchWidthOrHeight = landscape ? 1.0f : portraitMatch;
            }

            if (landscapeOnly != null)
            {
                for (int i = 0; i < landscapeOnly.Length; i++)
                {
                    if (landscapeOnly[i] != null) landscapeOnly[i].SetActive(landscape);
                }
            }
        }
    }
}
