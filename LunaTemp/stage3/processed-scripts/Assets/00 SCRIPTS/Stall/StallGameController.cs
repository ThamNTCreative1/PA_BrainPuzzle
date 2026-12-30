using Spine.Unity;
using UnityEngine;

// Gameplay "Stop the hot-headed boy" (Level 5 - Our Beautiful Days, BrainyV5 Story3_L5):
// Pakorn đứng chặn trước nhà vệ sinh, Krit trốn trong buồng 2. 8 bước đầu làm theo thứ tự tự do.
// Đủ 8 bước: Pakorn bỏ ra ngoài, rình ở cửa sổ -> mở bước cuối (kéo đồ lao công cho Krit) -> Krit chạy thoát -> Win.
// Phần riêng của từng bước nằm trong DriveStep; ở đây chỉ có đoạn Pakorn bỏ đi vì nó phụ thuộc số bước đã xong.
public class StallGameController : DriveGameController
{
    [Header("Story3 L5")]
    public int StepsBeforeLeave = 8;
    public float LeaveDelay = 0.4f;             // sau khi hết LockTime của bước thứ 8 (Pakorn đã về idle2)
    public RectTransform PakornPivot;           // gốc ở chân Pakorn: lật scale x để quay người
    public SkeletonGraphic Pakorn;
    public Vector2 LeaveTo;
    public float LeaveTime = 1.5f;
    public SkeletonGraphic Window;
    public float PeekDelay = 0.2f;              // sau khi Pakorn ra khỏi khung
    public float PeekTime = 1.33f;              // cua_so action_rinh
    public GameObject Workwear;                 // vùng kéo đồ lao công, tắt tới khi Pakorn đi khỏi

    protected override void OnStepCompleted(DriveStep step)
    {
        if (CurrentStep != StepsBeforeLeave) return;
        float start = step.LockTime + LeaveDelay;
        LockFor(start + LeaveTime + PeekDelay);
        Delayed(start, Leave);
    }

    private void Leave()
    {
        // anim move hướng sang phải -> lật người để đi sang trái
        PlayTimed(new DriveAnim { Skeleton = Pakorn, Anim = "move" });
        PakornPivot.localScale = new Vector3(-1f, 1f, 1f);
        MoveTo(PakornPivot, LeaveTo, LeaveTime);
        Delayed(LeaveTime, () => PakornPivot.gameObject.SetActive(false));
        Delayed(LeaveTime + PeekDelay, () =>
        {
            PlayTimed(new DriveAnim { Skeleton = Window, Anim = "action_rinh", Time = PeekTime, Next = "idle_rinh", Once = true });
            Workwear.SetActive(true);
        });
    }
}
