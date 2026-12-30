// Dựng gameplay "Stop the hot-headed boy" (Level 5 của mode Our Beautiful Days = BrainyV5 Story3/Level5, logic Story3_L5)
// vào SampleScene, và thay frame Win: comic CutScene_Story3_L5_End (4 khung + 1 chat) + ảnh level5_win. Fail (hết giờ) dùng chung.
// Nhà vệ sinh: Pakorn canh Krit trốn trong buồng 2. 8 bước tự do đánh lạc hướng Pakorn, xong thì Pakorn ra ngoài rình cửa sổ,
// bước 9: kéo đồ lao công cho Krit mặc để chạy thoát (StallGameController).
// Vị trí + thứ tự lớp lấy từ prefab Story3/Level5 gốc (khung 1080x1380, gốc ở tâm). Chạy: Tools/Story3 L5 Stall/3. Build All.
// Spine: json 4.1 -> 4.2 (làm tròn số, bỏ mảnh không dùng), png đã un-premultiply. Atlas đóng gói lại, mỗi mảnh 1 tỉ lệ cho nhẹ:
// nhân vật 80-90%, khói/nước/sét/vòng xoáy 50-60% (vẽ ra đúng cỡ vì offsets trong atlas thu theo). Đừng copy đè atlas từ BrainyV5.
// Comic khung 1-3 đã đổ nền cùng màu nền comic (0.92, 0.92, 1) để thành ảnh đặc -> JPEG; đổi màu nền Comic thì phải xuất lại.
using System.Collections.Generic;
using System.IO;
using Spine.Unity;
using UnityEditor;
using UnityEditor.SceneManagement;
using UnityEngine;
using UnityEngine.SceneManagement;
using UnityEngine.UI;

public static class Story3Level5StallBuilder
{
    const string ROOT = "Assets/01 RESOURCES/Level_S3L5/";
    const string SPINES = ROOT + "Spines/";
    const string IMAGES = ROOT + "Images/";
    const string SOUNDS = ROOT + "Sounds/";
    const string RESULTS = ROOT + "Results/";
    const string WIN_PREFAB = "Assets/01 RESOURCES/Win.prefab";
    const string SPINE_MATERIAL = SPINES + "SkeletonGraphicStraight.mat"; // straight alpha (png đã un-premultiply, atlas pma:false)
    const string TITLE = "Stop the hot-headed boy";
    const string LEVEL_TEXT = "Level 5";
    const string LEVEL_NAME = "Story3L5";
    const string LOG = "[Story3Level5StallBuilder] ";

    static readonly Vector2 Bottom = new Vector2(0, -690);   // gốc skeleton nhân vật: giữa cạnh dưới khung
    static readonly Vector2 PakornFeet = new Vector2(-193, -395);   // khung lật người đặt ở chân Pakorn
    static readonly Vector2 PakornLeave = new Vector2(-943, -395);
    // Vùng nhận (tâm x,y + rộng/cao)
    static readonly Rect KritArea = new Rect(340, 183, 300, 360);
    static readonly Rect PakornArea = new Rect(-260, 60, 220, 700);
    // Thời lượng anim (spine gốc)
    const float Fall = 2.47f, Kick = 1.57f, Shy = 1.2f, Look = 0.8f, Shock = 2.8f, Fart = 1.7f, Dress = 1.27f;
    const float BucketPour = 2.67f;   // xo_nuoc action1
    const float KritRunTime = 2f;
    const float WinTime = 5f;         // delayTimeCallWin gốc: xem Krit chạy thoát + Pakorn ngơ ngác rồi sang comic

    [MenuItem("Tools/Story3 L5 Stall/1. Setup Sprite Imports")]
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

    [MenuItem("Tools/Story3 L5 Stall/3. Build All (Win frame + Scene)")]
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
    [MenuItem("Tools/Story3 L5 Stall/2b. Build Scene")]
    public static void Build()
    {
        SetupImports();
        var scene = SceneManager.GetActiveScene();
        var canvas = FindRoot(scene, "Canvas");
        if (canvas == null) { Debug.LogError(LOG + "Không thấy Canvas trong scene đang mở"); return; }
        var game = canvas.transform.Find("GAME");
        var playable = canvas.transform.Find("PLAYABLE");

        var data = new Dictionary<string, SkeletonDataAsset>();
        foreach (var n in new[] { "beo", "bien_bao", "congtu", "cua_so", "laocong", "loptruong", "nuoc_voi", "xo_nuoc" })
        {
            var d = Data(n);
            if (d == null) return;
            data[n] = d;
        }
        var spineMat = AssetDatabase.LoadAssetAtPath<Material>(SPINE_MATERIAL);
        if (spineMat == null) { Debug.LogError(LOG + "Thiếu " + SPINE_MATERIAL); return; }

        // ---------- xoá gameplay cũ (giữ Header, Sub, Win, Fail) ----------
        var oldLevels = new List<string>(Level9DoorBuilder.OldLevels) { "Story3L4", "Story3L2", LEVEL_NAME };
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

        SkeletonGraphic Spine(string name, string skeleton, string anim, bool loop = true) =>
            SG(name, L, Vector2.zero, data[skeleton], Bottom, spineMat, anim, loop);

        // ---------- cảnh (dưới -> trên, đúng thứ tự prefab gốc) ----------
        // 8 lớp nền tĩnh dưới cùng của prefab gốc (Layer 1/2/5, Shape 1, Group 3, Layer 6) gộp sẵn 1 ảnh đặc -> Luna xuất JPEG, nhẹ hơn
        Img("Bg", L, "l5_bg_all", 0, 0, 1080, 1380);
        var window = Spine("AnimWindow", "cua_so", "idle");
        var spray = Spine("AnimSpray", "nuoc_voi", "idle");                    // vòi nước phòng bên cạnh
        Img("Stall2", L, "l5_toilet_2__Layer_17", 275, 120, 536, 572);
        Img("Toilet2", L, "l5_toilet_2__Layer_19", 511, 123, 204, 200);
        var windowOpen = Img("WindowOpen", L, "l5_window_open", -266, 574, 356, 248);
        windowOpen.SetActive(false);
        var krit = Spine("AnimKrit", "congtu", "idle_so");
        var janitor = Spine("AnimJanitor", "laocong", "idle");
        var kritOut = Spine("AnimKritOut", "congtu", "action_mac_do", false);  // Krit mặc đồ lao động rồi chạy ra
        kritOut.gameObject.SetActive(false);
        var door2 = Img("Door2", L, "l5_doo2", 29, -18, 56, 860);
        Img("Stall1", L, "l5_toilet_1__Layer_4_copy_3", 321, -176, 532, 572);
        Img("Toilet1", L, "l5_toilet_1__Layer_19_copy", 477, -370, 464, 460);
        var door1 = Img("Door1", L, "l5_door1", 83, -324, 72, 860);
        var cloudStatic = Img("CloudStatic", L, "l5_cloud1", -213, 619, 112, 48);
        var windowClose = Img("WindowClose", L, "l5_window_close", -271.7f, 573.6f, 260, 200);
        Img("Switch", L, "l5_switch", -488, 525, 40, 60);

        var tWindow = Hit("TouchWindow", L, -268, 558, 280, 220, true);
        var dCloud = Item("DragCloud", L, "l5_cloud1", -213, 619, 172, 108, 112, 48);    // thay CloudStatic khi cửa sổ mở
        dCloud.SetActive(false);
        var dSign = Item("DragSign", L, "l5_prohibition_sign", -96, 73, 176, 236, 156, 216);
        var signKick = Spine("AnimSign", "bien_bao", "action", false);                   // biển bị Pakorn đá bay
        signKick.gameObject.SetActive(false);
        var bucket = Spine("AnimBucket", "xo_nuoc", "idle1");
        var pakornPivot = NewRect("PakornPivot", L, PakornFeet, new Vector2(10, 10));
        var pakorn = SG("AnimPakorn", pakornPivot, PakornFeet, data["loptruong"], Bottom, spineMat, "idle2");
        var fat = Spine("AnimFat", "beo", "idle");

        // ---------- vùng nhận (raycast tắt) ----------
        var rKrit = Area("ReceiverKrit", L, KritArea);
        var rPakorn = Area("ReceiverPakorn", L, PakornArea);

        // ---------- chạm / kéo (vẽ sau = nhận chạm trước) ----------
        var dPotato = Item("DragPotato", L, "l5_sweet_potato", 130, 174, 162, 110, 112, 60);
        var tBucket = Hit("TouchBucket", L, -487, -401, 268, 224, true);
        var tDoor = Hit("TouchDoor", L, 271, -324, 468, 880, true);
        var tSwitch = Hit("TouchSwitch", L, -488, 525, 100, 120, true);
        var tFlush = Hit("TouchFlush", L, 431, 487, 130, 100, true);
        // Đồ trên người lao công: nhấc lên -> lao công còn áo ba lỗ (action) + ảnh bộ đồ theo tay; thả trượt -> mặc lại (idle)
        var dWorkwear = Item("DragWorkwear", L, "l5_workwear", -425, 170, 240, 470, 232, 440);
        var workwearImg = dWorkwear.transform.Find("Image").gameObject;
        workwearImg.SetActive(false);
        dWorkwear.SetActive(false);

        // Màn tối (tắt đèn) phủ cả level, không chặn chạm
        var dark = Hit("FadeDark", L, 0, 0, 1080, 1380, false);
        dark.GetComponent<Image>().color = new Color(0.05f, 0.08f, 0.2f, 1);
        var darkGroup = dark.AddComponent<CanvasGroup>();
        darkGroup.alpha = 0; darkGroup.blocksRaycasts = false; darkGroup.interactable = false;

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
        var ctrl = level.gameObject.AddComponent<StallGameController>();
        ctrl.LevelRoot = level;
        ctrl.DragLayer = level;
        ctrl.StrictOrder = false;
        ctrl.PakornPivot = pakornPivot;
        ctrl.Pakorn = pakorn;
        ctrl.LeaveTo = PakornLeave;
        ctrl.Window = window;
        ctrl.Workwear = dWorkwear;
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

        // âm thanh (Story3_L5_Sound gốc)
        void Sfx(DriveStep s, string clip, float delay = 0)
        {
            var c = Clip(clip);
            if (c) s.Sfx.Add(new DriveSfx { Clip = c, Delay = delay });
        }
        void On(DriveStep s, GameObject go, bool on, float delay) => s.Toggles.Add(new DriveToggle { Target = go, On = on, Delay = delay });
        // action (1 lần) -> idle mới (lặp)
        void Play(DriveStep s, SkeletonGraphic sg, float delay, string action, float time, string idle) =>
            s.Anims.Add(new DriveAnim { Skeleton = sg, Delay = delay, Anim = action, Time = time, Next = idle, Once = true });
        // Pakorn: phản ứng (1 lần) -> giữ idle của nó hold giây -> đứng bình thường (idle2)
        void React(DriveStep s, float delay, string action, float time, string idle, float hold) =>
            s.Anims.Add(new DriveAnim { Skeleton = pakorn, Delay = delay, Anim = action, Time = time, Then = idle, ThenTime = hold, Next = "idle2", Once = true });
        // Pakorn: chỉ có idle phản ứng (lặp hold giây) -> idle2
        void Hold(DriveStep s, float delay, string idle, float hold) =>
            s.Anims.Add(new DriveAnim { Skeleton = pakorn, Delay = delay, Anim = idle, Time = hold, Next = "idle2" });
        DriveStep DragStep(GameObject drag, RectTransform target, float lockTime) =>
            new DriveStep { Name = drag.name, Drag = (RectTransform)drag.transform, Target = target, LockTime = lockTime };
        DriveStep TapStep(GameObject tap, float lockTime) =>
            new DriveStep { Name = tap.name, IsTap = true, Drag = (RectTransform)tap.transform, LockTime = lockTime };

        // 0 Khoai lang cho Krit: đánh rắm, Pakorn bịt mũi
        var st0 = DragStep(dPotato, rKrit, Fart + 2.1f);
        st0.Anims.Add(new DriveAnim { Skeleton = krit, Anim = "action_ram", Time = Fart, Then = "idle_ram", ThenTime = 2f, Next = "idle", Once = true });
        Hold(st0, 0, "idle1", Fart + 2f);
        Sfx(st0, "Fart.ogg", 0.5f);
        // 1 Xô nước đổ: Pakorn trượt ngã; đổ xong xô biến mất
        var st1 = TapStep(tBucket, Fall + 1.7f);
        Play(st1, bucket, 0, "action1", BucketPour, "idle2");
        On(st1, bucket.gameObject, false, BucketPour);
        React(st1, 0, "action_nga", Fall, "idle_nga", 1.5f);
        Sfx(st1, "watersplash.ogg"); Sfx(st1, "cartoonslip.ogg", 0.3f); Sfx(st1, "Thump.ogg", 1f);
        // 2 Biển cảnh báo: Pakorn đá bay
        var st2 = DragStep(dSign, rPakorn, 1.9f);
        On(st2, signKick.gameObject, true, 0);
        Play(st2, signKick, 0, "action", 0, null);
        On(st2, signKick.gameObject, false, 1.8f);
        Play(st2, pakorn, 0, "action_dabien", Kick, "idle2");
        Sfx(st2, "Hit.ogg", 0.5f); Sfx(st2, "swoosh.ogg", 0.6f);
        // 3 Cửa buồng bạn béo: bạn béo xấu hổ chạy đi, Pakorn ngượng
        var st3 = TapStep(tDoor, Shy + 1.6f);
        On(st3, door1, false, 0);
        Play(st3, fat, 0, "action", 0, null);
        On(st3, fat.gameObject, false, 2.5f);
        React(st3, 0.3f, "action_ngaingung", Shy, "idle_ngaingung", 1.3f);
        Sfx(st3, "Door.ogg"); Sfx(st3, "run-move.ogg", 0.5f);
        // 4 Cửa sổ: cô gái đi qua, Pakorn mê; mây đen lộ ra kéo được
        var st4 = TapStep(tWindow, 3.1f);
        On(st4, windowClose, false, 0); On(st4, cloudStatic, false, 0);
        On(st4, windowOpen, true, 0); On(st4, dCloud, true, 0);
        st4.Anims.Add(new DriveAnim { Skeleton = window, Anim = "action_girl", Time = 1.33f, Then = "idle_girl", ThenTime = 3.1f - 1.33f, Next = "idle", Once = true });
        Hold(st4, 0.5f, "idle_cuaso", 2.5f);
        Sfx(st4, "closet_door_open.ogg"); Sfx(st4, "Sparkle.ogg", 0.6f); Sfx(st4, "cartoon-kiss.ogg", 1.2f);
        // 5 Mây đen vào Pakorn: sét đánh
        var st5 = DragStep(dCloud, rPakorn, Shock + 1.3f);
        React(st5, 0, "action_set", Shock, "idle_set", 1.2f);
        Sfx(st5, "thunder.ogg"); Sfx(st5, "electric.ogg", 0.4f);
        // 6 Công tắc: tắt điện, Pakorn ngơ ngác
        var st6 = TapStep(tSwitch, 2.8f);
        st6.Fades.Add(new DriveFade { Target = dark, Delay = 0, Duration = 0.3f, To = 0.65f });
        st6.Fades.Add(new DriveFade { Target = dark, Delay = 2.5f, Duration = 0.3f, To = 0 });
        Hold(st6, 0.2f, "idle_tatdien", 2.3f);
        Sfx(st6, "light-on.ogg");
        // 7 Nút xả: nước phọt lên phòng bên, Pakorn ngó sang
        var st7 = TapStep(tFlush, Look + 2.2f);
        st7.Anims.Add(new DriveAnim { Skeleton = spray, Anim = "action", Time = 2f, Then = "idle_phun", ThenTime = 1.5f, Once = true });
        Play(st7, spray, 3.5f, "action_tat", 1.07f, "idle");
        React(st7, 0.3f, "action_nhin", Look, "idle_nhin", 2f);
        Sfx(st7, "light-on.ogg"); Sfx(st7, "spray water.ogg", 0.1f);
        // 8 Đồ lao công cho Krit (mở khi Pakorn đã đi): mặc xong, cửa buồng 2 mở, Krit chạy ra mép trái, Pakorn ở cửa sổ không nhận ra
        var st8 = DragStep(dWorkwear, rKrit, -1f);
        st8.ShowWhileDragging.Add(workwearImg);
        st8.PickupSkeleton = janitor; st8.PickupAnim = "action"; st8.RestoreAnim = "idle";
        On(st8, kritOut.gameObject, true, 0);
        On(st8, krit.gameObject, false, 0.05f);
        Play(st8, kritOut, 0, "action_mac_do", Dress, "win");
        On(st8, door2, false, Dress);
        st8.Anims.Add(new DriveAnim { Skeleton = kritOut, Delay = Dress + 0.1f, Anim = "move" });
        st8.Moves.Add(new DriveMove { Target = kritOut.rectTransform, Delay = Dress + 0.1f, To = Bottom + new Vector2(-1500, 0), Duration = KritRunTime, Ease = DG.Tweening.Ease.InQuad });
        On(st8, kritOut.gameObject, false, Dress + 0.1f + KritRunTime);
        Play(st8, window, Dress + 0.3f, "action_ngo", 1.13f, "idle_ngo");
        Sfx(st8, "clothes-rustle-6817.ogg"); Sfx(st8, "Ohyeah.ogg", Dress);

        ctrl.Steps = new List<DriveStep> { st0, st1, st2, st3, st4, st5, st6, st7, st8 };   // = thứ tự hint gốc
        ctrl.StepsBeforeLeave = ctrl.Steps.Count - 1;
        ctrl.TutorialStepIndex = 0;   // tutorial: kéo khoai lang cho Krit

        // ---------- Luna: bỏ Hint khỏi danh sách CTA, chữ header theo level (CTA After Clicks giữ giá trị đang đặt trong scene) ----------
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
        so.ApplyModifiedProperties();

        EditorUtility.SetDirty(ctrl);
        EditorSceneManager.MarkSceneDirty(scene);
        EditorSceneManager.SaveScene(scene);
        Selection.activeGameObject = level.gameObject;
        Debug.Log(LOG + "Dựng xong " + LEVEL_NAME + " (" + ctrl.Steps.Count + " move) và đã lưu scene " + scene.path);
    }

    // ===================================================================== WIN FRAME
    // CutScene_Story3_L5_End: 4 khung, 1 bóng chat (vị trí local, bỏ offset Chap_1 +164 như các bản trước). Chữ EN theo BrainyV5-Level-Key.csv.
    class ChatDef { public string Name, Sprite, Text; public Vector2 Pos, Size, Pivot, TextPos, TextSize; public int FontSize; }
    class BlockDef { public string Bg; public Vector2 BgPos, BgSize; public ChatDef[] Chats; }

    static ChatDef Chat(string name, string sprite, float x, float y, float w, float h, float px, float py, string text, float tx, float ty, float tw, float th, int font)
    {
        return new ChatDef { Name = name, Sprite = sprite, Pos = new Vector2(x, y), Size = new Vector2(w, h), Pivot = new Vector2(px, py), Text = text, TextPos = new Vector2(tx, ty), TextSize = new Vector2(tw, th), FontSize = font };
    }

    static readonly BlockDef[] Blocks =
    {
        new BlockDef { Bg = "Chap_2_Block_1_Background", BgPos = new Vector2(1, 523), BgSize = new Vector2(956, 436), Chats = new[] {
            Chat("Chat_1", "Chap_2_Block_1_Chat_1", -105.16f, 434.28f, 292, 184, 0.02f, 0.67f, "Where did he disappear to?!", 11, 5, 176, 110, 30) } },
        new BlockDef { Bg = "Chap_2_Block_2_Background", BgPos = new Vector2(1, 62), BgSize = new Vector2(956, 420), Chats = new ChatDef[0] },
        new BlockDef { Bg = "Chap_2_Block_3_Background", BgPos = new Vector2(-241, -403), BgSize = new Vector2(512, 468), Chats = new ChatDef[0] },
        new BlockDef { Bg = "Chap_2_Block_4_Background", BgPos = new Vector2(243, -403), BgSize = new Vector2(512, 468), Chats = new ChatDef[0] },
    };

    [MenuItem("Tools/Story3 L5 Stall/2a. Build Win Frame")]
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
            if (icon) icon.GetComponent<Image>().sprite = Result("level5_win_616_304");
            else Debug.LogWarning(LOG + "Không thấy VictoryOverlay/Win/Frame/Icon trong Win.prefab");

            PrefabUtility.SaveAsPrefabAsset(root, WIN_PREFAB);
        }
        finally { PrefabUtility.UnloadPrefabContents(root); }
        Debug.Log(LOG + "Đã cập nhật Win.prefab (comic Story3 L5, " + Blocks.Length + " khung + level5_win)");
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

    // origin = gốc skeleton theo level-space; parentPos = vị trí (level-space) của parent để đổi sang local
    static SkeletonGraphic SG(string name, Transform parent, Vector2 parentPos, SkeletonDataAsset data, Vector2 origin, Material mat,
        string anim, bool loop = true, string skin = null)
    {
        var sg = SkeletonGraphic.NewSkeletonGraphicGameObject(data, parent, mat);
        sg.gameObject.name = name;
        sg.gameObject.layer = LayerMask.NameToLayer("UI");
        Undo.RegisterCreatedObjectUndo(sg.gameObject, LEVEL_NAME);
        var rt = sg.rectTransform;
        rt.anchorMin = rt.anchorMax = new Vector2(0.5f, 0.5f);
        rt.sizeDelta = new Vector2(1080, 1380);
        rt.pivot = new Vector2((origin.x + 540f) / 1080f, (origin.y + 690f) / 1380f);
        rt.anchoredPosition = origin - parentPos;
        sg.raycastTarget = false;
        if (!string.IsNullOrEmpty(skin)) sg.initialSkinName = skin;
        sg.startingAnimation = anim;
        sg.startingLoop = loop;
        sg.Initialize(true);
        return sg;
    }
}
