using System.Collections.Generic;
using DG.Tweening;
using UnityEngine;
using UnityEngine.UI;

// Tim bay lên (thay particle Assets/Fx/heart.prefab của BrainyV5: ~8 tim/giây, sống 0.8s).
// Bật GameObject = bắt đầu phát, tắt = dừng. Tim là Image con, tái sử dụng.
public class HeartBurst : MonoBehaviour
{
    public Sprite Heart;
    public Color Tint = new Color(1f, 0f, 0.93f, 1f);   // startColor của particle gốc
    public float Rate = 8f;
    public float Life = 0.9f;
    public Vector2 Spread = new Vector2(220f, 60f);
    public float Rise = 220f;
    public Vector2 SizeRange = new Vector2(50f, 90f);

    private readonly List<Image> pool = new List<Image>();
    private float timer;

    private void OnEnable()
    {
        timer = 0f;
    }

    private void OnDisable()
    {
        foreach (Image img in pool)
        {
            img.rectTransform.DOKill();
            img.DOKill();
            img.gameObject.SetActive(false);
        }
    }

    private void Update()
    {
        timer += Time.deltaTime;
        float interval = 1f / Mathf.Max(0.1f, Rate);
        while (timer >= interval)
        {
            timer -= interval;
            Spawn();
        }
    }

    private void Spawn()
    {
        Image img = null;
        foreach (Image i in pool) if (!i.gameObject.activeSelf) { img = i; break; }
        if (img == null)
        {
            var go = new GameObject("Heart", typeof(RectTransform));
            go.transform.SetParent(transform, false);
            img = go.AddComponent<Image>();
            img.sprite = Heart;
            img.raycastTarget = false;
            pool.Add(img);
        }
        RectTransform rt = img.rectTransform;
        img.gameObject.SetActive(true);
        float size = Random.Range(SizeRange.x, SizeRange.y);
        rt.sizeDelta = new Vector2(size, size);
        rt.anchoredPosition = new Vector2(Random.Range(-Spread.x, Spread.x) * 0.5f, Random.Range(-Spread.y, Spread.y) * 0.5f);
        rt.localRotation = Quaternion.Euler(0f, 0f, Random.Range(-20f, 20f));
        rt.localScale = Vector3.one * 0.3f;
        img.color = Tint;

        rt.DOKill();
        img.DOKill();
        rt.DOScale(1f, Life * 0.3f).SetEase(Ease.OutBack);
        rt.DOAnchorPosY(rt.anchoredPosition.y + Rise, Life).SetEase(Ease.OutSine);
        img.DOFade(0f, Life * 0.4f).SetDelay(Life * 0.6f).OnComplete(() => img.gameObject.SetActive(false));
    }
}
