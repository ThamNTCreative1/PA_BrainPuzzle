using UnityEngine;
using UnityEngine.UI;
using Spine.Unity;

// Drop zone of Level 107. Data is filled by Level107Builder from the original prefab config.
public class L107Receiver : MonoBehaviour {
    public string elementName;
    public int itemId = 1;
    [Tooltip("Swap child 0 (S1) -> child 1 (S2) when completed.")]
    public bool toggleChildren;
    public GameObject swapOff, swapOn;
    public GameObject[] enableOnReceive = new GameObject[0];
    [Tooltip("Only receivable after every other step is done (Door).")]
    public bool requireAllOthers;
    public SkeletonGraphic skeleton;
    public string animation, skin;
    public bool loop;
    public AudioClip sfx, sfx2;
    public float sfx2Delay;
    public AudioClip voice, voice2;
    [Tooltip("Extra drop area (e.g. Bike accepts drops on the whole window frame).")]
    public RectTransform extraHitArea;

    public bool Done { get; private set; }
    RectTransform rect;

    public void Initialize() {
        Done = false; rect = (RectTransform)transform;
        if (toggleChildren) for (int i = 0; i < transform.childCount; i++) transform.GetChild(i).gameObject.SetActive(i == 0);
        var g = GetComponent<Graphic>(); if (g != null) g.raycastTarget = false;
    }

    public bool CanReceive(L107Draggable item, Level107Controller level) {
        if (Done || item == null || item.Consumed || !gameObject.activeInHierarchy || item.itemId != itemId) return false;
        if (requireAllOthers && level.CompletedSteps < level.RequiredStepsToWin - 1) return false;
        return true;
    }

    public void Complete() {
        Done = true;
        if (toggleChildren) for (int i = 0; i < transform.childCount; i++) transform.GetChild(i).gameObject.SetActive(i == 1);
        if (swapOff != null) swapOff.SetActive(false);
        if (swapOn != null) swapOn.SetActive(true);
        for (int i = 0; i < enableOnReceive.Length; i++) if (enableOnReceive[i] != null) enableOnReceive[i].SetActive(true);
    }

    // Hit area = own rect or any active visual child. Returns world-space area (0 = miss).
    public float HitArea(Vector2 point, Camera cam) {
        if (rect == null) rect = (RectTransform)transform;
        float best = 0;
        if (RectTransformUtility.RectangleContainsScreenPoint(rect, point, cam)) best = Area(rect);
        for (int i = 0; i < transform.childCount; i++) {
            var c = transform.GetChild(i) as RectTransform;
            if (c == null || !c.gameObject.activeSelf || !RectTransformUtility.RectangleContainsScreenPoint(c, point, cam)) continue;
            float a = Area(c); if (best <= 0 || a < best) best = a;
        }
        if (best <= 0 && extraHitArea != null && extraHitArea.gameObject.activeInHierarchy
            && RectTransformUtility.RectangleContainsScreenPoint(extraHitArea, point, cam)) best = Area(extraHitArea);
        return best;
    }
    static float Area(RectTransform r) { var s = r.lossyScale; return Mathf.Abs(r.rect.width * s.x * r.rect.height * s.y) + 0.0001f; }
}
