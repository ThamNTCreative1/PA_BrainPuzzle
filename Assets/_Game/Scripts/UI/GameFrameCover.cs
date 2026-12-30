using UnityEngine;
using UnityEngine.UI;

/// <summary>
/// Che phan gameplay (world sprite / spine) nam ngoai khung game bang 4 tam UI cung mau nen.
/// Dung thay SpriteMask (Luna khong ho tro mask cho Spine) va che cac chi tiet thua tran ra ngoai khung.
/// Mau tam che luon dong bo voi mau BG (BG Color tren Luna Playground).
/// </summary>
public class GameFrameCover : MonoBehaviour
{
    [SerializeField] private Graphic colorSource;
    [SerializeField] private Graphic[] covers;

    private Color lastColor = new Color(-1f, -1f, -1f, -1f);

    private void LateUpdate()
    {
        if (colorSource == null || covers == null) return;
        Color c = colorSource.color;
        c.a = 1f;
        if (c == lastColor) return;
        lastColor = c;
        for (int i = 0; i < covers.Length; i++)
        {
            if (covers[i] != null) covers[i].color = c;
        }
    }
}
