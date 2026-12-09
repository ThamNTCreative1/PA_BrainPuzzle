// Dựng gameplay "Help the boy open the door" (Màn 8 của Still Yours = prefab Story1/Level9, logic BrainyV5 TheOne_L9) vào SampleScene,
// và thay frame Win: comic CutScene_Story1_L9_End (1 khung) + ảnh level9_win. Fail (hết giờ) dùng chung, giữ nguyên.
// Cửa bảo mật 10 lớp: mỗi món đồ đúng -> Seojoon diễn anim, tấm khoá mờ đi, 2 cánh trượt vào tường, cả lớp mờ rồi tắt,
// Seojoon (kèm receiver) dịch tới lớp kế. 12 bước theo đúng thứ tự (RequireSteps gốc).
// Vị trí lấy từ prefab Level9 gốc (khung 1080x1380, gốc ở tâm). Chạy: Tools/Level9 Door (Man 8)/3. Build All.
using System.Collections.Generic;
using System.IO;
using Spine.Unity;
using UnityEditor;
using UnityEditor.SceneManagement;
using UnityEngine;
using UnityEngine.SceneManagement;
using UnityEngine.UI;

public static class Level9DoorBuilder
{
    const string ROOT = "Assets/01 RESOURCES/Level_009/";
    const string SPINES = ROOT + "Spines/";
    const string IMAGES = ROOT + "Images/";
    const string SOUNDS = ROOT + "Sounds/";
    const string RESULTS = ROOT + "Results/";
    const string WIN_PREFAB = "Assets/01 RESOURCES/Win.prefab";
    const string SPINE_MATERIAL = SPINES + "SkeletonGraphicStraight.mat"; // straight alpha (xem Level2)
    const string TITLE = "Help the boy open the door";
    const string LOG = "[Level9DoorBuilder] ";

    // Gốc skeleton (level-space) theo TheOne_L9
    static readonly Vector2 ManOrigin = new Vector2(-40, -710);
    static readonly Vector2 BoiOrigin = new Vector2(-69, 301);
    static readonly Vector2 DogOrigin = new Vector2(312, -597);
    static readonly Vector2 BeeOrigin = new Vector2(-308, 128);
    static readonly Vector2 BeeStingOrigin = new Vector2(-236, -103);
    const float BeeStingTime = 3.2f;

    // Cửa nhiều lớp (TheOne_L9): lớp k lệch DoorLayerStep * k
    static readonly Vector2 DoorLayerStep = new Vector2(221f / 9, 130f / 9);
    static readonly Vector2 WallLeftPos = new Vector2(-553.5f, -84.5f), WallRightPos = new Vector2(440.5f, -352.5f);
    static readonly Vector2 WallSize = new Vector2(605, 633), DoorSize = new Vector2(220, 526);
    static readonly Vector2 DoorMaskPos = new Vector2(-60.5f, -218), DoorMaskSize = new Vector2(417, 800);
    static readonly Vector2 DoorLeftPos = new Vector2(-98.5f, 28), DoorRightPos = new Vector2(109.5f, -28);
    static readonly Vector2 DoorSlide = new Vector2(210, -56.5f);
    static readonly Vector2 LockPlatePos = new Vector2(-72, -209), LockPlateSize = new Vector2(428, 216);
    // Icon ổ khoá theo thứ tự bước: sprite, vị trí trong lớp (đo từ prefab gốc), cỡ
    static readonly (string sprite, float x, float y, float w, float h)[] LockIcons = {
        ("l9_icon_lock", -69, -212, 40, 76),
        ("l9_icon_phone", -65, -210, 80, 100),
        ("l9_icon_pass", -65, -214, 92, 60),
        ("l9_icon_dog", -62, -212, 72, 76),
        ("l9_icon_loa", -69, -215, 84, 72),
        ("l9_icon_picture", -70, -206, 68, 104),
        ("l9_icon_dep", -70, -212, 72, 100),
        ("l9_icon_lip", -70, -211, 88, 48),
        ("l9_icon_mong", -67, -217, 108, 80),
        ("l9_icon_khoai", -66, -216, 80, 64),
    };

    [MenuItem("Tools/Level9 Door (Man 8)/1. Setup Sprite Imports")]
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

    [MenuItem("Tools/Level9 Door (Man 8)/3. Build All (Win frame + Scene)")]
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
    [MenuItem("Tools/Level9 Door (Man 8)/2b. Build Scene")]
    public static void Build()
    {
        SetupImports();
        var scene = SceneManager.GetActiveScene();
        var canvas = FindRoot(scene, "Canvas");
        if (canvas == null) { Debug.LogError(LOG + "Không thấy Canvas trong scene đang mở"); return; }
        var game = canvas.transform.Find("GAME");
        var playable = canvas.transform.Find("PLAYABLE");

        var manData = Data("man");
        var boiData = Data("boi");
        var dogData = Data("dog");
        var beeData = Data("bee");
        if (manData == null || boiData == null || dogData == null || beeData == null) return;
        var spineMat = AssetDatabase.LoadAssetAtPath<Material>(SPINE_MATERIAL);

        // ---------- xoá gameplay cũ (giữ Header, Sub, Win, Fail) ----------
        int insertIndex = 1;
        foreach (var n in OldLevels)
        {
            var t = game.Find(n);
            if (t) insertIndex = t.GetSiblingIndex();
        }
        foreach (var n in OldLevels)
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
        var level = NewRect("Level9", game, Vector2.zero, new Vector2(1080, 1380));
        level.SetSiblingIndex(Mathf.Min(insertIndex, game.childCount - 1));
        var maskImage = level.gameObject.AddComponent<Image>();
        maskImage.raycastTarget = false;
        var levelMask = level.gameObject.AddComponent<Mask>(); // PSB cao 1418: mép trên/dưới bị cắt như bản gốc
        levelMask.showMaskGraphic = false;
        var L = level.transform;

        // ---------- nền + tủ quần áo (mở ở bước 10) ----------
        Img("Bg", L, "l9_bg", 0, -1, 1080, 1420);
        var wardrobeOpen = Img("WardrobeOpen", L, "l9_bg_2", -409, 503, 140, 500);
        wardrobeOpen.SetActive(false);
        var wardrobe = Hit("TouchWardrobe", L, -409, 503, 160, 520, true);
        var potato = Item("DragPotato", L, "l9_Vector_Smart_Object", -439, 563, 150, 150, 76, 92);
        var butt = Item("DragButt", L, "l9_item_don_mong", -424, 386, 116, 136, 92, 112);
        potato.SetActive(false);
        butt.SetActive(false);

        // ---------- ba lô (mở ở bước 3, bên trong là giấy mật mã) ----------
        var bagClosed = Img("BagClosed", L, "l9_item_balo_close", 372, 289, 124, 172);
        var bagOpen = Img("BagOpen", L, "l9_item_balo_open", 376, 287, 148, 176);
        bagOpen.SetActive(false);
        var bag = Hit("TouchBag", L, 372, 289, 144, 192, true);
        var pass = Item("DragPass", L, "l9_Pass_upscayl_4x_digital-art-4x_copy_5", 393, 324, 120, 96, 80, 56);
        pass.SetActive(false);

        // ---------- cửa bảo mật 10 lớp (lớp sau vẽ trước) ----------
        int n9 = LockIcons.Length;
        var doorLayers = new GameObject[n9];
        var doorLefts = new RectTransform[n9];
        var doorRights = new RectTransform[n9];
        var locks = new GameObject[n9];
        for (int k = n9 - 1; k >= 0; k--)
        {
            var layer = NewRect("DoorLayer" + k, L, DoorLayerStep * k, new Vector2(1080, 1418));
            Img("WallLeft", layer, "tuong", WallLeftPos.x, WallLeftPos.y, WallSize.x, WallSize.y);
            var mask = NewRect("DoorMask", layer, DoorMaskPos, DoorMaskSize);
            mask.gameObject.AddComponent<RectMask2D>();
            doorLefts[k] = Img("DoorLeft", mask, "door", DoorLeftPos.x, DoorLeftPos.y, DoorSize.x, DoorSize.y).GetComponent<RectTransform>();
            doorRights[k] = Img("DoorRight", mask, "door", DoorRightPos.x, DoorRightPos.y, DoorSize.x, DoorSize.y).GetComponent<RectTransform>();
            Img("WallRight", layer, "tuong", WallRightPos.x, WallRightPos.y, WallSize.x, WallSize.y);
            var lk = NewRect("Lock", layer, Vector2.zero, new Vector2(1080, 1418));
            Img("LockPlate", lk, "l9_lock_plate", LockPlatePos.x, LockPlatePos.y, LockPlateSize.x, LockPlateSize.y);
            var ic = LockIcons[k];
            Img(ic.sprite, lk, ic.sprite, ic.x, ic.y, ic.w, ic.h);
            locks[k] = lk.gameObject;
            doorLayers[k] = layer.gameObject;
        }

        // ---------- đồ vật trong phòng ----------
        var phone = Item("DragPhone", L, "l9_item_phone", 121, 407, 116, 84, 76, 44);
        var dog = Hit("DragDog", L, 307, -480, 196, 228, true);
        SG("AnimDog", dog.transform, new Vector2(307, -480), dogData, DogOrigin, spineMat, "idle");
        var picture = Item("DragPicture", L, "l9_item_tranh", 439, 571, 196, 300, 172, 276);
        var speaker = Item("DragSpeaker", L, "l9_item_loa", 449, -204, 180, 144, 156, 120);
        var bee = Hit("DragBee", L, -385, 164, 200, 150, true);
        SG("AnimBee", bee.transform, new Vector2(-385, 164), beeData, BeeOrigin, spineMat, "idle");

        // ---------- nhân vật ----------
        var boiSG = SG("AnimMinjun", L, Vector2.zero, boiData, BoiOrigin, spineMat, "idle");
        // Seojoon + receiver chung một nhóm để tiến tới cửa cùng nhau (nhóm ở 0,0 nên toạ độ con là level-space)
        var group = NewRect("SeojoonGroup", L, Vector2.zero, new Vector2(1080, 1418));
        var manSG = SG("AnimSeojoon", group, Vector2.zero, manData, ManOrigin, spineMat, "idle");
        var beeStingSG = SG("AnimBeeSting", group, Vector2.zero, beeData, BeeStingOrigin, spineMat, "idle");
        beeStingSG.gameObject.SetActive(false);
        var recvSeojoon = Hit("ReceiverSeojoon", group, -307.5f, -310, 299, 680, false).GetComponent<RectTransform>();
        var key = Item("DragKey", L, "l9_item_key", 262, 414, 104, 80, 56, 32);
        var slipper = Item("DragSlipper", L, "l9_item_dep", 145, 214, 120, 84, 96, 60);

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
        ctrl.StrictOrder = true;
        ctrl.DefaultPickupSfx = AssetDatabase.LoadAssetAtPath<AudioClip>("Assets/01 RESOURCES/Tap_Item.wav");

        var header = game.Find("Header");
        ctrl.CurrentStepText = header.Find("Progress/Current").GetComponent<Text>();
        ctrl.MaxStepText = header.Find("Progress/Target").GetComponent<Text>();
        ctrl.Slider = header.Find("Slider").GetComponent<Slider>();
        var titleText = header.Find("Text").GetComponent<Text>();
        Undo.RecordObject(titleText, "Title");
        titleText.text = TITLE;
        titleText.resizeTextMaxSize = 42;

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

        // âm thanh từng bước (TheOne_L9_Sound gốc)
        var sLock = Clip("lock.ogg");
        var sScan = Clip("scan.ogg");
        var sZip = Clip("ZipOpen.ogg");
        var sBeep = Clip("beep-329314.ogg");
        var sDog = Clip("dog.ogg");
        var sSpeaker = Clip("loa.ogg");
        var sSlap = Clip("slap.ogg");
        var sBee = Clip("bee.ogg");
        var sKiss = Clip("kisses-90109 (mp3cut.net).ogg");
        var sCloset = Clip("closet_door_open.ogg");
        var sHit = Clip("Hit.ogg");
        var sFart = Clip("Fart.ogg");

        // Mở khoá lớp k (UnlockAfter gốc): start = lúc Seojoon bắt đầu anim; at = lúc tấm khoá mờ (tính từ start)
        DriveStep Unlock(string name, GameObject drag, int k, float start, float at, string a1, float t1, string a2, float t2, string after)
        {
            var s = new DriveStep { Name = name, Drag = drag.GetComponent<RectTransform>(), Target = recvSeojoon, LockTime = 0.5f };
            s.Anims.Add(new DriveAnim { Skeleton = manSG, Delay = start, Anim = a1, Time = t1, Then = a2, ThenTime = t2, Next = after });
            at += start;
            s.Fades.Add(new DriveFade { Target = locks[k], Delay = at, Duration = 0.3f });
            s.Moves.Add(new DriveMove { Target = doorLefts[k], Delay = at + 0.3f, To = DoorLeftPos - DoorSlide, Duration = 0.6f, Ease = DG.Tweening.Ease.InOutSine });
            s.Moves.Add(new DriveMove { Target = doorRights[k], Delay = at + 0.3f, To = DoorRightPos + DoorSlide, Duration = 0.6f, Ease = DG.Tweening.Ease.InOutSine });
            if (k + 1 < n9)
            {
                // lớp cuối giữ tường (chỉ mở cánh) để không thủng cả mảng tường
                s.Fades.Add(new DriveFade { Target = doorLayers[k], Delay = at + 0.9f, Duration = 0.4f });
                s.Toggles.Add(new DriveToggle { Target = doorLayers[k], On = false, Delay = at + 1.4f });
                float idleAt = start + t1 + (string.IsNullOrEmpty(a2) ? 0 : t2); // Seojoon về idle thì dịch ngay tới trước lớp kế
                s.Moves.Add(new DriveMove { Target = group, Delay = idleAt, To = DoorLayerStep * (k + 1), Duration = 0f });
            }
            return s;
        }
        void Sfx(DriveStep s, AudioClip c, float delay) { if (c) s.Sfx.Add(new DriveSfx { Clip = c, Delay = delay }); }

        // thứ tự = thứ tự hint gốc (hint0..hint11), mỗi bước chỉ mở khi xong bước trước
        var stKey = Unlock("DragKey", key, 0, 0, 1.0f, "action_key", 1.06f, null, 0, "idle"); Sfx(stKey, sLock, 0.3f);
        var stPhone = Unlock("DragPhone", phone, 1, 0, 1.6f, "action_phone", 1.74f, null, 0, "idle"); Sfx(stPhone, sScan, 0.2f);
        var stBag = new DriveStep { Name = "TouchBag", IsTap = true, Drag = bag.GetComponent<RectTransform>(), LockTime = 0.25f };
        stBag.Toggles.Add(new DriveToggle { Target = bagClosed, On = false });
        stBag.Toggles.Add(new DriveToggle { Target = bagOpen, On = true });
        stBag.Toggles.Add(new DriveToggle { Target = pass, On = true });
        stBag.Toggles.Add(new DriveToggle { Target = bag, On = false, Delay = 0.3f });
        Sfx(stBag, sZip, 0);
        var stPass = Unlock("DragPass", pass, 2, 0, 1.0f, "action_code", 1.06f, null, 0, "idle"); Sfx(stPass, sBeep, 0.2f);
        var stDog = Unlock("DragDog", dog, 3, 0, 1.1f, "action_dog", 1.13f, null, 0, "idle"); Sfx(stDog, sDog, 0);
        var stSpeaker = Unlock("DragSpeaker", speaker, 4, 0, 1.3f, "action_speaker", 1.34f, null, 0, "idle"); Sfx(stSpeaker, sSpeaker, 0.1f);
        var stPicture = Unlock("DragPicture", picture, 5, 0, 1.3f, "action_picture", 1.34f, null, 0, "idle"); Sfx(stPicture, sScan, 0.3f);
        var stSlipper = Unlock("DragSlipper", slipper, 6, 0, 1.0f, "action_slippers", 1.06f, null, 0, "idle"); Sfx(stSlipper, sSlap, 0.25f); Sfx(stSlipper, sSlap, 0.8f);
        // Ong bay tới môi Seojoon chích 3 lần rồi biến mất, sau đó Seojoon mới hôn cửa
        var stBee = Unlock("DragBee", bee, 7, BeeStingTime, 2.0f, "action_bee1", 1.06f, "action_bee2", 1.06f, "idle");
        stBee.Toggles.Add(new DriveToggle { Target = beeStingSG.gameObject, On = true });
        stBee.Anims.Add(new DriveAnim { Skeleton = beeStingSG, Delay = 0.05f, Anim = "action", Time = BeeStingTime, Next = "idle" });
        stBee.Toggles.Add(new DriveToggle { Target = beeStingSG.gameObject, On = false, Delay = BeeStingTime });
        stBee.LockTime = BeeStingTime;
        Sfx(stBee, sBee, 0); Sfx(stBee, sBee, 1.6f); Sfx(stBee, sKiss, 3.4f);
        var stWardrobe = new DriveStep { Name = "TouchWardrobe", IsTap = true, Drag = wardrobe.GetComponent<RectTransform>(), LockTime = 0.25f };
        foreach (var go in new[] { wardrobeOpen, butt, potato }) stWardrobe.Toggles.Add(new DriveToggle { Target = go, On = true });
        stWardrobe.Toggles.Add(new DriveToggle { Target = wardrobe, On = false, Delay = 0.3f });
        Sfx(stWardrobe, sCloset, 0);
        var stButt = Unlock("DragButt", butt, 8, 0, 1.7f, "action_butt", 1.73f, null, 0, "idle"); Sfx(stButt, sHit, 0.8f);
        var stPotato = Unlock("DragPotato", potato, 9, 0, 1.7f, "action_sweet potato", 1.73f, null, 0, "idle_win"); Sfx(stPotato, sFart, 0.3f);
        stPotato.LockTime = -1f;
        stPotato.Anims.Add(new DriveAnim { Skeleton = boiSG, Delay = 1.8f, Anim = "win" }); // win action gốc: Minjun vui sau 1.8s

        ctrl.Steps = new List<DriveStep> { stKey, stPhone, stBag, stPass, stDog, stSpeaker, stPicture, stSlipper, stBee, stWardrobe, stButt, stPotato };
        ctrl.TutorialStepIndex = 0;   // tutorial: kéo chìa khoá cho Seojoon
        ctrl.WinDelay = 3.5f;         // gốc 4.5s rồi cutscene cuối; để kịp xem cửa cuối mở + Minjun vui
        ctrl.ComicBlockTime = 2.5f;   // comic kết chỉ có 1 khung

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
        Debug.Log(LOG + "Dựng xong Level9 / Màn 8 (" + ctrl.Steps.Count + " move) và đã lưu scene " + scene.path);
    }

    public static readonly string[] OldLevels = { "Spine", "Level6", "Level2", "Level8", "Level9" };

    // ===================================================================== WIN FRAME
    // CutScene_Story1_L9_End: 1 khung Background (996x724, local 1,21 — bỏ offset Chap_1 +164 như các bản trước), không có chat.
    [MenuItem("Tools/Level9 Door (Man 8)/2a. Build Win Frame")]
    public static bool BuildEndFrames()
    {
        SetupImports();
        var root = PrefabUtility.LoadPrefabContents(WIN_PREFAB);
        try
        {
            var comic = root.transform.Find("Comic");
            if (comic == null) { Debug.LogError(LOG + "Win.prefab không có Comic"); return false; }
            int insert = ClearComic(comic);

            var block = PlainRect("Block_1", comic, Vector2.zero, Vector2.zero);
            block.SetSiblingIndex(insert);
            var bg = PlainRect("Background_1", block, new Vector2(1, 21), new Vector2(996, 724)).gameObject.AddComponent<Image>();
            bg.sprite = AssetDatabase.LoadAssetAtPath<Sprite>(RESULTS + "Chap_2_Block_1_Background.png");
            bg.raycastTarget = false;

            var icon = root.transform.Find("VictoryOverlay/Win/Frame/Icon");
            if (icon) icon.GetComponent<Image>().sprite = AssetDatabase.LoadAssetAtPath<Sprite>(RESULTS + "level9_win_616_304.png");
            else Debug.LogWarning(LOG + "Không thấy VictoryOverlay/Win/Frame/Icon trong Win.prefab");

            PrefabUtility.SaveAsPrefabAsset(root, WIN_PREFAB);
        }
        finally { PrefabUtility.UnloadPrefabContents(root); }
        Debug.Log(LOG + "Đã cập nhật Win.prefab (comic Level 9 + level9_win)");
        return true;
    }

    /// Xoá khung comic của level trước (Block_*, EndScene), giữ lại 1 chữ mẫu txtChat ẩn ngay dưới Comic
    /// (builder Level 2 cần mẫu này để dựng chat). Trả về vị trí sibling để chèn khung mới.
    public static int ClearComic(Transform comic)
    {
        if (comic.Find("txtChat") == null)
        {
            foreach (var t in comic.GetComponentsInChildren<Text>(true))
            {
                if (t.name != "txtChat") continue;
                var tpl = Object.Instantiate(t.gameObject, comic, false);
                tpl.name = "txtChat";
                tpl.SetActive(false);
                break;
            }
        }
        int insert = comic.childCount;
        for (int i = comic.childCount - 1; i >= 0; i--)
        {
            var c = comic.GetChild(i);
            if (!c.name.StartsWith("Block_") && c.name != "EndScene") continue;
            insert = Mathf.Min(insert, i);
            Object.DestroyImmediate(c.gameObject);
        }
        return Mathf.Min(insert, comic.childCount);
    }

    // ================= helpers =================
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
        Undo.RegisterCreatedObjectUndo(rt.gameObject, "Level9");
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
    static SkeletonGraphic SG(string name, Transform parent, Vector2 parentPos, SkeletonDataAsset data, Vector2 origin, Material mat, string anim)
    {
        var sg = SkeletonGraphic.NewSkeletonGraphicGameObject(data, parent, mat);
        sg.gameObject.name = name;
        sg.gameObject.layer = LayerMask.NameToLayer("UI");
        Undo.RegisterCreatedObjectUndo(sg.gameObject, "Level9");
        var rt = sg.rectTransform;
        rt.anchorMin = rt.anchorMax = new Vector2(0.5f, 0.5f);
        rt.sizeDelta = new Vector2(1080, 1380);
        rt.pivot = new Vector2((origin.x + 540f) / 1080f, (origin.y + 690f) / 1380f);
        rt.anchoredPosition = origin - parentPos;
        sg.raycastTarget = false;
        sg.startingAnimation = anim;
        sg.startingLoop = true;
        sg.Initialize(true);
        return sg;
    }
}
