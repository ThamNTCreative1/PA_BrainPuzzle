// Dựng gameplay "Help the boy focus on studying" (logic Level 2 - Still You / The One, project BrainyV5 TheOne_L2) vào SampleScene,
// và thay frame Win (comic CutScene_Story1_L2_End + ảnh level2_win). Fail (hết giờ) dùng chung, giữ nguyên.
// Giữ nguyên UI Header (Level/Title/Progress/Clock) và Footer (Hint/Logo/Next), xoá gameplay level cũ (Level6...).
// Vị trí lấy từ prefab Story1/Level2 gốc (khung 1080x1380, gốc ở tâm).
// Chạy: Tools/Level2 Focus/3. Build All (asset ở Assets/01 RESOURCES/Level_002, Spine phải import xong trước).
using System.Collections.Generic;
using System.IO;
using Spine.Unity;
using UnityEditor;
using UnityEditor.SceneManagement;
using UnityEngine;
using UnityEngine.SceneManagement;
using UnityEngine.UI;

public static class Level2FocusBuilder
{
    const string ROOT = "Assets/01 RESOURCES/Level_002/";
    const string SPINES = ROOT + "Spines/";
    const string IMAGES = ROOT + "Images/";
    const string SOUNDS = ROOT + "Sounds/";
    const string RESULTS = ROOT + "Results/";
    const string WIN_PREFAB = "Assets/01 RESOURCES/Win.prefab";
    // Spine texture STRAIGHT alpha (png đã bỏ premultiply, atlas pma:false) + material SkeletonGraphic _StraightAlphaInput=1.
    // Không dùng PMA: Luna nén png (quantQuality) làm pixel alpha 0 có màu -> PMA cộng màu đó thành khung mờ/viền lạ.
    const string SPINE_MATERIAL = SPINES + "SkeletonGraphicStraight.mat";
    const string TITLE = "Help the boy focus on studying";
    const string LOG = "[Level2FocusBuilder] ";

    // Gốc skeleton (level-space) đo từ prefab Level2 gốc: Kim (-176,-378); Lee (211,-329) + holder dời -28
    static readonly Vector2 KimOrigin = new Vector2(-176, -378);
    static readonly Vector2 LeeOrigin = new Vector2(211, -357);

    [MenuItem("Tools/Level2 Focus/1. Setup Sprite Imports")]
    public static void SetupImports()
    {
        foreach (var dir in new[] { IMAGES, RESULTS })
        {
            foreach (var path in Directory.GetFiles(dir, "*.png"))
            {
                var p = path.Replace('\\', '/');
                var ti = AssetImporter.GetAtPath(p) as TextureImporter;
                if (ti == null) continue;
                if (ti.textureType == TextureImporterType.Sprite && ti.spriteImportMode == SpriteImportMode.Single && !ti.mipmapEnabled) continue;
                ti.textureType = TextureImporterType.Sprite;
                ti.spriteImportMode = SpriteImportMode.Single;
                ti.mipmapEnabled = false;
                ti.alphaIsTransparency = true;
                ti.SaveAndReimport();
            }
        }
        Debug.Log(LOG + "Sprite import xong");
    }

    [MenuItem("Tools/Level2 Focus/3. Build All (Win frame + Scene)")]
    public static void BuildAll()
    {
        BuildEndFrames();
        Build();
    }

    // ===================================================================== SCENE
    [MenuItem("Tools/Level2 Focus/2b. Build Scene")]
    public static void Build()
    {
        SetupImports();
        var scene = SceneManager.GetActiveScene();
        var canvas = FindRoot(scene, "Canvas");
        if (canvas == null) { Debug.LogError(LOG + "Không thấy Canvas trong scene đang mở"); return; }
        var game = canvas.transform.Find("GAME");
        var playable = canvas.transform.Find("PLAYABLE");

        var kimData = AssetDatabase.LoadAssetAtPath<SkeletonDataAsset>(SPINES + "kim_SkeletonData.asset");
        var leeData = AssetDatabase.LoadAssetAtPath<SkeletonDataAsset>(SPINES + "lee_SkeletonData.asset");
        if (kimData == null || leeData == null) { Debug.LogError(LOG + "Thiếu kim/lee _SkeletonData.asset trong " + SPINES + " — chờ Unity import Spine xong rồi chạy lại"); return; }
        var spineMat = AssetDatabase.LoadAssetAtPath<Material>(SPINE_MATERIAL);

        // ---------- xoá gameplay cũ (giữ Header, Sub, Win, Fail) ----------
        int insertIndex = 1;
        foreach (var n in new[] { "Spine", "Level6", "Level2", "Level8", "Level9" })
        {
            var t = game.Find(n);
            if (t) insertIndex = t.GetSiblingIndex();
        }
        foreach (var n in new[] { "Level6", "Level2", "Level8", "Level9", "Spine", "Icon", "Tut1", "Tut2", "OKhoa", "InputScene" })
        {
            var t = game.Find(n);
            if (t) Undo.DestroyObjectImmediate(t.gameObject);
        }
        foreach (var n in new[] { "GameManager", "InteractController" })
        {
            var go = FindRoot(scene, n);
            if (go) Undo.DestroyObjectImmediate(go);
        }
        var oldHand = playable.Find("TutorialHand");
        if (oldHand) Undo.DestroyObjectImmediate(oldHand.gameObject);

        // ---------- khung level ----------
        var level = NewRect("Level2", game, Vector2.zero, new Vector2(1080, 1380));
        level.SetSiblingIndex(Mathf.Min(insertIndex, game.childCount - 1));
        var maskImage = level.gameObject.AddComponent<Image>();
        maskImage.raycastTarget = false;
        var levelMask = level.gameObject.AddComponent<Mask>(); // cắt ngoài khung BG 1080x1380 trên Luna
        levelMask.showMaskGraphic = false;
        var L = level.transform;

        // ---------- nền + TV + kệ (thứ tự vẽ như prefab gốc) ----------
        Img("BG", L, "l2_bg", 0, 0, 1080, 1380);
        Img("TvOff", L, "l2_tv_off", 10, 371, 418, 232);
        var tv = Hit("Tv", L, 10, 371, 418, 232, true);
        var tvOn = Img("TvOn", tv.transform, "l2_tv_on", 0.5f, -0.5f, 401, 215);
        var shelfHeadphones = Img("ShelfHeadphones", L, "l2_Layer_27_copy_3", 62.5f, 607.5f, 115, 95);
        var shelfManga = Img("ShelfManga", L, "l2_item_sach", -155, 599, 164, 84);
        var shelfGame = Img("ShelfGame", L, "l2_item_game", -57, 587.5f, 88, 55);
        var shelfRobot = Img("ShelfRobot", L, "l2_item_robo", 186, 629, 96, 144);
        foreach (var g in new[] { shelfHeadphones, shelfManga, shelfGame, shelfRobot }) g.SetActive(false);
        Img("Shelf", L, "l2_bg_ke_sach", 5, 560.5f, 510, 25);
        var recvShelf = Hit("ShelfReceiver", L, 5, 600, 560, 190, false).GetComponent<RectTransform>();

        Img("Table", L, "l2_Group_6__bg_table", 0, -515.5f, 1084, 353);

        // ---------- nhân vật: Lee (gia sư) idle/action, skin "co ao" -> default; Kim idle/angry/shy, skin headphone1/headphone2/default ----------
        var leeSG = SG("AnimLee", L, leeData, LeeOrigin, spineMat, "co ao", "idle");
        var recvLee = Hit("LeeForTea", L, 221.5f, -28, 307, 624, false).GetComponent<RectTransform>();
        var kimSG = SG("AnimKim", L, kimData, KimOrigin, spineMat, "headphone1", "shy");

        // ---------- điện thoại ----------
        Img("PhoneOff", L, "l2_Group_6__item_phone", 39, -453.5f, 144, 103);
        var phone = Hit("Phone", L, 39, -453.5f, 170, 160, true);
        var phoneOn = Img("PhoneOn", phone.transform, "l2_Group_6__item_phone_open", 0.5f, 3, 139, 93);

        // ---------- vùng chạm + đồ kéo (sau cùng để nằm trên) ----------
        var headTouch = Hit("HeadphonesTouch", L, -167.5f, -76, 223, 256, true);
        // Tai nghe tụt xuống cổ = skin Spine headphone2; HeadphonesDrag là vùng chạm ở cổ, ảnh con = tai nghe đúng cỡ đang đeo
        var headDrag = Hit("HeadphonesDrag", L, -166, -153, 200, 130, true);
        var headDragImg = NewRect("Image", headDrag.transform, new Vector2(1.5f, -77), new Vector2(223, 256)).gameObject;
        Img("Band", headDragImg.transform, "l2_Group_6__Kim__Layer_27_copy_2", -1.5f, 113, 223, 184);
        headDragImg.SetActive(false);
        headDrag.SetActive(false);

        var robot = Item("Robot", L, "l2_Group_6__item_robo", 472.5f, -327.5f, 200, 270, 167, 253);
        var tea = Item("MilkTea", L, "l2_Group_6__item_tea", -435, -318, 200, 220, 108, 184);
        var manga = Item("Manga", L, "l2_Group_6__item_manga", -306, -552, 318, 254, 318, 254);
        var gamepad = Item("GameController", L, "l2_Group_6__item_game", 318, -490, 250, 200, 194, 146);
        var button = Hit("ShirtButton", L, 162, 3.5f, 288, 269, true);

        // ---------- tay hướng dẫn (trên Footer, dưới EndCard) ----------
        var hand = NewRect("TutorialHand", playable, Vector2.zero, new Vector2(143, 124));
        hand.pivot = new Vector2(0.08f, 0.88f);
        var handImg = hand.gameObject.AddComponent<Image>();
        handImg.sprite = AssetDatabase.LoadAssetAtPath<Sprite>("Assets/01 RESOURCES/UI/hand.png");
        handImg.raycastTarget = false;
        var endCard = playable.Find("EndCard");
        hand.SetSiblingIndex(endCard ? endCard.GetSiblingIndex() : playable.childCount - 1);
        hand.gameObject.SetActive(false);

        // ---------- controller ----------
        var ctrl = level.gameObject.AddComponent<FocusGameController>();
        ctrl.LevelRoot = level;
        ctrl.DragLayer = level;
        ctrl.DefaultPickupSfx = AssetDatabase.LoadAssetAtPath<AudioClip>("Assets/01 RESOURCES/Tap_Item.wav");

        var header = game.Find("Header");
        ctrl.CurrentStepText = header.Find("Progress/Current").GetComponent<Text>();
        ctrl.MaxStepText = header.Find("Progress/Target").GetComponent<Text>();
        ctrl.Slider = header.Find("Slider").GetComponent<Slider>();
        var titleText = header.Find("Text").GetComponent<Text>();
        Undo.RecordObject(titleText, "Title");
        titleText.text = TITLE;
        titleText.resizeTextMaxSize = 42; // title dài: không đè lên đồng hồ góc phải

        var win = playable.Find("Win") ?? game.Find("Win");
        var fail = playable.Find("Fail") ?? game.Find("Fail");
        ctrl.WinFrame = win ? win.gameObject : null;
        ctrl.FailFrame = fail ? fail.gameObject : null;

        var footer = playable.Find("Footer");
        var hintBtn = footer.Find("Hint").GetComponent<Button>();
        ctrl.HintButton = hintBtn;
        ctrl.HintCountText = footer.Find("Hint/0/0").GetComponent<Text>();
        Undo.RecordObject(ctrl.HintCountText, "Hint");
        ctrl.HintCountText.text = "1";
        ctrl.HintCount = 1;
        ctrl.Hand = hand;

        // âm thanh từng bước (talkData của prefab Level2 gốc)
        var click = Clip("Cick2.ogg");
        var swish = Clip("rolling-rotation-swish.ogg");
        var woodPut = Clip("wood put.ogg");
        var lockSfx = Clip("lock.ogg");
        var thump = Clip("Thump.ogg");
        var drop = Clip("Drop.ogg");
        var drink = Clip("drink_liquid.ogg");
        var pop = Clip("Bubble Pop.ogg");

        // Kim không vui: angry ~1.4s rồi về shy
        FocusAnim KimUpset() { return new FocusAnim { Skeleton = kimSG, Anim = "angry", Time = 1.4f, Next = "shy" }; }

        // thứ tự = thứ tự hint của level gốc (hint0..hint8)
        var sTv = Tap("Tv", tv, click);
        sTv.DisableOnDone.Add(tvOn);
        sTv.AnimsOnDone.Add(KimUpset());

        var sHeadTouch = Tap("HeadphonesTouch", headTouch, swish);
        sHeadTouch.AnimsOnDone.Add(KimUpset());
        sHeadTouch.SkinsOnDone.Add(new FocusSkin { Skeleton = kimSG, Skin = "headphone2" });
        sHeadTouch.EnableOnDone.Add(headDrag);

        var sHead = DragTo("Headphones", headDrag, recvShelf, shelfHeadphones, woodPut);
        sHead.DragImage = headDragImg;
        sHead.PickupSkeleton = kimSG; sHead.PickupSkin = "default"; sHead.ReturnSkin = "headphone2";
        sHead.SkinsOnDone.Add(new FocusSkin { Skeleton = kimSG, Skin = "default" }); // tai nghe đã lên kệ

        var sPhone = Tap("Phone", phone, lockSfx);
        sPhone.DisableOnDone.Add(phoneOn);

        var sManga = DragTo("Manga", manga, recvShelf, shelfManga, thump);
        var sRobot = DragTo("Robot", robot, recvShelf, shelfRobot, woodPut);
        var sGame = DragTo("GameController", gamepad, recvShelf, shelfGame, drop);

        var sTea = DragTo("MilkTea", tea, recvLee, null, drink);
        sTea.AnimsOnDone.Add(new FocusAnim { Skeleton = leeSG, Anim = "action", Time = 1.6f, Next = "idle" }); // gia sư uống trà sữa

        var sButton = Tap("ShirtButton", button, pop);
        sButton.SkinsOnDone.Add(new FocusSkin { Skeleton = leeSG, Skin = "default" }); // cài cúc: cổ áo đóng
        sButton.AnimsOnDone.Add(new FocusAnim { Skeleton = kimSG, Anim = "idle" });      // Kim hết đỏ mặt

        ctrl.Steps = new List<FocusStep> { sTv, sHeadTouch, sHead, sPhone, sManga, sRobot, sGame, sTea, sButton };
        ctrl.TutorialStepIndex = ctrl.Steps.IndexOf(sGame); // tutorial: kéo tay cầm chơi game lên kệ
        ctrl.WinDelay = 1f;

        // ---------- Luna: bỏ Hint khỏi danh sách CTA, Count mặc định = full move ----------
        var luna = FindRoot(scene, "LunaManager").GetComponent<LunaController>();
        var so = new SerializedObject(luna);
        var cta = so.FindProperty("CTA");
        for (int i = cta.arraySize - 1; i >= 0; i--)
        {
            if (cta.GetArrayElementAtIndex(i).objectReferenceValue == hintBtn)
            {
                cta.GetArrayElementAtIndex(i).objectReferenceValue = null;
                cta.DeleteArrayElementAtIndex(i);
            }
        }
        so.FindProperty("CountPlay").intValue = ctrl.Steps.Count;
        so.ApplyModifiedProperties();

        EditorUtility.SetDirty(ctrl);
        EditorSceneManager.MarkSceneDirty(scene);
        EditorSceneManager.SaveScene(scene);
        Selection.activeGameObject = level.gameObject;
        Debug.Log(LOG + "Dựng xong Level2 (" + ctrl.Steps.Count + " move) và đã lưu scene " + scene.path);
    }

    // ===================================================================== WIN / FAIL FRAME
    // Comic trong Win = các khung của CutScene_Story1_L2_End (vị trí y nguyên, Chap_1 offset bỏ như bản Level6).
    class ChatDef { public string Name, Sprite, Text; public Vector2 Pos, Size, Pivot, TextPos, TextSize; public int FontSize; }
    class BlockDef { public string Bg; public Vector2 BgPos, BgSize; public ChatDef[] Chats; }

    static ChatDef Chat(string name, string sprite, float x, float y, float w, float h, float px, float py, string text, float tx, float ty, float tw, float th, int font)
    {
        return new ChatDef { Name = name, Sprite = sprite, Pos = new Vector2(x, y), Size = new Vector2(w, h), Pivot = new Vector2(px, py), Text = text, TextPos = new Vector2(tx, ty), TextSize = new Vector2(tw, th), FontSize = font };
    }

    static readonly BlockDef[] Blocks =
    {
        new BlockDef { Bg = "Chap_2_Block_1_Background", BgPos = new Vector2(0, 607), BgSize = new Vector2(952, 248), Chats = new[] {
            Chat("Chat_1", null, 0.5f, 760, 275, 52, 0.5f, 0.5f, "A few months later...", 0, 0, 275, 52, 34),
            Chat("Chat_2", "Chap_2_Block_1_Chat_1", 295.9968f, 674.4984f, 304, 56, 0.4967f, 0.5089f, "Semester Exam", -1, 0.5f, 286, 51, 33) } },
        new BlockDef { Bg = "Chap_2_Block_2_Background", BgPos = new Vector2(-256, 293), BgSize = new Vector2(440, 364), Chats = new[] {
            Chat("Chat_1", "Chap_2_Block_2_Chat_1", -300.3168f, 365.7776f, 184, 128, 0.9548f, 0.1467f, "Kim Minjun\n100 points", -2, 11, 172, 92, 29) } },
        new BlockDef { Bg = "Chap_2_Block_3_Background", BgPos = new Vector2(227, 292), BgSize = new Vector2(504, 364), Chats = new ChatDef[0] },
        new BlockDef { Bg = "Chap_2_Block_4_Background", BgPos = new Vector2(0, -58), BgSize = new Vector2(952, 316), Chats = new[] {
            Chat("Chat_1", "Chap_2_Block_4_Chat_1", -244.6696f, 15.8456f, 116, 88, 0.3994f, 0.0437f, "Whoa!", -1, 12, 98, 52, 29),
            Chat("Chat_2", "Chap_2_Block_4_Chat_2", 172.3872f, 8.92f, 208, 92, 0.3384f, 0.01f, "So smart!", 0, 12, 182, 56, 29) } },
        new BlockDef { Bg = "Chap_2_Block_5_Background", BgPos = new Vector2(0, -463), BgSize = new Vector2(952, 476), Chats = new[] {
            Chat("Chat_1", "Chap_2_Block_5_Chat", 49.360794f, -370.52838f, 248, 148, 0.7071f, 0.0167f, "Oh, Mommy's precious boy!", 2, 16.5f, 200, 95, 29) } },
    };

    [MenuItem("Tools/Level2 Focus/2a. Build Win Frame")]
    public static void BuildEndFrames()
    {
        SetupImports();

        // ---------- Win: comic Level 2 + ảnh level2_win ----------
        var root = PrefabUtility.LoadPrefabContents(WIN_PREFAB);
        try
        {
            var comic = root.transform.Find("Comic");
            if (comic == null) { Debug.LogError(LOG + "Win.prefab không có Comic"); return; }
            // mẫu chữ = txtChat đang có (font/màu/best fit giữ nguyên style Win hiện tại)
            Text template = null;
            foreach (var t in comic.GetComponentsInChildren<Text>(true)) { if (t.name == "txtChat") { template = t; break; } }
            if (template == null) { Debug.LogError(LOG + "Không thấy txtChat mẫu trong Win/Comic (đã build rồi? chữ mẫu bị xoá)"); return; }
            var tpl = Object.Instantiate(template.gameObject, root.transform, false); // giữ trong prefab contents, xoá ở cuối
            tpl.name = "txtChat";

            int insert = comic.childCount;
            for (int i = comic.childCount - 1; i >= 0; i--)
            {
                var c = comic.GetChild(i);
                if (!c.name.StartsWith("Block_")) continue;
                insert = Mathf.Min(insert, i);
                Object.DestroyImmediate(c.gameObject);
            }
            insert = Mathf.Min(insert, comic.childCount);

            for (int b = 0; b < Blocks.Length; b++)
            {
                var def = Blocks[b];
                var block = PlainRect("Block_" + (b + 1), comic, Vector2.zero, Vector2.zero);
                block.SetSiblingIndex(insert + b);
                var bg = PlainRect("Background_1", block, def.BgPos, def.BgSize).gameObject.AddComponent<Image>();
                bg.sprite = Result(def.Bg);
                bg.raycastTarget = false;
                foreach (var cd in def.Chats)
                {
                    var chat = PlainRect(cd.Name, block, cd.Pos, cd.Size);
                    chat.pivot = cd.Pivot;
                    chat.anchoredPosition = cd.Pos;
                    if (!string.IsNullOrEmpty(cd.Sprite))
                    {
                        var ci = chat.gameObject.AddComponent<Image>();
                        ci.sprite = Result(cd.Sprite);
                        ci.raycastTarget = false;
                    }
                    var txt = Object.Instantiate(tpl, chat, false);
                    txt.name = "txtChat";
                    var trt = (RectTransform)txt.transform;
                    trt.anchorMin = trt.anchorMax = trt.pivot = new Vector2(0.5f, 0.5f);
                    trt.anchoredPosition = cd.TextPos;
                    trt.sizeDelta = cd.TextSize;
                    var text = txt.GetComponent<Text>();
                    text.text = cd.Text;
                    text.fontSize = cd.FontSize;
                    text.resizeTextMaxSize = cd.FontSize;
                    text.alignment = TextAnchor.MiddleCenter;
                }
            }
            Object.DestroyImmediate(tpl);

            var icon = root.transform.Find("VictoryOverlay/Win/Frame/Icon");
            if (icon) icon.GetComponent<Image>().sprite = Result("level2_win_616_304");
            else Debug.LogWarning(LOG + "Không thấy VictoryOverlay/Win/Frame/Icon trong Win.prefab");

            PrefabUtility.SaveAsPrefabAsset(root, WIN_PREFAB);
        }
        finally { PrefabUtility.UnloadPrefabContents(root); }

        Debug.Log(LOG + "Đã cập nhật Win.prefab (comic Level 2, " + Blocks.Length + " khung)");
    }

    // ================= helpers =================
    static FocusStep Tap(string name, GameObject area, AudioClip sfx)
    {
        var s = new FocusStep { Name = name, IsTap = true, Drag = area.GetComponent<RectTransform>() };
        s.DoneSfx.Add(new FocusSfx { Clip = sfx });
        return s;
    }

    static FocusStep DragTo(string name, GameObject drag, RectTransform target, GameObject showOnDone, AudioClip sfx)
    {
        var s = new FocusStep { Name = name, Drag = drag.GetComponent<RectTransform>(), Target = target };
        if (showOnDone) s.EnableOnDone.Add(showOnDone);
        s.DoneSfx.Add(new FocusSfx { Clip = sfx });
        return s;
    }

    static GameObject Item(string name, Transform parent, string sprite, float x, float y, float w, float h, float iw, float ih)
    {
        var hit = Hit(name, parent, x, y, w, h, true);
        Img("Image", hit.transform, sprite, 0, 0, iw, ih);
        return hit;
    }

    static AudioClip Clip(string file)
    {
        var c = AssetDatabase.LoadAssetAtPath<AudioClip>(SOUNDS + file);
        if (c == null) Debug.LogWarning(LOG + "Thiếu sound " + file);
        return c;
    }

    static Sprite Result(string name)
    {
        var s = AssetDatabase.LoadAssetAtPath<Sprite>(RESULTS + name + ".png");
        if (s == null) Debug.LogWarning(LOG + "Thiếu sprite " + RESULTS + name);
        return s;
    }

    static GameObject FindRoot(Scene scene, string name)
    {
        foreach (var go in scene.GetRootGameObjects()) if (go.name == name) return go;
        return null;
    }

    // RectTransform không Undo (dùng trong prefab contents)
    static RectTransform PlainRect(string name, Transform parent, Vector2 pos, Vector2 size)
    {
        var go = new GameObject(name, typeof(RectTransform));
        go.layer = LayerMask.NameToLayer("UI");
        var rt = go.GetComponent<RectTransform>();
        rt.SetParent(parent, false);
        rt.anchorMin = rt.anchorMax = rt.pivot = new Vector2(0.5f, 0.5f);
        rt.anchoredPosition = pos;
        rt.sizeDelta = size;
        return rt;
    }

    static RectTransform NewRect(string name, Transform parent, Vector2 pos, Vector2 size)
    {
        var rt = PlainRect(name, parent, pos, size);
        Undo.RegisterCreatedObjectUndo(rt.gameObject, "Level2");
        return rt;
    }

    static GameObject Img(string name, Transform parent, string sprite, float x, float y, float w, float h)
    {
        var rt = NewRect(name, parent, new Vector2(x, y), new Vector2(w, h));
        var img = rt.gameObject.AddComponent<Image>();
        img.sprite = AssetDatabase.LoadAssetAtPath<Sprite>(IMAGES + sprite + ".png");
        if (img.sprite == null) Debug.LogWarning(LOG + "Thiếu sprite " + sprite);
        img.raycastTarget = false;
        return rt.gameObject;
    }

    static GameObject Hit(string name, Transform parent, float x, float y, float w, float h, bool raycast)
    {
        var rt = NewRect(name, parent, new Vector2(x, y), new Vector2(w, h));
        var img = rt.gameObject.AddComponent<Image>();
        img.color = new Color(1, 1, 1, 0);
        img.raycastTarget = raycast;
        return rt.gameObject;
    }

    static SkeletonGraphic SG(string name, Transform parent, SkeletonDataAsset data, Vector2 origin, Material mat, string skin, string anim)
    {
        var sg = SkeletonGraphic.NewSkeletonGraphicGameObject(data, parent, mat);
        sg.gameObject.name = name;
        sg.gameObject.layer = LayerMask.NameToLayer("UI");
        Undo.RegisterCreatedObjectUndo(sg.gameObject, "Level2");
        var rt = sg.rectTransform;
        // Rect phủ cả khung 1080x1380, pivot đặt đúng gốc skeleton
        rt.anchorMin = rt.anchorMax = new Vector2(0.5f, 0.5f);
        rt.sizeDelta = new Vector2(1080, 1380);
        rt.pivot = new Vector2((origin.x + 540f) / 1080f, (origin.y + 690f) / 1380f);
        rt.anchoredPosition = origin;
        sg.raycastTarget = false;
        sg.initialSkinName = skin;
        sg.startingAnimation = anim;
        sg.startingLoop = true;
        sg.Initialize(true);
        return sg;
    }
}
