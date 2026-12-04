using System;
using System.Collections;
using System.Collections.Generic;
using Spine.Unity;
using UnityEngine;

public class L59Zombie : MonoBehaviour
{
    [SerializeField] private SkeletonGraphic skeleton;
    [SerializeField] private L59Receiver receiver;
    [SerializeField] private Vector2 teleportPosition = new Vector2(0f, 380f);
    [SerializeField] private float delayBeforeLeave = 1f;
    [SerializeField] private float moveDuration = 1.5f;
    [SerializeField] private float scaleDuration = 1f;
    [SerializeField] private float endScale = 0.7f;

    public bool IsCalled { get; private set; }
    public bool IsAvailable { get { return !IsCalled && gameObject.activeSelf; } }
    public RectTransform Rect { get { return (RectTransform)transform; } }

    public void Act(L59Item item)
    {
        if (IsCalled) return;
        IsCalled = true;
        if (receiver != null) receiver.Interactable = false;

        string anim = AnimationFor(item);
        if (skeleton != null && anim != null)
        {
            skeleton.AnimationState.SetAnimation(0, anim, true);
        }
        StartCoroutine(LeaveRoutine());
    }

    private static string AnimationFor(L59Item item)
    {
        switch (item)
        {
            case L59Item.Amulet: return "action1";
            case L59Item.TShirt: return "action2";
            case L59Item.Web: return "action3";
            case L59Item.Cross: return "action4";
            case L59Item.Shoe: return "action5";
            case L59Item.Sunflower: return "action6";
            case L59Item.Phone: return "action6";
            case L59Item.WaterPipe: return "action7";
            case L59Item.CerealMilk: return "action8";
        }
        return null;
    }

    private IEnumerator LeaveRoutine()
    {
        yield return new WaitForSeconds(delayBeforeLeave);

        RectTransform rt = (RectTransform)transform;
        Vector2 fromPos = rt.anchoredPosition;
        Vector3 fromScale = rt.localScale;
        Vector3 toScale = fromScale * endScale;
        float total = Mathf.Max(moveDuration, scaleDuration);
        float t = 0f;
        while (t < total)
        {
            t += Time.deltaTime;
            rt.anchoredPosition = Vector2.LerpUnclamped(fromPos, teleportPosition, L59Tween.OutQuad(Mathf.Clamp01(t / moveDuration)));
            rt.localScale = Vector3.LerpUnclamped(fromScale, toScale, L59Tween.InQuart(Mathf.Clamp01(t / scaleDuration)));
            yield return null;
        }
        gameObject.SetActive(false);
    }
}
