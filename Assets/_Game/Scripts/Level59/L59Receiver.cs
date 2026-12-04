using System;
using System.Collections.Generic;
using UnityEngine;

// Drop target. Hit test uses the RectTransform (no Physics2D / colliders needed in Luna).
public class L59Receiver : MonoBehaviour
{
    public static readonly List<L59Receiver> Active = new List<L59Receiver>();

    [SerializeField] private L59Target target;
    [SerializeField] private L59Item[] accepts = new L59Item[0];
    [SerializeField] private L59Zombie zombie;

    public bool Interactable = true;
    public int Order { get; set; }
    public L59Target Target { get { return target; } }
    public L59Zombie Zombie { get { return zombie; } }
    public RectTransform Rect { get { return rect; } }

    public event Action<L59Receiver, L59Draggable> Received;

    private RectTransform rect;

    private void Awake()
    {
        rect = (RectTransform)transform;
    }

    private void OnEnable()
    {
        if (!Active.Contains(this)) Active.Add(this);
    }

    private void OnDisable()
    {
        Active.Remove(this);
    }

    public bool Accepts(L59Item item)
    {
        if (!Interactable) return false;
        for (int i = 0; i < accepts.Length; i++)
        {
            if (accepts[i] == item) return true;
        }
        return false;
    }

    public void Receive(L59Draggable draggable)
    {
        if (Received != null) Received(this, draggable);
    }

    // Returns the top-most (highest Order) receiver under the pointer that accepts the item.
    public static L59Receiver FindAt(Vector2 screenPos, Camera cam, L59Item item)
    {
        L59Receiver best = null;
        for (int i = 0; i < Active.Count; i++)
        {
            L59Receiver r = Active[i];
            if (r == null || !r.Accepts(item)) continue;
            if (!RectTransformUtility.RectangleContainsScreenPoint(r.rect, screenPos, cam)) continue;
            if (best == null || r.Order > best.Order) best = r;
        }
        return best;
    }
}
