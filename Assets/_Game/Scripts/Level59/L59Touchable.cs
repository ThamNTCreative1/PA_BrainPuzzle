using System;
using UnityEngine;
using UnityEngine.EventSystems;

public class L59Touchable : MonoBehaviour, IPointerClickHandler
{
    public bool IsDone { get; private set; }
    public RectTransform Rect { get { return (RectTransform)transform; } }

    public event Action<L59Touchable> Tapped;

    public void OnPointerClick(PointerEventData e)
    {
        if (IsDone || L59Draggable.InputLocked) return;
        IsDone = true;
        if (Tapped != null) Tapped(this);
    }
}
