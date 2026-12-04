using System.Collections;
using UnityEngine;

// Luna-friendly helpers: no DOTween, no LINQ, no reflection.

public enum L59Item
{
    None = 0,
    Amulet,
    TShirt,
    Web,
    Cross,
    Shoe,
    Sunflower,
    Phone,
    WaterPipe,
    CerealMilk,
    Milk,
    Bottle
}

public enum L59Target
{
    Zombie = 0,
    Man,
    Cereal,
    Sunflower
}

public static class L59Tween
{
    public static float OutQuad(float t) { return 1f - (1f - t) * (1f - t); }
    public static float InQuart(float t) { return t * t * t * t; }

    public static IEnumerator MoveAnchored(RectTransform rt, Vector2 to, float duration)
    {
        Vector2 from = rt.anchoredPosition;
        float t = 0f;
        while (t < duration)
        {
            t += Time.deltaTime;
            rt.anchoredPosition = Vector2.LerpUnclamped(from, to, OutQuad(Mathf.Clamp01(t / duration)));
            yield return null;
        }
        rt.anchoredPosition = to;
    }
}

public static class L59Luna
{
    static bool ended;

    // Goi thang Luna API (giong LunaController). Khong dung #if LUNA vi Luna build khong dinh nghia symbol nay.
    public static void GameEnded()
    {
        if (ended) return;
        ended = true;
        Luna.Unity.LifeCycle.GameEnded();
    }

    public static void InstallFullGame()
    {
        Luna.Unity.Playable.InstallFullGame();
    }
}
