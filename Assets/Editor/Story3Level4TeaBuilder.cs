// Dựng gameplay "Help the boy finish the drink" (Level 4 của mode Our Beautiful Days = BrainyV5 Story3/Level4, logic Story3_L4)
// vào SampleScene, và thay frame Win: comic CutScene_Story3_L4_End (3 khung) + ảnh level4_win. Fail (hết giờ) dùng chung.
// Lớp học: mỗi bước đánh lạc hướng lớp trưởng Pakorn thì Krit uống trộm trà sữa (cốc vơi 1 mức). 10 bước tự do thứ tự;
// bước cuối: Pakorn tức giận đuổi Krit, đám mây đánh nhau -> comic kết.
// Vị trí lấy từ prefab Story3/Level4 gốc (khung 1080x1380, gốc ở tâm). Chạy: Tools/Story3 L4 Tea/3. Build All.
using System.Collections.Generic;
using System.IO;
using Spine.Unity;
using UnityEditor;
using UnityEditor.SceneManagement;
using UnityEngine;
using UnityEngine.SceneManagement;
using UnityEngine.UI;

public static class Story3Level4TeaBuilder
{
    const string ROOT = "Assets/01 RESOURCES/Level_S3L4/";
    const string SPINES = ROOT + "Spines/";
    const string IMAGES = ROOT + "Images/";
    const string SOUNDS = ROOT + "Sounds/";
    const string RESULTS = ROOT + "Results/";
    const string WIN_PREFAB = "Assets/01 RESOURCES/Win.prefab";
    const string SPINE_MATERIAL = SPINES + "SkeletonGraphicStraight.mat"; // straight alpha (xem Level2)
    const string TITLE = "Drink all bubble tea in secret";
    const string LEVEL_TEXT = "Level 4";
    const string LEVEL_NAME = "Story3L4";
    const string LOG = "[Story3Level4TeaBuilder] ";

    // Gốc skeleton (level-space) theo Story3_L4: mặc định giữa cạnh dưới khung
    static readonly Vector2 Bottom = new Vector2(0, -690);
    static readonly Vector2 FlashlightOrigin = new Vector2(379, 51), SunOrigin = new Vector2(-305, 530);
    // Chồng sách bàn Pakorn: nhỏ lúc đầu, đèn pin chiếu thì phóng to về cỡ gốc
    static readonly Vector2 StackBottom = new Vector2(452, -435);
    const float StackTop = -76, StackSmall = 0.6f;
    const float SmallTop = -435 + (StackTop + 435) * StackSmall;
    // Vùng nhận trên người Pakorn / Krit
    static readonly Rect PakornArea = new Rect(263, -60, 460, 560);
    static readonly Rect KritArea = new Rect(-280, -100, 440, 520);
    const float Drink = 4f;            // congtu action_uong = tra_sua action<k>
    const float SlurpLag = 1f;         // Krit cúi sang cốc ~1s sau khi bắt đầu action_uong rồi mới hút

    [MenuItem("Tools/Story3 L4 Tea/1. Setup Sprite Imports")]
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

    [MenuItem("Tools/Story3 L4 Tea/3. Build All (Win frame + Scene)")]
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
    [MenuItem("Tools/Story3 L4 Tea/2b. Build Scene")]
    public static void Build()
    {
        SetupImports();
        var scene = SceneManager.GetActiveScene();
        var canvas = FindRoot(scene, "Canvas");
        if (canvas == null) { Debug.LogError(LOG + "Không thấy Canvas trong scene đang mở"); return; }
        var game = canvas.transform.Find("GAME");
        var playable = canvas.transform.Find("PLAYABLE");

        var names = new[] { "ban_nu", "chuot", "congtu", "curtain", "danh_nhau", "den_pin", "loptruong", "nang", "sach", "tra_sua" };
        var data = new Dictionary<string, SkeletonDataAsset>();
        foreach (var n in names)
        {
            var d = Data(n);
            if (d == null) return;
            data[n] = d;
        }
        var spineMat = AssetDatabase.LoadAssetAtPath<Material>(SPINE_MATERIAL);

        // ---------- xoá gameplay cũ (giữ Header, Sub, Win, Fail) ----------
        var oldLevels = new List<string>(Level9DoorBuilder.OldLevels) { LEVEL_NAME };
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

        // ---------- cảnh (thứ tự vẽ như prefab gốc) ----------
        Img("Bg", L, "l4_bg", 0, 0, 1080, 1380);
        Img("Switch", L, "l4_item_cau_giao", 32, 406, 56, 100);
        var mouse = SG("AnimMouse", L, Vector2.zero, data["chuot"], Bottom, spineMat, "appear", false);
        mouse.gameObject.SetActive(false);
        var girl = SG("AnimGirl", L, Vector2.zero, data["ban_nu"], Bottom, spineMat, "idle");
        var pakorn = SG("AnimPakorn", L, Vector2.zero, data["loptruong"], Bottom, spineMat, "idle");
        // Chồng sách: khung pivot ở đáy (StackBottom), skeleton đặt theo đáy khung để phóng to quanh đáy
        var booksStack = NewRect("BooksStack", L, StackBottom, new Vector2(300, 520));
        booksStack.pivot = new Vector2(0.5f, 0);
        booksStack.anchoredPosition = StackBottom;
        var books = SG("AnimBooks", booksStack, Vector2.zero, data["sach"], Bottom, spineMat, "win");
        books.rectTransform.anchorMin = books.rectTransform.anchorMax = new Vector2(0.5f, 0);
        books.rectTransform.anchoredPosition = Bottom - StackBottom;
        booksStack.localScale = Vector3.one * StackSmall;
        // Sách kéo từ bàn Krit sang: đặt lên đỉnh chồng sách (mốc đỉnh dời theo lúc chồng sách phóng to)
        var stackTopAnchor = NewRect("StackTopAnchor", L, new Vector2(StackBottom.x, SmallTop), new Vector2(10, 10));
        var moreBooks = Img("MoreBooks", stackTopAnchor, "l4_books", 0, 138, 304, 300);
        moreBooks.SetActive(false);
        var krit = SG("AnimKrit", L, Vector2.zero, data["congtu"], Bottom, spineMat, "idle", true, "ao_khoac");
        var tea = SG("AnimTea", L, Vector2.zero, data["tra_sua"], Bottom, spineMat, "idle");
        // Cây tre sau rèm: hiện khi rèm mở
        var bamboo = Item("DragBamboo", L, "l4_Layer_39", -169, 466, 240, 404, 220, 384);
        bamboo.SetActive(false);
        var curtain = SG("AnimCurtain", L, Vector2.zero, data["curtain"], Bottom, spineMat, "idle_close");
        var flashlight = SG("AnimFlashlight", L, Vector2.zero, data["den_pin"], FlashlightOrigin, spineMat, "action", false);
        flashlight.gameObject.SetActive(false);
        var fight = SG("AnimFight", L, Vector2.zero, data["danh_nhau"], Bottom, spineMat, "appear", false);
        fight.gameObject.SetActive(false);

        // ---------- vùng nhận (raycast tắt) ----------
        var rPakorn = Area("ReceiverPakorn", L, PakornArea);
        var rHole = Area("ReceiverMouseHole", L, new Rect(450, -10, 200, 220));
        var rKrit = Area("ReceiverKrit", L, KritArea);

        // ---------- chạm / kéo (đặt sau cùng để nhận raycast trước) ----------
        var tCurtain = Hit("TouchCurtain", L, -300, 468, 470, 390, true);
        var tSwitch = Hit("TouchSwitch", L, 32, 406, 116, 160, true);
        var dLight = Item("DragFlashlight", L, "l4_item_den_pin", -503, 57, 168, 124, 108, 64);
        var dCheese = Item("DragCheese", L, "l4_item_cheese", -299, -375, 224, 128, 204, 108);
        var dPatch = Item("DragEyePatch", L, "l4_Layer_60", 373, 489, 180, 156, 140, 116);
        var dBooks = Hit("DragBooks", L, -470, -240, 150, 300, true);
        Img("Image", dBooks.transform, "l4_books", -89, 0, 304, 300);
        var dWig = Hit("DragWig", L, 25, 205, 200, 190, true);
        var wigImg = Img("Image", dWig.transform, "l4_drag_wig", 0, 0, 132, 192);
        var dJacket = Hit("DragJacket", L, -300, -150, 340, 260, true);
        var jacketImg = Img("Image", dJacket.transform, "l4_drag_jacket", 0, 0, 384, 296);
        var dCurtain = Hit("DragCurtain", L, -465, 468, 160, 390, true);
        var curtainImg = Img("Image", dCurtain.transform, "l4_item_rem", 0, 0, 336, 277.2f);
        dCurtain.SetActive(false);
        // ảnh đầy đủ chỉ hiện lúc đang kéo (lúc đứng yên món đồ nằm trên người nhân vật / Spine rèm)
        foreach (var g in new[] { wigImg, jacketImg, curtainImg }) g.SetActive(false);

        // Tia nắng vẽ đè lên cây tre; màn tối (tắt đèn) phủ cả level, không chặn chạm
        var sun = SG("AnimSun", L, Vector2.zero, data["nang"], SunOrigin, spineMat, "appear", false);
        var sunGroup = sun.gameObject.AddComponent<CanvasGroup>();
        sunGroup.blocksRaycasts = false; sunGroup.interactable = false;
        sun.gameObject.SetActive(false);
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
        var ctrl = level.gameObject.AddComponent<TeaGameController>();
        ctrl.LevelRoot = level;
        ctrl.DragLayer = level;
        ctrl.StrictOrder = false;
        ctrl.DefaultPickupSfx = AssetDatabase.LoadAssetAtPath<AudioClip>("Assets/01 RESOURCES/Tap_Item.wav");
        ctrl.Tea = tea;
        ctrl.Krit = krit;
        ctrl.Pakorn = pakorn;
        ctrl.Fight = fight;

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

        // âm thanh (Story3_L4_Sound gốc)
        var sCurtain = Clip("Curtain.ogg");
        var sSparkle = Clip("Sparkle.ogg");
        var sMagic = Clip("magic-fairy.ogg");
        var sClick = Clip("light-on.ogg");
        var sThump = Clip("Thump.ogg");
        var sSleep = Clip("sleep-sound-effect-01.ogg");
        var sMouse = Clip("mouse-36220 (mp3cut.net).ogg");
        var sMunch = Clip("munch-sound-effect.ogg");
        var sHit = Clip("Hit.ogg");
        var sSlap = Clip("slap.ogg");
        var sRun = Clip("run-move.ogg");
        var sCloth = Clip("clothes-rustle-6817.ogg");
        var sSwoosh = Clip("swoosh #49866.ogg");
        var sKiss = Clip("cartoon-kiss.ogg");
        var sSlurp = Clip("slurping - drink.ogg");
        ctrl.AngrySfx = Clip("Angry_man.ogg");
        ctrl.HitSfx = sHit;
        ctrl.SlapSfx = sSlap;

        var beats = new List<TeaGameController.TeaBeat>();
        void Sfx(DriveStep s, AudioClip c, float delay) { if (c) s.Sfx.Add(new DriveSfx { Clip = c, Delay = delay }); }
        DriveAnim Anim(SkeletonGraphic sg, float delay, string anim, float time, string next, bool once = true) =>
            new DriveAnim { Skeleton = sg, Delay = delay, Anim = anim, Time = time, Next = next, Once = once };
        // Pakorn bị đánh lạc hướng từ t0 (act -> idle), Krit uống trộm lúc t, Pakorn tỉnh lại lúc t + Drink
        DriveStep Distract(DriveStep s, string act, float actTime, string idle, float t0, float t)
        {
            s.Anims.Add(Anim(pakorn, t0, act, actTime, idle));
            beats.Add(new TeaGameController.TeaBeat { SipAt = t, TeaAt = t, RecoverAt = t + Drink, WinAt = t + Drink });
            Sfx(s, sSlurp, t + SlurpLag);
            return s;
        }
        DriveStep Tap(string name, GameObject go) => new DriveStep { Name = name, IsTap = true, Drag = go.GetComponent<RectTransform>() };
        DriveStep Drag(string name, GameObject go, RectTransform target) => new DriveStep { Name = name, Drag = go.GetComponent<RectTransform>(), Target = target };

        // 0 Mở rèm: nắng chiếu, Pakorn chói mắt; rèm mở lộ cây tre, sau đó kéo được rèm
        var st0 = Tap("TouchCurtain", tCurtain);
        st0.Anims.Add(Anim(curtain, 0, "action", 2.6f, "idle_open"));
        st0.Toggles.Add(new DriveToggle { Target = bamboo, On = true, Delay = 1.2f });
        st0.Toggles.Add(new DriveToggle { Target = sun.gameObject, On = true, Delay = 1.2f });
        st0.Anims.Add(Anim(sun, 1.2f, "appear", 1f, "idle"));
        st0.Toggles.Add(new DriveToggle { Target = dCurtain, On = true, Delay = 2.6f });
        st0.Fades.Add(new DriveFade { Target = sun.gameObject, Delay = 2.6f + Drink, Duration = 0.4f, To = 0 });
        st0.Toggles.Add(new DriveToggle { Target = sun.gameObject, On = false, Delay = 3f + Drink });
        Distract(st0, "action_nang", 1.07f, "idle_nang", 1.4f, 2.6f);
        Sfx(st0, sCurtain, 0); Sfx(st0, sSparkle, 1.2f);

        // 1 Đèn pin: chiếu xuống, chồng sách phóng to, Pakorn ngất
        var st1 = Drag("DragFlashlight", dLight, rPakorn);
        st1.Toggles.Add(new DriveToggle { Target = flashlight.gameObject, On = true });
        st1.Anims.Add(Anim(flashlight, 0, "action", 3.33f, null));
        st1.Toggles.Add(new DriveToggle { Target = flashlight.gameObject, On = false, Delay = 3.4f });
        st1.Scales.Add(new DriveScale { Target = booksStack, Delay = 1f, To = Vector3.one, Duration = 0.5f, Ease = DG.Tweening.Ease.OutBack });
        st1.Moves.Add(new DriveMove { Target = stackTopAnchor, Delay = 1f, To = new Vector2(StackBottom.x, StackTop), Duration = 0.5f, Ease = DG.Tweening.Ease.OutBack });
        Distract(st1, "action_ngatxiu", 2f, "idle_ngatxiu", 1.2f, 2.6f);
        Sfx(st1, sClick, 0); Sfx(st1, sMagic, 0.8f); Sfx(st1, sThump, 1.6f);

        // 2 Phô mai vào hang chuột: chuột ra ăn, Pakorn lao vào đánh nhau với chuột
        var st2 = Drag("DragCheese", dCheese, rHole);
        st2.Toggles.Add(new DriveToggle { Target = mouse.gameObject, On = true });
        st2.Anims.Add(Anim(mouse, 0, "appear", 2f, "idle"));
        st2.Anims.Add(Anim(mouse, 2.9f, "action", 0, null, false));
        st2.Toggles.Add(new DriveToggle { Target = mouse.gameObject, On = false, Delay = 3f + Drink });
        Distract(st2, "action_chuot", 1.47f, "idle_vang", 1.5f, 3f);
        Sfx(st2, sMouse, 0); Sfx(st2, sMunch, 0.6f); Sfx(st2, sRun, 1.5f); Sfx(st2, sHit, 3f); Sfx(st2, sSlap, 3.6f); Sfx(st2, sHit, 4.3f);

        // 3 Công tắc: đèn tắt, Pakorn không thấy gì
        var st3 = Tap("TouchSwitch", tSwitch);
        st3.Fades.Add(new DriveFade { Target = dark, Delay = 0, Duration = 0.3f, To = 0.65f });
        st3.Fades.Add(new DriveFade { Target = dark, Delay = 1.3f + Drink, Duration = 0.3f, To = 0 });
        Distract(st3, "action_toi", 1.07f, "idle_toi", 0.2f, 1.3f);
        Sfx(st3, sClick, 0);

        // 4 Bịt mắt
        var st4 = Drag("DragEyePatch", dPatch, rPakorn);
        Distract(st4, "action_bitmat", 1.37f, "idle_bitmat", 0, 1.4f);
        Sfx(st4, sCloth, 0);

        // 5 Cây tre thành ống hút: Krit hút từ xa (Pakorn không để ý, không tỉnh lại)
        var st5 = Drag("DragBamboo", bamboo, rKrit);
        st5.Anims.Add(Anim(krit, 0, "action_hut", Drink, "idle", false));
        beats.Add(new TeaGameController.TeaBeat { SipAt = -1, TeaAt = 0.3f, RecoverAt = -1, WinAt = Drink + 0.3f });
        Sfx(st5, sMagic, 0); Sfx(st5, sSlurp, 0.3f + SlurpLag);

        // 6 Áo khoác của Krit trùm đầu Pakorn (kéo ra -> Krit mặc áo ba lỗ, thả trượt -> mặc lại)
        var st6 = Drag("DragJacket", dJacket, rPakorn);
        st6.ShowWhileDragging.Add(jacketImg);
        st6.PickupSkeleton = krit; st6.PickupSkin = "default"; st6.RestoreSkin = "ao_khoac";
        Distract(st6, "action_ao", 1.2f, "idle_ao", 0, 1.3f);
        Sfx(st6, sCloth, 0);

        // 7 Rèm trùm đầu Pakorn (kéo -> ẩn Spine rèm, thả trượt -> hiện lại)
        var st7 = Drag("DragCurtain", dCurtain, rPakorn);
        st7.ShowWhileDragging.Add(curtainImg);
        st7.HideWhileDragging.Add(curtain.gameObject);
        Distract(st7, "action_rem", 1.2f, "idle_rem", 0, 1.3f);
        Sfx(st7, sSwoosh, 0); Sfx(st7, sCloth, 0.1f);

        // 8 Thêm sách: Pakorn ngất vì đọc quá nhiều
        var st8 = Drag("DragBooks", dBooks, rPakorn);
        st8.Toggles.Add(new DriveToggle { Target = moreBooks, On = true, Delay = 0.1f });
        st8.Toggles.Add(new DriveToggle { Target = moreBooks, On = false, Delay = 1.6f + Drink });
        Distract(st8, "action_ngatxiu", 2f, "idle_ngatxiu", 0.3f, 1.6f);
        Sfx(st8, sThump, 0); Sfx(st8, sSleep, 0.8f);

        // 9 Tóc giả cho Krit: Pakorn ngại ngùng quay đi (kéo ra -> bạn nữ đầu trọc, thả trượt -> đội lại)
        var st9 = Drag("DragWig", dWig, rKrit);
        st9.ShowWhileDragging.Add(wigImg);
        st9.PickupSkeleton = girl; st9.PickupAnim = "win"; st9.RestoreAnim = "idle";
        st9.Anims.Add(Anim(krit, 0, "idle_toc_gia", 0, null, false));
        Distract(st9, "action_tocgia", 1.3f, "idle_tocgia", 0.2f, 1.6f);
        Sfx(st9, sSparkle, 0); Sfx(st9, sKiss, 0.4f);

        // thứ tự = thứ tự hint gốc (hint0..hint9); beats song song với Steps
        ctrl.Steps = new List<DriveStep> { st0, st1, st2, st3, st4, st5, st6, st7, st8, st9 };
        ctrl.Beats = beats;
        ctrl.TutorialStepIndex = 0;   // tutorial: chạm tấm rèm
        ctrl.ComicBlockTime = 1f;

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
        so.FindProperty("CountPlay").intValue = 1; // kịch bản: nhấn 1 item bất kỳ (kéo thả: lúc vừa nhấn) -> cả màn hình thành CTA
        so.ApplyModifiedProperties();

        EditorUtility.SetDirty(ctrl);
        EditorSceneManager.MarkSceneDirty(scene);
        EditorSceneManager.SaveScene(scene);
        Selection.activeGameObject = level.gameObject;
        Debug.Log(LOG + "Dựng xong " + LEVEL_NAME + " (" + ctrl.Steps.Count + " move) và đã lưu scene " + scene.path);
    }

    // ===================================================================== WIN FRAME
    // CutScene_Story3_L4_End: 3 khung Background, không có chat (vị trí local, bỏ offset Chap_1 +164 như các bản trước).
    [MenuItem("Tools/Story3 L4 Tea/2a. Build Win Frame")]
    public static bool BuildEndFrames()
    {
        SetupImports();
        var root = PrefabUtility.LoadPrefabContents(WIN_PREFAB);
        try
        {
            var comic = root.transform.Find("Comic");
            if (comic == null) { Debug.LogError(LOG + "Win.prefab không có Comic"); return false; }
            int insert = Level9DoorBuilder.ClearComic(comic);
            var blocks = new[] { (new Vector2(1, 550), new Vector2(952, 380)), (new Vector2(1, 148), new Vector2(952, 380)), (new Vector2(1, -364), new Vector2(952, 604)) };
            for (int i = 0; i < blocks.Length; i++)
            {
                var block = PlainRect("Block_" + (i + 1), comic, Vector2.zero, Vector2.zero);
                block.SetSiblingIndex(insert + i);
                var bg = PlainRect("Background_1", block, blocks[i].Item1, blocks[i].Item2).gameObject.AddComponent<Image>();
                bg.sprite = AssetDatabase.LoadAssetAtPath<Sprite>(RESULTS + "Chap_2_Block_" + (i + 1) + "_Background.png");
                if (bg.sprite == null) Debug.LogWarning(LOG + "Thiếu ảnh comic khung " + (i + 1));
                bg.raycastTarget = false;
            }

            var icon = root.transform.Find("VictoryOverlay/Win/Frame/Icon");
            if (icon) icon.GetComponent<Image>().sprite = AssetDatabase.LoadAssetAtPath<Sprite>(RESULTS + "level4_win_616_304.png");
            else Debug.LogWarning(LOG + "Không thấy VictoryOverlay/Win/Frame/Icon trong Win.prefab");

            PrefabUtility.SaveAsPrefabAsset(root, WIN_PREFAB);
        }
        finally { PrefabUtility.UnloadPrefabContents(root); }
        Debug.Log(LOG + "Đã cập nhật Win.prefab (comic Story3 L4 + level4_win)");
        return true;
    }

    // ================= helpers =================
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
