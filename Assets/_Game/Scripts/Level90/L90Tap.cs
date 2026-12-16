using UnityEngine;
using UnityEngine.EventSystems;

// Invisible tap zone (police card, radio). The controller decides whether the tap counts.
public class L90Tap : MonoBehaviour, IPointerClickHandler {
    public string zoneName;
    public void OnPointerClick(PointerEventData e) {
        if (Level90Controller.Instance != null) Level90Controller.Instance.OnTap(this);
    }
}
