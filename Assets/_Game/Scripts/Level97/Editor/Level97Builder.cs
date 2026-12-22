#if UNITY_EDITOR
using System.Text;
using UnityEditor;
using UnityEditor.SceneManagement;
using UnityEngine;
using UnityEngine.UI;
using Spine.Unity;
using EscapeBigHead;

// Turns Assets/Scenes/Level90.unity into Level97.unity: header/footer/Win/Lose/CTA/TUT/LunaController are kept,
// only the gameplay node is rebuilt from the BTNS L_097 prefab layout (world units * 100 = canvas px).
public static class Level97Builder {
    const string OldScene = "Assets/Scenes/Level90.unity";
    const string ScenePath = "Assets/Scenes/Level97.unity";
    const string Root = "Assets/_Game/Level97/";
    static StringBuilder log;

    [MenuItem("Tools/Level97/Build Scene")]
    static void Menu() { Debug.Log(Build()); }

    static Transform Find(Transform root, string name) {
        foreach (var t in root.GetComponentsInChildren<Transform>(true)) if (t.name == name) return t;
        return null;
    }
    static T Load<T>(string path) where T : Object {
        var a = AssetDatabase.LoadAssetAtPath<T>(path);
        if (a == null) log.AppendLine("Missing: " + path);
        return a;
    }
    static Sprite S(string n) { return Load<Sprite>(Root + "Textures/" + n + ".png"); }

    public static string Build() {
        log = new StringBuilder();
        if (AssetDatabase.LoadAssetAtPath<SceneAsset>(ScenePath) == null) {
            var err = AssetDatabase.MoveAsset(OldScene, ScenePath);
            if (!string.IsNullOrEmpty(err)) return "Rename failed: " + err;
        }
        var scene = EditorSceneManager.OpenScene(ScenePath, OpenSceneMode.Single);
        if (Object.FindFirstObjectByType<Level97Controller>() != null) return "Scene already built; refusing to overwrite.";

        var canvas = Object.FindFirstObjectByType<Canvas>().rootCanvas;
        AudioClip winSound = null, loseSound = null;
        var old = GameObject.Find("Level90Manager");
        if (old != null) {
            // Carry the win/lose stingers over from whatever controller the old scene used.
            foreach (var c in old.GetComponents<MonoBehaviour>()) {
                if (c == null) continue;
                var so = new SerializedObject(c);
                var w = so.FindProperty("winSound"); var l = so.FindProperty("loseSound");
                if (w != null) winSound = w.objectReferenceValue as AudioClip;
                if (l != null) loseSound = l.objectReferenceValue as AudioClip;
            }
            Object.DestroyImmediate(old);
        }
        var rootT = Find(canvas.transform, "Level90");
        if (rootT == null) rootT = Find(canvas.transform, "Level97");
        if (rootT == null) return "Canvas/Level90 not found";
        rootT.name = "Level97";
        for (int i = rootT.childCount - 1; i >= 0; i--) Object.DestroyImmediate(rootT.GetChild(i).gameObject);
        var rt = (RectTransform)rootT;

        var mat = Load<Material>("Assets/Spine/Runtime/spine-unity/Materials/SkeletonGraphicDefault.mat");
        // Draw order copied from L_097/Environment.
        var bg = Spine("BG", rt, mat);
        var girl = Spine("Girl", rt, mat);
        var man = Spine("Man_Slot 4_Cai Ghe", rt, mat);
        var polluted = Spine("polluted", rt, mat);
        var table = Spine("Slot 1_Ban Go", rt, mat);
        var laptop = Spine("Slot 2_May Tinh", rt, mat);
        var floor = Spine("Slot 3_San Nha", rt, mat);
        var spray = Spine("Slot 4.1.1_Keo Binh Xit", rt, mat);
        var bed = Spine("Slot 5_Cai Giuong", rt, mat);
        var carton = Spine("Slot 6_Thung Giay", rt, mat);
        var wc = Spine("Slot 7_Nha Ve Sinh", rt, mat);
        var closet = Spine("Slot 8_Tu Quan Ao", rt, mat);
        var picture = Spine("Slot 9_Tam Anh", rt, mat);

        // 10 dirty spots + the door (win step). World coords of the L_097 TargetRunners * 100.
        var targets = new[] {
            Target("Target_Table",   rt, new Vector2(-28, -393), new Vector2(260, 220), table,   "Slot 1_Ban Go",   null, null),
            Target("Target_Laptop",  rt, new Vector2(-50, -180), new Vector2(260, 220), laptop,  "Slot 2_May Tinh", null, null),
            Target("Target_Floor",   rt, new Vector2(189, 4),    new Vector2(260, 260), floor,   "Slot 3_San Nha",  polluted, "Slot 3_San Nha"),
            Target("Target_Chair",   rt, new Vector2(208, -272), new Vector2(220, 200), man,     "Slot 4_Cai Ghe",  null, null),
            Target("Target_Bed",     rt, new Vector2(399, -82),  new Vector2(260, 260), bed,     "Slot 5_Cai Giuong", null, null),
            Target("Target_Carton",  rt, new Vector2(407, -518), new Vector2(260, 220), carton,  "Slot 6_Thung Giay", null, null),
            Target("Target_WC",      rt, new Vector2(0, 280),    new Vector2(260, 260), wc,      "Slot 7_Nha Ve Sinh", null, null),
            Target("Target_Closet",  rt, new Vector2(312, 232),  new Vector2(260, 300), closet,  "Slot 8_Tu Quan Ao", null, null),
            Target("Target_Picture", rt, new Vector2(301, 534),  new Vector2(260, 220), picture, "Slot 9_Tam Anh",  null, null),
            Target("Target_Boy",     rt, new Vector2(199, -229), new Vector2(200, 200), man,     "Slot 4.1.2_Thanh Nien Tam", wc, "Slot 4.1.2_Thanh Nien Tam"),
            Target("Target_Door",    rt, new Vector2(-262, 130), new Vector2(300, 400), girl,    null, null, null),
        };
        var door = targets[targets.Length - 1];
        door.locked = true;

        // The money pile: 11 identical bills (money.png / money_drag.png).
        var pile = new[] {
            new Vector2(-372, -464), new Vector2(-312, -485), new Vector2(-357, -503), new Vector2(-398, -497),
            new Vector2(-319, -528), new Vector2(-369, -540), new Vector2(-413, -529), new Vector2(-324, -555),
            new Vector2(-377, -564), new Vector2(-415, -560), new Vector2(-346, -575)
        };
        var items = new L97Draggable[pile.Length];
        for (int i = 0; i < pile.Length; i++) items[i] = Item("Money_" + (i + 1), rt, pile[i], new Vector2(140, 110));

        var layer = new GameObject("DragLayer", typeof(RectTransform)).GetComponent<RectTransform>();
        layer.SetParent(rt, false); layer.anchorMin = Vector2.zero; layer.anchorMax = Vector2.one; layer.sizeDelta = Vector2.zero;

        var manager = new GameObject("Level97Manager");
        var level = manager.AddComponent<Level97Controller>();
        level.levelRoot = rt; level.dragLayer = layer;
        level.winPanel = Find(canvas.transform, "Win").gameObject; level.losePanel = Find(canvas.transform, "Lose").gameObject;
        level.winPanel.SetActive(false); level.losePanel.SetActive(false);
        level.girl = girl;
        level.idleSpines = new[] { bg, man, polluted, table, laptop, floor, spray, bed, carton, wc, closet, picture };
        level.items = items; level.targets = targets; level.doorTarget = door;
        ApplyAudio(level);
        level.tapSfx = Load<AudioClip>("Assets/_Game/Level90/Audio/Tap_Item.wav");
        level.winSound = winSound; level.loseSound = loseSound;

        var hand = Find(canvas.transform, "TUT");
        if (hand != null) {
            var hint = manager.AddComponent<L90Hint>(); hint.hand = (RectTransform)hand;
            level.hint = hint; hand.gameObject.SetActive(false);
        } else log.AppendLine("TUT hand not found");

        var luna = Object.FindFirstObjectByType<LunaController>();
        if (luna != null) {
            var so = new SerializedObject(luna);
            var levelText = so.FindProperty("levelText").objectReferenceValue as Text;
            var titleText = so.FindProperty("titleText").objectReferenceValue as Text;
            if (levelText != null) { levelText.text = "LEVEL 97"; PrefabUtility.RecordPrefabInstancePropertyModifications(levelText); }
            if (titleText != null) {
                // Two big wrapped lines in the band between "LEVEL 97" and the progress bar,
                // kept left of the timer badge (badge starts at x = 903 in canvas space).
                titleText.text = "Help her clean up the messy room";
                titleText.alignment = TextAnchor.MiddleCenter;
                titleText.horizontalOverflow = HorizontalWrapMode.Wrap;
                titleText.verticalOverflow = VerticalWrapMode.Truncate;
                titleText.lineSpacing = 0.92f;
                titleText.fontSize = 64;
                titleText.resizeTextForBestFit = true; titleText.resizeTextMinSize = 40; titleText.resizeTextMaxSize = 64;
                var titleRect = (RectTransform)titleText.transform;
                titleRect.sizeDelta = new Vector2(700, 150);
                titleRect.anchoredPosition = new Vector2(0, -21);
                PrefabUtility.RecordPrefabInstancePropertyModifications(titleText);
                PrefabUtility.RecordPrefabInstancePropertyModifications(titleRect);
                // The progress bar moves down to make room for the second line.
                var headerRoot = titleRect.parent;
                foreach (var child in headerRoot.GetComponentsInChildren<RectTransform>(true))
                    if (child.name == "ProgressBar") {
                        child.anchoredPosition = new Vector2(child.anchoredPosition.x, -284.55f);
                        PrefabUtility.RecordPrefabInstancePropertyModifications(child);
                    }
            }
        }
        var baseLog = log; var applied = ApplyGameplay(); log = baseLog.AppendLine(applied);

        var fitter = rt.GetComponent<L104Fitter>(); Canvas.ForceUpdateCanvases(); if (fitter != null) fitter.Apply();
        EditorSceneManager.MarkSceneDirty(scene); EditorSceneManager.SaveScene(scene); AssetDatabase.SaveAssets();
        return "Built " + ScenePath + "\n" + log;
    }

    // ---------- L_097 gameplay ----------
    // Brings an already built scene in line with the BTNS prefab: draw order, drop areas, skins and the side quests.
    [MenuItem("Tools/Level97/Apply L_097 Gameplay")]
    static void ApplyMenu() { Debug.Log(ApplyGameplay()); }

    public static string ApplyGameplay() {
        log = new StringBuilder();
        var level = Object.FindFirstObjectByType<Level97Controller>();
        if (level == null) return "Level97Controller not found";
        if (level.floorTrash != null) return "Gameplay already applied";
        var rt = level.levelRoot;

        // Sorting orders of L_097: 12,13,20,30,40,65,[66 floor trash],68,70,90,90,[92 table trash],98,100,110.
        var order = new[] { "BG", "Slot 3_San Nha", "Slot 7_Nha Ve Sinh", "Slot 8_Tu Quan Ao", "Slot 5_Cai Giuong", "Man_Slot 4_Cai Ghe", "#floor",
            "Girl", "Slot 1_Ban Go", "Slot 2_May Tinh", "Slot 6_Thung Giay", "#table", "Slot 9_Tam Anh", "polluted", "Slot 4.1.1_Keo Binh Xit" };
        var binArea = Zone("Area_Bin", rt, new Vector2(415, -484), new Vector2(233, 300));
        var bathArea = Zone("Area_Bath", rt, new Vector2(9, 271), new Vector2(300, 528));
        var manArea = Zone("Area_ManOut", rt, new Vector2(209, -191), new Vector2(300, 400));

        var floor = Story("Trash_Floor", rt, new Vector2(211, -386), new Vector2(637, 447), L97DragKind.DragIn, binArea, null, "trash_floor", "trash_floor_grag", false);
        HitBox(floor, new Vector2(-2, -169), new Vector2(187, 166)); HitBox(floor, new Vector2(-160, 200), new Vector2(187, 166));
        HitBox(floor, new Vector2(237, 13), new Vector2(139, 117)); HitBox(floor, new Vector2(-285, -131), new Vector2(139, 117));
        var table = Story("Trash_Table", rt, new Vector2(-29, -338), new Vector2(212, 203), L97DragKind.DragIn, binArea, null, "trash_table", "trash_table_drag", true);

        int index = 0;
        foreach (var n in order) {
            var t = n == "#floor" ? floor.transform : n == "#table" ? table.transform : rt.Find("SkeletonGraphic (" + n + ")");
            if (t == null) { log.AppendLine("Missing layer: " + n); continue; }
            t.SetSiblingIndex(index++);
        }

        // Collider sizes and depth order of the TargetRunners (nearest first).
        var man = Sg(rt, "Man_Slot 4_Cai Ghe");
        var targets = new[] {
            Area(rt, "Target_Carton", 407, -518, 280, 250), Area(rt, "Target_Laptop", -50, -180, 188, 198),
            Area(rt, "Target_Table", -28, -393, 256, 442), Area(rt, "Target_Chair", 208, -250, 236, 380),
            Area(rt, "Target_Bed", 418, -82, 243, 547), Area(rt, "Target_Boy", 199, -229, 190, 371),
            Area(rt, "Target_Door", -262, 130, 190, 636), Area(rt, "Target_Picture", 301, 534, 302, 191),
            Area(rt, "Target_Closet", 312, 232, 349, 506), Area(rt, "Target_WC", 0, 280, 280, 506),
            Area(rt, "Target_Floor", 195, -267, 680, 605) /* floor only, not the whole room */
        };
        var chair = targets[3]; chair.loopA = "Act 1"; chair.addSkin = "chair_new"; chair.removeSkin = "chair_old"; chair.countsProgress = false;
        var pay = targets[5]; pay.spineA = man; pay.animA = "Slot 4.1.3_Keo Tien Thanh Nien"; pay.loopA = pay.animA + "_Loop";
        pay.spineB = null; pay.animB = null; pay.loopB = null; pay.locked = true;
        targets[6].locked = false;
        level.targets = targets; level.doorTarget = targets[6];
        level.cartonTarget = targets[0]; level.wcTarget = targets[9]; level.boyTarget = pay;

        level.floorTrash = floor; level.tableTrash = table;
        level.boy = Story("Man_Boy", rt, new Vector2(200, -237), new Vector2(215, 368), L97DragKind.DragIn, bathArea, "man_1", null, "man_1", true);
        level.spray = Story("Man_Spray", rt, new Vector2(207, -233), new Vector2(232, 340), L97DragKind.DragOut, manArea, "bugspray", null, "bugspray_anim", true);
        level.blanket = Story("Man_Blanket", rt, new Vector2(207, -233), new Vector2(232, 340), L97DragKind.DragOut, manArea, "blanket", null, "blanket_drag", true);
        level.man = man; level.bin = Sg(rt, "Slot 6_Thung Giay"); level.wc = Sg(rt, "Slot 7_Nha Ve Sinh"); level.sprayFx = Sg(rt, "Slot 4.1.1_Keo Binh Xit");
        level.binArea = binArea; level.bathArea = bathArea;

        // Money: 120x120 pick area; the first bill is the top one (sorting 130..120).
        for (int i = level.items.Length - 1; i >= 0; i--) {
            var r = (RectTransform)level.items[i].transform; r.sizeDelta = new Vector2(120, 120); r.SetAsLastSibling();
            EditorUtility.SetDirty(level.items[i]);
        }
        level.dragLayer.SetAsLastSibling();

        var header = Object.FindFirstObjectByType<LevelHeaderUI>();
        if (header != null) header.UpdateStepDisplay(0, level.RequiredStepsToWin, false);
        foreach (var t in targets) EditorUtility.SetDirty(t);
        EditorUtility.SetDirty(level);
        EditorSceneManager.MarkSceneDirty(level.gameObject.scene);
        return "Applied L_097 gameplay, steps = " + level.RequiredStepsToWin + "\n" + log;
    }

    // BG_MainGame (the BTNS gameplay music) plus effects picked from the BTNS shared sounds.
    public static void ApplyAudio(Level97Controller level) {
        if (log == null) log = new StringBuilder();
        level.bgm = Clip("L97_BGM.ogg"); level.paySfx = Clip("L97_Pay.wav"); level.trashSfx = Clip("L97_Trash.wav");
        level.blanketSfx = Clip("L97_Blanket.wav"); level.spraySfx = Clip("L97_Spray.wav"); level.bathSfx = Clip("L97_Bath.wav");
        level.boyUpgradeSfx = Clip("L97_BoyUpgrade.wav"); level.doorSfx = Clip("L97_Door.wav");
        level.girlLoveSfx = Clip("L97_GirlLove.wav"); level.girlVomitSfx = Clip("L97_GirlVomit.wav");
        EditorUtility.SetDirty(level); EditorSceneManager.MarkSceneDirty(level.gameObject.scene);
    }
    static AudioClip Clip(string file) { return Load<AudioClip>(Root + "Audio/" + file); }

    static SkeletonGraphic Sg(RectTransform root, string folder) {
        var t = root.Find("SkeletonGraphic (" + folder + ")");
        if (t == null) { log.AppendLine("Missing spine: " + folder); return null; }
        return t.GetComponent<SkeletonGraphic>();
    }

    static L97Target Area(RectTransform root, string name, float x, float y, float w, float h) {
        var r = (RectTransform)root.Find(name);
        r.anchoredPosition = new Vector2(x, y); r.sizeDelta = new Vector2(w, h);
        return r.GetComponent<L97Target>();
    }

    static L97Draggable Story(string name, RectTransform parent, Vector2 pos, Vector2 size, L97DragKind kind, RectTransform area, string skin,
                              string idle, string drag, bool hit) {
        var r = Zone(name, parent, pos, size);
        if (hit) { var img = r.gameObject.AddComponent<Image>(); img.color = new Color(1, 1, 1, 0); img.raycastTarget = true; }
        r.gameObject.AddComponent<CanvasGroup>();
        var d = r.gameObject.AddComponent<L97Draggable>(); d.itemName = name; d.kind = kind; d.dropArea = area; d.manSkin = skin;
        if (idle != null) d.idleVisual = Visual("Idle", r, S(idle), true);
        d.dragVisual = Visual("Drag", r, S(drag), false);
        return d;
    }

    static void HitBox(L97Draggable owner, Vector2 pos, Vector2 size) {
        var r = Zone("HitBox", (RectTransform)owner.transform, pos, size);
        var img = r.gameObject.AddComponent<Image>(); img.color = new Color(1, 1, 1, 0); img.raycastTarget = true;
    }

    static SkeletonGraphic Spine(string folder, RectTransform parent, Material mat) {
        SkeletonDataAsset data = null;
        foreach (var guid in AssetDatabase.FindAssets("t:SkeletonDataAsset", new[] { Root + "Anims/" + folder })) {
            data = AssetDatabase.LoadAssetAtPath<SkeletonDataAsset>(AssetDatabase.GUIDToAssetPath(guid));
            if (data != null) break;
        }
        if (data == null) { log.AppendLine("Missing skeleton: " + folder); return null; }
        var sg = SkeletonGraphic.NewSkeletonGraphicGameObject(data, parent, mat);
        sg.name = "SkeletonGraphic (" + folder + ")"; sg.raycastTarget = false;
        var r = sg.rectTransform; r.anchorMin = r.anchorMax = r.pivot = new Vector2(.5f, .5f);
        r.anchoredPosition = Vector2.zero; r.sizeDelta = new Vector2(1080, 1380); r.localScale = Vector3.one;
        return sg;
    }

    static RectTransform Zone(string name, RectTransform parent, Vector2 pos, Vector2 size) {
        var r = new GameObject(name, typeof(RectTransform)).GetComponent<RectTransform>();
        r.SetParent(parent, false); r.anchoredPosition = pos; r.sizeDelta = size;
        return r;
    }

    static L97Target Target(string name, RectTransform parent, Vector2 pos, Vector2 size,
                            SkeletonGraphic a, string animA, SkeletonGraphic b, string animB) {
        var r = Zone(name, parent, pos, size);
        var t = r.gameObject.AddComponent<L97Target>();
        t.zoneId = name; t.spineA = a; t.spineB = b;
        t.animA = animA; t.loopA = string.IsNullOrEmpty(animA) ? null : animA + "_Loop";
        t.animB = animB; t.loopB = string.IsNullOrEmpty(animB) ? null : animB + "_Loop";
        return t;
    }

    static L97Draggable Item(string name, RectTransform parent, Vector2 pos, Vector2 hit) {
        var r = Zone(name, parent, pos, hit);
        var img = r.gameObject.AddComponent<Image>(); img.color = new Color(1, 1, 1, 0); img.raycastTarget = true;
        r.gameObject.AddComponent<CanvasGroup>();
        var d = r.gameObject.AddComponent<L97Draggable>(); d.itemName = name;
        d.idleVisual = Visual("Idle", r, S("money"), true);
        d.dragVisual = Visual("Drag", r, S("money_drag"), false);
        return d;
    }

    static GameObject Visual(string name, RectTransform parent, Sprite sprite, bool active) {
        var r = Zone(name, parent, Vector2.zero, Vector2.one * 100);
        var img = r.gameObject.AddComponent<Image>(); img.sprite = sprite; img.raycastTarget = false;
        if (sprite != null) img.SetNativeSize();
        r.gameObject.SetActive(active);
        return r.gameObject;
    }
}
#endif
