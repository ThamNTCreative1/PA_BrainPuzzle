using System;
using System.Collections;
using UnityEngine;
using Spine.Unity;

// Level 107 "Unlock his inner femboy": drag tickets onto room objects, 14 steps, lose only on timeout.
public class Level107Controller : MonoBehaviour, IPlayableLevel {
    public static Level107Controller Instance { get; private set; }

    public RectTransform levelRoot, dragLayer;
    public GameObject winPanel, losePanel;
    public L107Hint hint;
    public float hintDelay = 4f;
    public L107Receiver[] receivers;
    public L107Draggable[] items;

    [Header("Spine")]
    public SkeletonGraphic door, man, boi;
    public Vector2 manEndPosition = new Vector2(190.25f, -685.5f);

    [Header("Audio")]
    public AudioClip bgm, winSound, loseSound;
    public AudioClip introVoice, roomDoneVoice, boyfriendVoice, revealVoice;
    public AudioClip winLaugh, winYay, winKiss, loseAngry;
    public float introDelay = 1f;

    public GameState CurrentState { get; private set; }
    public int CompletedSteps { get; private set; }
    public int RequiredStepsToWin { get; private set; }
    public event Action<int, int> OnStepUpdated;
    public L107Draggable DraggingItem { get; set; }
    public bool CanInteract { get { return CurrentState == GameState.Playing; } }

    const float RevealDelay = 2.233f, WinPanelDelay = 4.5f, LosePanelDelay = 3f;
    bool ended; float idle;
    AudioSource music, effects, voice;

    void Awake() {
        Instance = this; CurrentState = GameState.Playing;
        music = gameObject.AddComponent<AudioSource>(); music.playOnAwake = false; music.loop = true;
        effects = gameObject.AddComponent<AudioSource>(); effects.playOnAwake = false;
        voice = gameObject.AddComponent<AudioSource>(); voice.playOnAwake = false;
        if (winPanel != null) winPanel.SetActive(false);
        if (losePanel != null) losePanel.SetActive(false);
        receivers = levelRoot.GetComponentsInChildren<L107Receiver>(true);
        items = levelRoot.GetComponentsInChildren<L107Draggable>(true);
        for (int i = 0; i < receivers.Length; i++) receivers[i].Initialize();
        RequiredStepsToWin = receivers.Length;
    }

    void Start() {
        if (bgm != null) { music.clip = bgm; music.volume = 0.4f; music.Play(); }
        StartCoroutine(PlayVoice(introVoice, introDelay));
        Publish();
        if (hint != null) hint.ShowNext();
    }

    void OnDestroy() { if (Instance == this) Instance = null; }

    void Update() {
        if (!CanInteract || DraggingItem != null) return;
        idle += Time.unscaledDeltaTime;
        if (idle >= hintDelay && hint != null && !hint.IsShowing) hint.ShowNext();
    }

    public void HideHint() { idle = 0; if (hint != null) hint.Hide(); }

    // Smallest receivable zone under the finger wins, so foreground props beat the room floor.
    public L107Receiver FindAt(Vector2 point, Camera cam, L107Draggable item) {
        if (!CanInteract) return null;
        L107Receiver best = null; float bestArea = 0;
        for (int i = 0; i < receivers.Length; i++) {
            var r = receivers[i];
            if (!r.CanReceive(item, this)) continue;
            float a = r.HitArea(point, cam);
            if (a > 0 && (best == null || a < bestArea)) { best = r; bestArea = a; }
        }
        return best;
    }

    public bool TryReceive(L107Receiver r, L107Draggable item) {
        if (!CanInteract || r == null || !r.CanReceive(item, this)) return false;
        HideHint();
        item.Consume(); r.Complete(); CompletedSteps++; Publish();

        if (r.sfx != null) effects.PlayOneShot(r.sfx);
        if (r.sfx2 != null) StartCoroutine(PlaySfx(r.sfx2, r.sfx2Delay));
        if (r.skeleton != null) {
            if (!string.IsNullOrEmpty(r.skin)) SetSkin(r.skeleton, r.skin);
            if (!string.IsNullOrEmpty(r.animation)) Play(r.skeleton, r.animation, r.loop);
        }

        float voiceEnd = 0;
        if (r.voice != null) { StartCoroutine(PlayVoice(r.voice, 0)); voiceEnd = r.voice.length; }
        if (r.voice2 != null) { StartCoroutine(PlayVoice(r.voice2, voiceEnd + 0.1f)); voiceEnd += 0.1f + r.voice2.length; }

        if (CompletedSteps >= RequiredStepsToWin) {
            CurrentState = GameState.Win;
            StartCoroutine(WinRoutine());
        } else if (CompletedSteps == RequiredStepsToWin - 1) {
            // Room is done; only the door remains.
            StartCoroutine(PlayVoice(roomDoneVoice, voiceEnd + 0.15f));
        }
        return true;
    }

    IEnumerator WinRoutine() {
        HideHint();
        if (door != null) { SetSkin(door, "pink"); Play(door, "action", false); Queue(door, "win", false); }
        if (man != null) { Play(man, "action", false); Queue(man, "win", true); }
        StartCoroutine(PlayVoice(boyfriendVoice, 0));
        if (winLaugh != null) effects.PlayOneShot(winLaugh);
        StartCoroutine(PlaySfx(winYay, 0.8f));
        yield return new WaitForSeconds(RevealDelay);
        if (boi != null) Play(boi, "win", true);
        if (man != null) StartCoroutine(MoveMan(0.35f));
        if (winKiss != null) effects.PlayOneShot(winKiss);
        StartCoroutine(PlayVoice(revealVoice, 0));
        yield return new WaitForSeconds(WinPanelDelay - RevealDelay);
        music.Stop();
        if (winSound != null) effects.PlayOneShot(winSound);
        if (winPanel != null) winPanel.SetActive(true);
        NotifyEnded();
    }

    public void TriggerTimeoutLose() {
        if (CurrentState != GameState.Playing) return;
        if (DraggingItem != null) DraggingItem.ReturnHome();
        CurrentState = GameState.Lose; HideHint();
        StopAllCoroutines(); music.Stop(); effects.Stop(); voice.Stop();
        StartCoroutine(LoseRoutine());
    }

    IEnumerator LoseRoutine() {
        if (door != null) { SetSkin(door, "blue"); Play(door, "action", false); Queue(door, "win", false); }
        if (man != null) { Play(man, "action", false); Queue(man, "lose", true); }
        if (loseAngry != null) effects.PlayOneShot(loseAngry);
        yield return new WaitForSeconds(RevealDelay);
        if (boi != null) Play(boi, "lose", true);
        if (man != null) StartCoroutine(MoveMan(0.35f));
        yield return new WaitForSeconds(LosePanelDelay - RevealDelay);
        if (loseSound != null) effects.PlayOneShot(loseSound);
        if (losePanel != null) losePanel.SetActive(true);
        NotifyEnded();
    }

    IEnumerator MoveMan(float duration) {
        var rt = (RectTransform)man.transform; Vector2 from = rt.anchoredPosition; float t = 0;
        while (t < duration) {
            t += Time.deltaTime; float k = Mathf.Clamp01(t / duration);
            rt.anchoredPosition = Vector2.LerpUnclamped(from, manEndPosition, 1f - (1f - k) * (1f - k));
            yield return null;
        }
        rt.anchoredPosition = manEndPosition;
    }

    IEnumerator PlayVoice(AudioClip clip, float delay) {
        if (clip == null) yield break;
        if (delay > 0) yield return new WaitForSeconds(delay);
        if (CurrentState == GameState.Lose) yield break;
        voice.Stop(); voice.clip = clip; voice.Play();
    }

    IEnumerator PlaySfx(AudioClip clip, float delay) {
        if (clip == null) yield break;
        if (delay > 0) yield return new WaitForSeconds(delay);
        if (CurrentState != GameState.Lose) effects.PlayOneShot(clip);
    }

    public static void Play(SkeletonGraphic sg, string anim, bool loop) {
        if (sg == null || string.IsNullOrEmpty(anim)) return;
        if (sg.AnimationState == null) sg.Initialize(false);
        if (sg.Skeleton.Data.FindAnimation(anim) != null) sg.AnimationState.SetAnimation(0, anim, loop);
    }

    static void Queue(SkeletonGraphic sg, string anim, bool loop) {
        if (sg == null || sg.AnimationState == null) return;
        if (sg.Skeleton.Data.FindAnimation(anim) != null) sg.AnimationState.AddAnimation(0, anim, loop, 0);
    }

    static void SetSkin(SkeletonGraphic sg, string skin) {
        if (sg == null) return;
        if (sg.AnimationState == null) sg.Initialize(false);
        if (sg.Skeleton.Data.FindSkin(skin) == null) return;
        sg.Skeleton.SetSkin(skin); sg.Skeleton.SetSlotsToSetupPose(); sg.AnimationState.Apply(sg.Skeleton);
    }

    void Publish() { if (OnStepUpdated != null) OnStepUpdated(CompletedSteps, RequiredStepsToWin); }
    void NotifyEnded() { if (ended) return; ended = true; Luna.Unity.LifeCycle.GameEnded(); }
    public void OnCTAButtonClicked() { NotifyEnded(); Luna.Unity.Playable.InstallFullGame(); }
}
