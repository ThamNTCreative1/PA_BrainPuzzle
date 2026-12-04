using UnityEngine;
public class L104Fitter : MonoBehaviour {
    public RectTransform header,footer;
    RectTransform rect,parent; Vector2 last;
    void Awake() { rect=(RectTransform)transform; parent=rect.parent as RectTransform; }
    void Start() { Apply(); }
    void Update() { if(parent!=null && parent.rect.size!=last) Apply(); }
    public void Apply() {
        if(rect==null) Awake(); if(parent==null) return;
        Canvas.ForceUpdateCanvases(); last=parent.rect.size;
        var corners=new Vector3[4]; float top=parent.rect.yMax, bottom=parent.rect.yMin;
        if(header!=null) { header.GetWorldCorners(corners); top=parent.InverseTransformPoint(corners[0]).y; }
        if(footer!=null) { footer.GetWorldCorners(corners); bottom=parent.InverseTransformPoint(corners[1]).y; }
        float widthScale=Mathf.Max(0.05f,last.x/1080f);
        float heightScale=Mathf.Max(0.05f,Mathf.Min(widthScale,(top-bottom)/1380f));
        rect.anchorMin=rect.anchorMax=new Vector2(.5f,.5f); rect.pivot=new Vector2(.5f,.5f);
        // Keep the landscape game column proportional instead of stretching it to the wide canvas.
        float horizontalScale=last.x>last.y?heightScale:widthScale;
        rect.sizeDelta=new Vector2(1080,1380); rect.localScale=new Vector3(horizontalScale,heightScale,1);
        rect.anchoredPosition=new Vector2(0,(top+bottom)*.5f);
    }
}
