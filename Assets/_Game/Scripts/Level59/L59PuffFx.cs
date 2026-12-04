using UnityEngine;
using UnityEngine.UI;

// Lightweight UI smoke puff (replacement for the CFXR ParticleSystem + UIParticle of the original).
// Emits while the GameObject is active. Pooled RawImages, no allocations per frame -> Luna friendly.
public class L59PuffFx : MonoBehaviour
{
    [SerializeField] private Texture texture;
    [SerializeField] private int columns = 2;
    [SerializeField] private int rows = 2;
    [SerializeField] private int maxParticles = 20;
    [SerializeField] private float rate = 20f;
    [SerializeField] private Vector2 lifetime = new Vector2(0.2f, 0.4f);
    [SerializeField] private Vector2 speed = new Vector2(780f, 1100f);
    [SerializeField] private Vector2 startSize = new Vector2(133f, 222f);
    [SerializeField] private float endSizeMultiplier = 1.5f;
    [SerializeField] private Color color = Color.white;
    [SerializeField] private Vector2 direction = Vector2.up;   // emit direction (UI space)
    [SerializeField] private float spreadAngle = 360f;         // 360 = all directions

    private RawImage[] images;
    private RectTransform[] rects;
    private float[] age;
    private float[] life;
    private float[] size;
    private Vector2[] velocity;
    private float spawnAccumulator;
    private float emitTimeLeft;

    public bool IsAlive
    {
        get
        {
            if (emitTimeLeft > 0f) return true;
            if (images == null) return false;
            for (int i = 0; i < images.Length; i++) if (images[i].gameObject.activeSelf) return true;
            return false;
        }
    }

    // Emit for 'duration' seconds; existing puffs fade out naturally afterwards.
    // The object itself never needs to be deactivated (more reliable on Luna).
    public void Play(float duration)
    {
        if (!gameObject.activeSelf) gameObject.SetActive(true);
        emitTimeLeft = duration;
        spawnAccumulator = 1f;
    }

    public void StopEmitting()
    {
        emitTimeLeft = 0f;
    }

    private void Awake()
    {
        images = new RawImage[maxParticles];
        rects = new RectTransform[maxParticles];
        age = new float[maxParticles];
        life = new float[maxParticles];
        size = new float[maxParticles];
        velocity = new Vector2[maxParticles];

        for (int i = 0; i < maxParticles; i++)
        {
            var go = new GameObject("p", typeof(RectTransform));
            go.layer = gameObject.layer;
            var rt = (RectTransform)go.transform;
            rt.SetParent(transform, false);
            var img = go.AddComponent<RawImage>();
            img.texture = texture;
            img.raycastTarget = false;
            go.SetActive(false);
            images[i] = img;
            rects[i] = rt;
        }
    }


    private void OnDisable()
    {
        if (images == null) return;
        for (int i = 0; i < images.Length; i++) images[i].gameObject.SetActive(false);
    }

    private void Update()
    {
        float dt = Time.deltaTime;

        if (emitTimeLeft > 0f)
        {
            emitTimeLeft -= dt;
            spawnAccumulator += dt * rate;
            while (spawnAccumulator >= 1f)
            {
                spawnAccumulator -= 1f;
                Spawn();
            }
        }

        for (int i = 0; i < images.Length; i++)
        {
            if (!images[i].gameObject.activeSelf) continue;
            age[i] += dt;
            float t = age[i] / life[i];
            if (t >= 1f)
            {
                images[i].gameObject.SetActive(false);
                continue;
            }
            // slow down over life
            rects[i].anchoredPosition += velocity[i] * (1f - t) * dt;
            float s = size[i] * Mathf.Lerp(1f, endSizeMultiplier, t);
            rects[i].sizeDelta = new Vector2(s, s);
            Color c = color;
            c.a = color.a * (1f - t * t);
            images[i].color = c;
        }
    }

    private void Spawn()
    {
        for (int i = 0; i < images.Length; i++)
        {
            if (images[i].gameObject.activeSelf) continue;

            age[i] = 0f;
            life[i] = Random.Range(lifetime.x, lifetime.y);
            size[i] = Random.Range(startSize.x, startSize.y);
            float baseAngle = Mathf.Atan2(direction.y, direction.x);
            float half = Mathf.Clamp(spreadAngle, 0f, 360f) * 0.5f * Mathf.Deg2Rad;
            float angle = baseAngle + Random.Range(-half, half);
            velocity[i] = new Vector2(Mathf.Cos(angle), Mathf.Sin(angle)) * Random.Range(speed.x, speed.y);

            int cell = Random.Range(0, columns * rows);
            float w = 1f / columns;
            float h = 1f / rows;
            images[i].uvRect = new Rect((cell % columns) * w, (cell / columns) * h, w, h);

            rects[i].anchoredPosition = Vector2.zero;
            rects[i].localEulerAngles = new Vector3(0f, 0f, Random.Range(0f, 360f));
            rects[i].sizeDelta = new Vector2(size[i], size[i]);
            images[i].color = color;
            images[i].gameObject.SetActive(true);
            return;
        }
    }
}
