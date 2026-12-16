using System.Collections;
using UnityEngine;
using UnityEngine.UI;

// Lose sequence FX, covering only the gameplay area (not the whole screen):
// red border starts flashing -> red claw marks revealed left -> right -> fail popup opens, claws fade out,
// the red border keeps flashing over the popup.
public class L90LoseFX : MonoBehaviour {
    public RectTransform area;      // gameplay root: FX matches its on-screen rect
    public GameObject popup;        // Lose panel, opened after the scratch
    public Image vignette, claw;
    public AudioClip clawSfx;       // plays when the claw scratch starts
    public float clawSfxVolume = 1f;
    public float pulseSpeed = 6f, minAlpha = 0.35f;
    public float clawDelay = 0.4f, clawDuration = 0.35f, popupDelay = 0.25f, clawFade = 0.3f;

    RectTransform rect; AudioSource sfx;

    void OnEnable() {
        rect = (RectTransform)transform;
        FitArea();
        if (claw != null) { claw.fillAmount = 0; var c = claw.color; c.a = 1; claw.color = c; }
        StartCoroutine(Sequence());
    }

    void FitArea() {
        if (area == null) return;
        var parent = rect.parent;
        float k = parent != null && parent.lossyScale.x != 0 ? area.lossyScale.x / parent.lossyScale.x : 1f;
        rect.anchorMin = rect.anchorMax = rect.pivot = new Vector2(.5f, .5f);
        rect.sizeDelta = area.rect.size * k;
        rect.position = area.TransformPoint(area.rect.center);
    }

    IEnumerator Sequence() {
        if (claw != null) {
            yield return new WaitForSecondsRealtime(clawDelay);
            if (clawSfx != null) {
                if (sfx == null) { sfx = gameObject.AddComponent<AudioSource>(); sfx.playOnAwake = false; }
                sfx.PlayOneShot(clawSfx, clawSfxVolume);
            }
            float t = 0;
            while (t < clawDuration) {
                t += Time.unscaledDeltaTime;
                float k = Mathf.Clamp01(t / clawDuration);
                claw.fillAmount = 1f - (1f - k) * (1f - k); // fast start, slows at the end
                yield return null;
            }
            claw.fillAmount = 1;
        }
        yield return new WaitForSecondsRealtime(popupDelay);
        if (popup != null) popup.SetActive(true);
        if (claw != null) {
            float t = 0; var c = claw.color;
            while (t < clawFade) { t += Time.unscaledDeltaTime; c.a = 1f - Mathf.Clamp01(t / clawFade); claw.color = c; yield return null; }
            c.a = 0; claw.color = c;
        }
    }

    void Update() {
        if (vignette == null) return;
        var c = vignette.color;
        c.a = Mathf.Lerp(minAlpha, 1f, Mathf.Abs(Mathf.Sin(Time.unscaledTime * pulseSpeed * 0.5f)));
        vignette.color = c;
    }
}
