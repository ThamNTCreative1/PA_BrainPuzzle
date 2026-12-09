// Dựng gameplay "Help the driver stay awake" (logic Level 8 - Still You / The One, project BrainyV5 TheOne_L8) vào SampleScene,
// và thay frame Win: Level 8 gốc không có comic kết mà bật cảnh kết bãi biển (l8end_Layer_10 + Spine "end" tim) rồi popup
// ảnh level8_win -> Win/Comic chỉ còn EndScene (không Block_), VictoryOverlay icon = level8_win. Fail (hết giờ) dùng chung.
// Giữ nguyên UI Header (Level/Title/Progress/Clock) và Footer (Hint/Logo/Next), xoá gameplay level cũ (Level2/Level6...).
// Vị trí lấy từ prefab Story1/Level8 gốc (khung 1080x1380, gốc ở tâm; đồ trên xe bám xương "car" như bản gốc).
// Chạy: Tools/Level8 Drive/3. Build All (asset ở Assets/01 RESOURCES/Level_008, Spine phải import xong trước).
using System.Collections.Generic;
using System.IO;
using Spine.Unity;
using UnityEditor;
using UnityEditor.SceneManagement;
using UnityEngine;
using UnityEngine.SceneManagement;
using UnityEngine.UI;

public static class Level8DriveBuilder
{
    const string ROOT = "Assets/01 RESOURCES/Level_008/";
    const string SPINES = ROOT + "Spines/";
    const string IMAGES = ROOT + "Images/";
    const string SOUNDS = ROOT + "Sounds/";
    const string RESULTS = ROOT + "Results/";
    const string WIN_PREFAB = "Assets/01 RESOURCES/Win.prefab";
    // Spine texture STRAIGHT alpha (png đã bỏ premultiply, atlas pma:false) + material SkeletonGraphic _StraightAlphaInput=1 (xem Level2).
    const string SPINE_MATERIAL = SPINES + "SkeletonGraphicStraight.mat";
    const string TITLE = "Help the driver stay awake";
    const string LOG = "[Level8DriveBuilder] ";

    // Gốc skeleton (level-space) đo từ prefab Level8 gốc: car_back/car_front lệch phải 4px, cột điện + tim ở giữa cạnh dưới
    static readonly Vector2 CarOrigin = new Vector2(4, -690);
    static readonly Vector2 BottomCenter = new Vector2(0, -690);

    [MenuItem("Tools/Level8 Drive/1. Setup Sprite Imports")]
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

    [MenuItem("Tools/Level8 Drive/3. Build All (Win frame + Scene)")]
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
    [MenuItem("Tools/Level8 Drive/2b. Build Scene")]
    public static void Build()
    {
        SetupImports();
        var scene = SceneManager.GetActiveScene();
        var canvas = FindRoot(scene, "Canvas");
        if (canvas == null) { Debug.LogError(LOG + "Không thấy Canvas trong scene đang mở"); return; }
        var game = canvas.transform.Find("GAME");
        var playable = canvas.transform.Find("PLAYABLE");

        var roadData = Data("cotdien");
        var carBackData = Data("car_back");
        var carData = Data("car_front");
        if (roadData == null || carBackData == null || carData == null) return;
        var spineMat = AssetDatabase.LoadAssetAtPath<Material>(SPINE_MATERIAL);

        // ---------- xoá gameplay cũ (giữ Header, Sub, Win, Fail) ----------
        int insertIndex = 1;
        foreach (var n in Level9DoorBuilder.OldLevels)
        {
            var t = game.Find(n);
            if (t) insertIndex = t.GetSiblingIndex();
        }
        foreach (var n in new List<string>(Level9DoorBuilder.OldLevels) { "Icon", "Tut1", "Tut2", "OKhoa", "InputScene" })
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
        var level = NewRect("Level8", game, Vector2.zero, new Vector2(1080, 1380));
        level.SetSiblingIndex(Mathf.Min(insertIndex, game.childCount - 1));
        var maskImage = level.gameObject.AddComponent<Image>();
        maskImage.raycastTarget = false;
        var levelMask = level.gameObject.AddComponent<Mask>(); // cắt ngoài khung 1080x1380 trên Luna
        levelMask.showMaskGraphic = false;
        var L = level.transform;

        // ---------- đường chạy (cột điện), thân xe + ba lô ghế sau, người + táp lô (thứ tự vẽ như prefab gốc) ----------
        SG("AnimRoad", L, roadData, BottomCenter, spineMat, "idle");
        var carBackSG = SG("AnimCarBack", L, carBackData, CarOrigin, spineMat, "idle");
        var backFollow = CarFollower(carBackSG, "CarBackItems");
        var bagClosed = Img("BagClosed", L, "l8_bag1", -48, 116.7f, 288, 188);
        var bagOpenBack = Img("BagOpenBack", L, "l8_bag2_1", -68, 130.7f, 292, 156);
        var bookInBag = Img("BookInBag", L, "l8_book", -73, 166.7f, 112, 124);       // sách giữa 2 lớp túi -> bị miệng túi che
        var massagerInBag = Img("MassagerInBag", L, "l8_massager", -34, 149.7f, 132, 132);
        var bagOpenFront = Img("BagOpenFront", L, "l8_bag2_2", -67, 101.7f, 324, 152);
        var hoodOpen = Img("HoodOpen", L, "l8_car_2", 0, -338.3f, 1080, 448);        // nắp mở (hiện khi bắt đầu kéo nắp)
        foreach (var go in new[] { bagOpenBack, bookInBag, massagerInBag, bagOpenFront, hoodOpen }) go.SetActive(false);
        foreach (var go in new[] { bagClosed, bagOpenBack, bookInBag, massagerInBag, bagOpenFront, hoodOpen }) go.transform.SetParent(backFollow, true);

        var carSG = SG("AnimCar", L, carData, CarOrigin, spineMat, "idle");
        var frontFollow = CarFollower(carSG, "CarItems");

        // ---------- hiệu ứng tim (đeo chung tai nghe) ----------
        var hearts = NewRect("EffectHearts", L, new Vector2(0, 250), new Vector2(100, 100)).gameObject;
        var burst = hearts.AddComponent<HeartBurst>();
        burst.Heart = AssetDatabase.LoadAssetAtPath<Sprite>(IMAGES + "l8_fx_heart.png");
        hearts.SetActive(false);

        // ---------- receiver (không nhận raycast) ----------
        var recvSeojoon = Hit("ReceiverSeojoon", L, 270, 116, 456, 516, false).GetComponent<RectTransform>();
        var recvMinjun = Hit("ReceiverMinjun", L, -256, 126, 396, 468, false).GetComponent<RectTransform>();
        // Kéo nắp lên: thả ở bất kỳ đâu phía trên mép nắp (y > -60) đều được
        var recvHood = Hit("ReceiverHood", L, 0, 315, 1080, 750, false).GetComponent<RectTransform>();

        // ---------- vùng chạm + đồ kéo (sau cùng để nằm trên), bám xương "car" của car_front ----------
        var hood = Hit("DragHood", L, 0, -338.3f, 1080, 448, true);
        var hoodImg = Img("Image", hood.transform, "l8_hood", 0, 0, 1080, 448); // ảnh nắp đóng chỉ hiện khi kéo (đứng yên là thân xe Spine)
        hoodImg.SetActive(false);
        var bag = Hit("TouchBag", L, -48, 116.7f, 308, 208, true);
        var bagAgain = Hit("TouchBagAgain", L, -48, 116.7f, 308, 208, true);
        bagAgain.SetActive(false);
        var drink = Item("DragEnergyDrink", L, "l8_energy_drink", -53, -14.3f, 150, 150, 56, 92, true);
        var chips = Item("DragChips", L, "l8_Layer_6", -468, -27.3f, 180, 188, 156, 164, true);
        var book = Item("DragBook", L, "l8_book", -73, 166.7f, 136, 148, 112, 124, false);         // ảnh đầy đủ chỉ hiện khi kéo
        var massager = Item("DragMassager", L, "l8_massager", -34, 149.7f, 156, 156, 132, 132, false);
        var earphone = Item("DragEarphone", L, "l8_earphone1", 208, -81.3f, 204, 136, 180, 112, true);
        var mic = Item("DragMic", L, "l8_mic", -86, 295.7f, 160, 120, 104, 40, true);
        book.SetActive(false);
        massager.SetActive(false);
        foreach (var go in new[] { hood, bag, bagAgain, drink, chips, book, massager, earphone, mic }) go.transform.SetParent(frontFollow, true);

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

        // âm thanh từng bước (TheOne_L8_Sound gốc)
        var sDrink = Clip("water_drink.ogg");
        var sHood = Clip("opendoor-openbox.ogg");
        var sScream = Clip("scream-man.ogg");
        var sSnack = Clip("snack (mp3cut.net).ogg");
        var sZip = Clip("ZipOpen.ogg");
        var sLaugh = Clip("mixkit-small-cartoon-character-laughing-739.ogg");
        var sMassage = Clip("spinopel-massage-gun-393314 (mp3cut.net).ogg");
        var sLove = Clip("Am_thanh_love_tinh_yeu-www_tiengdong_com (mp3cut.net).ogg");
        var sSing = Clip("mic.ogg");

        // phản ứng: anim Spine (lặp) trong seconds rồi về after (idle = mệt mỏi); car_back chạy cùng anim để thân xe rung đồng bộ
        void React(DriveStep s, string anim, float seconds, string after = "idle")
        {
            s.Anims.Add(new DriveAnim { Skeleton = carSG, Anim = anim, Time = seconds, Next = after });
            s.Anims.Add(new DriveAnim { Skeleton = carBackSG, Anim = anim, Time = seconds, Next = after });
        }

        // thứ tự = thứ tự hint của level gốc (hint0..hint8); LockTime = thời lượng diễn (LockTimes gốc)
        var stDrink = DragTo("DragEnergyDrink", drink, recvSeojoon, 2.53f, sDrink, 0.3f);
        React(stDrink, "water", 2.53f);

        var stHood = DragTo("DragHood", hood, recvHood, 3f, sHood, 0f);
        stHood.Sfx.Add(new DriveSfx { Clip = sScream, Delay = 1.1f });              // chuột chạy ra, 2 người giật mình
        stHood.ShowWhileDragging.Add(hoodImg);
        stHood.ShowWhileDragging.Add(hoodOpen);
        stHood.SkinParts.Add(new DriveSkinPart { Skeleton = carSG, Part = "muixe", Wear = true });
        stHood.Toggles.Add(new DriveToggle { Target = hoodOpen, On = false, Delay = 0.1f });
        React(stHood, "mouse", 3f);
        stHood.SkinParts.Add(new DriveSkinPart { Skeleton = carSG, Part = "muixe", Wear = false, Delay = 3f }); // chuột chạy xong -> nắp đóng lại

        var stChips = DragTo("DragChips", chips, recvSeojoon, 3f, sSnack, 0.5f);
        React(stChips, "bimbim", 3f);

        var stBag = Tap("TouchBag", bag, 0.25f, sZip);
        stBag.Toggles.Add(new DriveToggle { Target = bagClosed, On = false });
        foreach (var go in new[] { bagOpenBack, bagOpenFront, bookInBag, book }) stBag.Toggles.Add(new DriveToggle { Target = go, On = true });
        stBag.Toggles.Add(new DriveToggle { Target = bagAgain, On = true, Delay = 0.3f });
        stBag.Toggles.Add(new DriveToggle { Target = bag, On = false, Delay = 0.3f });

        var stBook = DragTo("DragBook", book, recvMinjun, 4.34f, sLaugh, 0.2f);   // kể truyện cười
        stBook.ShowWhileDragging.Add(book.transform.Find("Image").gameObject);
        stBook.HideWhileDragging.Add(bookInBag);
        React(stBook, "book", 4.34f);

        var stBagAgain = Tap("TouchBagAgain", bagAgain, 0.25f, sZip);
        stBagAgain.Toggles.Add(new DriveToggle { Target = massagerInBag, On = true });
        stBagAgain.Toggles.Add(new DriveToggle { Target = massager, On = true });
        stBagAgain.Toggles.Add(new DriveToggle { Target = bagAgain, On = false, Delay = 0.3f });

        var stMassager = DragTo("DragMassager", massager, recvSeojoon, 2.67f, sMassage, 0f);
        stMassager.ShowWhileDragging.Add(massager.transform.Find("Image").gameObject);
        stMassager.HideWhileDragging.Add(massagerInBag);
        React(stMassager, "matxa", 2.67f);

        var stEarphone = DragTo("DragEarphone", earphone, recvSeojoon, 2.67f, sLove, 0.2f); // đeo chung tai nghe, tim bay
        stEarphone.SkinParts.Add(new DriveSkinPart { Skeleton = carSG, Part = "headphone", Wear = true });
        React(stEarphone, "headphone", 2.67f);
        stEarphone.SkinParts.Add(new DriveSkinPart { Skeleton = carSG, Part = "headphone", Wear = false, Delay = 2.67f });
        stEarphone.Toggles.Add(new DriveToggle { Target = hearts, On = true });
        stEarphone.Toggles.Add(new DriveToggle { Target = hearts, On = false, Delay = 3f });

        var stMic = DragTo("DragMic", mic, recvMinjun, -1f, sSing, 0f);           // bước cuối: hát rồi vui vẻ
        React(stMic, "music", 4f, "happy");

        ctrl.Steps = new List<DriveStep> { stDrink, stHood, stChips, stBag, stBook, stBagAgain, stMassager, stEarphone, stMic };
        ctrl.TutorialStepIndex = 0;   // tutorial: kéo chai tăng lực cho người lái
        ctrl.WinDelay = 3f;           // gốc: cảnh kết bật sau 3s
        ctrl.WinNoComicTime = 3f;     // gốc: popup thắng ở 6s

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
        Debug.Log(LOG + "Dựng xong Level8 (" + ctrl.Steps.Count + " move) và đã lưu scene " + scene.path);
    }

    // ===================================================================== WIN FRAME
    // Level 8 gốc: winActions = Enable(3s, EndScene) với EndScene = Beach (l8end_Layer_10) + AnimCouple (Spine end, "animation"),
    // popup thắng ở 6s. Ở đây: Win/Comic = EndScene (xoá Block_ của level trước), VictoryOverlay icon = level8_win.
    [MenuItem("Tools/Level8 Drive/2a. Build Win Frame")]
    public static bool BuildEndFrames()
    {
        SetupImports();
        var endData = Data("end");
        if (endData == null) return false;
        var spineMat = AssetDatabase.LoadAssetAtPath<Material>(SPINE_MATERIAL);

        var root = PrefabUtility.LoadPrefabContents(WIN_PREFAB);
        try
        {
            var comic = root.transform.Find("Comic");
            if (comic == null) { Debug.LogError(LOG + "Win.prefab không có Comic"); return false; }

            int insert = Level9DoorBuilder.ClearComic(comic); // giữ chữ mẫu txtChat cho builder Level 2

            var end = PlainRect("EndScene", comic, Vector2.zero, new Vector2(1080, 1380));
            end.SetSiblingIndex(insert);
            var beach = PlainRect("Beach", end, Vector2.zero, new Vector2(1080, 1380)).gameObject.AddComponent<Image>();
            beach.sprite = AssetDatabase.LoadAssetAtPath<Sprite>(IMAGES + "l8end_Layer_10.png");
            beach.raycastTarget = false;
            var couple = SkeletonGraphic.NewSkeletonGraphicGameObject(endData, end, spineMat);
            couple.gameObject.name = "AnimCouple";
            couple.gameObject.layer = LayerMask.NameToLayer("UI");
            PlaceSG(couple, BottomCenter, null, "animation");

            var icon = root.transform.Find("VictoryOverlay/Win/Frame/Icon");
            if (icon) icon.GetComponent<Image>().sprite = AssetDatabase.LoadAssetAtPath<Sprite>(RESULTS + "level8_win_616_304.png");
            else Debug.LogWarning(LOG + "Không thấy VictoryOverlay/Win/Frame/Icon trong Win.prefab");

            PrefabUtility.SaveAsPrefabAsset(root, WIN_PREFAB);
        }
        finally { PrefabUtility.UnloadPrefabContents(root); }

        Debug.Log(LOG + "Đã cập nhật Win.prefab (cảnh kết bãi biển Level 8 + level8_win)");
        return true;
    }

    // ================= helpers =================
    static DriveStep Tap(string name, GameObject area, float lockTime, AudioClip sfx)
    {
        var s = new DriveStep { Name = name, IsTap = true, Drag = area.GetComponent<RectTransform>(), LockTime = lockTime };
        if (sfx) s.Sfx.Add(new DriveSfx { Clip = sfx });
        return s;
    }

    static DriveStep DragTo(string name, GameObject drag, RectTransform target, float lockTime, AudioClip sfx, float sfxDelay)
    {
        var s = new DriveStep { Name = name, Drag = drag.GetComponent<RectTransform>(), Target = target, LockTime = lockTime };
        if (sfx) s.Sfx.Add(new DriveSfx { Clip = sfx, Delay = sfxDelay });
        return s;
    }

    static GameObject Item(string name, Transform parent, string sprite, float x, float y, float w, float h, float iw, float ih, bool showImage)
    {
        var hit = Hit(name, parent, x, y, w, h, true);
        Img("Image", hit.transform, sprite, 0, 0, iw, ih).SetActive(showImage);
        return hit;
    }

    /// Khung rỗng bám xương "car" (BoneFollowerGraphic, chỉ vị trí), con của SkeletonGraphic -> vẽ ngay trên skeleton đó.
    /// Đo ở pose idle frame 0; đồ đặt vào bằng SetParent(…, true) để giữ đúng vị trí gốc (như TheOne_L8.CarFollower).
    static Transform CarFollower(SkeletonGraphic sg, string name)
    {
        var rt = NewRect(name, sg.transform, Vector2.zero, new Vector2(100, 100));
        var bf = rt.gameObject.AddComponent<BoneFollowerGraphic>();
        bf.skeletonGraphic = sg; bf.boneName = "car";
        bf.followBoneRotation = false; bf.followSkeletonFlip = false; bf.followLocalScale = false; bf.followZPosition = true;
        sg.AnimationState.SetAnimation(0, "idle", true);
        sg.Update(0);
        sg.Skeleton.UpdateWorldTransform(Spine.Skeleton.Physics.Update);
        sg.UpdateMesh(); // MeshScale chỉ đúng sau khi build mesh
        bf.Initialize();
        bf.LateUpdate();
        return rt;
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
        Undo.RegisterCreatedObjectUndo(rt.gameObject, "Level8");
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

    static SkeletonGraphic SG(string name, Transform parent, SkeletonDataAsset data, Vector2 origin, Material mat, string anim)
    {
        var sg = SkeletonGraphic.NewSkeletonGraphicGameObject(data, parent, mat);
        sg.gameObject.name = name;
        sg.gameObject.layer = LayerMask.NameToLayer("UI");
        Undo.RegisterCreatedObjectUndo(sg.gameObject, "Level8");
        PlaceSG(sg, origin, null, anim);
        return sg;
    }

    // Rect phủ cả khung 1080x1380, pivot đặt đúng gốc skeleton (origin theo level-space)
    static void PlaceSG(SkeletonGraphic sg, Vector2 origin, string skin, string anim)
    {
        var rt = sg.rectTransform;
        rt.anchorMin = rt.anchorMax = new Vector2(0.5f, 0.5f);
        rt.sizeDelta = new Vector2(1080, 1380);
        rt.pivot = new Vector2((origin.x + 540f) / 1080f, (origin.y + 690f) / 1380f);
        rt.anchoredPosition = origin;
        sg.raycastTarget = false;
        if (!string.IsNullOrEmpty(skin)) sg.initialSkinName = skin;
        sg.startingAnimation = anim;
        sg.startingLoop = true;
        sg.Initialize(true);
    }
}
