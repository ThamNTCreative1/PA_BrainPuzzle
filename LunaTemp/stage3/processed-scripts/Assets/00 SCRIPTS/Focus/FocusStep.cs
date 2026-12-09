using System.Collections.Generic;
using Spine.Unity;
using UnityEngine;

// Một bước (move) của level "Help the boy focus on studying" (Level 2 - Still You / The One).
// Chạm: chạm vào vùng Drag. Kéo: kéo vùng Drag thả vào Target (sai chỗ -> bay về chỗ cũ).
[System.Serializable]
public class FocusStep
{
    public string Name;
    public bool IsTap;
    public RectTransform Drag;          // vùng chạm/kéo (di chuyển theo tay khi kéo)
    public RectTransform Target;        // vùng thả hợp lệ (kéo)

    [Header("Khi nhấc đồ lên (đồ đang nằm trên nhân vật)")]
    public GameObject DragImage;        // ảnh rời hiện khi kéo, ẩn khi trả về
    public SkeletonGraphic PickupSkeleton;
    public string PickupSkin;           // skin khi đang kéo (bỏ món đồ khỏi nhân vật)
    public string ReturnSkin;           // skin khi thả trượt, đồ bay về

    [Header("Khi hoàn thành")]
    public List<GameObject> EnableOnDone = new List<GameObject>();
    public List<GameObject> DisableOnDone = new List<GameObject>();
    public List<FocusSkin> SkinsOnDone = new List<FocusSkin>();
    public List<FocusAnim> AnimsOnDone = new List<FocusAnim>();
    public List<FocusSfx> DoneSfx = new List<FocusSfx>();

    [System.NonSerialized] public bool Done;
    [System.NonSerialized] public Vector3 StartPos;
    [System.NonSerialized] public Transform StartParent;
    [System.NonSerialized] public int StartSibling;

    public bool Available => !Done && Drag && Drag.gameObject.activeInHierarchy;
}

[System.Serializable]
public class FocusSkin
{
    public SkeletonGraphic Skeleton;
    public string Skin;
}

// Chạy Anim (lặp) trong Time giây rồi sang Next (lặp). Next rỗng = giữ Anim.
[System.Serializable]
public class FocusAnim
{
    public SkeletonGraphic Skeleton;
    public string Anim;
    public float Time;
    public string Next;
}

[System.Serializable]
public class FocusSfx
{
    public AudioClip Clip;
    public float Delay;
}
