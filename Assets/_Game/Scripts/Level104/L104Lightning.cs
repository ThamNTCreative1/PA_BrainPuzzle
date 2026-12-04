using UnityEngine;
using UnityEngine.UI;
public class L104Lightning : MonoBehaviour {
    public Sprite[] frames;
    public Image[] sparks;
    public void Setup() {
        var image=GetComponent<Image>();if(image!=null) image.enabled=false;
        if(sparks!=null && sparks.Length>0) return;
        var anchors=new Vector2[]{new Vector2(0,1),new Vector2(1,1),new Vector2(0,.45f),new Vector2(1,.4f),new Vector2(.3f,0),new Vector2(.85f,0)};
        sparks=new Image[anchors.Length];
        for(int i=0;i<sparks.Length;i++) {
            var go=new GameObject("ElectricSpark"+i,typeof(RectTransform),typeof(CanvasRenderer),typeof(Image));go.transform.SetParent(transform,false);
            var rt=(RectTransform)go.transform;rt.anchorMin=rt.anchorMax=anchors[i];rt.anchoredPosition=Vector2.zero;
            rt.sizeDelta=new Vector2(120,65);rt.localRotation=Quaternion.Euler(0,0,i%2==0?35:-30);
            sparks[i]=go.GetComponent<Image>();sparks[i].raycastTarget=false;sparks[i].color=new Color(1,1,.05f,1);
            if(frames!=null && frames.Length>0) sparks[i].sprite=frames[i%frames.Length];
        }
    }
    void Awake() { Setup(); }
    void Update() {
        if(frames==null || frames.Length==0 || sparks==null) return;
        for(int i=0;i<sparks.Length;i++) if(sparks[i]!=null) {
            sparks[i].sprite=frames[((int)(Time.time*18)+i*2)%frames.Length];
            sparks[i].color=new Color(1,1,.05f,.65f+.35f*Mathf.Abs(Mathf.Sin(Time.time*17+i)));
        }
    }
}
