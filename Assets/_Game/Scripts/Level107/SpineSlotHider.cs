using System.Collections.Generic;
using Spine.Unity;
using UnityEngine;

/// <summary>
/// Ẩn một số slot của SkeletonGraphic sau mỗi lần Spine áp animation.
/// Dùng khi file Spine được export kèm một mảnh nền (vd. slot "bg_left_" trong man của Level107):
/// nền đã có sẵn mảnh đó nên ẩn đi để dời nhân vật mà không kéo theo mảnh nền.
/// </summary>
[ExecuteAlways]
[RequireComponent(typeof(SkeletonGraphic))]
public class SpineSlotHider : MonoBehaviour {
    [SerializeField] private List<string> slotNames = new List<string>();

    private SkeletonGraphic skeletonGraphic;

    private void OnEnable() {
        if (!TryGetComponent(out skeletonGraphic)) return;
        skeletonGraphic.UpdateComplete += HideSlots;
    }

    private void OnDisable() {
        if (skeletonGraphic != null) skeletonGraphic.UpdateComplete -= HideSlots;
    }

    private void HideSlots(ISkeletonAnimation animated) {
        var skeleton = skeletonGraphic != null ? skeletonGraphic.Skeleton : null;
        if (skeleton == null) return;
        for (int i = 0; i < slotNames.Count; i++) {
            var slot = skeleton.FindSlot(slotNames[i]);
            if (slot != null) slot.Attachment = null;
        }
    }
}
