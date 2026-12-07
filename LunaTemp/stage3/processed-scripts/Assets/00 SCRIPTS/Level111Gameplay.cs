using System.Collections;
using Spine;
using Spine.Unity;
using UnityEngine;

public enum PartyItem { Glasses, Weight, Makeup, Dress, Shoes, Tights, Scissors, Flower, Noodles, Gloves, IceCream, Closet, Rope }

#if UNITY_EDITOR
[ExecuteAlways]
#endif
public class Level111Gameplay : MonoBehaviour
{
    private const float IceCreamReactionDelay = 2f;
    private const float ResultPanelDelay = 1.5f;
    [SerializeField] private GameController game;
    [SerializeField] private SkeletonGraphic girl, man, visitor, scent;
    [SerializeField] private GameObject odorImage;
    [SerializeField] private RectTransform target;
    [SerializeField] private RectTransform windowTarget, legTarget;
    [SerializeField] private Level111Item rope;
    [SerializeField] private GameObject closetOpen, curtainOpen;
    [SerializeField] private UnityEngine.UI.Button closedWindow;
    [SerializeField] private Level111Item flower;
    [SerializeField] private Level111Item makeup;
    [SerializeField] private Level111Item scissors;
    [SerializeField] private RectTransform tutorialHand;
    private RectTransform tutorialSource;
    private float tutorialStart;
    [SerializeField] private Level111Item[] items;
    [SerializeField] private AudioClip pickupSound;
    [SerializeField] private AudioClip boyReactionSound;
    [SerializeField] private AudioClip boyVomitSound;
    private static readonly float[] VomitBeatTimes = { 0f, 0.30f, 0.85f, 1.15f };
    [SerializeField] private AudioClip boyWinSound;
    [System.Serializable]
    private struct ItemSound
    {
        public PartyItem item;
        public AudioClip clip;
        [Min(0f)] public float delay;
    }
    [SerializeField] private ItemSound[] itemSounds;
    [SerializeField] private AudioClip curtainSound;
    [SerializeField] private AudioClip ropeCutSound;
    [SerializeField] private AudioClip visitorPanicSound;
    [SerializeField] private AudioClip smokePopSound;
    private readonly bool[] used = new bool[(int)PartyItem.Rope + 1];
    private static readonly string[] Clips = { "bo_kinh", "ta_dang_1", "trang_diem", "mac_vay", "di_giay_cao_got", "mac_tat", "cat_long_chan", "ngui_hoa", "toc_mi", "gang_tay" };
    private bool busy;
    private bool cutWindowRope;

#if UNITY_EDITOR
    private void OnEnable()
    {
        if (Application.isPlaying || !girl) return;
        girl.OnRebuild += OnGirlPreviewRebuilt;
        UnityEditor.EditorApplication.delayCall += RefreshGirlPreview;
    }

    private void OnDisable()
    {
        UnityEditor.EditorApplication.delayCall -= RefreshGirlPreview;
        if (girl) girl.OnRebuild -= OnGirlPreviewRebuilt;
    }

    private void RefreshGirlPreview()
    {
        if (!this || !girl || Application.isPlaying) return;
        girl.Initialize(false);
        if (!girl.IsValid) return;
        ApplyGirl();
        girl.Update(0f);
        girl.UpdateMesh();
    }

    private void OnGirlPreviewRebuilt(SkeletonGraphic graphic)
    {
        if (!Application.isPlaying) ApplyGirl();
    }
#endif

    private void Start()
    {
#if UNITY_EDITOR
        if (!Application.isPlaying) return;
#endif
        game.OnRetry += ResetAttempt;
        game.OnEnd += PlayLoseAnimations;
        closedWindow.onClick.AddListener(OpenWindow);
        ResetAttempt();
        girl.AnimationState.Event += OnGirlAnimationEvent;
    }

    private void OnDestroy()
    {
        if (girl && girl.AnimationState != null) girl.AnimationState.Event -= OnGirlAnimationEvent;
        if (game)
        {
            game.OnRetry -= ResetAttempt;
            game.OnEnd -= PlayLoseAnimations;
        }
        if (closedWindow) closedWindow.onClick.RemoveListener(OpenWindow);
    }

    private void OnGirlAnimationEvent(TrackEntry entry, Spine.Event animationEvent)
    {
        if (animationEvent.Data.Name == "smoke_pop" && smokePopSound)
            AudioController.Ins.PlaySFX(smokePopSound);
    }

    public bool CanUse(PartyItem kind)
    {
        if (game.IsComplete || busy) return false;
        if (kind == PartyItem.Scissors) return !Has(kind) || !cutWindowRope;
        return !Has(kind) && (kind != PartyItem.Rope || cutWindowRope);
    }

    public void PlayPickupSound()
    {
        if (pickupSound) AudioController.Ins.PlaySFX(pickupSound);
    }

    private void PlayItemSound(PartyItem kind)
    {
        foreach (ItemSound sound in itemSounds)
        {
            if (sound.item != kind || !sound.clip) continue;
            if (sound.delay > 0f) StartCoroutine(PlayDelayedSound(sound));
            else AudioController.Ins.PlaySFX(sound.clip);
            return;
        }
    }

    private IEnumerator PlayDelayedSound([Bridge.Ref] ItemSound sound)
    {
        yield return new WaitForSeconds(sound.delay);
        AudioController.Ins.PlaySFX(sound.clip);
    }

    public bool Drop(PartyItem kind, [Bridge.Ref] Vector2 point, Camera camera)
    {
        if (!CanUse(kind)) return false;
        if (kind == PartyItem.Scissors && curtainOpen.activeSelf && !cutWindowRope &&
            RectTransformUtility.RectangleContainsScreenPoint(windowTarget, point, camera))
        {
            if (!Has(PartyItem.Flower)) return false;
            cutWindowRope = true;
            if (ropeCutSound) AudioController.Ins.PlaySFX(ropeCutSound);
            rope.gameObject.SetActive(true);
            Play(visitor, "action_roi", false);
            if (visitorPanicSound) AudioController.Ins.PlaySFX(visitorPanicSound);
            game.UpdateStep();
            return Has(PartyItem.Scissors);
        }
        RectTransform receiver = kind == PartyItem.Rope ? legTarget : target;
        if (!RectTransformUtility.RectangleContainsScreenPoint(receiver, point, camera) || !Use(kind)) return false;
        return kind != PartyItem.Scissors || cutWindowRope;
    }

    private bool Has(PartyItem kind) { return used[(int)kind]; }

    public void SetItemHeldByPlayer(PartyItem kind, bool held)
    {
        if (Has(kind)) return;
        if (kind == PartyItem.Flower && visitor)
        {
            SetSkin(visitor, held ? "khonghoa" : "hoa");
            visitor.Update(0f);
        }
        else if (kind == PartyItem.Shoes && man)
        {
            SetSkin(man, held ? "default" : "giay");
            man.Update(0f);
        }
    }

    private void ResetAttempt()
    {
        StopAllCoroutines();
        tutorialSource = null;
        System.Array.Clear(used, 0, used.Length);
        busy = false;
        cutWindowRope = false;
        foreach (Level111Item item in items) item.ResetItem();
        rope.gameObject.SetActive(false);
        closetOpen.SetActive(false);
        curtainOpen.SetActive(false);
        closedWindow.gameObject.SetActive(true);
        flower.gameObject.SetActive(false);
        visitor.gameObject.SetActive(false);
        ApplyGirl();
        Play(girl, "trang_thai/idle", true);
        man.gameObject.SetActive(true);
        SetSkin(man, "giay");
        Play(man, "idle", true);
        SetSkin(scent, "mui_hoi");
        odorImage.SetActive(true);
        Play(scent, "idle", true);
    }

    private void LateUpdate()
    {
        if (!Application.isPlaying || !tutorialHand) return;
        RectTransform source = null;
        Vector3 start = Vector3.zero, end = Vector3.zero;
        bool guideDrag = false;
        if (!game.IsComplete && !busy && !Has(PartyItem.Makeup))
        {
            if (!makeup.IsPressed)
            {
                source = (RectTransform)makeup.transform;
                start = source.TransformPoint(source.rect.center);
                end = TutorialBonePosition(girl, Has(PartyItem.Gloves) ? "dau_mat_nho" : "dau_mat_to");
                guideDrag = true;
            }
        }
        else if (!game.IsComplete && !busy && !cutWindowRope)
        {
            if (!curtainOpen.activeSelf)
            {
                source = (RectTransform)closedWindow.transform;
                start = source.TransformPoint(source.rect.center + Vector2.up * source.rect.height * 0.12f);
            }
            else
            {
                bool guideFlower = !Has(PartyItem.Flower);
                Level111Item item = guideFlower ? flower : scissors;
                if (!item.IsPressed)
                {
                    source = (RectTransform)item.transform;
                    guideDrag = true;
                    if (guideFlower)
                    {
                        Slot slot = visitor.Skeleton.FindSlot("window_man_flower");
                        RegionAttachment bloom = slot.Attachment as RegionAttachment;
                        if (bloom == null) source = null;
                        else
                        {
                            float x, y;
                            slot.Bone.LocalToWorld(bloom.X, bloom.Y, out x, out y);
                            start = visitor.transform.TransformPoint(new Vector3(x, y, 0f) * visitor.MeshScale);
                            end = TutorialBonePosition(girl, Has(PartyItem.Gloves) ? "dau_mat_nho" : "dau_mat_to");
                        }
                    }
                    else
                    {
                        start = source.TransformPoint(source.rect.center + Vector2.right * source.rect.width * 0.28f);
                        end = (TutorialBonePosition(visitor, "window_man_6") + TutorialBonePosition(visitor, "window_man_7")) * 0.5f;
                    }
                }
            }
        }
        if (source != tutorialSource)
        {
            tutorialSource = source;
            tutorialStart = Time.time;
        }
        if (tutorialHand.gameObject.activeSelf != (source != null))
            tutorialHand.gameObject.SetActive(source != null);
        if (!source) return;

        float elapsed = Time.time - tutorialStart;
        if (guideDrag)
        {
            float t = Mathf.Clamp01((Mathf.Repeat(elapsed, 1.8f) - 0.25f) / 1.15f);
            tutorialHand.position = Vector3.Lerp(start, end, Mathf.SmoothStep(0f, 1f, t));
            tutorialHand.localScale = Vector3.one;
        }
        else
        {
            tutorialHand.position = start;
            tutorialHand.localScale = Vector3.one * (1f - 0.14f * Mathf.PingPong(elapsed * 2f, 1f));
        }
    }

    private static Vector3 TutorialBonePosition(SkeletonGraphic actor, string boneName)
    {
        Bone bone = actor.Skeleton.FindBone(boneName);
        return actor.transform.TransformPoint(new Vector3(bone.WorldX, bone.WorldY, 0f) * actor.MeshScale);
    }

    private void OpenWindow()
    {
        if (game.IsComplete || busy || curtainOpen.activeSelf) return;
        closedWindow.gameObject.SetActive(false);
        if (curtainSound) AudioController.Ins.PlaySFX(curtainSound);
        curtainOpen.SetActive(true);
        visitor.gameObject.SetActive(true);
        SetSkin(visitor, "hoa");
        Play(visitor, "appear", false);
        visitor.AnimationState.AddAnimation(0, "idle", true, 0);
        flower.gameObject.SetActive(true);
        game.UpdateStep();
    }

    private static void SetSkin(SkeletonGraphic actor, string name)
    {
        actor.Initialize(false);
        actor.Skeleton.SetSkin(name);
        actor.Skeleton.SetSlotsToSetupPose();
    }

    private static TrackEntry Play(SkeletonGraphic actor, string clip, bool loop, bool immediate = false)
    {
        actor.Initialize(false);
        TrackEntry entry = actor.AnimationState.SetAnimation(0, clip, loop);
        if (immediate) entry.MixDuration = 0f;
        actor.Update(0f);
        return entry;
    }

    private void ApplyGirl(bool crying = false)
    {
        girl.Initialize(false);
        Skeleton s = girl.Skeleton;
        Skin skin = new Skin("party");
        skin.AddSkin(s.Data.DefaultSkin);
        bool trained = Has(PartyItem.Weight), dress = Has(PartyItem.Dress);
        bool tied = Has(PartyItem.Rope);
        bool slim = tied && trained;
        bool heavy = Has(PartyItem.IceCream);
        string body = slim ? (dress ? "2_gay_vay" : "2_gay") : (trained ? (dress ? "1_tren_gay_vay" : "1_tren_gay") : "1_beo_deu");
        if (tied && !slim) body = "3_tren_beo_chan_nho";
        if (heavy) body = dress ? "4_beo_phi_vay" : "4_beo_phi";
        skin.AddSkin(s.Data.FindSkin("dang/" + body));
        if (!trained && !heavy)
        {
            string slot = tied ? "than3" : "than1";
            int torsoIndex = s.Data.FindSlot(slot).Index;
            Skin fittedDress = s.Data.FindSkin("dang/vay_chua_tap");
            Attachment outfit = fittedDress.GetAttachment(torsoIndex, "sau_mac_vay");
            skin.SetAttachment(torsoIndex, "sau_mac_vay", outfit);
            // Both untrained poses use the same upper-arm, forearm and hand bones.
            foreach (string side in new[] { "phai", "trai" })
            {
                int source = s.Data.FindSlot("tay1_" + side).Index;
                string arm = (tied ? "tay3_" : "tay1_") + side;
                int index = s.Data.FindSlot(arm).Index;
                Attachment bareArm = fittedDress.GetAttachment(source, "sau_mac_vay");
                skin.SetAttachment(index, "sau_mac_vay", bareArm);
                if (dress)
                {
                    skin.SetAttachment(index, arm, bareArm);
                    skin.SetAttachment(s.Data.FindSlot("tay3_" + side).Index, "sau_troi_chan_dang_1", bareArm);
                    string liftingArm = (tied ? "tayta3_" : "tayta1_") + side + "_tren";
                    int liftingIndex = s.Data.FindSlot(liftingArm).Index;
                    skin.SetAttachment(liftingIndex, liftingArm, fittedDress.GetAttachment(liftingIndex, liftingArm));
                }
            }
            if (!tied)
            {
                int legsIndex = s.Data.FindSlot("chan1").Index;
                skin.SetAttachment(legsIndex, "sau_mac_vay", skin.GetAttachment(legsIndex, "chan1"));
            }
            if (dress)
            {
                skin.SetAttachment(torsoIndex, slot, outfit);
                int tiedTorso = s.Data.FindSlot("than3").Index;
                skin.SetAttachment(tiedTorso, "sau_troi_chan_dang_1", fittedDress.GetAttachment(tiedTorso, "sau_mac_vay"));
                Skin trainedDress = s.Data.FindSkin(tied ? "dang/2_gay_vay" : "dang/1_tren_gay_vay");
                string change = tied ? "sau_ta_dang_3" : "sau_ta_dang_1";
                foreach (Skin.SkinEntry entry in trainedDress.Attachments)
                {
                    string name = s.Data.Slots.Items[entry.SlotIndex].Name;
                    if (entry.Name != name) continue;
                    int index = name == "than2_vay" ? s.Data.FindSlot("than2").Index : entry.SlotIndex;
                    skin.SetAttachment(index, change, entry.Attachment);
                }
                if (tied)
                {
                    skin.RemoveAttachment(s.Data.FindSlot("tay2_phai_tren_ao").Index, change);
                    skin.RemoveAttachment(s.Data.FindSlot("tay2_trai_tren_ao").Index, change);
                }
            }
        }
        string legs = Has(PartyItem.Tights) ? (Has(PartyItem.Shoes) ? "tat_caogot" : "tat") : (Has(PartyItem.Shoes) ? "caogot" : "tran");
        string shape = tied ? (trained ? "2" : "3") : "1";
        if (heavy)
        {
            shape = "4";
            if (Has(PartyItem.Tights)) legs = Has(PartyItem.Shoes) ? "tat_rach_caogot" : "tat_rach";
        }
        skin.AddSkin(s.Data.FindSkin("chan/" + shape + "_" + legs));
        if (!Has(PartyItem.Scissors)) skin.AddSkin(s.Data.FindSkin("long_chan/" + shape));
        bool smallFace = Has(PartyItem.Gloves);
        string head = smallFace ? "nho" : "to";
        string expression = crying ? "_khoc" : Has(PartyItem.Makeup) ? "_trangdiem" : "_xau";
        skin.AddSkin(s.Data.FindSkin("mat/" + head + expression));
        string hairStyle = Has(PartyItem.Noodles) ? "_xoan" : "_roi";
        skin.AddSkin(s.Data.FindSkin("toc/" + head + hairStyle));
        if (!Has(PartyItem.Glasses))
        {
            skin.AddSkin(s.Data.FindSkin("phu_kien/kinh_nho"));
            if (!smallFace) skin.AddSkin(s.Data.FindSkin("phu_kien/kinh_to"));
        }
        s.SetSkin(skin);
        s.SetSlotsToSetupPose();
        string torso = heavy ? (dress ? "than4_vay" : "than4") : slim ? (dress ? "than2_vay" : "than2") : tied ? "than3" : "than1";
        s.SetAttachment(torso, torso);
        if (!smallFace)
        {
            s.SetAttachment("kinhnho", null);
            s.SetAttachment("mat_nho_xau", null);
            s.SetAttachment("mat_nho_trangdiem", null);
        }
        string hair = "toc_mat_" + head + hairStyle;
        foreach (Slot slot in s.Slots)
            if (slot.Data.Name.StartsWith("toc_mat_") && slot.Data.Name != hair) slot.Attachment = null;
        s.SetAttachment(hair, hair);
    }

    public bool Use(PartyItem kind)
    {
        if (!CanUse(kind) || Has(kind)) return false;
        used[(int)kind] = true;
        PlayItemSound(kind);
        if (kind == PartyItem.Closet)
        {
            closetOpen.SetActive(true);
            game.UpdateStep();
            return true;
        }
        if (kind == PartyItem.IceCream)
        {
            ApplyGirl();
            game.LoseFromMove(IceCreamReactionDelay + ResultPanelDelay);
            return true;
        }
        if (kind == PartyItem.Shoes) SetSkin(man, "default");
        if (kind == PartyItem.Flower)
        {
            SetSkin(scent, "mui_thom");
            odorImage.SetActive(false);
            SetSkin(visitor, "khonghoa");
            Play(visitor, "action_hoa", false);
            visitor.AnimationState.AddAnimation(0, "idle_nohoa", true, 0);
        }
        string clip;
        if (kind == PartyItem.Rope)
            clip = Has(PartyItem.Weight) ? "troi_chan_tren_gay" : "troi_chan_dang_1";
        else if (kind == PartyItem.Weight && Has(PartyItem.Rope))
            clip = "ta_dang_3";
        else clip = Clips[(int)kind];
        StartCoroutine(React(clip));
        return true;
    }

    private void PlayLoseAnimations()
    {
        if (game.HasWon) return;
        StopAllCoroutines();
        StartCoroutine(PlayLoseReactions());
    }

    private IEnumerator PlayLoseReactions()
    {
        if (Has(PartyItem.IceCream))
        {
            PlayBoyReaction("action2", "idle2");
            if (boyReactionSound) AudioController.Ins.PlaySFX(boyReactionSound);
            yield return new WaitForSeconds(IceCreamReactionDelay);
        }
        girl.AnimationState.ClearTracks();
        girl.Skeleton.SetBonesToSetupPose();
        ApplyGirl(true);
        Play(girl, "trang_thai/lose", true);
        if (Has(PartyItem.IceCream))
        {
            Play(man, "lose", true);
            PlayBoyVomitSound();
            yield break;
        }
        TrackEntry reaction = Play(man, "action_lose", false);
        man.AnimationState.AddAnimation(0, "lose", true, reaction.Animation.Duration).Start += entry => PlayBoyVomitSound();
    }

    private void PlayBoyVomitSound()
    {
        if (boyVomitSound) StartCoroutine(PlayVomitBeats());
    }

    private IEnumerator PlayVomitBeats()
    {
        float start = Time.time;
        foreach (float beat in VomitBeatTimes)
        {
            while (Time.time < start + beat) yield return null;
            AudioController.Ins.PlaySFX(boyVomitSound);
        }
    }

    private void PlayBoyReaction(string clip, string waitingIdle)
    {
        TrackEntry reaction = Play(man, clip, false, true);
        TrackEntry idle = man.AnimationState.AddAnimation(0, waitingIdle, true, reaction.Animation.Duration);
        idle.MixDuration = 0f;
    }

    private IEnumerator React(string clip)
    {
        busy = true;
        TrackEntry action = Play(girl, "hanh_dong/" + clip, false);
        float earliestIdleTime = Time.time + 2f;
        bool winAnimationStarted = false;
        game.UpdateStep(ResultPanelDelay, () => winAnimationStarted);
        PlayBoyReaction("action1", "idle1");
        while (!action.IsComplete || Time.time < earliestIdleTime) yield return null;
        girl.AnimationState.ClearTracks();
        girl.Skeleton.SetBonesToSetupPose();
        ApplyGirl();
        Play(girl, "trang_thai/idle", true);
        if (game.HasWon)
        {
            TrackEntry love = Play(man, "action_love", false, true);
            if (boyWinSound) AudioController.Ins.PlaySFX(boyWinSound);
            while (!love.IsComplete) yield return null;
            Play(girl, "trang_thai/action_win", false);
            winAnimationStarted = true;
            girl.AnimationState.AddAnimation(0, "trang_thai/win", true, 0);
            // The win clip fades the boy and hearts, leaving the chair visible.
            Play(man, "win", false, true);
        }
        else
        {
            Play(man, "idle", true);
        }
        busy = false;
    }
}
