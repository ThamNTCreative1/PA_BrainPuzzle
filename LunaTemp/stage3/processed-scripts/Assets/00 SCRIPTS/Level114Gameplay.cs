using System.Collections;
using Spine;
using Spine.Unity;
using UnityEngine;

public class Level114Gameplay : MonoBehaviour
{
    [SerializeField] private GameController game;
    [SerializeField] private SkeletonGraphic girl;
    [SerializeField] private SkeletonGraphic[] men;
    [SerializeField] private RectTransform board;
    [SerializeField] private RectTransform body;
    [SerializeField] private RectTransform hairTarget;
    [SerializeField] private Level114Item[] items;
    [SerializeField] private ParticleSystem makeupStars;
    [SerializeField] private ParticleSystem dressStars;
    [SerializeField] private GameObject doorOpen;
    [SerializeField] private GameObject doorClosed;
    [SerializeField] private ItemSoundGroup[] itemSounds;
    [SerializeField] private Sound[] haircutSounds;
    [SerializeField] private Sound[] winSounds;

    [System.Serializable]
    private struct ItemSoundGroup
    {
        public MakeoverItem item;
        public Sound[] cues;
    }

    private bool glassesOff, dressed, shaved, thin, tied, makeup, haircut, opened;
    private bool dragging, reacting;

    private void Start()
    {
        girl.Initialize(false);
        ApplySkin();
        game.OnEnd += OnGameEnd;
        game.OnRetry += ResetAttempt;
    }

    private void OnDestroy()
    {
        if (!game) return;
        game.OnEnd -= OnGameEnd;
        game.OnRetry -= ResetAttempt;
    }

    private void ResetAttempt()
    {
        StopAllCoroutines();
        dragging = reacting = false;
        glassesOff = dressed = shaved = thin = tied = makeup = haircut = opened = false;
        foreach (Level114Item item in items) item.gameObject.SetActive(true);
        doorOpen.SetActive(false);
        doorClosed.SetActive(true);
        makeupStars.Stop(true, ParticleSystemStopBehavior.StopEmittingAndClear);
        dressStars.Stop(true, ParticleSystemStopBehavior.StopEmittingAndClear);
        girl.AnimationState.ClearTracks();
        girl.Skeleton.SetToSetupPose();
        ApplySkin();
        PlayGirl(Idle());
        girl.Update(0f);
        foreach (SkeletonGraphic man in men)
        {
            man.AnimationState.ClearTracks();
            man.Skeleton.SetToSetupPose();
            man.AnimationState.SetAnimation(0, "idle", true);
            man.Update(0f);
        }
    }

    private void OnGameEnd()
    {
        if (game.HasWon) PlaySounds(winSounds);
    }

    private void PlayItemSounds(MakeoverItem item)
    {
        foreach (ItemSoundGroup group in itemSounds)
            if (group.item == item)
            {
                PlaySounds(group.cues);
                return;
            }
    }

    private void PlaySounds(Sound[] cues)
    {
        foreach (Sound cue in cues)
        {
            if (cue.TimeDelay > 0) StartCoroutine(PlayDelayed(cue));
            else AudioController.Ins.PlaySFX(cue.Clip);
        }
    }

    private IEnumerator PlayDelayed([Bridge.Ref] Sound cue)
    {
        yield return new WaitForSeconds(cue.TimeDelay);
        AudioController.Ins.PlaySFX(cue.Clip);
    }

    public void OpenDoor()
    {
        if (!glassesOff || opened || game.IsComplete || dragging || reacting) return;
        opened = true;
        doorClosed.SetActive(false);
        doorOpen.SetActive(true);
        PlayItemSounds(MakeoverItem.Door);
        game.UpdateStep();
    }

    public bool RemoveGlasses()
    {
        if (glassesOff || game.IsComplete || reacting || dragging) return false;
        glassesOff = true;
        StartCoroutine(ReactToItem(MakeoverItem.Glasses, "yellow_action_glass"));
        return true;
    }

    public bool BeginItem(MakeoverItem item)
    {
        if (game.IsComplete || reacting || dragging) return false;
        if (!glassesOff && item != MakeoverItem.Glasses) return false;
        dragging = true;
        if (item == MakeoverItem.Glasses) PlayGirl("yellow_idle_glass");
        return true;
    }

    public void CancelItem(MakeoverItem item)
    {
        dragging = false;
        if (item == MakeoverItem.Glasses && !glassesOff) PlayGirl(Idle());
    }

    public bool Drop(MakeoverItem item, [Bridge.Ref] Vector2 position, [Bridge.Ref] Vector2 press, Camera camera)
    {
        if (!dragging) return false;
        dragging = false;
        if (game.IsComplete) return false;
        bool onHair = RectTransformUtility.RectangleContainsScreenPoint(hairTarget, position, camera);
        if (item == MakeoverItem.Glasses)
        {
            if (position.y >= press.y || !RectTransformUtility.RectangleContainsScreenPoint(board, position, camera))
            {
                CancelItem(item);
                return false;
            }
            return RemoveGlasses();
        }

        if (item == MakeoverItem.Trimmer && onHair)
        {
            PlaySounds(haircutSounds);
            StartCoroutine(CutHair());
            game.LoseFromMove(3);
            return true;
        }
        if (!RectTransformUtility.RectangleContainsScreenPoint(body, position, camera)
            && !(item == MakeoverItem.Salad && onHair)) return false;
        if (item == MakeoverItem.Cake)
        {
            PlayItemSounds(item);
            PlayGirl(dressed ? (tied ? "fat_lose4" : "fat_lose3") : (tied ? "yellow_lose3" : "yellow_lose2"));
            PlayMenLose();
            game.LoseFromMove(3);
            return true;
        }
        if (item == MakeoverItem.Trimmer && !dressed) return false;
        switch (item)
        {
            case MakeoverItem.Makeup:
                makeup = true;
                makeupStars.Play();
                break;
            case MakeoverItem.Dress:
                dressed = true;
                dressStars.Play();
                break;
            case MakeoverItem.Salad: thin = true; break;
            case MakeoverItem.Rope: tied = true; break;
            case MakeoverItem.Trimmer: break;
            default: return false;
        }
        ApplySkin();
        string clip = item == MakeoverItem.Trimmer ? (thin ? "thin_action_longchan" : "fat_action_longchan") : Idle();
        StartCoroutine(ReactToItem(item, clip));
        return true;
    }

    private IEnumerator ReactToItem(MakeoverItem item, string clip)
    {
        float earliestIdleTime = Time.time + 2f;
        PlayItemSounds(item);
        reacting = true;
        bool startsInNewIdle = clip == Idle();
        TrackEntry girlAction = girl.AnimationState.GetCurrent(0);
        if (!startsInNewIdle || girlAction == null || girlAction.Animation.Name != clip)
            girlAction = girl.AnimationState.SetAnimation(0, clip, startsInNewIdle);
        float reactionEnd = girlAction.TrackTime + girlAction.Animation.Duration;
        girl.Update(0f);
        TrackEntry[] boyActions = new TrackEntry[men.Length];
        for (int i = 0; i < men.Length; i++)
            boyActions[i] = men[i].AnimationState.SetAnimation(0, "action1", true);
        game.UpdateStep();

        while (girlAction.TrackTime < reactionEnd) yield return null;

        if (item == MakeoverItem.Trimmer)
        {
            shaved = true;
            ApplySkin();
        }
        if (!startsInNewIdle)
        {
            PlayGirl(Idle());
            girl.Update(0f);
        }
        while (Time.time < earliestIdleTime) yield return null;
        foreach (TrackEntry action in boyActions)
            while (!action.IsComplete) yield return null;
        // On the winning step both boys keep looping their heart reaction.
        if (!game.HasWon)
        {
            foreach (SkeletonGraphic man in men)
                man.AnimationState.SetAnimation(0, "idle", true);
        }
        reacting = false;
    }

    private IEnumerator CutHair()
    {
        // The haircut and loss clips supply their own face.
        if (makeup)
        {
            makeup = false;
            ApplySkin();
        }
        string prefix = dressed ? (thin ? "thin" : "fat") : (thin ? "thin_yellow" : "yellow");
        TrackEntry cut = girl.AnimationState.SetAnimation(0, prefix + "_action_hair", false);
        girl.Update(0f);
        while (!cut.IsComplete)
            yield return null;
        haircut = true;
        ApplySkin();
        PlayGirl(prefix + (thin ? "_lose" : "_lose1"));
        // Apply the mixed pose before the canvas can draw the freshly reset skin.
        girl.Update(0f);
        PlayMenLose();
    }

    private string Idle()
    {
        if (!glassesOff) return "yellow_idle";
        if (tied)
            return (thin ? (dressed ? "thin" : "thin_yellow") : (dressed ? "fat" : "yellow")) + "_action_buocday";
        if (thin) return dressed ? "thin_idle" : "thin_yellow_idle";
        return dressed ? "fat_idle" : "yellow_idle_glass";
    }

    private void ApplySkin()
    {
        Skeleton skeleton = girl.Skeleton;
        Skin skin = new Skin("makeover");
        skin.AddSkin(skeleton.Data.DefaultSkin);
        if (!haircut) skin.AddSkin(skeleton.Data.FindSkin("hair"));
        if (tied) skin.AddSkin(skeleton.Data.FindSkin("buocday"));
        if (dressed && !shaved) skin.AddSkin(skeleton.Data.FindSkin("longchan"));
        if (makeup) skin.AddSkin(skeleton.Data.FindSkin("makeup"));
        skeleton.SetSkin(skin);
        skeleton.SetSlotsToSetupPose();
    }

    private void PlayGirl(string clip)
    {
        girl.AnimationState.SetAnimation(0, clip, true);
    }

    private void PlayMenLose()
    {
        foreach (SkeletonGraphic man in men)
            man.AnimationState.SetAnimation(0, "win", true);
    }
}
