using Spine.Unity;
using UnityEngine;
using UnityEngine.EventSystems;

public class Level96Gameplay : MonoBehaviour, IPointerDownHandler, IPointerUpHandler, IDragHandler
{
    [SerializeField] private GameController game;
    [SerializeField] private RectTransform[] clocks;
    [SerializeField] private RectTransform heldClock;
    [SerializeField] private RectTransform[] targets;
    [SerializeField] private RectTransform tutorialHand;
    [SerializeField] private RectTransform exerciseTarget;
    [SerializeField] private RectTransform doorArea;
    [SerializeField] private SkeletonGraphic[] characters;
    [SerializeField] private SkeletonGraphic door;
    [SerializeField] private AudioSource voice;
    [SerializeField] private AudioClip doorOpenSound;
    [SerializeField] private AudioClip[] lines;
    [SerializeField] private string[] captions;

    private readonly bool[] restored = new bool[6];
    private bool opened;
    private int remaining;
    private bool tracking;
    private int finger;
    private bool holding;
    private float tutorialTime;
    private bool tutorialComplete;

    private void Start()
    {
        game.OnRetry += ResetPuzzle;
        ResetPuzzle();
    }

    private void OnDestroy()
    {
        if (game) game.OnRetry -= ResetPuzzle;
    }

    private void ResetPuzzle()
    {
        remaining = clocks.Length;
        tutorialTime = 0f;
        tutorialComplete = false;
        opened = tracking = holding = false;
        heldClock.gameObject.SetActive(false);
        for (int i = 0; i < characters.Length; i++)
        {
            restored[i] = false;
            characters[i].AnimationState.SetAnimation(0, "Act 1", true);
            clocks[i].gameObject.SetActive(true);
        }
        door.AnimationState.SetAnimation(0, "Act 1", true);
        Say(0);
    }

    private void Update()
    {
        if (!tutorialHand) return;
        bool show = !tutorialComplete && !game.IsComplete && !holding && remaining > 0 && exerciseTarget;
        if (tutorialHand.gameObject.activeSelf != show) tutorialHand.gameObject.SetActive(show);
        if (!show)
        {
            tutorialTime = 0f;
            return;
        }
        tutorialTime = Mathf.Repeat(tutorialTime + Time.deltaTime, 1.8f);
        float drag = Mathf.SmoothStep(0f, 1f, Mathf.InverseLerp(0.25f, 1.45f, tutorialTime));
        tutorialHand.anchoredPosition = Vector2.Lerp(clocks[remaining - 1].anchoredPosition, exerciseTarget.anchoredPosition, drag);
    }

    private void Say(int index)
    {
        voice.clip = lines[index];
        voice.Play();
        game.ShowSub(captions[index], 0f, voice);
    }

    private static void Animate(SkeletonGraphic graphic, string action)
    {
        string loop = action + "_Loop";
        bool hasLoop = graphic.Skeleton.Data.FindAnimation(loop) != null;
        var transition = graphic.AnimationState.SetAnimation(0, action, !hasLoop);
        if (hasLoop)
            graphic.AnimationState.AddAnimation(0, loop, true, transition.Animation.Duration);
    }

    private Vector2 BoardPoint(PointerEventData e)
    {
        Vector2 point;
        RectTransformUtility.ScreenPointToLocalPointInRectangle((RectTransform)transform, e.position, e.pressEventCamera, out point);
        return point;
    }

    private static bool Hit(RectTransform area, PointerEventData e)
    {
        return RectTransformUtility.RectangleContainsScreenPoint(area, e.position, e.pressEventCamera);
    }

    public void OnPointerDown(PointerEventData e)
    {
        if (tracking || game.IsComplete) return;
        holding = remaining > 0 && Hit(clocks[remaining - 1], e);
        if (!holding && (opened || !Hit(doorArea, e))) return;
        tracking = true;
        finger = e.pointerId;
        if (!holding) return;
        clocks[remaining - 1].gameObject.SetActive(false);
        heldClock.anchoredPosition = BoardPoint(e);
        heldClock.gameObject.SetActive(true);
    }

    public void OnDrag(PointerEventData e)
    {
        if (tracking && holding && finger == e.pointerId) heldClock.anchoredPosition = BoardPoint(e);
    }

    public void OnPointerUp(PointerEventData e)
    {
        if (!tracking || finger != e.pointerId) return;
        tracking = false;
        if (!holding)
        {
            if (game.IsComplete || !Hit(doorArea, e)) return;
            opened = true;
            string open = "Slot 6_Tap Canh Cua";
            Animate(door, open);
            AudioController.Ins.PlaySFX(doorOpenSound, 0.7f);
            Say(6);
            return;
        }

        holding = false;
        Vector2 point = BoardPoint(e);
        heldClock.gameObject.SetActive(false);
        int nearest = -1;
        float distance = float.MaxValue;
        for (int i = 0; i < targets.Length; i++)
        {
            if (restored[i] || (i == 5 && !opened) || !Hit(targets[i], e)) continue;
            float d = (point - targets[i].anchoredPosition).sqrMagnitude;
            if (d < distance) { nearest = i; distance = d; }
        }
        if (nearest < 0 || game.IsComplete)
        {
            clocks[remaining - 1].gameObject.SetActive(true);
            return;
        }
        remaining--;
        restored[nearest] = true;
        if (targets[nearest] == exerciseTarget) tutorialComplete = true;
        Animate(characters[nearest], characters[nearest].gameObject.name);
        Say(nearest == 5 ? 7 : nearest + 1);
        game.UpdateStep();
    }
}
