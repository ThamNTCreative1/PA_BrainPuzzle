using System;
using System.Collections;
using UnityEngine;
using UnityEngine.UI;
using Spine.Unity;

// Level 90 "Help the girl choose someone she can trust".
// 6 visitors in a row. Rounds 1-5 (Santa, Police, Doctor, Doll, Dad) are fakes: reveal the clue, then "Hide".
// Pressing "Help" on a fake = lose. Round 6 (Firefighters) is real: tap the radio, then "Help" = win.
public class Level90Controller : MonoBehaviour, IPlayableLevel {
    [Serializable] public class SubLine { public AudioClip clip; [TextArea] public string text; }

    public static Level90Controller Instance { get; private set; }

    public RectTransform levelRoot, dragLayer;
    public GameObject winPanel, losePanel;
    public L90LoseFX loseFx;
    public L90Hint hint;
    public float hintDelay = 4f;
    [Tooltip("Tutorial hand is only shown for the first N progress steps.")]
    public int tutorialSteps = 2;

    [Header("Spine")]
    public SkeletonGraphic girl, it, cut1, cut2, cut3, cut6, radio;

    [Header("Interaction")]
    public Button helpButton, hideButton;
    public L90Draggable knife, sponge, bucket, waterBucket, balloon;
    public L90Tap policeCard, radioTap;

    [Header("Audio")]
    public AudioClip bgm, tapSfx, winSound, loseSound;
    [Tooltip("Electric buzz when the doll robot gets splashed.")]
    public AudioClip zapSfx;
    [Header("Subtitles")]
    public GameObject subtitleRoot;
    public Text subtitle;
    public SubLine[] subLines;
    [TextArea] public string introLine = "Where are the kids? Come out and play";

    public float zapDelay = 1.67f; // electric_doll FX starts at 1.67s of "Slot 3_Keo Xo Nuoc"
    public AudioClip vSanta, vSantaOut, vPolice, vPoliceCard, vPoliceOut, vDoctor, vDoctorOut;
    public AudioClip vDoll, vDollOut, vDad, vDadOut, vFire, vFirePhone, vFireOut;

    public GameState CurrentState { get; private set; }
    public int CompletedSteps { get; private set; }
    // 7 progress steps = the 7 clue actions: knife, police card, sponge, bucket, water bucket, balloon, radio.
    public int RequiredStepsToWin { get { return 7; } }
    public event Action<int, int> OnStepUpdated;
    public L90Draggable DraggingItem { get; set; }
    public bool CanInteract { get { return CurrentState == GameState.Playing; } }

    const float Clip = 1.333f;
    bool ended, choiceTutDone, hintSwing; float idle; int choice; L90Tap expectedTap, tapped;
    RectTransform hintFrom, hintTo; Vector2 helpHome;
    AudioSource music, effects, voice;
    float subHideAt;

    void Awake() {
        Instance = this; CurrentState = GameState.Playing;
        music = gameObject.AddComponent<AudioSource>(); music.playOnAwake = false; music.loop = true;
        effects = gameObject.AddComponent<AudioSource>(); effects.playOnAwake = false;
        voice = gameObject.AddComponent<AudioSource>(); voice.playOnAwake = false;
        if (winPanel != null) winPanel.SetActive(false);
        if (losePanel != null) losePanel.SetActive(false);
        HideSub();
        if (loseFx != null) loseFx.gameObject.SetActive(false);
        helpHome = ((RectTransform)helpButton.transform).anchoredPosition;
        helpButton.onClick.AddListener(OnHelp); hideButton.onClick.AddListener(OnHide);
        SetButtons(false, false, true);
        if (waterBucket != null) waterBucket.gameObject.SetActive(false);
    }

    void Start() {
        if (bgm != null) { music.clip = bgm; music.volume = 0.4f; music.Play(); }
        Publish();
        StartCoroutine(Flow());
    }

    void OnDestroy() { if (Instance == this) Instance = null; }

    void Update() {
        if (subHideAt > 0 && Time.time >= subHideAt) HideSub();
        if (!CanInteract || DraggingItem != null || hintFrom == null || hint == null) return;
        idle += Time.unscaledDeltaTime;
        if (idle >= hintDelay && !hint.IsShowing) {
            if (hintSwing) hint.ShowSwing(hintFrom, hintTo); else hint.Show(hintFrom, hintTo);
        }
    }

    // ---------- flow ----------
    IEnumerator Flow() {
        Play(girl, "Intro 1", true);
        Play(it, "Intro 2", false); Queue(it, "Intro 2_Loop", true);
        ShowSubText(introLine, 2.3f);
        yield return new WaitForSeconds(2.7f);

        // 1. Santa: drag the knife into his sack.
        SetSkin(cut1, "default"); Play(cut1, "Cut_Scene 1", false); Queue(cut1, "Cut_Scene 1_Loop", true);
        yield return Voice(vSanta, true, Clip);
        knife.unlocked = true; SetHint(knife, knife.target);
        while (!knife.Done) yield return null;
        yield return Anim(cut1, "Slot 1_Keo Con Dao", "Slot 1_Keo Con Dao_Loop");
        yield return Choose(false);
        if (choice != 1) { yield return LoseRoutine(cut1, "all"); yield break; }
        SetSkin(cut1, "all"); yield return Leave(cut1, "Cut_Scene 1_Out", vSantaOut);
        yield return NextRound();

        // 2. Police: tap the badge.
        Play(cut2, "Cut_Scene 2", false); Queue(cut2, "Cut_Scene 2_Loop", true);
        yield return Voice(vPolice, false, Clip);
        yield return WaitTap(policeCard);
        yield return Anim(cut2, "Cut_Scene 2_Tap The", "Cut_Scene 2_Tap The_Loop");
        yield return Voice(vPoliceCard, true, 0);
        yield return Anim(cut2, "Cut_Scene 2_Tap The_Out", "Cut_Scene 2_Loop");
        yield return Choose(false);
        if (choice != 1) { yield return LoseRoutine(cut2, "default"); yield break; }
        SetSkin(cut2, "all"); yield return Leave(cut2, "Cut_Scene 2_Out", vPoliceOut);
        sponge.unlocked = true;
        yield return NextRound();

        // 3. Doctor: drag the sponge onto him.
        Play(cut3, "Cut_Scene 3", false); Queue(cut3, "Cut_Scene 3_Loop", true);
        yield return Voice(vDoctor, false, Clip);
        SetHint(sponge, sponge.target);
        while (!sponge.Done) yield return null;
        yield return Anim(cut3, "Slot 2_Keo Bot Bien", "Slot 2_Keo Bot Bien_Loop");
        yield return Choose(false);
        if (choice != 1) { yield return LoseRoutine(cut3, "default"); yield break; }
        SetSkin(cut3, "all"); yield return Leave(cut3, "Cut_Scene 3_Out", vDoctorOut);
        waterBucket.unlocked = true;
        yield return NextRound();

        // 4. Doll: fill the bucket, splash the doll.
        Play(it, "Cut_Scene 4", false); Queue(it, "Cut_Scene 4_Loop", true);
        yield return Voice(vDoll, false, Clip);
        while (!waterBucket.Done) {
            if (!bucket.Done) SetHint(bucket, bucket.target); else SetHint(waterBucket, waterBucket.target);
            yield return null;
        }
        StartCoroutine(DelayedSfx(zapSfx, zapDelay));
        yield return Anim(it, "Slot 3_Keo Xo Nuoc", "Slot 3_Keo Xo Nuoc_Loop");
        yield return Choose(false);
        if (choice != 1) { yield return LoseRoutine(null, null); yield break; }
        yield return Anim(it, "Cut_Scene 4_Tap Nut An Nap", "Cut_Scene 4_Tap Nut An Nap_Loop");
        yield return Leave(it, "Cut_Scene 4_Out", vDollOut);
        balloon.unlocked = true;
        yield return NextRound();

        // 5. Dad: pop his balloon disguise.
        it.gameObject.SetActive(true); // switched off when the Doll left
        Play(it, "Cut_Scene 5", false); Queue(it, "Cut_Scene 5_Loop", true);
        yield return Voice(vDad, false, Clip);
        SetHint(balloon, balloon.target);
        while (!balloon.Done) yield return null;
        yield return Anim(it, "Slot 4_Keo Bong Bay", "Slot 4_Keo Bong Bay_Loop");
        yield return Choose(false);
        if (choice != 1) { yield return LoseRoutine(null, null); yield break; }
        yield return Anim(it, "Cut_Scene 5_Tap Nut An Nap", "Cut_Scene 5_Tap Nut An Nap_Loop");
        yield return Leave(it, "Cut_Scene 5_Out", vDadOut);
        yield return NextRound();

        // 6. Firefighters: tap the radio, then Help.
        SetSkin(cut6, "all"); Play(cut6, "Cut_Scene 6", false); Queue(cut6, "Cut_Scene 6_Loop", true);
        Play(radio, "Cut_Scene 6", false);
        yield return Voice(vFire, false, Clip);
        yield return WaitTap(radioTap);
        SetSkin(cut6, "no");
        yield return Anim(radio, "Slot 5_Tap Bo Dam", "Slot 5_Tap Bo Dam_Loop");
        yield return Voice(vFirePhone, true, 0);
        yield return Anim(radio, "Slot 5_Tap Bo Dam_Out", null);
        yield return Choose(true);
        CurrentState = GameState.Win;
        yield return Voice(vFireOut, false, 0);
        yield return Anim(girl, "Open_Door", "Open_Door_Loop");
        yield return new WaitForSeconds(1f);
        music.Stop();
        if (winSound != null) effects.PlayOneShot(winSound);
        if (winPanel != null) winPanel.SetActive(true);
        NotifyEnded();
    }

    IEnumerator NextRound() {
        yield return new WaitForSeconds(1f);
    }

    IEnumerator DelayedSfx(AudioClip clip, float delay) {
        yield return new WaitForSeconds(delay);
        if (clip != null) effects.PlayOneShot(clip);
    }

    IEnumerator WaitTap(L90Tap zone) {
        tapped = null; expectedTap = zone; SetHint((RectTransform)zone.transform, null);
        while (tapped != zone) yield return null;
        expectedTap = null; ClearHint();
        CompletedSteps++; Publish();
        if (tapSfx != null) effects.PlayOneShot(tapSfx);
    }

    // Show the buttons and wait for a choice: 1 = Hide, 2 = Help.
    // Show the buttons and wait for a choice: 1 = Hide, 2 = Help.
    // Luna fix: Scale runs via StartCoroutine (not as a nested IEnumerator). On the Luna runtime, a nested
    // coroutine that finishes and makes its parent finish in the same step kills the whole chain, so
    // Flow() never resumed after Choose() and the visitor never left.
    IEnumerator Choose(bool helpOnly) {
        choice = 0; HideSub(); // subtitle bar sits where the buttons appear
        var help = (RectTransform)helpButton.transform;
        help.anchoredPosition = helpOnly ? new Vector2(0, helpHome.y) : helpHome;
        SetButtons(true, !helpOnly, false);
        // Button tutorial only the first time: the hand swings between Hide and Help.
        if (!choiceTutDone && !helpOnly) { choiceTutDone = true; SetSwingHint((RectTransform)hideButton.transform, help); }
        else ClearHint();
        yield return StartCoroutine(Scale(helpOnly ? null : hideButton.transform, helpButton.transform, 1f));
        while (choice == 0) yield return null;
        ClearHint();
        SetButtons(false, false, false);
        yield return StartCoroutine(Scale(hideButton.transform, helpButton.transform, 0f));
        Debug.Log("[L90] choose done, choice=" + choice);
        yield return null;
    }

    IEnumerator LoseRoutine(SkeletonGraphic visitor, string skin) {
        CurrentState = GameState.Lose; ClearHint(); HideSub();
        if (visitor != null && skin != null) SetSkin(visitor, skin);
        Play(girl, "Thao Tac Sai", false); Queue(girl, "Thao Tac Sai_Loop", true);
        yield return new WaitForSeconds(1.5f);
        music.Stop();
        if (loseSound != null) effects.PlayOneShot(loseSound);
        // Red flash + claw scratch first; the FX opens the fail popup when the scratch is done.
        if (loseFx != null) loseFx.gameObject.SetActive(true);
        else if (losePanel != null) losePanel.SetActive(true);
        NotifyEnded();
    }

    // ---------- callbacks ----------
    void OnHelp() { Debug.Log("[L90] Help clicked, choice=" + choice); if (CanInteract && choice == 0) choice = 2; }
    void OnHide() { Debug.Log("[L90] Hide clicked, choice=" + choice); if (CanInteract && choice == 0) choice = 1; }

    public void OnTap(L90Tap zone) { if (CanInteract && zone == expectedTap) tapped = zone; }

    public void OnDragStarted(L90Draggable item) { DraggingItem = item; idle = 0; if (hint != null) hint.Hide(); }

    public void OnItemDropped(L90Draggable item) {
        idle = 0;
        CompletedSteps++; Publish();
        if (tapSfx != null) effects.PlayOneShot(tapSfx);
        if (item == bucket && waterBucket != null) waterBucket.gameObject.SetActive(true);
        if (hint != null) hint.Hide();
    }

    public void TriggerTimeoutLose() {
        if (CurrentState != GameState.Playing) return;
        if (DraggingItem != null) DraggingItem.ReturnHome();
        StopAllCoroutines(); voice.Stop(); HideSub();
        SetButtons(false, false, true);
        StartCoroutine(LoseRoutine(null, null));
    }

    // ---------- helpers ----------
    void SetHint(L90Draggable item, RectTransform target) { SetHint((RectTransform)item.transform, target); }
    // Step tutorial only for the first `tutorialSteps` steps; afterwards no hand at all (not even on idle).
    void SetHint(RectTransform from, RectTransform to) {
        if (CompletedSteps >= tutorialSteps) { if (hintFrom != null) ClearHint(); return; }
        if (hintFrom == from && hintTo == to && !hintSwing) return;
        hintFrom = from; hintTo = to; hintSwing = false; idle = 0;
        if (hint != null) { hint.Hide(); hint.Show(from, to); }
    }
    void SetSwingHint(RectTransform a, RectTransform b) {
        hintFrom = a; hintTo = b; hintSwing = true; idle = 0;
        if (hint != null) { hint.Hide(); hint.ShowSwing(a, b); }
    }
    void ClearHint() { hintFrom = null; hintTo = null; hintSwing = false; idle = 0; if (hint != null) hint.Hide(); }

    void SetButtons(bool help, bool hide, bool instant) {
        helpButton.interactable = help; hideButton.interactable = hide;
        if (instant) { helpButton.transform.localScale = Vector3.zero; hideButton.transform.localScale = Vector3.zero; }
    }

    IEnumerator Scale(Transform a, Transform b, float to) {
        float fromA = a != null ? a.localScale.x : 0, fromB = b != null ? b.localScale.x : 0, t = 0;
        while (t < 0.2f) {
            t += Time.deltaTime; float k = Mathf.Clamp01(t / 0.2f);
            if (a != null) a.localScale = Vector3.one * Mathf.Lerp(fromA, to, k);
            if (b != null) b.localScale = Vector3.one * Mathf.Lerp(fromB, to, k);
            yield return null;
        }
    }

    IEnumerator Voice(AudioClip clip, bool wait, float minWait) {
        float len = 0;
        if (clip != null) { voice.Stop(); voice.clip = clip; voice.Play(); ShowSub(clip); if (wait) len = SafeLength(clip); }
        float w = Mathf.Max(len, minWait);
        if (w > 0) yield return new WaitForSeconds(w);
    }

    // Visitor leaves right away while the "out" line plays; next round waits for both (voice capped).
    IEnumerator Leave(SkeletonGraphic sg, string outAnim, AudioClip line) {
        Debug.Log("[L90] leave start " + sg.name + " " + outAnim);
        float len = 0;
        if (line != null) { voice.Stop(); voice.clip = line; voice.Play(); ShowSub(line); len = SafeLength(line); }
        Play(sg, outAnim, false);
        // Do not rely only on the Spine "out" motion (it may not move on the Luna runtime):
        // fade the visitor out over the second half of the animation, then switch it off.
        float anim = Mathf.Max(Duration(sg, outAnim), 0.6f), total = Mathf.Max(anim, len), t = 0;
        Color c = sg.color; float a0 = c.a;
        while (t < total) {
            t += Time.deltaTime;
            c.a = a0 * (1f - Mathf.Clamp01((t - anim * 0.5f) / (anim * 0.5f)));
            sg.color = c;
            yield return null;
        }
        sg.gameObject.SetActive(false);
        c.a = a0; sg.color = c;
        Debug.Log("[L90] leave end " + sg.name);
    }

    // Guard against bad clip lengths on web builds (0 / NaN / huge) so the flow can never hang.
    static float SafeLength(AudioClip clip) {
        float len = clip != null ? clip.length : 0;
        if (float.IsNaN(len) || float.IsInfinity(len) || len < 0) return 0;
        return Mathf.Min(len, 4f);
    }

    IEnumerator Anim(SkeletonGraphic sg, string anim, string loop) {
        Play(sg, anim, false);
        if (!string.IsNullOrEmpty(loop)) Queue(sg, loop, true);
        yield return new WaitForSeconds(Duration(sg, anim));
    }

    static float Duration(SkeletonGraphic sg, string anim) {
        if (sg == null || sg.Skeleton == null) return 0;
        var a = sg.Skeleton.Data.FindAnimation(anim);
        return a != null ? a.Duration : 0;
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

    // Skin swap that never goes through Skin.AttachAll (old skin -> new skin): that path uses a
    // Dictionary with a custom struct key and is suspected to break in the Luna JS build.
    // Clearing to null first makes SetSkin take the simple "no previous skin" path.
    static void SetSkin(SkeletonGraphic sg, string skin) {
        if (sg == null) return;
        try {
            if (sg.AnimationState == null) sg.Initialize(false);
            var data = sg.Skeleton.Data.FindSkin(skin);
            if (data == null) return;
            sg.Skeleton.SetSkin((Spine.Skin)null);
            sg.Skeleton.SetSkin(data);
            sg.Skeleton.SetSlotsToSetupPose();
            sg.AnimationState.Apply(sg.Skeleton);
            Debug.Log("[L90] skin " + sg.name + " -> " + skin);
        } catch (Exception e) {
            Debug.LogError("[L90] SetSkin failed " + sg.name + " " + skin + ": " + e.Message);
        }
    }

    // Subtitle for the voice line that is playing; hidden shortly after the line ends.
    void ShowSub(AudioClip clip) {
        if (subtitle == null) return;
        string s = null;
        if (subLines != null)
            for (int i = 0; i < subLines.Length; i++)
                if (subLines[i] != null && subLines[i].clip == clip) { s = subLines[i].text; break; }
        ShowSubText(s, Mathf.Max(SafeLength(clip), 1.5f) + 0.4f);
    }

    void ShowSubText(string s, float duration) {
        if (subtitle == null) return;
        if (string.IsNullOrEmpty(s)) { HideSub(); return; }
        subtitle.text = s;
        if (subtitleRoot != null) subtitleRoot.SetActive(true); else subtitle.gameObject.SetActive(true);
        subHideAt = Time.time + duration;
    }

    void HideSub() {
        subHideAt = 0;
        if (subtitleRoot != null) subtitleRoot.SetActive(false);
        else if (subtitle != null) subtitle.gameObject.SetActive(false);
    }

    void Publish() { if (OnStepUpdated != null) OnStepUpdated(CompletedSteps, RequiredStepsToWin); }
    void NotifyEnded() { if (ended) return; ended = true; Luna.Unity.LifeCycle.GameEnded(); }
    public void OnCTAButtonClicked() { NotifyEnded(); Luna.Unity.Playable.InstallFullGame(); }
}
