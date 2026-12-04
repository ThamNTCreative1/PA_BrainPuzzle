using System;
using UnityEngine;
using Spine.Unity;

[Serializable] public class L104Requirement { public int stage; public int itemId; public GameObject dependency; }
[Serializable] public class L104Action {
    public int stage = -1; public string itemName; public float delay; public int kind;
    public SkeletonGraphic skeleton; public GameObject[] targets; public string[] animations; public bool loopLast;
}
[Serializable] public class L104Sound { public int stage; public AudioClip clip; public float volume = 1; public float delay; }

public class L104Receiver : MonoBehaviour {
    public string elementName;
    public int itemId, capacity = 1;
    public bool toggleChildren;
    public L104Requirement[] requirements = new L104Requirement[0];
    public L104Action[] actions = new L104Action[0];
    public L104Sound[] sounds = new L104Sound[0];
    public int Stage { get; private set; }
    public bool Done { get { return Stage >= capacity; } }
    public void Initialize() {
        Stage = 0; ApplyState();
        // Drop zones are queried on release, so they must not swallow item presses.
        var graphic=GetComponent<UnityEngine.UI.Graphic>();
        if(graphic!=null) graphic.raycastTarget=false;
    }
    private void ApplyState() {
        if (!toggleChildren) return;
        for (int i=0; i<transform.childCount; i++) transform.GetChild(i).gameObject.SetActive(i==Stage);
    }
    public bool CanReceive(L104Draggable item) {
        if (!isActiveAndEnabled || Done || item == null || item.Consumed || !item.gameObject.activeInHierarchy) return false;
        int requiredId = itemId;
        for (int i=0; i<requirements.Length; i++) if (requirements[i].stage==Stage) {
            requiredId = requirements[i].itemId;
            if (requirements[i].dependency != null && !requirements[i].dependency.activeInHierarchy) return false;
        }
        return item.itemId==requiredId;
    }
    public void Advance() { Stage++; ApplyState(); }
}
