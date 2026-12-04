#if UNITY_EDITOR
using System;
using System.Text;
using UnityEditor;
using UnityEngine;
using UnityEngine.EventSystems;

public static class Level104Validation {
    static readonly string[] sequence={"Wall","Floor","ZombieHand","Pit","Window","Window","Switch","Door","Stone","Bag","Bottle","Flower","Zombie","Girl","Girl"};
    static int index;static double deadline;static bool running,stopBeforeMan;static StringBuilder report;
    public static string Report { get; private set; }
    static L104Receiver Receiver(string name) { foreach(var r in Level104Controller.Instance.receivers) if(r.elementName==name) return r;return null; }
    static L104Draggable Item(string name) { foreach(var d in Level104Controller.Instance.items) if(d.itemName==name && !d.Consumed && d.gameObject.activeInHierarchy) return d;return null; }
    static void Check(bool condition,string message) { if(!condition) throw new Exception(message);report.AppendLine("PASS "+message); }
    public static string Start(bool stopAtMan=false) {
        if(!EditorApplication.isPlaying || Level104Controller.Instance==null) return "Start the new scene in Play mode first.";
        if(running || Level104Controller.Instance.CompletedSteps>0) return Report;
        Application.runInBackground=true;
        stopBeforeMan=stopAtMan;
        report=new StringBuilder();index=0;deadline=EditorApplication.timeSinceStartup+60;Report="RUNNING";
        try {
            var l=Level104Controller.Instance;Check(l.RequiredStepsToWin==15,"total is 15");
            Check(!Receiver("Pit").CanReceive(Item("Money")),"pit locked until zombie hand removed");
            Check(!Receiver("Girl").CanReceive(Item("Money")),"girl locked until sofa exists");
            Check(!Receiver("Wall").CanReceive(Item("Hammer")),"wrong item rejected");
            // Exercise actual UI raycasting and drag callbacks for the first action.
            var money=Item("Money");var r=Receiver("Wall");var rt=(RectTransform)r.transform;
            var anchor=l.levelRoot.Find("HintAnchor_Wall");
            foreach(var t in l.levelRoot.GetComponentsInChildren<Transform>(true)) if(t.name=="HintAnchor_Wall") anchor=t;
            var point=RectTransformUtility.WorldToScreenPoint(null,anchor==null?r.transform.position:anchor.position);
            Check(l.FindAt(point,null,money)==r,"wall drop target reachable through UI raycast");
            var evt=new PointerEventData(EventSystem.current);evt.position=RectTransformUtility.WorldToScreenPoint(null,money.transform.position);
            money.OnBeginDrag(evt);Check(money.Dragging,"drag starts");evt.position=point;money.OnDrag(evt);money.OnEndDrag(evt);
            Check(l.CompletedSteps==1 && money.Consumed,"pointer drag completes exactly one step");
            index=1;running=true;EditorApplication.update-=Tick;EditorApplication.update+=Tick;
            return "Validation running";
        } catch(Exception e) { Finish("FAIL "+e.Message);return Report; }
    }
    static void Tick() {
        if(!running)return;
        try {
            var l=Level104Controller.Instance;
            if(l==null || !EditorApplication.isPlaying) throw new Exception("Play mode ended before validation completed");
            if(EditorApplication.timeSinceStartup>deadline) throw new Exception("validation deadline exceeded");
            if(index>=sequence.Length) {
                if(!l.winPanel.activeSelf)return;
                Check(l.CompletedSteps==15 && l.CurrentState==GameState.Win,"full 15-step win flow");
                Check(!l.TryReceive(Receiver("Wall"),Item("Money")),"completed game rejects extra step");
                Check(Receiver("Window").Stage==2 && Receiver("Girl").Stage==2,"multi-stage receivers complete");
                foreach(var r in l.receivers) Check(r.Done,r.elementName+" completed");
                Finish("SUCCESS");return;
            }
            if(!l.CanInteract)return;
            if(stopBeforeMan && index==14) { Finish("READY_FOR_MAN_POINTER_TEST");return; }
            var rcv=Receiver(sequence[index]);string item=sequence[index]=="ZombieHand"?"Hammer":sequence[index]=="Zombie"?"Vest":sequence[index]=="Girl" && rcv.Stage==1?"Man":"Money";
            var d=Item(item);Check(d!=null,"available "+item+" for "+sequence[index]);
            if(item=="Man") {
                var e=new PointerEventData(EventSystem.current);e.position=RectTransformUtility.WorldToScreenPoint(null,d.transform.position);
                var hits=new System.Collections.Generic.List<RaycastResult>();EventSystem.current.RaycastAll(e,hits);
                Check(hits.Count>0,"man has a UI hit");
                var target=ExecuteEvents.GetEventHandler<IBeginDragHandler>(hits[0].gameObject);
                Check(target==d.gameObject,"window does not block man input");e.pointerPressRaycast=hits[0];
                ExecuteEvents.Execute(target,e,ExecuteEvents.beginDragHandler);Check(d.Dragging,"man pointer drag starts");
                e.position=RectTransformUtility.WorldToScreenPoint(null,rcv.transform.position);
                ExecuteEvents.Execute(target,e,ExecuteEvents.dragHandler);ExecuteEvents.Execute(target,e,ExecuteEvents.endDragHandler);
                Check(d.Consumed,"man pointer drop completes");
            } else Check(l.TryReceive(rcv,d),"step "+(index+1)+": "+item+" -> "+sequence[index]);
            Check(l.CompletedSteps==index+1,"step counter "+(index+1));index++;
        } catch(Exception e) { Finish("FAIL "+e.Message); }
    }
    static void Finish(string status) { running=false;EditorApplication.update-=Tick;report.AppendLine(status);Report=report.ToString();Debug.Log("[Level104 validation]\n"+Report); }

    static int hintPhase;static float hintStart;static L104Draggable hintItem;
    public static string HintReport { get;private set; }
    public static string StartHintTest() {
        if(Level104Controller.Instance==null || Level104Controller.Instance.CompletedSteps!=0)return "Start a fresh Play session first";
        if(HintReport=="RUNNING")return HintReport;
        Application.runInBackground=true;hintPhase=0;hintStart=Time.unscaledTime;HintReport="RUNNING";
        Level104Controller.Instance.HideHint();EditorApplication.update-=HintTick;EditorApplication.update+=HintTick;return HintReport;
    }
    static void HintTick() {
        try {
            var l=Level104Controller.Instance;if(l==null)throw new Exception("Play session ended");
            float elapsed=Time.unscaledTime-hintStart;
            if(hintPhase==0 || hintPhase==2) {
                // Repeated pointer clicks on the map do not represent an item drag.
                var e=new PointerEventData(EventSystem.current);e.position=new Vector2(30,500);
                ExecuteEvents.Execute(l.levelRoot.gameObject,e,ExecuteEvents.pointerDownHandler);
                ExecuteEvents.Execute(l.levelRoot.gameObject,e,ExecuteEvents.pointerUpHandler);
                if(elapsed<3.8f && l.hint.IsShowing)throw new Exception("Hint appeared before four seconds");
                if(elapsed<4.2f)return;
                if(!l.hint.IsShowing)throw new Exception("Map clicks delayed hint past four seconds");
                if(hintPhase==2) { FinishHint("PASS map clicks do not reset four-second timer; valid item drag hides hint; hint stays hidden during drag and reappears four seconds after release");return; }
                hintItem=Item("Money");e.position=RectTransformUtility.WorldToScreenPoint(null,hintItem.transform.position);
                hintItem.OnBeginDrag(e);
                if(!hintItem.Dragging || l.hint.IsShowing)throw new Exception("Valid drag did not dismiss hint");
                hintPhase=1;hintStart=Time.unscaledTime;
            } else {
                if(l.hint.IsShowing)throw new Exception("Hint appeared during item drag");
                if(elapsed<1)return;
                var e=new PointerEventData(EventSystem.current);e.position=new Vector2(-200,-200);hintItem.OnDrag(e);hintItem.OnEndDrag(e);
                if(hintItem.Consumed || l.CompletedSteps!=0)throw new Exception("Invalid drop consumed item");
                hintPhase=2;hintStart=Time.unscaledTime;
            }
        } catch(Exception e) { FinishHint("FAIL "+e.Message); }
    }
    static void FinishHint(string result) { EditorApplication.update-=HintTick;HintReport=result;Debug.Log("[Level104 hint validation] "+result); }
}
#endif
