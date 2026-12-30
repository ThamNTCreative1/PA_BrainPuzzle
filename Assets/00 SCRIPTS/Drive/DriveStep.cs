using System.Collections.Generic;
using Spine.Unity;
using UnityEngine;

// Một bước (move) của level "Help the driver stay awake" (Level 8 - Still You / The One, BrainyV5 TheOne_L8).
// Chạm: chạm vào vùng Drag. Kéo: kéo vùng Drag thả vào Target (sai chỗ -> bay về chỗ cũ).
[System.Serializable]
public class DriveStep
{
    public string Name;
    public bool IsTap;
    public RectTransform Drag;          // vùng chạm/kéo (di chuyển theo tay khi kéo)
    public RectTransform Target;        // vùng thả hợp lệ (kéo)
    public float LockTime = 0.5f;       // khoá mọi thao tác sau bước này = thời lượng anim phản ứng (< 0: khoá luôn)

    [Header("Khi đang kéo (thả trượt -> trả lại)")]
    public List<GameObject> ShowWhileDragging = new List<GameObject>();   // vd ảnh đầy đủ theo tay, nắp xe mở
    public List<GameObject> HideWhileDragging = new List<GameObject>();   // vd hình cắt trong ba lô
    // Đồ lấy ra từ người nhân vật (vd áo khoác, tóc giả): lúc kéo đổi anim/skin, thả trượt thì trả lại
    public SkeletonGraphic PickupSkeleton;
    public string PickupAnim;
    public string RestoreAnim;
    public string PickupSkin;
    public string RestoreSkin;

    [Header("Khi hoàn thành")]
    public List<DriveToggle> Toggles = new List<DriveToggle>();
    public List<DriveAnim> Anims = new List<DriveAnim>();
    public List<DriveSkinPart> SkinParts = new List<DriveSkinPart>();
    public List<DriveFade> Fades = new List<DriveFade>();
    public List<DriveMove> Moves = new List<DriveMove>();
    public List<DriveScale> Scales = new List<DriveScale>();
    public List<DriveSfx> Sfx = new List<DriveSfx>();

    [System.NonSerialized] public bool Done;
    [System.NonSerialized] public Vector3 StartLocalPos;
    [System.NonSerialized] public Transform StartParent;
    [System.NonSerialized] public int StartSibling;

    // Drag = null: vùng nhận của DragPool (DriveGameController) -> còn làm được khi vùng nhận đang hiện
    public bool Available => !Done && (Drag != null ? Drag.gameObject.activeInHierarchy : Target != null && Target.gameObject.activeInHierarchy);
}

// Bật/tắt GameObject sau Delay giây
[System.Serializable]
public class DriveToggle
{
    public GameObject Target;
    public bool On;
    public float Delay;
}

// Sau Delay giây: chạy Anim (lặp) trong Time giây -> [Then trong ThenTime giây] -> Next (lặp). Next rỗng = giữ anim cuối.
// Once: Anim chỉ chạy 1 lần, không lặp (vd đèn pin chiếu rồi tắt).
[System.Serializable]
public class DriveAnim
{
    public SkeletonGraphic Skeleton;
    public float Delay;
    public string Anim;
    public float Time;
    public string Then;
    public float ThenTime;
    public string Next;
    public bool Once;
}

// Mờ dần CanvasGroup alpha -> To sau Delay giây (To mặc định 0 = biến mất)
[System.Serializable]
public class DriveFade
{
    public GameObject Target;
    public float Delay;
    public float Duration;
    public float To;
}

// Đổi localScale tới To sau Delay giây
[System.Serializable]
public class DriveScale
{
    public Transform Target;
    public float Delay;
    public Vector3 To = Vector3.one;
    public float Duration;
    public DG.Tweening.Ease Ease = DG.Tweening.Ease.Linear;
}

// Dời anchoredPosition tới To sau Delay giây (Duration 0 = dịch ngay)
[System.Serializable]
public class DriveMove
{
    public RectTransform Target;
    public float Delay;
    public Vector2 To;
    public float Duration;
    public DG.Tweening.Ease Ease = DG.Tweening.Ease.Linear;
}

// Mặc/bỏ một skin phụ (ghép thêm vào skin "default") sau Delay giây, như SkinPartToggle bên BrainyV5
[System.Serializable]
public class DriveSkinPart
{
    public SkeletonGraphic Skeleton;
    public string Part;
    public bool Wear;
    public float Delay;
}

[System.Serializable]
public class DriveSfx
{
    public AudioClip Clip;
    public float Delay;
}
