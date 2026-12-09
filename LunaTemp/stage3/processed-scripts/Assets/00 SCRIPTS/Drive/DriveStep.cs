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

    [Header("Khi hoàn thành")]
    public List<DriveToggle> Toggles = new List<DriveToggle>();
    public List<DriveAnim> Anims = new List<DriveAnim>();
    public List<DriveSkinPart> SkinParts = new List<DriveSkinPart>();
    public List<DriveFade> Fades = new List<DriveFade>();
    public List<DriveMove> Moves = new List<DriveMove>();
    public List<DriveSfx> Sfx = new List<DriveSfx>();

    [System.NonSerialized] public bool Done;
    [System.NonSerialized] public Vector3 StartLocalPos;
    [System.NonSerialized] public Transform StartParent;
    [System.NonSerialized] public int StartSibling;

    public bool Available => !Done && Drag && Drag.gameObject.activeInHierarchy;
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
}

// Mờ dần (CanvasGroup alpha -> 0) sau Delay giây
[System.Serializable]
public class DriveFade
{
    public GameObject Target;
    public float Delay;
    public float Duration;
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
