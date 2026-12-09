// Dựng gameplay "Help Him Impress His Crush" (logic Level 6 - Still You / The One, project BrainyV5) vào SampleScene.
// Giữ nguyên UI Header (Level/Title/Progress/Clock) và Footer (Hint/Logo/Next), xoá gameplay Level 27 cũ.
// Vị trí lấy từ prefab Story1/Level6 gốc (khung 1080x1380, gốc ở tâm).
// Chạy: Tools/Level6 Crush/Build Scene (asset nằm ở Assets/01 RESOURCES/Level_006, Spine phải import xong trước).
using System.Collections.Generic;
using System.IO;
using Spine.Unity;
using UnityEditor;
using UnityEditor.Events;
using UnityEditor.SceneManagement;
using UnityEngine;
using UnityEngine.SceneManagement;
using UnityEngine.UI;

public static class Level6CrushBuilder
{
    const string ROOT = "Assets/01 RESOURCES/Level_006/";
    const string SPINES = ROOT + "Spines/";
    const string IMAGES = ROOT + "Images/";
    const string SOUNDS = ROOT + "Sounds/";
    const string SPINE_MATERIAL_GUID = "783c515498982dd44ad46f4d3ff92142"; // SkeletonGraphicDefault đang dùng ở Level 27
    const string TITLE = "Help Him Impress His Crush";

    static readonly Vector2 Origin = new Vector2(-127, -731);
    static readonly Vector2 TeacherOrigin = new Vector2(-186, -790);

    [MenuItem("Tools/Level6 Crush/1. Setup Sprite Imports")]
    public static void SetupImports()
    {
        foreach (var path in Directory.GetFiles(IMAGES, "*.png"))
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
        Debug.Log("[Level6CrushBuilder] Sprite import xong");
    }

    [MenuItem("Tools/Level6 Crush/2. Build Scene")]
    public static void Build()
    {
        SetupImports();
        var scene = SceneManager.GetActiveScene();
        var canvas = FindRoot(scene, "Canvas");
        if (canvas == null) { Debug.LogError("[Level6CrushBuilder] Không thấy Canvas trong scene đang mở"); return; }
        var game = canvas.transform.Find("GAME");
        var playable = canvas.transform.Find("PLAYABLE");

        var data = new Dictionary<string, SkeletonDataAsset>();
        foreach (var n in new[] { "minjun", "lee", "girl", "cogiao", "1boi", "bird", "curtain" })
        {
            var d = AssetDatabase.LoadAssetAtPath<SkeletonDataAsset>(SPINES + n + "_SkeletonData.asset");
            if (d == null) { Debug.LogError("[Level6CrushBuilder] Thiếu " + SPINES + n + "_SkeletonData.asset — chờ Unity import Spine xong rồi chạy lại"); return; }
            data[n] = d;
        }
        var spineMat = AssetDatabase.LoadAssetAtPath<Material>(AssetDatabase.GUIDToAssetPath(SPINE_MATERIAL_GUID));

        // ---------- xoá gameplay Level 27 (giữ Header, Sub, Win, Fail) ----------
        int insertIndex = 1;
        var oldSpine = game.Find("Spine");
        if (oldSpine) insertIndex = oldSpine.GetSiblingIndex();
        var oldLevel = game.Find("Level6");
        if (oldLevel) insertIndex = oldLevel.GetSiblingIndex();
        foreach (var n in new[] { "Level6", "Spine", "Icon", "Tut1", "Tut2", "OKhoa", "InputScene" })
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
        var level = NewRect("Level6", game, Vector2.zero, new Vector2(1080, 1380));
        level.SetSiblingIndex(insertIndex);
        var maskImage = level.gameObject.AddComponent<Image>();
        maskImage.raycastTarget = false;
        var levelMask = level.gameObject.AddComponent<Mask>(); // cắt ngoài khung BG 1080x1380 trên Luna
        levelMask.showMaskGraphic = false;
        var L = level.transform;

        // nền
        Img("BG", L, "l6_BG__Layer_10", 0, 0, 1080, 1380);
        Img("Layer 13", L, "l6_BG__Layer_13", -273, 352, 548, 676);
        Img("Shape 4", L, "l6_BG__Shape_4", -2, 485, 4, 416);
        Img("Shape 5", L, "l6_BG__Shape_5", -365, 405, 356, 452);
        Img("Layer 2", L, "l6_BG__Layer_2", 352, 411, 444, 560);

        // nhân vật + đồ vật (thứ tự vẽ như prefab gốc)
        var birdSG = SG("AnimBird", L, data["bird"], Origin, spineMat);
        var curtainSG = SG("AnimCurtain", L, data["curtain"], Origin, spineMat);
        var teacherSG = SG("AnimTeacher", L, data["cogiao"], TeacherOrigin, spineMat);
        Img("Lectern", L, "l6_lectern", -300, 52, 336, 372);
        var minjunSG = SG("AnimMinjun", L, data["minjun"], Origin, spineMat);
        var walletClosed = Img("WalletClosed", L, "l6_wallet_1", 36, 20, 72, 52);
        var walletOpen = Img("WalletOpen", L, "l6_wallet_2", 23, 29, 116, 80);
        walletOpen.SetActive(false);
        var leeSG = SG("AnimLee", L, data["lee"], Origin, spineMat);
        var girlSG = SG("AnimGirl", L, data["girl"], Origin, spineMat);
        var boySG = SG("AnimSleepyBoy", L, data["1boi"], Origin, spineMat);
        Img("Backpack", L, "l6_Layer_18", 298, -368, 140, 180);

        // vùng thả
        var recvMinjun = Hit("ReceiverMinjun", L, 175, 17, 248, 332, false).GetComponent<RectTransform>();
        var recvLee = Hit("ReceiverLee", L, -219, -151, 256, 392, false).GetComponent<RectTransform>();

        // vùng chạm/kéo (sau cùng để nằm trên)
        var touchWallet = Hit("TouchWallet", L, 36, 20, 150, 150, true);
        var dCurtain = Hit("DragCurtain", L, 140, 446, 172, 496, true);
        var curtainImg = Img("Image", dCurtain.transform, "l6_Layer_16", 0, 0, 172, 496);
        var dBow = Hit("DragBow", L, 133, -366, 150, 200, true);
        var bowImg = Img("Image", dBow.transform, "l6_bow_clip", 0, 0, 112, 136);
        var dRabbit = Hit("DragRabbit", L, 329, -422, 150, 150, true);
        Img("Image", dRabbit.transform, "l6_stuffed_rabbit", 0, 0, 64, 84);
        var dMic = Hit("DragMic", L, -218, 384, 150, 120, true);
        var micImg = Img("Image", dMic.transform, "l6_mic", 0, 0, 59, 67);
        var dPaint = Hit("DragPaintBox", L, -412, -136, 150, 150, true);
        var paintImg = Img("Image", dPaint.transform, "l6_paint_box", 0, 0, 112, 84);
        var dBird = Hit("DragBird", L, 439, 553, 150, 150, true);
        var birdImg = Img("Image", dBird.transform, "l6_Layer_17", 0, 0, 76, 68);
        var dPhoto = Hit("DragPhoto", L, 24, 42, 150, 150, true);
        Img("Image", dPhoto.transform, "l6_image", 0, 0, 84, 60);
        dPhoto.SetActive(false);
        foreach (var g in new[] { curtainImg, bowImg, micImg, paintImg, birdImg }) g.SetActive(false);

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
        var ctrl = level.gameObject.AddComponent<CrushGameController>();
        ctrl.LevelRoot = level;
        ctrl.DragLayer = level;
        ctrl.Minjun = minjunSG;
        ctrl.Lee = leeSG;
        ctrl.SleepyBoy = boySG;
        ctrl.DefaultPickupSfx = AssetDatabase.LoadAssetAtPath<AudioClip>("Assets/01 RESOURCES/Tap_Item.wav");

        var header = game.Find("Header");
        ctrl.CurrentStepText = header.Find("Progress/Current").GetComponent<Text>();
        ctrl.MaxStepText = header.Find("Progress/Target").GetComponent<Text>();
        ctrl.Slider = header.Find("Slider").GetComponent<Slider>();
        header.Find("Text").GetComponent<Text>().text = TITLE;
        EditorUtility.SetDirty(header.Find("Text").GetComponent<Text>());

        var win = playable.Find("Win") ?? game.Find("Win");
        var fail = playable.Find("Fail") ?? game.Find("Fail");
        ctrl.WinFrame = win ? win.gameObject : null;
        ctrl.FailFrame = fail ? fail.gameObject : null;
        SetOutro(win, Clip("sound_win.ogg"));
        SetOutro(fail, Clip("sound_lose.ogg"));

        var footer = playable.Find("Footer");
        var hintBtn = footer.Find("Hint").GetComponent<Button>();
        ctrl.HintButton = hintBtn;
        ctrl.HintCountText = footer.Find("Hint/0/0").GetComponent<Text>();
        ctrl.HintCountText.text = "1";
        EditorUtility.SetDirty(ctrl.HintCountText);
        ctrl.HintCount = 1;
        ctrl.Hand = hand;

        // âm thanh
        var cloth = Clip("clothes-rustle-6817.ogg");
        var magic = Clip("magic-fairy.ogg");
        var gasp = Clip("girl-gasp.ogg");
        var kiss = Clip("cartoon-kiss.ogg");
        var bruh = Clip("Bruh.ogg");
        var pop = Clip("Bubble Pop.ogg");
        var angry = Clip("girl_angry.ogg");
        var sing = Clip("mic.ogg");
        var spray = Clip("Spray Sound effect.ogg");
        var chirp = Clip("bird.ogg");
        var zip = Clip("ZipOpen.ogg");
        var wow = Clip("anime-wow-sound-effect.ogg");
        var hehe = Clip("HeheBoi.wav");
        var laugh = Clip("mixkit-small-cartoon-character-laughing-739.ogg");

        var curtainItem = Charm("Curtain", dCurtain, curtainImg, recvMinjun, "action_khanvoan", 2f, Sfx(magic, 0), Sfx(hehe, 0.6f));
        curtainItem.HideWhileDrag = curtainSG.gameObject;
        curtainItem.PickupSfx.Add(Sfx(cloth, 0));

        var bowItem = Charm("Bow", dBow, bowImg, recvMinjun, "action_no", 2f, Sfx(kiss, 0), Sfx(laugh, 0.6f));
        bowItem.PickupSkeleton = girlSG; bowItem.PickupAnim = "win"; bowItem.RestoreAnim = "idle"; // girl win = không nơ
        bowItem.PickupSfx.Add(Sfx(gasp, 0.1f));

        var rabbitItem = Charm("Rabbit", dRabbit, null, recvMinjun, "action_taitho", 2f, Sfx(pop, 0), Sfx(hehe, 0.6f));
        rabbitItem.PickupSfx.Add(Sfx(bruh, 0.4f));

        var micItem = Charm("Mic", dMic, micImg, recvMinjun, "action_sing", 4f, Sfx(sing, 0), Sfx(laugh, 1.5f));
        micItem.PickupSkeleton = teacherSG; micItem.PickupAnim = "action"; micItem.RestoreAnim = "idle"; // cô giáo tay không, tức giận
        micItem.PickupSfx.Add(Sfx(angry, 0.1f));

        var paintItem = Charm("PaintBox", dPaint, paintImg, recvMinjun, "action_hair", 2f, Sfx(spray, 0), Sfx(hehe, 0.6f));
        paintItem.SlotSkeleton = leeSG; paintItem.SlotName = "paint box";

        var birdItem = Charm("Bird", dBird, birdImg, recvMinjun, "action_mu", 2f, Sfx(magic, 0), Sfx(laugh, 0.6f));
        birdItem.HideWhileDrag = birdSG.gameObject;
        birdItem.PickupSfx.Add(Sfx(chirp, 0));

        var walletItem = new CrushItem { Name = "Wallet", IsTap = true, Drag = touchWallet.GetComponent<RectTransform>() };
        walletItem.DisableOnDone.Add(walletClosed);
        walletItem.EnableOnDone.Add(walletOpen);
        walletItem.EnableOnDone.Add(dPhoto);
        walletItem.DoneSfx.Add(Sfx(zip, 0));

        var photoItem = new CrushItem { Name = "Photo", Drag = dPhoto.GetComponent<RectTransform>(), Target = recvLee, LeeFinalAnim = "action2" };
        photoItem.DoneSfx.Add(Sfx(wow, 0.2f));

        ctrl.Items = new List<CrushItem> { curtainItem, bowItem, rabbitItem, micItem, paintItem, birdItem, walletItem, photoItem };
        ctrl.TutorialItemIndex = 2; // tutorial: kéo thỏ bông vào Minjun (ảnh luôn hiện, dễ thấy)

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
        so.FindProperty("CountPlay").intValue = ctrl.Items.Count;
        so.ApplyModifiedProperties();

        // ---------- nhạc nền, tắt voice intro Level 27 ----------
        var audio = FindRoot(scene, "AudioManager");
        var aso = new SerializedObject(audio.GetComponent<AudioController>());
        aso.FindProperty("BGM").objectReferenceValue = Clip("comedy-funny-cartoon-background-music-330177.ogg");
        aso.ApplyModifiedProperties();
        var music = audio.transform.Find("MusicSource").GetComponent<AudioSource>();
        music.loop = true;
        EditorUtility.SetDirty(music);
        var title = audio.transform.Find("TitleSource");
        if (title) { title.GetComponent<AudioSource>().enabled = false; EditorUtility.SetDirty(title.GetComponent<AudioSource>()); }

        EditorUtility.SetDirty(ctrl);
        EditorSceneManager.MarkSceneDirty(scene);
        EditorSceneManager.SaveScene(scene);
        Selection.activeGameObject = level.gameObject;
        Debug.Log("[Level6CrushBuilder] Dựng xong Level6 (" + ctrl.Items.Count + " move) và đã lưu scene " + scene.path);
    }

    // ================= helpers =================
    static CrushItem Charm(string name, GameObject drag, GameObject img, RectTransform target, string minjunAnim, float time, params CrushSfx[] done)
    {
        var item = new CrushItem
        {
            Name = name,
            Drag = drag.GetComponent<RectTransform>(),
            DragImage = img,
            Target = target,
            MinjunAnim = minjunAnim,
            MinjunAnimTime = time,
            LeeLaugh = true,
            BoyWake = true,
        };
        item.DoneSfx.AddRange(done);
        return item;
    }

    static CrushSfx Sfx(AudioClip clip, float delay) { return new CrushSfx { Clip = clip, Delay = delay }; }

    static AudioClip Clip(string file)
    {
        var c = AssetDatabase.LoadAssetAtPath<AudioClip>(SOUNDS + file);
        if (c == null) Debug.LogWarning("[Level6CrushBuilder] Thiếu sound " + file);
        return c;
    }

    static void SetOutro(Transform frame, AudioClip clip)
    {
        if (!frame || !clip) return;
        var outro = frame.Find("Outro");
        if (!outro) return;
        var src = outro.GetComponent<AudioSource>();
        Undo.RecordObject(src, "Outro clip");
        src.clip = clip;
        PrefabUtility.RecordPrefabInstancePropertyModifications(src);
    }

    static GameObject FindRoot(Scene scene, string name)
    {
        foreach (var go in scene.GetRootGameObjects()) if (go.name == name) return go;
        return null;
    }

    static RectTransform NewRect(string name, Transform parent, Vector2 pos, Vector2 size)
    {
        var go = new GameObject(name, typeof(RectTransform));
        go.layer = LayerMask.NameToLayer("UI");
        Undo.RegisterCreatedObjectUndo(go, "Level6");
        var rt = go.GetComponent<RectTransform>();
        rt.SetParent(parent, false);
        rt.anchorMin = rt.anchorMax = rt.pivot = new Vector2(0.5f, 0.5f);
        rt.anchoredPosition = pos;
        rt.sizeDelta = size;
        return rt;
    }

    static GameObject Img(string name, Transform parent, string sprite, float x, float y, float w, float h)
    {
        var rt = NewRect(name, parent, new Vector2(x, y), new Vector2(w, h));
        var img = rt.gameObject.AddComponent<Image>();
        img.sprite = AssetDatabase.LoadAssetAtPath<Sprite>(IMAGES + sprite + ".png");
        if (img.sprite == null) Debug.LogWarning("[Level6CrushBuilder] Thiếu sprite " + sprite);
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

    static SkeletonGraphic SG(string name, Transform parent, SkeletonDataAsset data, Vector2 origin, Material mat)
    {
        var sg = SkeletonGraphic.NewSkeletonGraphicGameObject(data, parent, mat);
        sg.gameObject.name = name;
        sg.gameObject.layer = LayerMask.NameToLayer("UI");
        Undo.RegisterCreatedObjectUndo(sg.gameObject, "Level6");
        var rt = sg.rectTransform;
        // Rect phủ cả khung 1080x1380, pivot đặt đúng gốc skeleton (đo ở BrainyV5)
        rt.anchorMin = rt.anchorMax = new Vector2(0.5f, 0.5f);
        rt.sizeDelta = new Vector2(1080, 1380);
        rt.pivot = new Vector2((origin.x + 540f) / 1080f, (origin.y + 690f) / 1380f);
        rt.anchoredPosition = origin;
        sg.raycastTarget = false;
        sg.startingAnimation = "idle";
        sg.startingLoop = true;
        sg.Initialize(true);
        return sg;
    }
}
