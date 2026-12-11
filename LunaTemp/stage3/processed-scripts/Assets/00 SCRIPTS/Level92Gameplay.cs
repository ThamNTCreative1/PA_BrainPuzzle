using System;
using System.Collections;
using System.Collections.Generic;
using Spine;
using Spine.Unity;
using UnityEngine;
using UnityEngine.EventSystems;

public class Level92Gameplay : MonoBehaviour, IPointerDownHandler, IDragHandler, IPointerUpHandler
{
    private const int ScratchTrack = 2;
    [Serializable] private class Layer
    {
        public SkeletonGraphic graphic;
        public string[] skins;
        [NonSerialized] public List<string> current;
    }

    [Serializable] private class Move
    {
        public string name;
        public Rect source;
        public Rect target;
        public Rect excludedTarget;
        public Vector2 dragOffset;
        public float returnDuration;
        public GameObject resting;
        public GameObject dragSourceLayer;
        public SkeletonGraphic dragSkinLayer;
        public string dragSkin;
        public RectTransform held;
        public string clip;
        public AudioClip pickupSound;
        public AudioClip actionSound;
        public int requires = -1;
        [NonSerialized] public bool done;
        [NonSerialized] public Coroutine returning;
    }

    [SerializeField] private GameController game;
    [SerializeField] private Layer[] layers;
    [SerializeField] private Move[] moves;
    [SerializeField] private RectTransform tutorialHand;
    [SerializeField] private GameObject completionSparkles;
    [SerializeField] private AudioClip winSound;
    [SerializeField] private AudioClip binLidSound;
    [SerializeField] private AudioClip mosquitoPrickSound;
    [SerializeField] private AudioClip mosquitoDrinkSound;
    [SerializeField] private AudioClip dressThrowSound;
    [SerializeField] private AudioClip boyRetchSound;
    [SerializeField] private AudioClip doorKnockSound;
    [SerializeField] private AudioClip laserScanSound;
    [SerializeField] private AudioClip heartWowSound;
    [SerializeField] private AudioClip dressBoomSound;
    [SerializeField] private AudioClip doorOpenSound;
    private Spine.AnimationState boyAnimationState;
    [SerializeField] private AudioClip ropeSnapSound;
    private int selected = -1;
    private int pointer;
    private Vector2 origin;
    private float handTime;
    private bool lost;
    private bool boyRetched;
    private bool restoreDragSkin;
    private TrackEntry transformation;
    private TrackEntry glasses;
    private TrackEntry pictureCut;
    private TrackEntry plunger;
    private readonly List<TrackEntry> stepAnimations = new List<TrackEntry>();
    private TrackEntry legCut;

    private void Start()
    {
        game.OnRetry += ResetPuzzle;
        game.OnComplete += HandleResult;
        ResetPuzzle();
    }

    private void OnDestroy()
    {
        if (boyAnimationState != null) boyAnimationState.Event -= OnBoySound;
        if (!game) return;
        game.OnRetry -= ResetPuzzle;
        game.OnComplete -= HandleResult;
    }

    private void HandleResult()
    {
        completionSparkles.SetActive(false);
        if (game.HasWon) AudioController.Ins.PlaySFX(winSound);
    }

    private void ResetPuzzle()
    {
        if (boyAnimationState != null) boyAnimationState.Event -= OnBoySound;
        if (transformation != null) transformation.Complete -= FinishTransformation;
        transformation = null;
        if (glasses != null) glasses.Complete -= FinishGlasses;
        glasses = null;
        if (pictureCut != null) pictureCut.Complete -= FinishPictureCut;
        pictureCut = null;
        if (plunger != null) plunger.Complete -= FinishPlunger;
        while (stepAnimations.Count > 0) ReleaseStepAnimation(stepAnimations[stepAnimations.Count - 1]);
        if (legCut != null) legCut.Complete -= FinishLegCut;
        plunger = legCut = null;
        selected = -1;
        restoreDragSkin = false;
        lost = false;
        boyRetched = false;
        completionSparkles.SetActive(false);
        handTime = 0f;
        tutorialHand.gameObject.SetActive(false);
        foreach (Layer layer in layers)
        {
            layer.graphic.gameObject.SetActive(true);
            layer.graphic.timeScale = 1f;
            layer.graphic.Initialize(true);
            layer.current = new List<string>(layer.skins);
            ApplySkin(layer);
        }
        MoveGirlForBath(Vector2.zero);
        Actor("Girl_Gay").gameObject.SetActive(false);
        boyAnimationState = Actor("Boy").AnimationState;
        boyAnimationState.Event += OnBoySound;
        Actor("Girl_Beo").AnimationState.SetAnimation(1, "Roaches idle", true);
        Actor("Girl_Beo").AnimationState.SetAnimation(ScratchTrack, "Scratch head", true);
        foreach (Move move in moves)
        {
            CancelReturn(move);
            move.done = false;
            if (move.held) move.held.gameObject.SetActive(false);
            if (move.resting) move.resting.SetActive(true);
        }
    }

    private SkeletonGraphic Actor(string actor)
    {
        foreach (Layer layer in layers)
            if (layer.graphic.name == actor) return layer.graphic;
        return null;
    }

    private static void ApplySkin(Layer layer)
    {
        if (layer.skins.Length == 0) return;
        Skeleton skeleton = layer.graphic.Skeleton;
        Skin combined = new Skin("appearance");
        foreach (string name in layer.current)
        {
            Skin skin = skeleton.Data.FindSkin(name);
            if (skin != null) combined.AddSkin(skin);
        }
        skeleton.SetSkin(combined);
        skeleton.SetSlotsToSetupPose();
        layer.graphic.AnimationState.Apply(skeleton);
    }

    private void ChangeSkin(string actor, string remove, string add)
    {
        foreach (Layer layer in layers)
        {
            if (layer.graphic.name != actor) continue;
            layer.current.Remove(remove);
            if (add.Length > 0 && !layer.current.Contains(add)) layer.current.Add(add);
            ApplySkin(layer);
            return;
        }
    }

    private void SetHeld(Move move, bool held)
    {
        if (!move.held) return;
        if (move.resting) move.resting.SetActive(!held);
        if (move.dragSourceLayer) move.dragSourceLayer.SetActive(!held);
        if (move.dragSkinLayer)
        {
            foreach (Layer layer in layers)
            {
                if (layer.graphic != move.dragSkinLayer) continue;
                if (held) restoreDragSkin = layer.current.Remove(move.dragSkin);
                else if (restoreDragSkin) layer.current.Add(move.dragSkin);
                if (restoreDragSkin) ApplySkin(layer);
                break;
            }
        }
        if (!held) restoreDragSkin = false;
        move.held.gameObject.SetActive(held);
    }

    private void Play(string clip, bool waitForStep = false)
    {
        if (string.IsNullOrEmpty(clip)) return;
        foreach (Layer layer in layers)
        {
            SkeletonGraphic actor = layer.graphic;
            if (!actor.gameObject.activeSelf) continue;
            if (actor.name == "Girl_Beo" && moves[10].done && clip != moves[10].clip
                && clip != moves[0].clip) continue;
            string name = clip;
            // Both body types drop the same floor pile; the scissors have separate cutting clips.
            if (actor.name == "Leg_Hair" && clip == moves[11].clip) name += " 1";
            if (actor.Skeleton.Data.FindAnimation(name) == null)
                name += moves[10].done ? " 2" : " 1";
            if (actor.Skeleton.Data.FindAnimation(name) == null) continue;
            bool failedDress = actor.name == "Girl_Beo" && name == "Slot 13,1_Keo Bo Vay_Sai";
            bool loop = (actor.name == "Cat" && name == "Slot 2_Keo Thong Bon Cau") || failedDress;
            TrackEntry entry = actor.AnimationState.SetAnimation(0, name, loop);
            if (failedDress) entry.TimeScale = 1.25f;
            if (waitForStep && actor.name == moves[0].clip && name == moves[0].clip)
                entry.Event += OnFrogBite;
            else if (waitForStep && actor.name == moves[10].clip && name == moves[10].clip)
                entry.Event += OnMosquitoEvent;
            else if (waitForStep && name == "Slot 9_Keo Dong Rac 2")
                entry.Event += OnBinLidClosed;
            else if (actor.name == "Boy" && name == "Outro_Lose")
                entry.Event += OnBoyRetch;
            else if (actor.name == "Girl_Beo" && name == "Thao Tac Sai")
                entry.Event += OnRopeSnap;
            if (waitForStep && (!loop || lost))
            {
                stepAnimations.Add(entry);
                entry.Complete += ReleaseStepAnimation;
                entry.End += ReleaseStepAnimation;
            }
            if (actor.name == moves[1].clip && name == moves[1].clip)
            {
                plunger = entry;
                entry.Complete += FinishPlunger;
            }
            else if (clip == moves[3].clip && (actor.name == "Girl_Beo" || actor.name == "Girl_Gay"))
            {
                glasses = entry;
                entry.Complete += FinishGlasses;
            }
            else if (actor.name == moves[11].clip && clip == moves[11].clip)
            {
                legCut = entry;
                entry.Complete += FinishLegCut;
            }
            if (name == "Slot 13_Keo Keo Buc Anh")
            {
                pictureCut = entry;
                entry.Event += OnDressThrown;
                entry.Complete += FinishPictureCut;
                actor.AnimationState.AddAnimation(0, name + "_Loop", true, entry.Animation.Duration);
                continue;
            }
            if (clip == moves[10].clip && actor.name == "Girl_Beo")
            {
                transformation = entry;
                entry.Complete += FinishTransformation;
                continue;
            }
            if (actor.Skeleton.Data.FindAnimation(name + "_Loop") != null)
                actor.AnimationState.AddAnimation(0, name + "_Loop", true,
                    waitForStep ? entry.Animation.Duration : 0);
            else if ((name == "Slot 15_Keo Co Gai" && actor.name == "Slot 2_Keo Thong Bon Cau")
                || (name == "Slot 13,1_Keo Bo Vay_Dung" && actor.name == "Girl_Gay"))
                actor.AnimationState.AddAnimation(0, "Act 1", true, entry.Animation.Duration);
        }
    }

    private void FinishTransformation(TrackEntry entry)
    {
        entry.Complete -= FinishTransformation;
        transformation = null;
        SkeletonGraphic full = Actor("Girl_Beo");
        if (moves[0].done) full.gameObject.SetActive(false);
        else full.AnimationState.SetAnimation(2, "Hide full body", false);
    }

    private void FinishPlunger(TrackEntry entry)
    {
        entry.Complete -= FinishPlunger;
        plunger = null;
        ChangeSkin("Slot 2_Keo Thong Bon Cau", "dirty_water", "");
    }

    private void FinishGlasses(TrackEntry entry)
    {
        entry.Complete -= FinishGlasses;
        glasses = null;
        ChangeSkin("Girl_Beo", "glass_cp", "");
        ChangeSkin("Girl_Gay", "glass_thin", "");
    }

    private void ReleaseStepAnimation(TrackEntry entry)
    {
        entry.Event -= OnFrogBite;
        entry.Event -= OnMosquitoEvent;
        entry.Event -= OnBinLidClosed;
        entry.Event -= OnDressThrown;
        entry.Event -= OnRopeSnap;
        entry.Complete -= ReleaseStepAnimation;
        entry.End -= ReleaseStepAnimation;
        if (entry.Animation.Name == "Slot 13,1_Keo Bo Vay_Sai") entry.TimeScale = 1f;
        stepAnimations.Remove(entry);
    }

    private void OnMosquitoEvent(TrackEntry entry, Spine.Event cue)
    {
        if (cue.Data.Name == "prick" && mosquitoPrickSound)
            AudioController.Ins.PlaySFX(mosquitoPrickSound);
        else if (cue.Data.Name == "drink" && mosquitoDrinkSound)
            AudioController.Ins.PlaySFX(mosquitoDrinkSound);
    }

    private void OnFrogBite(TrackEntry entry, Spine.Event cue)
    {
        if (cue.Data.Name == "bite" && moves[0].actionSound)
            AudioController.Ins.PlaySFX(moves[0].actionSound);
    }

    private void OnBinLidClosed(TrackEntry entry, Spine.Event cue)
    {
        if (cue.Data.Name == "lid_closed" && binLidSound)
            AudioController.Ins.PlaySFX(binLidSound);
    }

    private void OnDressThrown(TrackEntry entry, Spine.Event cue)
    {
        if (cue.Data.Name == "dress_thrown" && dressThrowSound)
            AudioController.Ins.PlaySFX(dressThrowSound);
    }

    private void OnBoyRetch(TrackEntry entry, Spine.Event cue)
    {
        if (cue.Data.Name != "retch") return;
        entry.Event -= OnBoyRetch;
        boyRetched = true;
        if (lost && boyRetchSound) AudioController.Ins.PlaySFX(boyRetchSound);
    }

    private void OnBoySound(TrackEntry entry, Spine.Event cue)
    {
        if (cue.Data.Name == "door_knock" && doorKnockSound)
            AudioController.Ins.PlaySFX(doorKnockSound);
        else if (cue.Data.Name == "laser_scan" && laserScanSound)
            AudioController.Ins.PlaySFX(laserScanSound);
        else if (cue.Data.Name == "heart_eyes" && heartWowSound)
            AudioController.Ins.PlaySFX(heartWowSound);
    }

    private void OnRopeSnap(TrackEntry entry, Spine.Event cue)
    {
        if (cue.Data.Name == "rope_snap" && ropeSnapSound)
            AudioController.Ins.PlaySFX(ropeSnapSound);
    }

    private void FinishLegCut(TrackEntry entry)
    {
        entry.Complete -= FinishLegCut;
        legCut = null;
        ChangeSkin("Girl_Beo", "leg_hair_cp", "");
        ChangeSkin("Girl_Gay", "leg_hair_thin", "");
        ChangeSkin("Slot 12_Keo Cai Keo", "", "leg_hair_cut");
    }

    private void FinishPictureCut(TrackEntry entry)
    {
        entry.Complete -= FinishPictureCut;
        pictureCut = null;
        ChangeSkin("Slot 12_Keo Cai Keo", "girl_pic", "");
    }

    private void PlayRoomOutro()
    {
        if (moves[2].done) // The mop has cleared the floor, walls and toilet.
        {
            Skeleton background = Actor("BG").Skeleton;
            background.SetSkin("no");
            background.SetSlotsToSetupPose();
        }
        Play("Outro");
        if (doorOpenSound) AudioController.Ins.PlaySFX(doorOpenSound);
    }

    private IEnumerator InspectRoom()
    {
        while (stepAnimations.Count > 0) yield return null;
        Play(lost ? "Outro_Lose" : "Outro_Win", true);
        PlayRoomOutro();
        if (lost)
        {
            while (!boyRetched) yield return null;
        }
        else
        {
            while (stepAnimations.Count > 0) yield return null;
        }
    }

    private bool Available(int index)
    {
        Move move = moves[index];
        if (move.requires == 1 && plunger != null) return false;
        if (move.requires == 11 && legCut != null) return false;
        if (move.requires == 12 && pictureCut != null) return false;
        return !move.done && (move.requires < 0 || moves[move.requires].done);
    }

    private Vector2 Point(PointerEventData e)
    {
        Vector2 position;
        RectTransformUtility.ScreenPointToLocalPointInRectangle((RectTransform)transform,
            e.position, e.pressEventCamera, out position);
        return position;
    }

    public void OnPointerDown(PointerEventData e)
    {
        if (selected >= 0 || game.IsComplete || lost) return;
        handTime = 0f;
        tutorialHand.gameObject.SetActive(false);
        origin = Point(e);
        float best = float.MaxValue;
        for (int i = 0; i < moves.Length; i++)
        {
            Move move = moves[i];
            if (!Available(i) || !move.source.Contains(origin)) continue;
            float distance = (origin - move.source.center).sqrMagnitude;
            if (distance >= best) continue;
            selected = i;
            best = distance;
        }
        if (selected < 0) return;
        pointer = e.pointerId;
        Move item = moves[selected];
        CancelReturn(item);
        if (item.pickupSound) AudioController.Ins.PlaySFX(item.pickupSound);
        if (item.held)
        {
            SetHeld(item, true);
            item.held.anchoredPosition = origin + item.dragOffset;
        }
    }

    public void OnDrag(PointerEventData e)
    {
        if (selected < 0 || pointer != e.pointerId) return;
        Move item = moves[selected];
        if (item.held) item.held.anchoredPosition = Point(e) + item.dragOffset;
        if (item.name == "Bath")
            MoveGirlForBath(Point(e) - origin);
    }

    private void MoveGirlForBath([Bridge.Ref] Vector2 offset)
    {
        Actor("Girl_Beo").rectTransform.anchoredPosition = offset;
        Actor("Girl_Gay").rectTransform.anchoredPosition = offset;
    }

    public void OnPointerUp(PointerEventData e)
    {
        if (selected < 0 || pointer != e.pointerId) return;
        Vector2 point = Point(e);
        int index = selected;
        selected = -1;
        Move move = moves[index];
        if (move.returnDuration > 0f)
        {
            Vector2 heldPosition = point + move.dragOffset;
            move.held.anchoredPosition = heldPosition;
            if (stepAnimations.Count > 0 || game.IsComplete || !move.target.Contains(heldPosition))
            {
                move.returning = StartCoroutine(ReturnToFloor(move, heldPosition));
                return;
            }
            move.held.gameObject.SetActive(false);
            Finish(index);
            return;
        }
        SetHeld(move, false);
        if (move.name == "Bath")
            MoveGirlForBath(Vector2.zero);
        if (stepAnimations.Count > 0 || game.IsComplete) return;
        if (move.name == "Glasses")
        {
            if (move.source.Contains(point) || point.y <= origin.y - 35f) Finish(index);
            return;
        }
        if ((point - origin).sqrMagnitude < 225f) return;
        // Both scissor cuts start at the same tool and may be made in either order.
        if (move.name == "Legs" || move.name == "Picture")
        {
            if (Available(11) && moves[11].target.Contains(point)) index = 11;
            else if (Available(12) && moves[12].target.Contains(point)) index = 12;
            move = moves[index];
        }
        if (!move.target.Contains(point)) return;
        if (move.excludedTarget.Contains(point) || (move.name == "Rope" && moves[10].done)) return;
        Finish(index);
    }

    private void CancelReturn(Move move)
    {
        if (move.returning == null) return;
        StopCoroutine(move.returning);
        move.returning = null;
    }

    private IEnumerator ReturnToFloor(Move move, [Bridge.Ref] Vector2 from)
    {
        Vector2 home = ((RectTransform)move.resting.transform).anchoredPosition;
        for (float elapsed = 0f; elapsed < move.returnDuration; elapsed += Time.deltaTime)
        {
            float remaining = 1f - elapsed / move.returnDuration;
            move.held.anchoredPosition = Vector2.Lerp(from, home, 1f - remaining * remaining);
            yield return null;
        }
        move.held.anchoredPosition = home;
        move.held.gameObject.SetActive(false);
        move.resting.SetActive(true);
        move.returning = null;
    }

    private void Finish(int index)
    {
        Move move = moves[index];
        bool thin = moves[10].done;
        if (move.name != "Frog" && move.actionSound) AudioController.Ins.PlaySFX(move.actionSound);
        if (move.name == "Rope" || (move.name == "Dress" && !thin))
        {
            lost = true;
            Actor("Girl_Beo").AnimationState.ClearTrack(ScratchTrack);
            if (move.name == "Rope") ChangeSkin("Girl_Beo", "", "body_tied");
            else
            {
                ChangeSkin("Slot 12_Keo Cai Keo", "dress", "");
                ChangeSkin("Girl_Beo", "body_cp", "girl_fail");
                if (dressBoomSound) AudioController.Ins.PlaySFX(dressBoomSound);
            }
            Play(move.name == "Rope" ? "Thao Tac Sai" : "Slot 13,1_Keo Bo Vay_Sai", true);
            game.LoseFromMove(1f, InspectRoom());
            return;
        }
        move.done = true;
        if (move.resting) move.resting.SetActive(false);
        string full = "Girl_Beo";
        string slim = "Girl_Gay";
        string scissors = "Slot 12_Keo Cai Keo";
        switch (move.name)
        {
            case "Frog":
                if (!thin) Actor(full).AnimationState.ClearTrack(ScratchTrack);
                Actor(full).AnimationState.ClearTrack(1);
                break;
            case "Glasses":
                ChangeSkin(full, "glass_eyes_cp", moves[9].done ? "" : "squinty_eyes_cp");
                ChangeSkin(slim, "glass_eye__thin", moves[9].done ? "" : "squinty_eyes__thin");
                break;
            case "Lens":
                ChangeSkin(full, "glass_eyes_cp", "");
                ChangeSkin(slim, "glass_eye__thin", "");
                ChangeSkin(full, "squinty_eyes_cp", "");
                ChangeSkin(slim, "squinty_eyes__thin", "");
                break;
            case "Mosquito":
                Actor(full).AnimationState.ClearTrack(ScratchTrack);
                Actor(slim).gameObject.SetActive(true);
                break;
            case "Mop": ChangeSkin("Slot 2_Keo Thong Bon Cau", "dirty_toilet", ""); break;
            case "Poop": Actor("Cuc_Shit").gameObject.SetActive(false); break;
            case "Picture": ChangeSkin(scissors, "", "dress"); break;
            case "Hair":
                ChangeSkin(full, "hair_cp_1", "hair_thin_2");
                ChangeSkin(slim, "hair_thin_1", "hair_thin_2");
                ChangeSkin(scissors, "leg_hair_cut", "");
                Actor("Leg_Hair").gameObject.SetActive(false);
                break;
            case "Dress":
                ChangeSkin(scissors, "dress", "");
                ChangeSkin(slim, "body_thin", "body_pretty");
                break;
            case "Makeup":
                ChangeSkin(full, "buck_teeth_cp", "");
                ChangeSkin(slim, "noise__thin", "face_pretty");
                break;
            case "Bath":
                ChangeSkin(full, "dirty", "");
                ChangeSkin(slim, "dirty", "");
                break;
        }
        if (index == 11 || index == 12)
            moves[11].resting.SetActive(!moves[11].done || !moves[12].done);
        if (index == 6 || index == 7)
            Play(moves[6].done && moves[7].done ? "Slot 9_Keo Dong Rac 2" : "Slot 9_Keo Dong Rac 1", true);
        else Play(move.clip, true);
        game.UpdateStep(InspectRoom(), 1f);
        if (game.HasWon) completionSparkles.SetActive(true);
    }

    private void Update()
    {
        const float idleDelay = 3f;
        const float gestureDuration = 2f;
        Move hint = moves[6].done || moves[7].done ? moves[1] : moves[7];
        bool canGuide = selected < 0 && !game.IsComplete && stepAnimations.Count == 0
            && hint.returning == null && !hint.done;
        handTime = canGuide ? handTime + Time.deltaTime : 0f;
        bool show = handTime >= idleDelay;
        tutorialHand.gameObject.SetActive(show);
        if (!show) return;

        float phase = Mathf.Repeat(handTime - idleDelay, gestureDuration);
        tutorialHand.anchoredPosition = Vector2.Lerp(hint.source.center, hint.target.center,
            Mathf.SmoothStep(0, 1, Mathf.InverseLerp(0.3f, 1.6f, phase)));
    }
}
