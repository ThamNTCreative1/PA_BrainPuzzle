using System.Collections.Generic;
using Spine.Unity;
using UnityEngine;

// Một bước (move) của level "Help Him Impress His Crush".
// Kéo: kéo vùng drag thả vào target. Chạm: chỉ cần chạm vào vùng drag (ví).
[System.Serializable]
public class CrushItem
{
    public string Name;
    public bool IsTap;
    public RectTransform Drag;          // vùng chạm/kéo (di chuyển theo tay khi kéo)
    public GameObject DragImage;        // ảnh rời hiện khi kéo (null nếu ảnh luôn hiện)
    public RectTransform Target;        // vùng thả hợp lệ

    [Header("Khi nhấc đồ lên")]
    public GameObject HideWhileDrag;    // Spine của món đồ (rèm, chim) ẩn khi kéo
    public SkeletonGraphic PickupSkeleton; // nhân vật bị lấy đồ đổi anim (bạn nữ, cô giáo)
    public string PickupAnim;
    public string RestoreAnim;
    public SkeletonGraphic SlotSkeleton;   // món đồ là 1 slot Spine (hộp màu trên bàn Lee)
    public string SlotName;
    public List<CrushSfx> PickupSfx = new List<CrushSfx>();

    [Header("Khi hoàn thành")]
    public string MinjunAnim;           // anim biến hình của Minjun (rỗng = không đổi)
    public float MinjunAnimTime = 2f;
    public bool LeeLaugh;               // Lee quay sang cười
    public bool BoyWake;                // cậu bạn ngủ gật giật mình
    public string LeeFinalAnim;         // anim Lee giữ nguyên (ảnh -> action2)
    public List<GameObject> EnableOnDone = new List<GameObject>();
    public List<GameObject> DisableOnDone = new List<GameObject>();
    public List<CrushSfx> DoneSfx = new List<CrushSfx>();

    [System.NonSerialized] public bool Done;
    [System.NonSerialized] public Vector3 StartPos;
    [System.NonSerialized] public Transform StartParent;
    [System.NonSerialized] public int StartSibling;

    public bool Available => !Done && Drag && Drag.gameObject.activeInHierarchy;
}

[System.Serializable]
public class CrushSfx
{
    public AudioClip Clip;
    public float Delay;
}
