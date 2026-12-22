using System;
using System.Collections;
using System.Collections.Generic;
using UnityEngine;
using UnityEngine.EventSystems;
using Spine;
using Spine.Unity;

// Level 97 "Spend the money to clean up the room" - same flow as the BTNS prefab L_097, everything runs in parallel:
//  - 11 bills, each usable on any open spot (10 spots + the door).
//  - Floor trash / table trash -> bin; the bin only works once the carton spot has been paid for.
//  - Blanket off -> bug spray off -> spray animation -> the boy can be dragged into the (paid) bathroom -> pay the boy.
//  - Paying the door ends the level: WIN when everything above is finished, LOSE otherwise.
public class Level97Controller : MonoBehaviour, IPlayableLevel {
    public static Level97Controller Instance { get; private set; }

    public RectTransform levelRoot, dragLayer;
    public GameObject winPanel, losePanel;
    public L90Hint hint;
    [Tooltip("Where the 2nd tutorial grabs the floor trash (one of its HitBoxes, away from the blanket).")]
    public RectTransform trashHintFrom;

    [Header("Spine")]
    public SkeletonGraphic girl;
    public SkeletonGraphic[] idleSpines;

    [Header("Interaction")]
    public L97Draggable[] items;
    public L97Target[] targets;
    public L97Target doorTarget;

    [Header("L_097 side quests")]
    public L97Draggable floorTrash;
    public L97Draggable tableTrash, blanket, spray, boy;
    public L97Target cartonTarget, wcTarget, boyTarget;
    public SkeletonGraphic man, bin, wc, sprayFx;
    [Tooltip("Drop areas switched on by the flow.")]
    public RectTransform binArea, bathArea;
    [Tooltip("SpineSkinMixer.preSkinsName of L_097.")]
    public string[] manSkins = { "chair_old", "bugspray", "blanket", "man_1" };

    [Header("Audio")]
    public AudioClip bgm;
    public AudioClip tapSfx, winSound, loseSound;
    public AudioClip paySfx, trashSfx, blanketSfx, spraySfx, bathSfx, boyUpgradeSfx, doorSfx, girlLoveSfx, girlVomitSfx;

    public GameState CurrentState { get; private set; }
    public int CompletedSteps { get; private set; }
    public int RequiredStepsToWin {
        get {
            int n = 0;
            if (targets != null) for (int i = 0; i < targets.Length; i++) if (targets[i] != null && targets[i].countsProgress) n++;
            if (floorTrash != null) n++;
            if (tableTrash != null) n++;
            if (blanket != null) n++;
            if (spray != null) n++;
            if (boy != null) n++;
            return n;
        }
    }
    public event Action<int, int> OnStepUpdated;
    public L97Draggable DraggingItem { get; set; }
    public bool CanInteract { get { return CurrentState == GameState.Playing; } }

    // Moments in Outro_Win / Outro_Lose where the girls' faces change.
    const float LoveTime = 2.33f, VomitTime = 2.5f;
    bool ended; float idle; bool billHintShown, trashHintShown;
    AudioSource music, effects;
    readonly List<string> activeSkins = new List<string>();
    string manLoop = "Act 1"; int trashCount; bool boyBathed;

    void Awake() {
        Instance = this; CurrentState = GameState.Playing;
        music = gameObject.AddComponent<AudioSource>(); music.playOnAwake = false; music.loop = true;
        effects = gameObject.AddComponent<AudioSource>(); effects.playOnAwake = false;
        if (winPanel != null) winPanel.SetActive(false);
        if (losePanel != null) losePanel.SetActive(false);
        if (boyTarget != null) boyTarget.locked = true;
        SetActive(binArea, false); SetActive(bathArea, false);
        SetActive(spray, false); SetActive(boy, false);
    }

    void Start() {
        if (idleSpines != null)
            for (int i = 0; i < idleSpines.Length; i++) Play(idleSpines[i], "Act 1", true);
        Play(girl, "Act 1", true);
        for (int i = 0; i < manSkins.Length; i++) activeSkins.Add(manSkins[i]);
        ApplyManSkins();
        if (bgm != null) { music.clip = bgm; music.volume = 0.4f; music.Play(); }
        Publish();
        RefreshHint();
    }

    void OnDestroy() { if (Instance == this) Instance = null; }

    // ---------- interaction ----------
    // "targets" is ordered by the depth of the L_097 colliders, so overlapping spots resolve the same way.
    public L97Target FindTarget(Vector2 center, Camera cam) {
        if (targets == null) return null;
        for (int i = 0; i < targets.Length; i++) {
            var t = targets[i];
            if (t == null || !t.CanAccept) continue;
            if (RectTransformUtility.RectangleContainsScreenPoint((RectTransform)t.transform, center, cam)) return t;
        }
        return null;
    }

    public void OnDragStarted(L97Draggable item) {
        DraggingItem = item; idle = 0;
        if (hint != null) hint.Hide();
        Sfx(tapSfx);
        RemoveManSkin(item.manSkin);
    }

    public void OnItemReturned(L97Draggable item) {
        idle = 0; AddManSkin(item.manSkin);
        // A failed drag brings the unfinished tutorial back.
        if (CanInteract) RefreshHint();
    }

    public void OnItemDropped(L97Draggable item, L97Target target) {
        idle = 0;
        // A tutorial is finished only once its action has been done successfully.
        if (target != null) billHintShown = true;
        if (item == floorTrash || item == tableTrash) trashHintShown = true;
        if (hint != null) hint.Hide();
        if (target != null) PayTarget(target);
        else {
            CompletedSteps++; Publish();
            if (item == floorTrash || item == tableTrash) StartCoroutine(TrashRoutine());
            else if (item == blanket) { Sfx(blanketSfx); PlayMan(null, "Slot 4.1_Keo Cai Chan"); SetActive(spray, true); }
            else if (item == spray) StartCoroutine(SprayRoutine());
            else if (item == boy) StartCoroutine(BathRoutine());
        }
        if (CanInteract) RefreshHint();
    }

    void PayTarget(L97Target target) {
        bool win = target == doorTarget && AllFinished();
        if (target.spineA == man && target != boyTarget) {
            // Chair: swap the skin, then go back to whatever the man was doing.
            if (!string.IsNullOrEmpty(target.addSkin)) activeSkins.Add(target.addSkin);
            RemoveManSkin(target.removeSkin);
            target.loopA = manLoop;
        } else if (target == boyTarget) manLoop = target.loopA;
        float wait = target.Execute();
        Sfx(paySfx);
        if (target == boyTarget) Sfx(boyUpgradeSfx);
        if (target.countsProgress) { CompletedSteps++; Publish(); }
        if (target == doorTarget) StartCoroutine(win ? WinRoutine() : LoseRoutine());
        else if (target == cartonTarget) StartCoroutine(ActivateAfter(binArea, wait));
        else if (target == wcTarget) StartCoroutine(ActivateAfter(bathArea, wait));
    }

    // IsAllActionsCompleted on the door of L_097.
    bool AllFinished() {
        for (int i = 0; i < targets.Length; i++)
            if (targets[i] != null && targets[i] != doorTarget && !targets[i].Done) return false;
        return boyBathed && IsDone(floorTrash) && IsDone(tableTrash) && IsDone(blanket) && IsDone(spray);
    }

    static bool IsDone(L97Draggable d) { return d == null || d.Done; }
    static void SetActive(Component c, bool on) { if (c != null) c.gameObject.SetActive(on); }

    IEnumerator ActivateAfter(RectTransform area, float wait) {
        yield return new WaitForSeconds(wait);
        SetActive(area, true);
        // The bin opening is what starts the second tutorial.
        if (area == binArea && CanInteract) RefreshHint();
    }

    // SpineAnimNameList: the 1st trash plays Keo Rac 1, the 2nd Keo Rac 2; the bin is closed meanwhile.
    IEnumerator TrashRoutine() {
        trashCount++; Sfx(trashSfx);
        string anim = trashCount == 1 ? "Slot 11_Keo Rac 1" : "Slot 11_Keo Rac 2";
        SetActive(binArea, false);
        Play(bin, anim, false); Queue(bin, anim + "_Loop", true);
        yield return new WaitForSeconds(Duration(bin, anim));
        SetActive(binArea, true);
    }

    IEnumerator SprayRoutine() {
        const string anim = "Slot 4.1.1_Keo Binh Xit";
        Sfx(spraySfx);
        Play(sprayFx, anim, false); Queue(sprayFx, anim + "_Loop", true);
        yield return new WaitForSeconds(Duration(sprayFx, anim));
        SetActive(boy, true);
    }

    IEnumerator BathRoutine() {
        const string anim = "Slot 4.1.2_Thanh Nien Tam";
        Sfx(bathSfx);
        PlayMan(anim, anim + "_Loop");
        Play(wc, anim, false); Queue(wc, anim + "_Loop", true);
        yield return new WaitForSeconds(Mathf.Max(Duration(man, anim), Duration(wc, anim)));
        boyBathed = true;
        if (boyTarget != null) boyTarget.locked = false;
    }

    // ---------- man skins (SpineSkinMixer) ----------
    void PlayMan(string once, string loop) {
        manLoop = loop;
        if (string.IsNullOrEmpty(once)) Play(man, loop, true);
        else { Play(man, once, false); Queue(man, loop, true); }
    }

    void AddManSkin(string skin) {
        if (string.IsNullOrEmpty(skin) || activeSkins.Contains(skin)) return;
        activeSkins.Add(skin); ApplyManSkins();
    }

    void RemoveManSkin(string skin) {
        if (string.IsNullOrEmpty(skin)) return;
        activeSkins.Remove(skin); ApplyManSkins();
    }

    void ApplyManSkins() {
        if (man == null) return;
        if (man.AnimationState == null) man.Initialize(false);
        var mixed = new Skin("Mixed");
        for (int i = 0; i < activeSkins.Count; i++) {
            var s = man.Skeleton.Data.FindSkin(activeSkins[i]);
            if (s != null) mixed.AddSkin(s);
        }
        man.Skeleton.SetSkin(mixed);
        man.Skeleton.SetSlotsToSetupPose();
        man.AnimationState.Apply(man.Skeleton);
    }

    void Sfx(AudioClip clip) { if (clip != null && effects != null) effects.PlayOneShot(clip); }

    // ---------- flow ----------
    IEnumerator WinRoutine() {
        CurrentState = GameState.Win; ClearHint();
        Play(girl, "Outro_Win", false); Queue(girl, "Outro_Win_Loop", true);
        Sfx(doorSfx);
        // The popup only opens once the outro has played out in full.
        float total = OutroLength("Outro_Win"), react = Mathf.Min(LoveTime, total);
        yield return new WaitForSeconds(react);
        Sfx(girlLoveSfx);
        yield return new WaitForSeconds(total - react);
        music.Stop(); Sfx(winSound);
        if (winPanel != null) winPanel.SetActive(true);
        NotifyEnded();
    }

    IEnumerator LoseRoutine() {
        CurrentState = GameState.Lose; ClearHint();
        Play(girl, "Outro_Lose", false); Queue(girl, "Outro_Lose_Loop", true);
        Sfx(doorSfx);
        float total = OutroLength("Outro_Lose"), react = Mathf.Min(VomitTime, total);
        yield return new WaitForSeconds(react);
        Sfx(girlVomitSfx);
        yield return new WaitForSeconds(total - react);
        music.Stop(); Sfx(loseSound);
        if (losePanel != null) losePanel.SetActive(true);
        NotifyEnded();
    }

    // Full outro length plus a short beat. Falls back to the authored clip length of L_097
    // in case the skeleton has not been initialised yet (Duration would return 0).
    float OutroLength(string anim) {
        float d = Duration(girl, anim);
        if (d < 0.01f) d = 2.67f;
        return d + 0.4f;
    }

    public void TriggerTimeoutLose() {
        if (CurrentState != GameState.Playing) return;
        if (DraggingItem != null) DraggingItem.ReturnHome();
        StopAllCoroutines();
        StartCoroutine(LoseRoutine());
    }

    // ---------- hint ----------
    // Exactly two tutorials, looping until the player does the action, right away (no idle wait):
    //  1. a bill -> the carton, as soon as the level starts,
    //  2. the trash -> the bin, as soon as the bin opens.
    // A drag hides the hand; if the drag fails it comes back, once the action succeeds it is gone for good.
    void RefreshHint() {
        if (hint == null || !CanInteract || DraggingItem != null || hint.IsShowing) return;
        if (!billHintShown && cartonTarget != null && cartonTarget.CanAccept) {
            var bill = FirstFreeBill();
            if (bill == null) return;
            hint.Show(bill, (RectTransform)cartonTarget.transform);
            return;
        }
        if (!trashHintShown && binArea != null && binArea.gameObject.activeInHierarchy) {
            RectTransform from = null;
            if (floorTrash != null && !floorTrash.Done && floorTrash.gameObject.activeInHierarchy)
                from = trashHintFrom != null ? trashHintFrom : (RectTransform)floorTrash.transform;
            else if (tableTrash != null && !tableTrash.Done && tableTrash.gameObject.activeInHierarchy)
                from = (RectTransform)tableTrash.transform;
            if (from == null) return;
            hint.Show(from, binArea);
        }
    }

    RectTransform FirstFreeBill() {
        if (items == null) return null;
        for (int i = 0; i < items.Length; i++)
            if (items[i] != null && !items[i].Done && items[i].gameObject.activeInHierarchy) return (RectTransform)items[i].transform;
        return null;
    }

    void ClearHint() { idle = 0; if (hint != null) hint.Hide(); }

    // ---------- spine helpers (same Luna-safe pattern as Level 90) ----------
    public static void Play(SkeletonGraphic sg, string anim, bool loop) {
        if (sg == null || string.IsNullOrEmpty(anim)) return;
        if (sg.AnimationState == null) sg.Initialize(false);
        if (sg.Skeleton.Data.FindAnimation(anim) != null) sg.AnimationState.SetAnimation(0, anim, loop);
    }

    public static void Queue(SkeletonGraphic sg, string anim, bool loop) {
        if (sg == null || string.IsNullOrEmpty(anim) || sg.AnimationState == null) return;
        if (sg.Skeleton.Data.FindAnimation(anim) != null) sg.AnimationState.AddAnimation(0, anim, loop, 0);
    }

    public static float Duration(SkeletonGraphic sg, string anim) {
        if (sg == null || string.IsNullOrEmpty(anim) || sg.Skeleton == null) return 0;
        var a = sg.Skeleton.Data.FindAnimation(anim);
        return a != null ? a.Duration : 0;
    }

    void Publish() { if (OnStepUpdated != null) OnStepUpdated(CompletedSteps, RequiredStepsToWin); }
    void NotifyEnded() { if (ended) return; ended = true; Luna.Unity.LifeCycle.GameEnded(); }
    public void OnCTAButtonClicked() { NotifyEnded(); Luna.Unity.Playable.InstallFullGame(); }
}
