using System.Collections;
using UnityEngine;
using UnityEngine.UI;

public class Level93Scratch : MaskableGraphic
{
    [SerializeField] private Image screenFlash;
    [SerializeField] private AudioClip hurtSound;
    private float reveal;

    public void Play()
    {
        gameObject.SetActive(true);
        StopAllCoroutines();
        StartCoroutine(Flash());
    }

    private IEnumerator Flash()
    {
        float elapsed = 0f;
        while (elapsed < 0.68f)
        {
            reveal = Mathf.Clamp01((elapsed + 0.012f) / 0.13f);
            // Leave a short beat after the claws reach their tips.
            bool flashVisible = elapsed >= 0.22f && elapsed < 0.44f;
            if (flashVisible && !screenFlash.enabled)
                AudioController.Ins.PlaySFX(hurtSound);
            screenFlash.enabled = flashVisible;
            if (screenFlash.enabled)
                screenFlash.canvasRenderer.SetAlpha(1f - Mathf.InverseLerp(0.22f, 0.44f, elapsed));
            canvasRenderer.SetAlpha(1f - Mathf.InverseLerp(0.27f, 0.68f, elapsed));
            SetVerticesDirty();
            yield return null;
            elapsed += Time.deltaTime;
        }
        gameObject.SetActive(false);
    }

    protected override void OnDisable()
    {
        if (screenFlash) screenFlash.enabled = false;
        base.OnDisable();
    }

    protected override void OnPopulateMesh(VertexHelper mesh)
    {
        mesh.Clear();
        for (int claw = 0; claw < 3; claw++)
        {
            float offset = (claw - 1) * 77f;
            Vector2 start = new Vector2(-270f + offset, 258f + offset);
            Vector2 end = new Vector2(224f + offset, -200f + offset);
            if (claw == 1) end += new Vector2(55f, -48f);
            int first = mesh.currentVertCount;
            for (int i = 0; i <= 16; i++)
            {
                float t = reveal * i / 16f;
                Vector2 center = Vector2.Lerp(start, end, t);
                float taper = Mathf.Sin(Mathf.PI * t);
                center.y -= 39f * taper;
                float width = taper * (13f + 3f * Mathf.Sin(28f * t + claw));
                Vector2 edge = new Vector2(width, width);
                mesh.AddVert(center - edge, color, Vector2.zero);
                mesh.AddVert(center + edge * 0.25f, new Color32(234, 32, 43, 255), Vector2.zero);
                mesh.AddVert(center + edge, color, Vector2.zero);
                if (i == 0) continue;
                int v = first + i * 3;
                for (int strip = 0; strip < 2; strip++, v++)
                {
                    mesh.AddTriangle(v - 3, v - 2, v);
                    mesh.AddTriangle(v, v - 2, v + 1);
                }
            }
        }
    }
}
