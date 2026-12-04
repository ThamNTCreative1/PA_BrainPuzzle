#if UNITY_EDITOR
using System.Collections.Generic;
using Spine.Unity;
using UnityEditor;
using UnityEditor.SceneManagement;
using UnityEngine;
using UnityEngine.EventSystems;
using UnityEngine.UI;

// Rebuilds Level 59 in the active scene with the exact layout of the original
// prefab (Assets/Game/07 Prefabs/Gameplay/Levels/Level59.prefab, 1080x1380 frame).
public static class Level59Builder
{
    const string Tex = "Assets/_Game/Textures/Level_59/";
    const string Anim = "Assets/_Game/Animations/Level_59/";
    const string Aud = "Assets/_Game/Audios/";

    static Material spineMat;
    static Font font;

    [MenuItem("Tools/Level 59/Rebuild Scene")]
    public static void Build()
    {
        spineMat = AssetDatabase.LoadAssetAtPath<Material>("Assets/Spine/Runtime/spine-unity/Materials/SkeletonGraphicDefault.mat");
        font = Resources.GetBuiltinResource<Font>("LegacyRuntime.ttf");

        var scene = EditorSceneManager.GetActiveScene();
        foreach (var root in scene.GetRootGameObjects())
        {
            if (root.name == "Canvas" || root.name == "GameManager" || root.name == "EventSystem")
                Object.DestroyImmediate(root);
        }

        // Camera
        Camera cam = Camera.main;
        if (cam == null)
        {
            var camGo = new GameObject("Main Camera");
            camGo.tag = "MainCamera";
            cam = camGo.AddComponent<Camera>();
        }
        cam.orthographic = true;
        cam.clearFlags = CameraClearFlags.SolidColor;
        cam.backgroundColor = Color.black;

        // EventSystem (old Input Manager -> StandaloneInputModule, Luna compatible)
        var es = new GameObject("EventSystem");
        es.AddComponent<EventSystem>();
        es.AddComponent<StandaloneInputModule>();

        // Canvas
        var canvasGo = new GameObject("Canvas", typeof(RectTransform));
        canvasGo.layer = 5;
        var canvas = canvasGo.AddComponent<Canvas>();
        canvas.renderMode = RenderMode.ScreenSpaceOverlay;
        var scaler = canvasGo.AddComponent<CanvasScaler>();
        scaler.uiScaleMode = CanvasScaler.ScaleMode.ScaleWithScreenSize;
        scaler.referenceResolution = new Vector2(1080, 1920);
        scaler.matchWidthOrHeight = 0.5f;
        canvasGo.AddComponent<GraphicRaycaster>();
        var canvasRt = (RectTransform)canvasGo.transform;

        // Background that fills the area outside the level frame
        var bgFill = Node("BGFill", canvasRt, V(0, 0), V(1080, 1380));
        Img(bgFill, Tex + "bg/bg.png", new Color(0.35f, 0.35f, 0.35f, 1f), false);

        // ================= LEVEL (original prefab layout) =================
        var level = Node("Level59", canvasRt, V(0, -80), V(1080, 1380));
        level.gameObject.AddComponent<RectMask2D>();
        var fitter = level.gameObject.AddComponent<L59LevelFitter>();
        SetObj(fitter, "envelopeBackground", bgFill);

        var animWinHolder = Node("AnimWin", level, V(0, 0), V(100, 100));
        animWinHolder.gameObject.SetActive(false);

        var bg = Node("BG", level, V(0, 0), V(1080, 1380));
        Img(bg, Tex + "bg/bg.png", Color.white, false);

        // WaterPipe (wall pipe -> hand pipe while dragging)
        var waterPipe = Node("WaterPipe", level, V(-326.48215f, 292.0249f), V(232.9643f, 172.3641f));
        var wpIdle = Node("Image", waterPipe, V(-9, 0), V(200, 108));
        Img(wpIdle, Tex + "Img/ong_nuoc_tren_tuong.png", Color.white, false);
        var wpDrag = Node("Image (1)", waterPipe, V(-9, 0), V(200, 108));
        Img(wpDrag, Tex + "Img/ong_nuoc.png", Color.white, false);
        wpDrag.gameObject.SetActive(false);
        var dWaterPipe = Draggable(waterPipe, L59Item.WaterPipe, wpIdle.gameObject, wpDrag.gameObject);

        // Web
        var web = Node("Web", level, V(415.6f, 371.3f), V(300, 280));
        Img(Node("Image", web, V(0, 0), V(248, 244)), Tex + "Img/web.png", Color.white, false);
        var dWeb = Draggable(web, L59Item.Web, null, null);

        // Teleport
        var telepot = Node("Telepot", level, V(-16.6849f, -48), V(419.3965f, 572.09f));
        Spine(Node("SkeletonGraphic (teleport)", telepot, V(0, -250), V(382, 509.12143f)), "teleport", "idle", true);

        // Amulet (wall -> hand while dragging)
        var amulet = Node("Amulet", level, V(-485.7f, 295.5f), V(150, 200));
        var amIdle = Node("Image", amulet, V(0, 0), V(44, 156));
        Img(amIdle, Tex + "Img/bua_tren_tuong.png", Color.white, false);
        var amDrag = Node("Image (1)", amulet, V(0, 0), V(72, 128));
        Img(amDrag, Tex + "Img/bua.png", Color.white, false);
        amDrag.gameObject.SetActive(false);
        var dAmulet = Draggable(amulet, L59Item.Amulet, amIdle.gameObject, amDrag.gameObject);

        // Sunflower (receiver: Bottle)
        var sunflower = Node("Sunflower", level, V(145, -207), V(300, 250));
        var flowerSg = Spine(Node("SkeletonGraphic (water+flower)", sunflower, V(41.5f, -99.5f), V(1735.3213f, 1774.2131f)), "water+flower", "idle", true);
        var rSunflower = Receiver(sunflower, L59Target.Sunflower, new[] { L59Item.Bottle }, null);

        // Zombies
        var zombieRoot = Node("Zombie", level, V(0.0050086975f, -433), V(1080, 595.84f));
        var zombieLine = zombieRoot.gameObject.AddComponent<L59ZombieLine>();
        Vector2[] zPos =
        {
            V(440, 95), V(285, 80), V(479, 9), V(274, -36), V(431, -123),
            V(-259, 96), V(-402, 88), V(-303, -5), V(-443, -30), V(-340, -105)
        };
        var zombies = new L59Zombie[10];
        L59Item[] zombieAccepts = { L59Item.Amulet, L59Item.Web, L59Item.Cross, L59Item.Shoe, L59Item.WaterPipe, L59Item.TShirt };
        for (int i = 0; i < 10; i++)
        {
            var z = Node(i == 0 ? "Zombie" : "Zombie (" + i + ")", zombieRoot, zPos[i], V(246.4395f, 494.5543f));
            bool left = i >= 5;
            var sgRt = Node("SkeletonGraphic (zombie)", z, left ? V(-30, -370) : V(34, -370), V(473.87335f, 818.4682f));
            sgRt.localScale = new Vector3(left ? -0.85f : 0.85f, 0.85f, 1f);
            var sg = Spine(sgRt, "zombie", "idle", true);
            var zombie = z.gameObject.AddComponent<L59Zombie>();
            var rec = Receiver(z, L59Target.Zombie, zombieAccepts, zombie);
            SetObj(zombie, "skeleton", sg);
            SetObj(zombie, "receiver", rec);
            zombies[i] = zombie;
        }
        // Original list order: Zombie, (5), (1), (6), (2), (7), (3), (8), (4), (9)
        int[] lineOrder = { 0, 5, 1, 6, 2, 7, 3, 8, 4, 9 };
        var lineList = new Object[10];
        for (int i = 0; i < 10; i++) lineList[i] = zombies[lineOrder[i]];
        SetArray(zombieLine, "zombies", lineList);

        // Man (receiver: CerealMilk) + worn items
        var man = Node("Man", level, V(-2.2709f, 383.58496f), V(486.0517f, 612.8301f));
        var rMan = Receiver(man, L59Target.Man, new[] { L59Item.CerealMilk }, null);

        var phone = Node("Phone", man, V(113, -189), V(150, 120));
        Img(phone, Tex + "Img/phone.png", Color.white, true);
        var phoneTouch = phone.gameObject.AddComponent<L59Touchable>();
        var phoneSgRt = Node("SkeletonGraphic (phone)", phone, V(-84.99997f, -107), V(86.93925f, 94.01614f));
        Spine(phoneSgRt, "phone", "idle", true);

        var manSg = Spine(Node("SkeletonGraphic (man)", man, V(8, -295), V(1063.0612f, 630.94183f)), "man", "idle", true);

        var tshirt = Node("TShirt", man, V(5.8770027f, -6.7119f), V(250, 300));
        Spine(Node("SkeletonGraphic (man_shirt)", tshirt, V(2.1230469f, -288.2881f), V(257.8531f, 263.89093f)), "man_shirt", "idle", true);
        var dTShirt = Draggable(tshirt, L59Item.TShirt, null, null);

        var shoe = Node("Shoe", man, V(-431.3389f, -260.63113f), V(203.9855f, 163.7816f));
        Spine(Node("SkeletonGraphic (man_shoe)", shoe, V(439.33893f, -34.368896f), V(134.99997f, 99.00001f)), "man_shoe", "idle", true);
        var dShoe = Draggable(shoe, L59Item.Shoe, null, null);

        var cross = Node("Cross", man, V(22.428497f, -52.3435f), V(80, 130));
        Spine(Node("SkeletonGraphic (man_necklace)", cross, V(-14.428467f, -242.6565f), V(75.01192f, 119.00644f)), "man_necklace", "idle", true);
        var dCross = Draggable(cross, L59Item.Cross, null, null);

        var smoke = Node("SmokeFx", man, V(14, -345), V(100, 100));
        var puff = smoke.gameObject.AddComponent<L59PuffFx>();
        SetObj(puff, "texture", Load<Texture2D>(Tex + "Fx/smoke_cloud_x4.png"));
        ConfigureFart(puff);
        smoke.gameObject.SetActive(false);

        // Table
        Img(Node("Table", level, V(0, -557), V(500, 272)), Tex + "Img/ban.png", Color.white, false);

        // Milk
        var milk = Node("Milk", level, V(57, -380), V(150, 200));
        Img(Node("Image", milk, V(0, 0), V(68, 148)), Tex + "Img/sua.png", Color.white, false);
        var dMilk = Draggable(milk, L59Item.Milk, null, null);

        // Cereal (receiver: Milk) -> CerealMilk
        var cereal = Node("Cereal", level, V(-110, -418.1f), V(180, 200));
        var rCereal = Receiver(cereal, L59Target.Cereal, new[] { L59Item.Milk }, null);
        var cerealImg = Node("Image", cereal, V(0, 0), V(148, 96));
        Img(cerealImg, Tex + "Img/ngu_coc.png", Color.white, false);
        var cerealMilk = Node("CerealMilk", cereal, V(0, 0), V(180, 200));
        var milkSg = Spine(Node("SkeletonGraphic (milk)", cerealMilk, V(2.8f, -44.7f), V(387.53018f, 155.11734f)), "milk", "idle", true);
        var dCerealMilk = Draggable(cerealMilk, L59Item.CerealMilk, null, null);
        cerealMilk.gameObject.SetActive(false);

        // Bottle
        var bottle = Node("Bottle", level, V(208, -421), V(150, 280));
        Img(Node("Image", bottle, V(0, 0), V(68, 204)), Tex + "Img/chai_nuoc.png", Color.white, false);
        var dBottle = Draggable(bottle, L59Item.Bottle, null, null);

        // ParentPhone (phone animation shown after tap)
        var parentPhone = Node("ParentPhone", level, V(0, 0), V(100, 100));
        Spine(Node("SkeletonGraphic (phone) (1)", parentPhone, V(25.729126f, 87.58496f), V(86.93925f, 94.01614f)), "phone", "win", true);
        parentPhone.gameObject.SetActive(false);

        // BlockImage (blocks input while sunflower plays)
        var block = Node("BlockImage", level, V(0, 0), V(0, 0));
        Stretch(block);
        Img(block, null, new Color(0, 0, 0, 0), true);
        block.gameObject.SetActive(false);

        // Drag layer (dragged item is drawn on top of everything in the level)
        var dragLayer = Node("DragLayer", level, V(0, 0), V(0, 0));
        Stretch(dragLayer);

        // ================= HUD =================
        var hud = Node("HUD", canvasRt, V(0, 0), V(0, 0));
        Stretch(hud);

        var bar = Node("ProgressBar", hud, V(0, -80), V(640, 50));
        bar.anchorMin = bar.anchorMax = new Vector2(0.5f, 1f);
        Img(bar, "Assets/_Game/Textures/square.png", new Color(0f, 0f, 0f, 0.6f), false);
        var fillRt = Node("Fill", bar, V(0, 0), V(0, 0));
        Stretch(fillRt);
        fillRt.offsetMin = new Vector2(6, 6);
        fillRt.offsetMax = new Vector2(-6, -6);
        var fill = Img(fillRt, "Assets/_Game/Textures/square.png", new Color(1f, 0.82f, 0.2f, 1f), false);
        fill.type = Image.Type.Filled;
        fill.fillMethod = Image.FillMethod.Horizontal;
        fill.fillAmount = 0f;
        var progressText = Node("Text", bar, V(0, 0), V(640, 50)).gameObject.AddComponent<TMPro.TextMeshProUGUI>();
        progressText.text = "0/10";
        progressText.fontSize = 36;
        progressText.fontStyle = TMPro.FontStyles.Bold;
        progressText.alignment = TMPro.TextAlignmentOptions.Center;
        progressText.color = Color.white;
        progressText.raycastTarget = false;

        var hint = Node("HintHand", hud, V(0, 0), V(0, 0));
        Stretch(hint);
        var hand = Node("Hand", hint, V(0, 0), V(160, 160));
        hand.pivot = new Vector2(0.3f, 0.9f);
        var handImg = Img(hand, "Assets/_Game/Textures/tut_hand.png", Color.white, false);
        handImg.SetNativeSize();
        var hintHand = hint.gameObject.AddComponent<L59HintHand>();
        SetObj(hintHand, "hand", hand);

        var endHost = Node("EndCard", hud, V(0, 0), V(0, 0));
        Stretch(endHost);
        var endPanel = Node("Panel", endHost, V(0, 0), V(0, 0));
        Stretch(endPanel);
        Img(endPanel, null, new Color(0, 0, 0, 0.75f), true);
        var panelBtn = endPanel.gameObject.AddComponent<Button>();
        panelBtn.transition = Selectable.Transition.None;
        Label(Node("Title", endPanel, V(0, 220), V(900, 160)), "LEVEL COMPLETE!", 80, new Color(1f, 0.85f, 0.2f));
        var cta = Node("CTA_Button", endPanel, V(0, -120), V(520, 150));
        Img(cta, "Assets/_Game/Textures/square.png", new Color(0.2f, 0.75f, 0.25f), true);
        var ctaBtn = cta.gameObject.AddComponent<Button>();
        Label(Node("Text", cta, V(0, 0), V(520, 150)), "PLAY NOW", 64, Color.white);
        var endCard = endHost.gameObject.AddComponent<L59EndCard>();
        SetObj(endCard, "panel", endPanel.gameObject);
        SetArray(endCard, "installButtons", new Object[] { ctaBtn, panelBtn });
        SetObj(endCard, "pulseTarget", cta);

        // ================= GAME MANAGER =================
        var gm = new GameObject("GameManager");
        var audio = gm.AddComponent<L59Audio>();
        var ctrl = gm.AddComponent<Level59Controller>();
        SetObj(ctrl, "levelRoot", level);
        SetObj(ctrl, "dragLayer", dragLayer);
        SetObj(ctrl, "blockInput", block.gameObject);
        SetObj(ctrl, "zombieLine", zombieLine);
        SetObj(ctrl, "audioPlayer", audio);
        SetObj(ctrl, "hintHand", hintHand);
        SetObj(ctrl, "endCard", endCard);
        SetArray(ctrl, "hintOrder", new Object[] { dAmulet, dWeb, dWaterPipe, dCross, dTShirt, dShoe, dMilk, dCerealMilk, dBottle });
        SetObj(ctrl, "phone", phoneTouch);
        SetObj(ctrl, "phoneSkeleton", phoneSgRt.gameObject);
        SetObj(ctrl, "parentPhone", parentPhone.gameObject);
        SetObj(ctrl, "cerealImage", cerealImg.gameObject);
        SetObj(ctrl, "cerealMilk", cerealMilk.gameObject);
        SetObj(ctrl, "milkSkeleton", milkSg);
        SetObj(ctrl, "flowerSkeleton", flowerSg);
        SetObj(ctrl, "manSkeleton", manSg);
        SetObj(ctrl, "smokeFx", smoke.gameObject);
        SetObj(ctrl, "manReceiver", rMan);
        SetObj(ctrl, "cerealReceiver", rCereal);
        SetObj(ctrl, "sunflowerReceiver", rSunflower);
        SetObj(ctrl, "progressFill", fill);
        SetObj(ctrl, "progressText", progressText);
        SetObj(ctrl, "bgmClip", Load<AudioClip>(Aud + "BGM_Scary.ogg"));
        SetObj(ctrl, "titleClip", Load<AudioClip>(Aud + "level_59_title.mp3"));
        SetObj(ctrl, "correctClip", Load<AudioClip>(Aud + "HeheBoi.wav"));
        SetObj(ctrl, "webClip", Load<AudioClip>(Aud + "spiderman.ogg"));
        SetObj(ctrl, "waterClip", Load<AudioClip>(Aud + "water pot.ogg"));
        SetObj(ctrl, "phoneClip", Load<AudioClip>(Aud + "camera_1.ogg"));
        SetObj(ctrl, "winClip", Load<AudioClip>(Aud + "oh-yeah-101881.ogg"));
        SetObj(ctrl, "winResultClip", Load<AudioClip>("Assets/Outsourecs/sound/BG_Win.wav"));
        SetObj(ctrl, "loseClip", Load<AudioClip>("Assets/Outsourecs/sound/BG_Lose.wav"));

        EditorSceneManager.MarkSceneDirty(scene);
        EditorSceneManager.SaveScene(scene);
        Debug.Log("[Level59Builder] Level 59 rebuilt from original prefab layout.");
    }

    // ---------------- helpers ----------------

    static Vector2 V(float x, float y) { return new Vector2(x, y); }

    // Green puff blowing downward (fart).
    public static void ConfigureFart(Component puff)
    {
        var so = new SerializedObject(puff);
        so.FindProperty("color").colorValue = new Color(0.55f, 0.9f, 0.25f, 0.9f);
        so.FindProperty("direction").vector2Value = new Vector2(0f, -1f);
        so.FindProperty("spreadAngle").floatValue = 70f;
        so.FindProperty("speed").vector2Value = new Vector2(500f, 750f);
        so.FindProperty("lifetime").vector2Value = new Vector2(0.3f, 0.5f);
        so.FindProperty("startSize").vector2Value = new Vector2(90f, 150f);
        so.FindProperty("endSizeMultiplier").floatValue = 1.8f;
        so.ApplyModifiedPropertiesWithoutUndo();
    }

    static T Load<T>(string path) where T : Object
    {
        var a = AssetDatabase.LoadAssetAtPath<T>(path);
        if (a == null) Debug.LogWarning("[Level59Builder] Missing asset: " + path);
        return a;
    }

    static RectTransform Node(string name, Transform parent, Vector2 pos, Vector2 size)
    {
        var go = new GameObject(name, typeof(RectTransform));
        go.layer = 5;
        var rt = (RectTransform)go.transform;
        rt.SetParent(parent, false);
        rt.anchorMin = rt.anchorMax = new Vector2(0.5f, 0.5f);
        rt.pivot = new Vector2(0.5f, 0.5f);
        rt.anchoredPosition = pos;
        rt.sizeDelta = size;
        return rt;
    }

    static void Stretch(RectTransform rt)
    {
        rt.anchorMin = Vector2.zero;
        rt.anchorMax = Vector2.one;
        rt.offsetMin = Vector2.zero;
        rt.offsetMax = Vector2.zero;
    }

    static Image Img(RectTransform rt, string spritePath, Color color, bool raycast)
    {
        var img = rt.gameObject.AddComponent<Image>();
        if (!string.IsNullOrEmpty(spritePath)) img.sprite = Load<Sprite>(spritePath);
        img.color = color;
        img.raycastTarget = raycast;
        return img;
    }

    static Text Label(RectTransform rt, string text, int size, Color color)
    {
        var t = rt.gameObject.AddComponent<Text>();
        t.font = font;
        t.text = text;
        t.fontSize = size;
        t.fontStyle = FontStyle.Bold;
        t.alignment = TextAnchor.MiddleCenter;
        t.color = color;
        t.raycastTarget = false;
        return t;
    }

    static SkeletonGraphic Spine(RectTransform rt, string name, string anim, bool loop)
    {
        var data = Load<SkeletonDataAsset>(Anim + name + "_SkeletonData.asset");
        if (data == null) return null;
        Vector2 size = rt.sizeDelta;
        var sg = SkeletonGraphic.AddSkeletonGraphicComponent(rt.gameObject, data, spineMat);
        sg.startingAnimation = anim;
        sg.startingLoop = loop;
        sg.raycastTarget = false;
        sg.Initialize(true);
        rt.sizeDelta = size;
        return sg;
    }

    static L59Draggable Draggable(RectTransform rt, L59Item item, GameObject idle, GameObject drag)
    {
        // Invisible hit area = original rect size.
        var img = rt.GetComponent<Image>();
        if (img == null) img = Img(rt, null, new Color(0, 0, 0, 0), true);
        img.raycastTarget = true;
        rt.gameObject.AddComponent<CanvasGroup>();
        var d = rt.gameObject.AddComponent<L59Draggable>();
        var so = new SerializedObject(d);
        so.FindProperty("item").enumValueIndex = (int)item;
        so.FindProperty("idleVisual").objectReferenceValue = idle;
        so.FindProperty("dragVisual").objectReferenceValue = drag;
        so.ApplyModifiedPropertiesWithoutUndo();
        return d;
    }

    static L59Receiver Receiver(RectTransform rt, L59Target target, L59Item[] accepts, L59Zombie zombie)
    {
        var r = rt.gameObject.AddComponent<L59Receiver>();
        var so = new SerializedObject(r);
        so.FindProperty("target").enumValueIndex = (int)target;
        var arr = so.FindProperty("accepts");
        arr.arraySize = accepts.Length;
        for (int i = 0; i < accepts.Length; i++) arr.GetArrayElementAtIndex(i).enumValueIndex = (int)accepts[i];
        so.FindProperty("zombie").objectReferenceValue = zombie;
        so.ApplyModifiedPropertiesWithoutUndo();
        return r;
    }

    static void SetObj(Object target, string field, Object value)
    {
        var so = new SerializedObject(target);
        var p = so.FindProperty(field);
        if (p == null) { Debug.LogError("[Level59Builder] Field not found: " + target.GetType().Name + "." + field); return; }
        p.objectReferenceValue = value;
        so.ApplyModifiedPropertiesWithoutUndo();
    }

    static void SetArray(Object target, string field, Object[] values)
    {
        var so = new SerializedObject(target);
        var p = so.FindProperty(field);
        p.arraySize = values.Length;
        for (int i = 0; i < values.Length; i++) p.GetArrayElementAtIndex(i).objectReferenceValue = values[i];
        so.ApplyModifiedPropertiesWithoutUndo();
    }
}
#endif
