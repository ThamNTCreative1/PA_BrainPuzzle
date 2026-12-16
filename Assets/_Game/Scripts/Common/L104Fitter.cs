using UnityEngine;
// Fits the gameplay column between header and footer with a UNIFORM scale (no squashing):
// fill the width while at least minHeight design px stay visible; extra height (up to maxHeight) is revealed,
// the rest is clipped by the Mask on this object.
public class L104Fitter : MonoBehaviour {
    public RectTransform header,footer;
    public float designWidth=1080f, minHeight=1140f, maxHeight=1258f;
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
        float avail=Mathf.Max(1f,top-bottom);
        float s=Mathf.Max(0.05f,Mathf.Min(last.x/designWidth,avail/minHeight));
        rect.anchorMin=rect.anchorMax=new Vector2(.5f,.5f); rect.pivot=new Vector2(.5f,.5f);
        rect.sizeDelta=new Vector2(designWidth,Mathf.Min(avail/s,maxHeight));
        rect.localScale=new Vector3(s,s,1);
        rect.anchoredPosition=new Vector2(0,(top+bottom)*.5f);
    }
}
