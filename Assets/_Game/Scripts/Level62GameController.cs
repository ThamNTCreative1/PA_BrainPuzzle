using System;
using System.Collections;
using System.Collections.Generic;
using Spine;
using Spine.Unity;
using UnityEngine;
using UnityEngine.UI;

/// <summary>Standalone port of L_062. Uses only this project's shared playable UI and input.</summary>
public class Level62GameController : LevelControllerBase
{
    [Serializable]
    public class Step
    {
        public string id;
        public DraggableItem item;
        public string skin;
        public string animation;
        public string prerequisite;
        public DropTargetZone target;
        [NonSerialized] public bool done;
    }

    public SkeletonAnimation spine;
    public Step[] steps;
    public InteractiveZone bagZone;
    public TutorialHand tutorialHand;
    public Button hintButton;
    public GameObject winCanvas;
    public GameObject loseCanvas;
    public AudioClip[] eventClips;
    public AudioClip knifeVoice;
    public AudioClip outroVoice;
    public AudioClip outroVoice2;
    public float idleHintDelay = 4f;

    private readonly HashSet<string> skins = new HashSet<string>();
    private int completed;
    private bool bagOpened;
    private bool busy;
    private bool ended;
    private float idle;
    private bool hintShowing;
    public override int CompletedSteps { get { return completed; } }
    public override int RequiredStepsToWin { get { return steps.Length; } }

    private void Awake()
    {
        Current = this;
        CurrentState = GameState.Intro;
        DraggableItem.InputLocked = true;
    }

    private void Start()
    {
        LunaPlayableAdapter.GameStarted();
        if (SoundManager.Instance != null) SoundManager.Instance.PlayBGM();
        winCanvas.SetActive(false);
        loseCanvas.SetActive(false);
        if (tutorialHand != null) tutorialHand.HideGuide();
        if (hintButton != null) hintButton.onClick.AddListener(ShowHint);
        bagZone.OnInteracted += OpenBag;
        bagZone.isOpen = false;
        spine.Initialize(false);
        spine.timeScale = 1f;
        spine.AnimationState.Event += OnSpineEvent;
        foreach (var s in steps)
        {
            if (!string.IsNullOrEmpty(s.skin) && s.id != "poster") skins.Add(s.skin);
            Step step = s;
            s.item.OnDragStarted += item => { PlayerAction(); SetSkin(step.skin, false); };
            s.item.OnReturned += item => { if (!step.done) SetSkin(step.skin, true); };
            s.item.OnDragEnded += (item, ok) => { if (ok) CompleteStep(step); };
            s.item.enabled = false;
        }
        skins.Add("bag_close");
        ApplySkins();
        StartCoroutine(Intro());
    }

    private IEnumerator Intro()
    {
        yield return new WaitForSeconds(Play("Intro", "Act 1"));
        if (ended) yield break;
        CurrentState = GameState.Playing;
        DraggableItem.InputLocked = false;
        RefreshInputs();
        ShowHint();
    }

    private void Update()
    {
        if (CurrentState != GameState.Playing || busy || hintShowing) return;
        // Only interacting with a valid item delays the hint. Random clicks
        // and holding the pointer over empty space must not restart the timer.
        if (DraggableItem.IsAnyDragging) { idle = 0f; return; }
        idle += Time.deltaTime;
        if (idle >= idleHintDelay) ShowHint();
    }

    private bool Available(Step s)
    {
        if (s.done || ended || CurrentState != GameState.Playing) return false;
        if (s.id == "knife") return completed == RequiredStepsToWin - 1;
        if (s.prerequisite == "bag") return bagOpened;
        if (string.IsNullOrEmpty(s.prerequisite)) return true;
        foreach (var p in steps) if (p.id == s.prerequisite) return p.done;
        return false;
    }

    private void RefreshInputs()
    {
        foreach (var s in steps)
        {
            s.item.enabled = !busy && Available(s);
            s.target.isOpen = !busy && !ended;
        }
        bagZone.isOpen = !busy && !ended && !bagOpened;
    }

    private void OpenBag()
    {
        if (ended || busy || bagOpened || CurrentState != GameState.Playing) return;
        PlayerAction();
        bagOpened = true;
        skins.Remove("bag_close");
        skins.Add("bag_opened");
        skins.Add("poster");
        ApplySkins();
        RefreshInputs();
    }

    private void CompleteStep(Step s)
    {
        if (busy || !Available(s)) return;
        s.done = true;
        SetSkin(s.skin, false);
        completed++;
        RaiseStepUpdated(completed, RequiredStepsToWin);
        StartCoroutine(StepRoutine(s));
    }

    private IEnumerator StepRoutine(Step s)
    {
        PlayerAction();
        busy = true;
        DraggableItem.InputLocked = true;
        RefreshInputs();
        if (s.id == "knife" && knifeVoice != null && SoundManager.Instance != null)
            SoundManager.Instance.PlayVoice(knifeVoice);
        if (s.id == "scarf")
            yield return StartCoroutine(AnimateScarfRemoval(s));
        if (!string.IsNullOrEmpty(s.animation))
            yield return new WaitForSeconds(Play(s.animation, s.id == "knife" ? "Slot 9_Keo Con Dao_Loop" : "Act 1"));
        if (ended) yield break;
        busy = false;
        if (completed == RequiredStepsToWin)
        {
            StartCoroutine(Win());
            yield break;
        }
        DraggableItem.InputLocked = false;
        RefreshInputs();
    }

    private IEnumerator AnimateScarfRemoval(Step step)
    {
        // The source Spine has no scarf clip. Animate the released drag sprite
        // independently because DraggableItem disables its object after a valid drop.
        var source = step.item.GetComponentInChildren<SpriteRenderer>(true);
        if (source == null || source.sprite == null) yield break;
        var go = new GameObject("ScarfRemovalFx");
        go.transform.SetParent(transform, false);
        go.transform.position = source.transform.position;
        go.transform.rotation = source.transform.rotation;
        go.transform.localScale = source.transform.lossyScale;
        var parentScale = transform.lossyScale;
        go.transform.localScale = new Vector3(
            source.transform.lossyScale.x / parentScale.x,
            source.transform.lossyScale.y / parentScale.y, 1f);
        var visual = go.AddComponent<SpriteRenderer>();
        visual.sprite = source.sprite;
        visual.sharedMaterial = source.sharedMaterial;
        visual.sortingLayerID = source.sortingLayerID;
        visual.sortingOrder = 71;
        var start = go.transform.localPosition;
        var direction = start - step.item.transform.localPosition;
        direction.z = 0f;
        if (direction.sqrMagnitude < 0.01f) direction = Vector3.down;
        var end = start + direction.normalized * 1.2f;
        var rotation = go.transform.localRotation;
        const float duration = 0.45f;
        for (float time = 0f; time < duration; time += Time.deltaTime)
        {
            float p = Mathf.Clamp01(time / duration);
            go.transform.localPosition = Vector3.Lerp(start, end, 1f - (1f - p) * (1f - p));
            go.transform.localRotation = rotation * Quaternion.Euler(0f, 0f, -35f * p);
            visual.color = new Color(1f, 1f, 1f, 1f - p);
            yield return null;
        }
        Destroy(go);
    }

    private IEnumerator Win()
    {
        ended = true;
        // Keep the timer stopped while the outro plays.
        CurrentState = GameState.Win;
        DraggableItem.InputLocked = true;
        HideHint();
        RefreshInputs();
        if (outroVoice2 != null && SoundManager.Instance != null) SoundManager.Instance.PlayVoice(outroVoice2);
        yield return new WaitForSeconds(Play("Outro", "Outro_Loop"));
        if (outroVoice != null && SoundManager.Instance != null) SoundManager.Instance.PlayVoice(outroVoice);
        if (SoundManager.Instance != null) SoundManager.Instance.PlaySFX(SoundManager.Instance.sfxCompleteLevel);
        winCanvas.SetActive(true);
        LunaPlayableAdapter.GameEnded();
    }

    public override void TriggerTimeoutLose()
    {
        if (ended) return;
        ended = true;
        StopAllCoroutines();
        CurrentState = GameState.Lose;
        DraggableItem.InputLocked = true;
        HideHint();
        RefreshInputs();
        loseCanvas.SetActive(true);
        LunaPlayableAdapter.GameEnded();
    }

    public override void OnCTAButtonClicked() { LunaPlayableAdapter.InstallFullGame(); }

    public void ShowHint()
    {
        if (CurrentState != GameState.Playing || busy || ended || tutorialHand == null) return;
        foreach (var s in steps)
        {
            if (!Available(s)) continue;
            Vector3 end = s.target.transform.position;
            if (s.target.succeedWhenOutside) end += Vector3.down * (s.target.AreaSize.y + 1f);
            tutorialHand.PlayGuide(s.item.transform.position, end);
            hintShowing = true;
            return;
        }
        if (!bagOpened)
        {
            Vector3 p = bagZone.transform.position;
            tutorialHand.PlayGuide(p, p); // Tap the bag; no swipe needed.
            hintShowing = true;
        }
    }

    private void PlayerAction() { idle = 0f; HideHint(); }
    private void HideHint() { hintShowing = false; if (tutorialHand != null) tutorialHand.HideGuide(); }
    private void SetSkin(string name, bool visible)
    {
        if (string.IsNullOrEmpty(name)) return;
        if (visible) skins.Add(name); else skins.Remove(name);
        ApplySkins();
    }
    private void ApplySkins()
    {
        var skin = new Skin("Level62Items");
        foreach (var name in skins)
        {
            var found = spine.Skeleton.Data.FindSkin(name);
            if (found != null) skin.AddSkin(found);
        }
        spine.Skeleton.SetSkin(skin);
        spine.Skeleton.SetSlotsToSetupPose();
        spine.AnimationState.Apply(spine.Skeleton);
    }
    private float Play(string name, string loop)
    {
        var a = spine.Skeleton.Data.FindAnimation(name);
        if (a == null) { Debug.LogError("[Level62] Missing animation: " + name); return 0f; }
        spine.AnimationState.SetAnimation(0, name, false);
        if (!string.IsNullOrEmpty(loop)) spine.AnimationState.AddAnimation(0, loop, true, 0f);
        return a.Duration;
    }
    private void OnSpineEvent(TrackEntry entry, Spine.Event e)
    {
        if (e == null || SoundManager.Instance == null) return;
        foreach (var clip in eventClips)
            if (clip != null && clip.name == e.Data.Name) { SoundManager.Instance.PlaySFX(clip); return; }
    }
    private void OnDestroy()
    {
        if (hintButton != null) hintButton.onClick.RemoveListener(ShowHint);
        if (bagZone != null) bagZone.OnInteracted -= OpenBag;
        if (spine != null && spine.AnimationState != null) spine.AnimationState.Event -= OnSpineEvent;
        if (Current == this) { Current = null; DraggableItem.InputLocked = false; }
    }
}
