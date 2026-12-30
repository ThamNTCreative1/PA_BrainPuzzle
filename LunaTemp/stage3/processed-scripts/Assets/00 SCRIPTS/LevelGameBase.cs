using System;
using System.Collections;
using System.Collections.Generic;
using DG.Tweening;
using UnityEngine;
using UnityEngine.UI;

// Hợp đồng chung giữa gameplay của từng level và LunaController (đếm move, hết giờ, kết thúc game).
public abstract class LevelGameBase : MonoBehaviour
{
    public static LevelGameBase Current;

    public event Action OnStepDone;
    public event Action OnGameEnd;
    public event Action OnItemClick;   // mỗi lần nhấn trúng một item còn làm được (kéo: lúc vừa nhấn, chưa cần thả)

    public abstract void TimeUp();

    // Dừng thao tác gameplay khi màn CTA đã phủ (LunaController gọi); level cũ không override thì bỏ qua
    public virtual void Freeze() { }

    protected virtual void Awake()
    {
        Current = this;
    }

    protected virtual void OnDestroy()
    {
        if (Current == this) Current = null;
    }

    protected void RaiseStepDone()
    {
        if (OnStepDone != null) OnStepDone();
    }

    protected void RaiseItemClick()
    {
        if (OnItemClick != null) OnItemClick();
    }

    protected void RaiseGameEnd()
    {
        if (OnGameEnd != null) OnGameEnd();
    }

    // Hiện frame kết: Win = chạy comic từng khung rồi bật VictoryOverlay; Fail = hiện luôn.
    protected IEnumerator ShowEndFrame(GameObject frame, bool win)
    {
        if (!frame) yield break;
        frame.transform.SetAsLastSibling();
        Transform comic = win ? frame.transform.Find("Comic") : null;
        Transform back = comic ? comic.Find("Back") : null;
        if (back) back.gameObject.SetActive(false); // bỏ nút Back trên comic
        List<ComicBlock> blocks = comic ? PrepareComic(comic) : null; // ẩn các khung trước khi frame hiện
        frame.SetActive(true);
        if (win)
        {
            if (blocks != null && blocks.Count > 0) yield return PlayComic(blocks);
            else yield return new WaitForSeconds(WinNoComicTime);
            var popup = frame.transform.Find("VictoryOverlay");
            if (popup)
            {
                yield return new WaitForSeconds(ComicEndDelay);
                popup.gameObject.SetActive(true);
            }
        }
    }

    // ---------------- Comic kết (chạy từng khung như CutScene_Story1_L<N>_End gốc) ----------------
    [Header("Comic (CutScene gốc)")]
    public float ComicBlockTime = 1f;                       // mỗi khung ~1s rồi sang khung kế
    public float[] ComicChatDelays = { 0.25f, 0.55f };      // Chat_1, Chat_2 trong 1 khung
    public float ComicBgFade = 0.25f;
    public float ComicChatPop = 0.15f;
    public float ComicEndDelay = 0.25f;                     // sau khung cuối -> hiện VictoryOverlay
    public float WinNoComicTime = 4f;                       // Win không có khung comic (vd cảnh kết Level 8): thời gian xem cảnh kết

    protected class ComicBlock
    {
        public GameObject Go;
        public Image Background;
        public float BgAlpha;
        public List<Transform> Chats = new List<Transform>();
        public List<Vector3> ChatScales = new List<Vector3>();
    }

    protected List<ComicBlock> PrepareComic(Transform comic)
    {
        var blocks = new List<ComicBlock>();
        for (int i = 0; i < comic.childCount; i++)
        {
            Transform t = comic.GetChild(i);
            if (!t.name.StartsWith("Block_")) continue;
            var b = new ComicBlock { Go = t.gameObject };
            for (int c = 0; c < t.childCount; c++)
            {
                Transform e = t.GetChild(c);
                if (e.name.StartsWith("Background"))
                {
                    b.Background = e.GetComponent<Image>();
                    if (b.Background) { b.Background.DOKill(); b.BgAlpha = b.Background.color.a > 0f ? b.Background.color.a : 1f; SetAlpha(b.Background, 0f); }
                }
                else if (e.name.StartsWith("Chat_"))
                {
                    e.DOKill();
                    b.Chats.Add(e);
                    b.ChatScales.Add(e.localScale == Vector3.zero ? Vector3.one : e.localScale);
                    e.gameObject.SetActive(false);
                }
            }
            t.gameObject.SetActive(false);
            blocks.Add(b);
        }
        return blocks;
    }

    protected IEnumerator PlayComic(List<ComicBlock> blocks)
    {
        for (int i = 0; i < blocks.Count; i++)
        {
            ComicBlock b = blocks[i];
            b.Go.SetActive(true);
            float duration = 0f;
            if (b.Background)
            {
                b.Background.DOFade(b.BgAlpha, ComicBgFade).SetEase(Ease.Linear);
                duration = ComicBgFade;
            }
            for (int c = 0; c < b.Chats.Count; c++)
            {
                float delay = c < ComicChatDelays.Length ? ComicChatDelays[c] : ComicChatDelays[ComicChatDelays.Length - 1] + 0.6f * (c - ComicChatDelays.Length + 1);
                StartCoroutine(PopChat(b.Chats[c], b.ChatScales[c], delay));
                duration = Mathf.Max(duration, delay + ComicChatPop);
            }
            // mỗi khung chiếm ComicBlockTime (tối thiểu đủ cho anim chạy xong)
            yield return new WaitForSeconds(Mathf.Max(ComicBlockTime, duration));
        }
    }

    private IEnumerator PopChat(Transform chat, [Bridge.Ref] Vector3 scale, float delay)
    {
        if (delay > 0) yield return new WaitForSeconds(delay);
        chat.gameObject.SetActive(true);
        chat.localScale = scale * 0.2f;
        chat.DOScale(scale, ComicChatPop).SetEase(Ease.OutBack);
    }

    protected static void SetAlpha(Graphic g, float a)
    {
        Color c = g.color;
        c.a = a;
        g.color = c;
    }
}
