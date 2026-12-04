using System;
using System.Collections;
using System.Collections.Generic;
using UnityEngine;
using UnityEngine.EventSystems;
using UnityEngine.UI;
using Spine.Unity;

public class Level104Controller : MonoBehaviour, IPlayableLevel {
    public static Level104Controller Instance { get; private set; }
    public RectTransform levelRoot, dragLayer;
    public GameObject winPanel, losePanel;
    public L104Hint hint;
    public float hintDelay = 4f;
    public AudioClip bgm, moneySound, winSound, loseSound;
    public L104Receiver[] receivers;
    public L104Draggable[] items;
    public GameState CurrentState { get; private set; }
    public int CompletedSteps { get; private set; }
    public int RequiredStepsToWin { get; private set; }
    public event Action<int,int> OnStepUpdated;
    public L104Draggable DraggingItem { get; set; }
    public bool CanInteract { get { return CurrentState==GameState.Playing && !busy; } }
    bool busy, ended; float idle;
    AudioSource music, effects;
    readonly List<RaycastResult> hits=new List<RaycastResult>();
    void Awake() {
        Instance=this; CurrentState=GameState.Playing;
        music=gameObject.AddComponent<AudioSource>(); music.playOnAwake=false; music.loop=true;
        effects=gameObject.AddComponent<AudioSource>(); effects.playOnAwake=false;
        if(winPanel!=null) winPanel.SetActive(false); if(losePanel!=null) losePanel.SetActive(false);
        receivers=levelRoot.GetComponentsInChildren<L104Receiver>(true);
        items=levelRoot.GetComponentsInChildren<L104Draggable>(true);
        for(int i=0;i<receivers.Length;i++) { receivers[i].Initialize(); RequiredStepsToWin+=receivers[i].capacity; }
    }
    void Start() {
        if(bgm!=null) { music.clip=bgm; music.volume=0.4f; music.Play(); }
        Publish(); if(hint!=null) hint.ShowNext();
    }
    void OnDestroy() { if(Instance==this) Instance=null; }
    void Update() {
        if(!CanInteract || DraggingItem!=null) return;
        idle+=Time.unscaledDeltaTime;
        if(idle>=hintDelay && hint!=null && !hint.IsShowing) hint.ShowNext();
    }
    public void HideHint() { idle=0; if(hint!=null) hint.Hide(); }
    public L104Receiver FindAt(Vector2 point, Camera camera, L104Draggable item) {
        if(!CanInteract || EventSystem.current==null) return null;
        hits.Clear(); var e=new PointerEventData(EventSystem.current); e.position=point;
        // Receivers overlap the man behind the window. Enable their hit areas only
        // for this drop query, leaving item presses reachable while the game is idle.
        SetDropTargets(true);
        try { EventSystem.current.RaycastAll(e,hits); }
        finally { SetDropTargets(false); }
        bool overForeground=false;
        for(int i=0;i<hits.Count;i++) {
            var r=hits[i].gameObject.GetComponentInParent<L104Receiver>();
            if(r==null || r.elementName=="Wall" || r.elementName=="Floor") continue;
            overForeground=true;
            if(r.CanReceive(item)) return r;
        }
        // Room surfaces use their full artwork bounds, independent of the small
        // original hit boxes. Foreground objects keep priority over the room.
        if(overForeground || item==null || item.itemName!="Money" || !RectTransformUtility.RectangleContainsScreenPoint(levelRoot,point,camera)) return null;
        L104Receiver floor=null,wall=null;
        for(int i=0;i<receivers.Length;i++) {
            if(receivers[i].elementName=="Floor") floor=receivers[i];
            else if(receivers[i].elementName=="Wall") wall=receivers[i];
        }
        if(ContainsSurface(floor,point,camera)) return floor.CanReceive(item)?floor:null;
        if(ContainsSurface(wall,point,camera)) return wall.CanReceive(item)?wall:null;
        return null;
    }
    bool ContainsSurface(L104Receiver receiver,Vector2 point,Camera camera) {
        if(receiver==null || !receiver.gameObject.activeInHierarchy) return false;
        for(int i=0;i<receiver.transform.childCount;i++) {
            var visual=receiver.transform.GetChild(i) as RectTransform;
            if(visual!=null && visual.gameObject.activeSelf && RectTransformUtility.RectangleContainsScreenPoint(visual,point,camera)) return true;
        }
        return false;
    }
    void SetDropTargets(bool enabled) {
        for(int i=0;i<receivers.Length;i++) {
            var graphic=receivers[i].GetComponent<Graphic>();
            if(graphic!=null) graphic.raycastTarget=enabled;
        }
    }
    // Same transaction is used by input and the editor validation runner.
    public bool TryReceive(L104Receiver r,L104Draggable item) {
        if(!CanInteract || r==null || !r.CanReceive(item)) return false;
        HideHint(); int stage=r.Stage; string itemName=item.itemName;
        item.Consume(); r.Advance(); CompletedSteps++; Publish();
        if(itemName=="Money" && moneySound!=null) effects.PlayOneShot(moneySound,0.8f);
        float duration=0;
        for(int i=0;i<r.actions.Length;i++) {
            var a=r.actions[i];
            if((a.stage>=0 && a.stage!=stage) || (!string.IsNullOrEmpty(a.itemName) && a.itemName!=itemName)) continue;
            duration=Mathf.Max(duration,a.delay+(a.kind==2?AnimationLength(a):0));
            StartCoroutine(ApplyAction(a));
        }
        for(int i=0;i<r.sounds.Length;i++) if(r.sounds[i].stage==stage) StartCoroutine(PlaySound(r.sounds[i]));
        // Preserve the original delayed object swaps before another drag or the result panel.
        if(duration>0) StartCoroutine(UnlockAfter(duration));
        if(CompletedSteps>=RequiredStepsToWin) { CurrentState=GameState.Win; busy=true; StartCoroutine(FinishWin(Mathf.Max(3f,duration))); }
        return true;
    }
    float AnimationLength(L104Action a) {
        if(a.skeleton==null || a.animations==null || a.animations.Length==0) return 0;
        a.skeleton.Initialize(false);
        var data=a.skeleton.SkeletonDataAsset.GetSkeletonData(true);
        float length=0;
        for(int i=0;i<a.animations.Length;i++) { var anim=data.FindAnimation(a.animations[i]); if(anim!=null && !(a.loopLast && i==a.animations.Length-1)) length+=anim.Duration; }
        return length;
    }
    IEnumerator ApplyAction(L104Action a) {
        if(a.delay>0) yield return new WaitForSeconds(a.delay);
        if(CurrentState==GameState.Lose) yield break;
        if(a.kind==2) {
            if(a.skeleton!=null && a.animations.Length>0) {
                a.skeleton.Initialize(false);
                a.skeleton.AnimationState.SetAnimation(0,a.animations[0],a.loopLast && a.animations.Length==1);
                for(int i=1;i<a.animations.Length;i++) a.skeleton.AnimationState.AddAnimation(0,a.animations[i],a.loopLast && i==a.animations.Length-1,0);
            }
        } else for(int i=0;i<a.targets.Length;i++) if(a.targets[i]!=null) a.targets[i].SetActive(a.kind==0);
    }
    IEnumerator UnlockAfter(float seconds) { busy=true; yield return new WaitForSeconds(seconds); if(CurrentState==GameState.Playing) busy=false; }
    IEnumerator PlaySound(L104Sound s) { if(s.delay>0) yield return new WaitForSeconds(s.delay); if(s.clip!=null && CurrentState!=GameState.Lose) effects.PlayOneShot(s.clip,s.volume); }
    IEnumerator FinishWin(float seconds) { yield return new WaitForSeconds(seconds); music.Stop(); if(winSound!=null) effects.PlayOneShot(winSound); if(winPanel!=null) winPanel.SetActive(true); NotifyEnded(); }
    public void TriggerTimeoutLose() {
        if(CurrentState!=GameState.Playing) return;
        if(DraggingItem!=null) DraggingItem.ReturnHome();
        CurrentState=GameState.Lose; busy=true; HideHint(); StopAllCoroutines(); music.Stop(); effects.Stop();
        if(loseSound!=null) effects.PlayOneShot(loseSound); if(losePanel!=null) losePanel.SetActive(true); NotifyEnded();
    }
    void Publish() { if(OnStepUpdated!=null) OnStepUpdated(CompletedSteps,RequiredStepsToWin); }
    void NotifyEnded() { if(ended) return; ended=true; Luna.Unity.LifeCycle.GameEnded(); }
    public void OnCTAButtonClicked() { NotifyEnded(); Luna.Unity.Playable.InstallFullGame(); }
}
