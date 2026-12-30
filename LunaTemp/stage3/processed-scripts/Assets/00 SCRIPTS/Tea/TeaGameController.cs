using System.Collections.Generic;
using Spine.Unity;
using UnityEngine;

// Gameplay "Help the boy finish the drink" (Level 4 - Our Beautiful Days, BrainyV5 Story3_L4):
// lớp trưởng Pakorn canh cốc trà sữa; mỗi bước đánh lạc hướng Pakorn thì Krit uống trộm 1 ngụm (cốc vơi 1 mức).
// 10 bước không theo thứ tự cố định. Bước nào xong cuối: Krit uống xong -> Pakorn tức giận đuổi -> đám mây đánh nhau -> Win.
// Phần riêng của từng bước (anim đánh lạc hướng, rèm, đèn pin...) nằm trong DriveStep; ở đây chỉ có phần
// phụ thuộc số bước đã xong: mức trà sữa, Krit uống, Pakorn tỉnh lại hoặc cảnh thắng.
public class TeaGameController : DriveGameController
{
    [System.Serializable]
    public class TeaBeat
    {
        public float SipAt = -1f;       // lúc Krit bắt đầu uống trộm (action_uong); < 0: không uống trộm
        public float TeaAt;             // lúc cốc trà sữa vơi 1 mức
        public float RecoverAt = -1f;   // lúc Pakorn tỉnh lại (action_tinh) nếu chưa phải bước cuối; < 0: không
        public float WinAt;             // lúc bắt đầu cảnh thắng nếu là bước cuối
    }

    [Header("Story3 L4")]
    public List<TeaBeat> Beats = new List<TeaBeat>();   // song song với Steps
    public SkeletonGraphic Tea;
    public SkeletonGraphic Krit;
    public SkeletonGraphic Pakorn;
    public SkeletonGraphic Fight;
    public float Drink = 4f;           // congtu action_uong = tra_sua action<k>
    public float Recover = 1f;         // loptruong action_tinh
    public float Angry = 2f;           // loptruong action_tuc
    public float Chase = 1.33f;        // loptruong action_duoi / congtu action_chay
    public float FightShowTime = 2.5f; // xem đám mây đánh nhau trước khi sang comic
    public AudioClip AngrySfx;
    public AudioClip HitSfx;
    public AudioClip SlapSfx;

    protected override void OnStepCompleted(DriveStep step)
    {
        int index = Steps.IndexOf(step);
        if (index < 0 || index >= Beats.Count) return;
        TeaBeat beat = Beats[index];
        int level = CurrentStep;
        bool last = CurrentStep >= MaxStep;

        if (Tea)
        {
            string idle = last ? "idle_het" : "idle" + level;
            Delayed(beat.TeaAt, () => PlayTimed(new DriveAnim { Skeleton = Tea, Anim = "action" + level, Time = Drink, Next = idle, Once = true }));
        }
        if (Krit && beat.SipAt >= 0f)
            Delayed(beat.SipAt, () => PlayTimed(new DriveAnim { Skeleton = Krit, Anim = "action_uong", Time = Drink, Next = "idle", Once = true }));

        if (last)
        {
            LockFor(-1f);
            Delayed(beat.WinAt, PlayWinChain);
            WinDelay = beat.WinAt + Angry + 0.8f + FightShowTime;
            return;
        }
        float free = beat.RecoverAt >= 0f ? beat.RecoverAt + Recover : beat.TeaAt + Drink;
        LockFor(free);
        if (Pakorn && beat.RecoverAt >= 0f)
            Delayed(beat.RecoverAt, () => PlayTimed(new DriveAnim { Skeleton = Pakorn, Anim = "action_tinh", Time = Recover, Next = "idle", Once = true }));
    }

    // Pakorn tức giận -> đuổi; Krit sợ -> chạy; đám mây đánh nhau che cả hai (Story3_L4.WinChain)
    private void PlayWinChain()
    {
        if (Pakorn) PlayTimed(new DriveAnim { Skeleton = Pakorn, Anim = "action_tuc", Time = Angry, Then = "action_duoi", ThenTime = Chase, Next = "idle_vang", Once = true });
        // 0.1s sau để lượt uống (về idle) không đè lên
        if (Krit) Delayed(0.1f, () => PlayTimed(new DriveAnim { Skeleton = Krit, Anim = "idle_so", Time = Angry, Then = "action_chay", ThenTime = Chase, Next = "idle_ban" }));
        PlayClip(AngrySfx);
        if (Fight)
        {
            Delayed(Angry + 0.8f, () =>
            {
                Fight.gameObject.SetActive(true);
                PlayTimed(new DriveAnim { Skeleton = Fight, Anim = "appear", Time = 1.33f, Next = "idle", Once = true });
                Delayed(0.1f, () => PlayClip(HitSfx));
                Delayed(0.6f, () => PlayClip(SlapSfx));
                Delayed(1.2f, () => PlayClip(HitSfx));
                Delayed(1.8f, () => PlayClip(SlapSfx));
                Delayed(2.4f, () => PlayClip(HitSfx));
            });
        }
    }
}
