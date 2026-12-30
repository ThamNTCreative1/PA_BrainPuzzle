// Dựng gameplay "Make the classroom better" (Level 2 của mode Our Beautiful Days = BrainyV5 Story3/Level2, logic Story3_L2)
// vào SampleScene, và thay frame Win: comic CutScene_Story3_L2_End (4 khung + chat) + ảnh level2_win. Fail (hết giờ) dùng chung.
// Lớp học nghèo: Krit có đống 9 xấp tiền; xấp nào cũng thả được vào chỗ nào còn "nghèo" (DragPool của DriveGameController).
// Mỗi lần thả: khói bum, chỗ đó biến sang chảnh (tường, sàn, cửa sổ -> xe đạp -> siêu xe, cậu béo, cậu gầy, bạn nữ, bàn, giấc mơ).
// Vị trí lấy từ prefab Story3/Level2 gốc (khung 1080x1380, gốc ở tâm). Chạy: Tools/Story3 L2 Money/3. Build All.
using System.Collections.Generic;
using System.IO;
using Spine.Unity;
using UnityEditor;
using UnityEditor.SceneManagement;
using UnityEngine;
using UnityEngine.SceneManagement;
using UnityEngine.UI;

public static class Story3Level2MoneyBuilder
{
    const string ROOT = "Assets/01 RESOURCES/Level_S3L2/";
    const string SPINES = ROOT + "Spines/";
    const string IMAGES = ROOT + "Images/";
    const string SOUNDS = ROOT + "Sounds/";
    const string RESULTS = ROOT + "Results/";
    const string WIN_PREFAB = "Assets/01 RESOURCES/Win.prefab";
    const string SPINE_MATERIAL = SPINES + "SkeletonGraphicStraight.mat"; // straight alpha (png đã un-premultiply, atlas pma:false)
    const string TITLE = "Make the classroom better";
    const string LEVEL_TEXT = "Level 2";
    const string LEVEL_NAME = "Story3L2";
    const string LOG = "[Story3Level2MoneyBuilder] ";

    static readonly Vector2 Bottom = new Vector2(0, -690);   // gốc skeleton nhân vật: giữa cạnh dưới khung
    // Đống tiền trên bàn Krit (vẽ từ dưới lên: xấp cuối = trên cùng)
    static readonly Vector2[] MoneyPos = {
        new Vector2(-30, -585), new Vector2(120, -590), new Vector2(265, -580),
        new Vector2(20, -520), new Vector2(180, -520),
        new Vector2(-40, -455), new Vector2(100, -455), new Vector2(235, -460),
        new Vector2(95, -395),
    };
    static readonly Vector2 MoneySize = new Vector2(176.8f, 132.6f);   // item_money 208x156 * 0.85
    // Vùng nhận (tâm x,y + rộng/cao)
    static readonly Rect WallArea = new Rect(0, 334, 1080, 712);
    static readonly Rect FloorArea = new Rect(0, -356, 1080, 672);
    static readonly Rect WindowArea = new Rect(-336, 482, 412, 420);
    static readonly Rect BikeArea = new Rect(-325, 361, 220, 140);
    static readonly Rect FatArea = new Rect(-340, 60, 300, 520);
    static readonly Rect ThinArea = new Rect(-385, -330, 330, 330);
    static readonly Rect GirlArea = new Rect(60, 170, 240, 420);
    static readonly Rect DeskArea = new Rect(370, -120, 320, 220);
    static readonly Rect DreamArea = new Rect(320, 460, 220, 210);
    const float PoofRise = 90;    // khói bum vẽ quanh điểm cao hơn gốc skeleton ~90px
    const float PoofTime = 0.87f; // bum action
    const float SwapAt = 0.3f;    // đổi ảnh tĩnh giữa lúc khói dày nhất
    const float StepLock = 0.9f;  // khoá thao tác trong lúc khói bum
    const float WinTime = 3f;     // bước dài nhất (girl1 action 1.67s) -> chờ 3s rồi sang comic

    [MenuItem("Tools/Story3 L2 Money/1. Setup Sprite Imports")]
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

    [MenuItem("Tools/Story3 L2 Money/3. Build All (Win frame + Scene)")]
    public static void BuildAll()
    {
        if (!BuildEndFrames()) return;
        Build();
    }

    static SkeletonDataAsset Data(string n)
    {
        var d = AssetDatabase.LoadAssetAtPath<SkeletonDataAsset>(SPINES + n + "_SkeletonData.asset");
        if (d == null) Debug.LogError(LOG + "Thiếu " + n + "_SkeletonData.asset trong " + SPINES + " — chờ Unity import Spine xong rồi chạy lại");
        return d;
    }

    // ===================================================================== SCENE
    [MenuItem("Tools/Story3 L2 Money/2b. Build Scene")]
    public static void Build()
    {
        SetupImports();
        var scene = SceneManager.GetActiveScene();
        var canvas = FindRoot(scene, "Canvas");
        if (canvas == null) { Debug.LogError(LOG + "Không thấy Canvas trong scene đang mở"); return; }
        var game = canvas.transform.Find("GAME");
        var playable = canvas.transform.Find("PLAYABLE");

        var data = new Dictionary<string, SkeletonDataAsset>();
        foreach (var n in new[] { "ban_hoc", "beo", "bum", "congtu", "gay", "girl1", "girl2" })
        {
            var d = Data(n);
            if (d == null) return;
            data[n] = d;
        }
        var spineMat = AssetDatabase.LoadAssetAtPath<Material>(SPINE_MATERIAL);
        if (spineMat == null) { Debug.LogError(LOG + "Thiếu " + SPINE_MATERIAL); return; }

        // ---------- xoá gameplay cũ (giữ Header, Sub, Win, Fail) ----------
        var oldLevels = new List<string>(Level9DoorBuilder.OldLevels) { "Story3L4", LEVEL_NAME };
        int insertIndex = 1;
        foreach (var n in oldLevels)
        {
            var t = game.Find(n);
            if (t) insertIndex = t.GetSiblingIndex();
        }
        foreach (var n in oldLevels)
        {
            var t = game.Find(n);
            if (t) Undo.DestroyObjectImmediate(t.gameObject);
        }
        foreach (var n in new[] { "Icon", "Tut1", "Tut2", "OKhoa", "InputScene" })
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
        var level = NewRect(LEVEL_NAME, game, Vector2.zero, new Vector2(1080, 1380));
        level.SetSiblingIndex(Mathf.Min(insertIndex, game.childCount - 1));
        var maskImage = level.gameObject.AddComponent<Image>();
        maskImage.raycastTarget = false;
        var levelMask = level.gameObject.AddComponent<Mask>();
        levelMask.showMaskGraphic = false;
        var L = level.transform;

        // ---------- nền (dưới -> trên, như prefab gốc) ----------
        Img("Bg", L, "l2_bg", 0, 0, 1080, 1380);
        var wallVip = Img("WallVip", L, "l2_bg_vip__wall_vip", 0, 334, 1080, 712);
        var floorVip = Img("FloorVip", L, "l2_bg_vip__floor_vip", 0, -356, 1080, 672);
        var window = Img("Window", L, "l2_bg_vip__window", -336, 482, 412, 420);
        var windowVip = Img("WindowVip", L, "l2_bg_vip__window_vip", -324, 466, 380, 384);
        var bike = Img("Bike", L, "l2_bg_vip__car", -325, 361, 116, 72);          // xe đạp hiện sau khi đổi cửa sổ
        var carVip = Img("CarVip", L, "l2_bg_vip__car_vip", -333, 363, 160, 92);
        foreach (var g in new[] { wallVip, floorVip, windowVip, bike, carVip }) g.SetActive(false);

        // ---------- nhân vật (Spine, gốc giữa cạnh dưới) ----------
        var fat = SG("AnimFat", L, data["beo"], Bottom, spineMat, "idle");
        var girl = SG("AnimGirl", L, data["girl2"], Bottom, spineMat, "idle");
        var dream = SG("AnimDreamGirl", L, data["girl1"], Bottom, spineMat, "idle");
        var desk = SG("AnimDesk", L, data["ban_hoc"], Bottom, spineMat, "idle");
        SG("AnimKrit", L, data["congtu"], Bottom, spineMat, "idle");
        var thin = SG("AnimThin", L, data["gay"], Bottom, spineMat, "idle");    // cậu gầy + hàng bàn đầu

        // ---------- vùng nhận (raycast tắt; vẽ sau = nhận trước khi chồng nhau; tường/sàn dưới cùng) ----------
        var rWall = Area("ReceiverWall", L, WallArea);
        var rFloor = Area("ReceiverFloor", L, FloorArea);
        var rWindow = Area("ReceiverWindow", L, WindowArea);
        var rDesk = Area("ReceiverDesk", L, DeskArea);
        var rFat = Area("ReceiverFat", L, FatArea);
        var rGirl = Area("ReceiverGirl", L, GirlArea);
        var rThin = Area("ReceiverThin", L, ThinArea);
        var rDream = Area("ReceiverDream", L, DreamArea);
        var rBike = Area("ReceiverBike", L, BikeArea);
        rBike.gameObject.SetActive(false);

        // ---------- khói bum (tắt sẵn) ----------
        SkeletonGraphic Poof(string name, float x, float y, float scale)
        {
            var sg = SG(name, L, data["bum"], new Vector2(x, y - PoofRise * scale), spineMat, "action", false);
            sg.rectTransform.localScale = Vector3.one * scale;
            sg.gameObject.SetActive(false);
            return sg;
        }
        var fxWall = Poof("EffectPoofWall", 0, 400, 2f);
        var fxFloor = Poof("EffectPoofFloor", 0, -300, 2f);
        var fxWindow = Poof("EffectPoofWindow", WindowArea.x, WindowArea.y, 1.6f);
        var fxBike = Poof("EffectPoofBike", BikeArea.x, BikeArea.y, 1f);
        var fxFat = Poof("EffectPoofFat", -300, -40, 1.2f);
        var fxGirl = Poof("EffectPoofGirl", 120, 160, 1.4f);
        var fxThin = Poof("EffectPoofThin", -390, -160, 1.2f);
        var fxDesk = Poof("EffectPoofDesk", DeskArea.x, DeskArea.y, 1.3f);
        var fxDream = Poof("EffectPoofDream", DreamArea.x, DreamArea.y, 1.2f);

        // ---------- đống tiền (sau cùng = nhận chạm trước) ----------
        var pile = NewRect("MoneyPile", L, Vector2.zero, new Vector2(1080, 1380));
        var pool = new List<RectTransform>();
        for (int i = 0; i < MoneyPos.Length; i++)
        {
            var go = Hit("DragMoney" + i, pile, MoneyPos[i].x, MoneyPos[i].y, MoneySize.x, MoneySize.y, true);
            Img("Image", go.transform, "l2_item_money", 0, 0, MoneySize.x, MoneySize.y);
            pool.Add(go.GetComponent<RectTransform>());
        }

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
        var ctrl = level.gameObject.AddComponent<DriveGameController>();
        ctrl.LevelRoot = level;
        ctrl.DragLayer = level;
        ctrl.StrictOrder = false;
        ctrl.DragPool = pool;
        ctrl.DefaultPickupSfx = AssetDatabase.LoadAssetAtPath<AudioClip>("Assets/01 RESOURCES/Tap_Item.wav");
        ctrl.WinDelay = WinTime;
        ctrl.ComicBlockTime = 1f;

        var header = game.Find("Header");
        ctrl.CurrentStepText = header.Find("Progress/Current").GetComponent<Text>();
        ctrl.MaxStepText = header.Find("Progress/Target").GetComponent<Text>();
        ctrl.Slider = header.Find("Slider").GetComponent<Slider>();
        var titleText = header.Find("Text").GetComponent<Text>();
        Undo.RecordObject(titleText, "Title");
        titleText.text = TITLE;
        titleText.resizeTextMaxSize = 42;
        var levelText = header.Find("Level").GetComponent<Text>();
        Undo.RecordObject(levelText, "Level");
        levelText.text = LEVEL_TEXT;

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

        // âm thanh (Story3_L2_Sound gốc)
        var sKaching = Clip("kaching-money-sound-fx.ogg");
        var sMagic = Clip("Magic.ogg");
        var sSparkle = Clip("Sparkle.ogg");
        var sMunch = Clip("munch-sound-effect.ogg");
        var sWow = Clip("anime-wow-sound-effect.ogg");
        var sGasp = Clip("girl-gasp.ogg");
        var sLove = Clip("Am_thanh_love_tinh_yeu-www_tiengdong_com (mp3cut.net).ogg");
        var sWood = Clip("wood put.ogg");
        var sCar = Clip("car-stop-breaks-screech-engine-rev-6171 (mp3cut.net).ogg");
        var sFairy = Clip("magic-fairy.ogg");

        void Sfx(DriveStep s, AudioClip c, float delay) { if (c) s.Sfx.Add(new DriveSfx { Clip = c, Delay = delay }); }
        void On(DriveStep s, GameObject go, bool on, float delay) => s.Toggles.Add(new DriveToggle { Target = go, On = on, Delay = delay });
        // Bước của pool: Drag = null, thả xấp tiền bất kỳ vào Target. Mọi bước: tiếng tiền + khói bum + tiếng phép.
        DriveStep Money(string name, RectTransform target, SkeletonGraphic fx)
        {
            var s = new DriveStep { Name = name, Target = target, LockTime = StepLock };
            On(s, fx.gameObject, true, 0);
            s.Anims.Add(new DriveAnim { Skeleton = fx, Delay = 0, Anim = "action", Time = PoofTime, Once = true });
            On(s, fx.gameObject, false, PoofTime + 0.05f);
            Sfx(s, sKaching, 0);
            Sfx(s, sMagic, 0);
            return s;
        }
        // Nhân vật: action (biến hình, 1 lần) -> idle mới (lặp)
        void Morph(DriveStep s, SkeletonGraphic sg, float actionTime, string idle) =>
            s.Anims.Add(new DriveAnim { Skeleton = sg, Delay = 0, Anim = "action", Time = actionTime, Next = idle, Once = true });

        var stFat = Money("ReceiverFat", rFat, fxFat);            // cậu béo có núi gà
        Morph(stFat, fat, 1f, "idle_nuiga");
        Sfx(stFat, sMunch, 0.5f);
        var stThin = Money("ReceiverThin", rThin, fxThin);        // cậu gầy tóc vàng, mắt ngưỡng mộ
        Morph(stThin, thin, 1.2f, "idle_vang");
        Sfx(stThin, sWow, 0.4f);
        var stGirl = Money("ReceiverGirl", rGirl, fxGirl);        // anh bảo vệ, bạn nữ mê
        Morph(stGirl, girl, 1.2f, "win");
        Sfx(stGirl, sGasp, 0.5f); Sfx(stGirl, sLove, 0.9f);
        var stDesk = Money("ReceiverDesk", rDesk, fxDesk);        // bàn mới
        Morph(stDesk, desk, 1.1f, "idle_moi");
        Sfx(stDesk, sWood, 0.4f);
        var stWindow = Money("ReceiverWindow", rWindow, fxWindow); // cửa sổ mới, hiện xe đạp -> kéo tiền vào xe đạp được
        On(stWindow, windowVip, true, SwapAt); On(stWindow, window, false, SwapAt);
        On(stWindow, bike, true, SwapAt); On(stWindow, rBike.gameObject, true, SwapAt);
        Sfx(stWindow, sSparkle, 0.3f);
        var stBike = Money("ReceiverBike", rBike, fxBike);        // siêu xe
        On(stBike, carVip, true, SwapAt); On(stBike, bike, false, SwapAt);
        Sfx(stBike, sCar, 0.3f);
        var stDream = Money("ReceiverDream", rDream, fxDream);    // giấc mơ sang trọng
        Morph(stDream, dream, 1.667f, "idle_mo");
        Sfx(stDream, sFairy, 0.3f);
        var stWall = Money("ReceiverWall", rWall, fxWall);        // tường mới
        On(stWall, wallVip, true, SwapAt);
        Sfx(stWall, sSparkle, 0.3f);
        var stFloor = Money("ReceiverFloor", rFloor, fxFloor);    // sàn mới
        On(stFloor, floorVip, true, SwapAt);
        Sfx(stFloor, sSparkle, 0.3f);

        // Thứ tự gợi ý = thứ tự Autoplay gốc (Story3_L2.Steps): tường/sàn để cuối vì vùng tường phủ lên bạn nữ/giấc mơ,
        // tay chỉ vào tâm tường lúc bạn nữ chưa xong sẽ rơi trúng bạn nữ.
        ctrl.Steps = new List<DriveStep> { stFat, stThin, stGirl, stDesk, stWindow, stBike, stDream, stWall, stFloor };
        ctrl.TutorialStepIndex = 0;   // tutorial: kéo tiền vào cậu béo

        // ---------- Luna: bỏ Hint khỏi danh sách CTA, CTA sau 1 move ----------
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
        so.FindProperty("LevelTextValue").stringValue = LEVEL_TEXT;   // field Luna "Level Text" / "Header Text" mặc định = chữ level này
        so.FindProperty("TitleTextValue").stringValue = TITLE;
        so.FindProperty("CountPlay").intValue = 1; // kịch bản: nhấn 1 item bất kỳ (kéo thả: giữ kéo đủ DragCountTime) -> cả màn hình thành CTA
        so.ApplyModifiedProperties();

        EditorUtility.SetDirty(ctrl);
        EditorSceneManager.MarkSceneDirty(scene);
        EditorSceneManager.SaveScene(scene);
        Selection.activeGameObject = level.gameObject;
        Debug.Log(LOG + "Dựng xong " + LEVEL_NAME + " (" + ctrl.Steps.Count + " move, " + pool.Count + " xấp tiền) và đã lưu scene " + scene.path);
    }

    // ===================================================================== WIN FRAME
    // CutScene_Story3_L2_End: 4 khung, 4 bóng chat (vị trí local, bỏ offset Chap_1 +164 như các bản trước). Chữ EN theo BrainyV5-Level-Key.csv.
    class ChatDef { public string Name, Sprite, Text; public Vector2 Pos, Size, Pivot, TextPos, TextSize; public int FontSize; }
    class BlockDef { public string Bg; public Vector2 BgPos, BgSize; public ChatDef[] Chats; }

    static ChatDef Chat(string name, string sprite, float x, float y, float w, float h, float px, float py, string text, float tx, float ty, float tw, float th, int font)
    {
        return new ChatDef { Name = name, Sprite = sprite, Pos = new Vector2(x, y), Size = new Vector2(w, h), Pivot = new Vector2(px, py), Text = text, TextPos = new Vector2(tx, ty), TextSize = new Vector2(tw, th), FontSize = font };
    }

    static readonly BlockDef[] Blocks =
    {
        new BlockDef { Bg = "Chap_2_Block_1_Background", BgPos = new Vector2(1, 536), BgSize = new Vector2(952, 408), Chats = new[] {
            Chat("Chat_1", "Chap_2_Block_1_Chat_1", -171.72f, 574.36f, 316, 168, 0.33f, 0.02f, "Get down now!!", 2.5f, 36, 175, 50.6f, 34) } },
        new BlockDef { Bg = "Chap_2_Block_2_Background", BgPos = new Vector2(-259, 87), BgSize = new Vector2(436, 468), Chats = new[] {
            Chat("Chat_1", "Chap_2_Block_2_Chat_1", -176.4f, 188.08f, 160, 136, 0.26f, 0.03f, "Are your pants wet?", -1.5f, 11.5f, 103, 65, 26) } },
        new BlockDef { Bg = "Chap_2_Block_3_Background", BgPos = new Vector2(224, 87), BgSize = new Vector2(504, 468), Chats = new ChatDef[0] },
        new BlockDef { Bg = "Chap_2_Block_4_Background", BgPos = new Vector2(0, -430), BgSize = new Vector2(952, 544), Chats = new[] {
            Chat("Chat_1", "Chap_2_Block_4_Chat_1", -316, -317.4f, 300, 160, 0.53f, 0.01f, "Our class prez sure has a temper", -3, 15, 224, 78, 34),
            Chat("Chat_2", "Chap_2_Block_4_Chat_2", 241.04f, -275.4f, 204, 120, 0.51f, 0.03f, "Shut up!!", 4.5f, 12.5f, 139, 50.6f, 34) } },
    };

    [MenuItem("Tools/Story3 L2 Money/2a. Build Win Frame")]
    public static bool BuildEndFrames()
    {
        SetupImports();
        var root = PrefabUtility.LoadPrefabContents(WIN_PREFAB);
        try
        {
            var comic = root.transform.Find("Comic");
            if (comic == null) { Debug.LogError(LOG + "Win.prefab không có Comic"); return false; }
            int insert = Level9DoorBuilder.ClearComic(comic);
            var template = comic.Find("txtChat");
            if (template == null) { Debug.LogError(LOG + "Không thấy chữ mẫu txtChat dưới Win/Comic"); return false; }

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
                    var ci = chat.gameObject.AddComponent<Image>();
                    ci.sprite = Result(cd.Sprite);
                    ci.raycastTarget = false;
                    var txt = Object.Instantiate(template.gameObject, chat, false);
                    txt.name = "txtChat";
                    txt.SetActive(true);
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

            var icon = root.transform.Find("VictoryOverlay/Win/Frame/Icon");
            if (icon) icon.GetComponent<Image>().sprite = Result("level2_win_616_304");
            else Debug.LogWarning(LOG + "Không thấy VictoryOverlay/Win/Frame/Icon trong Win.prefab");

            PrefabUtility.SaveAsPrefabAsset(root, WIN_PREFAB);
        }
        finally { PrefabUtility.UnloadPrefabContents(root); }
        Debug.Log(LOG + "Đã cập nhật Win.prefab (comic Story3 L2, " + Blocks.Length + " khung + level2_win)");
        return true;
    }

    // ================= helpers =================
    static Sprite Result(string name)
    {
        var s = AssetDatabase.LoadAssetAtPath<Sprite>(RESULTS + name + ".png");
        if (s == null) Debug.LogWarning(LOG + "Thiếu ảnh " + name);
        return s;
    }

    static RectTransform Area(string name, Transform parent, Rect r)
    {
        return Hit(name, parent, r.x, r.y, r.width, r.height, false).GetComponent<RectTransform>();
    }

    static AudioClip Clip(string file)
    {
        var c = AssetDatabase.LoadAssetAtPath<AudioClip>(SOUNDS + file);
        if (c == null) Debug.LogWarning(LOG + "Thiếu sound " + file);
        return c;
    }

    static GameObject FindRoot(Scene scene, string name)
    {
        foreach (var go in scene.GetRootGameObjects()) if (go.name == name) return go;
        return null;
    }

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
        Undo.RegisterCreatedObjectUndo(rt.gameObject, LEVEL_NAME);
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

    // origin = gốc skeleton theo level-space (parent = khung level, tâm 0,0)
    static SkeletonGraphic SG(string name, Transform parent, SkeletonDataAsset data, Vector2 origin, Material mat, string anim, bool loop = true)
    {
        var sg = SkeletonGraphic.NewSkeletonGraphicGameObject(data, parent, mat);
        sg.gameObject.name = name;
        sg.gameObject.layer = LayerMask.NameToLayer("UI");
        Undo.RegisterCreatedObjectUndo(sg.gameObject, LEVEL_NAME);
        var rt = sg.rectTransform;
        rt.anchorMin = rt.anchorMax = new Vector2(0.5f, 0.5f);
        rt.sizeDelta = new Vector2(1080, 1380);
        rt.pivot = new Vector2((origin.x + 540f) / 1080f, (origin.y + 690f) / 1380f);
        rt.anchoredPosition = origin;
        sg.raycastTarget = false;
        sg.startingAnimation = anim;
        sg.startingLoop = loop;
        sg.Initialize(true);
        return sg;
    }
}
