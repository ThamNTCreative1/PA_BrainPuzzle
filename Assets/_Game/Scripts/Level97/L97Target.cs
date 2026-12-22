using UnityEngine;
using Spine.Unity;

// One TargetRunner of L_097: a spot that accepts ANY money bill (free order).
// Dropping a bill plays the reaction once, then the spot is consumed (deactivateOnExecute).
public class L97Target : MonoBehaviour {
    public string zoneId;
    [Header("Reaction")]
    public SkeletonGraphic spineA;
    public string animA, loopA;
    public SkeletonGraphic spineB;
    public string animB, loopB;
    [Header("Skin swap on the man skeleton (chair only)")]
    public string addSkin, removeSkin;
    [Tooltip("Inactive area: bills cannot be dropped here until it is unlocked (the boy, before his bath).")]
    public bool locked;
    [Tooltip("The chair has no UpdateProgressBar node in L_097, so it does not move the progress bar.")]
    public bool countsProgress = true;

    public bool Done { get; private set; }

    public bool CanAccept { get { return !Done && !locked && gameObject.activeInHierarchy; } }

    public float Execute() {
        Done = true;
        Level97Controller.Play(spineA, animA, false); Level97Controller.Queue(spineA, loopA, true);
        Level97Controller.Play(spineB, animB, false); Level97Controller.Queue(spineB, loopB, true);
        return Level97Controller.Duration(spineA, animA);
    }
}
