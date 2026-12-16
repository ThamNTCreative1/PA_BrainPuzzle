#if UNITY_EDITOR
using System.Text;
using UnityEditor;
using UnityEditor.SceneManagement;
using UnityEngine;
using UnityEngine.UI;
using Spine.Unity;
using EscapeBigHead;

// Turns Assets/Scenes/Level107.unity into Level90.unity: header/footer/Win/Lose/CTA/TUT/LunaController are kept,
// only the gameplay node is rebuilt from the BTNS L_090 prefab layout (world units * 100 = canvas px).
public static class Level90Builder {
    const string OldScene = "Assets/Scenes/Level107.unity";
    const string ScenePath = "Assets/Scenes/Level90.unity";
    const string Root = "Assets/_Game/Level90/";
    static StringBuilder log;

    [MenuItem("Tools/Level90/Build Scene")]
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
    static AudioClip V(string n) { return Load<AudioClip>(Root + "Voice/Lv90_ENG_" + n + ".wav"); }
    static Sprite S(string n) { return Load<Sprite>(Root + "Textures/" + n + ".png"); }

    public static string Build() {
        log = new StringBuilder();
        if (AssetDatabase.LoadAssetAtPath<SceneAsset>(ScenePath) == null) {
            var err = AssetDatabase.MoveAsset(OldScene, ScenePath);
            if (!string.IsNullOrEmpty(err)) return "Rename failed: " + err;
        }
        var scene = EditorSceneManager.OpenScene(ScenePath, OpenSceneMode.Single);
        if (Object.FindFirstObjectByType<Level90Controller>() != null) return "Scene already built; refusing to overwrite.";

        var canvas = Object.FindFirstObjectByType<Canvas>().rootCanvas;
        AudioClip winSound = null, loseSound = null;
        var oldManager = GameObject.Find("Level107Manager");
        // Level107Controller no longer exists: read its win/lose clips through SerializedObject.
        if (oldManager != null) {
            foreach (var c in oldManager.GetComponents<MonoBehaviour>()) {
                if (c == null) continue;
                var so = new SerializedObject(c);
                var w = so.FindProperty("winSound"); var l = so.FindProperty("loseSound");
                if (w != null) winSound = w.objectReferenceValue as AudioClip;
                if (l != null) loseSound = l.objectReferenceValue as AudioClip;
            }
            Object.DestroyImmediate(oldManager);
        }
        var rootT = Find(canvas.transform, "Level107");
        if (rootT == null) return "Canvas/Level107 not found";
        rootT.name = "Level90";
        for (int i = rootT.childCount - 1; i >= 0; i--) Object.DestroyImmediate(rootT.GetChild(i).gameObject);
        var rt = (RectTransform)rootT;

        var mat = Load<Material>("Assets/Spine/Runtime/spine-unity/Materials/SkeletonGraphicDefault.mat");
        var girl = Spine("BG + Girl", rt, mat);
        var knife = Item("Knife", rt, "knife", "knife_drag", new Vector2(199, -217), new Vector2(200, 150));
        var bucket = Item("Bucket", rt, "bucket", "bucket_drag", new Vector2(414.2f, -136.3f), new Vector2(180, 200));
        var water = Item("WaterBucket", rt, "water_bucket_2", "water_bucket_drag_2", new Vector2(414.2f, -136.3f), new Vector2(180, 200));
        var balloon = Item("Balloon", rt, "balloon_2", "balloon_drag_2", new Vector2(8, 135), new Vector2(180, 285));
        var it = Spine("IT + Cut Scene 4-5", rt, mat);
        var cut1 = Spine("Cut_Scene 1", rt, mat);
        var cut2 = Spine("Cut_Scene 2", rt, mat);
        var cut3 = Spine("Cut_Scene 3", rt, mat);
        var cut6 = Spine("Cut_Scene 6", rt, mat);
        var sponge = Item("Sponge", rt, "sponge", "sponge_drag", new Vector2(27, -368), new Vector2(200, 150));
        var radio = Spine("Slot 5_Tap Bo Dam", rt, mat);

        knife.target = Zone("Target_Knife", rt, new Vector2(-154, -78), new Vector2(400, 400));
        sponge.target = Zone("Target_Sponge", rt, new Vector2(-279, -36), new Vector2(300, 750));
        bucket.target = Zone("Target_Bucket", rt, new Vector2(0, -519), new Vector2(1080, 272));
        water.target = Zone("Target_WaterBucket", rt, new Vector2(-103, -25), new Vector2(300, 560));
        balloon.target = Zone("Target_Balloon", rt, new Vector2(-211, 125), new Vector2(300, 300));
        bucket.unlocked = true;

        var police = Zone("Tap_PoliceCard", rt, new Vector2(-250, 314), new Vector2(150, 150));
        var radioZone = Zone("Tap_Radio", rt, new Vector2(-119, 180), new Vector2(150, 150));
        foreach (var z in new[] { police, radioZone }) {
            var img = z.gameObject.AddComponent<Image>(); img.color = new Color(1, 1, 1, 0);
            z.gameObject.AddComponent<L90Tap>().zoneName = z.name;
        }

        var luna = Object.FindFirstObjectByType<LunaController>();
        Font font = null; Text levelText = null, titleText = null;
        if (luna != null) {
            var so = new SerializedObject(luna);
            levelText = so.FindProperty("levelText").objectReferenceValue as Text;
            titleText = so.FindProperty("titleText").objectReferenceValue as Text;
            if (levelText != null) font = levelText.font;
        }
        var hide = MakeButton("Button_Hide", rt, "btn_red", "Hide", new Vector2(-300, -495), font);
        var help = MakeButton("Button_Help", rt, "btn_green", "Help", new Vector2(300, -495), font);

        var layer = new GameObject("DragLayer", typeof(RectTransform)).GetComponent<RectTransform>();
        layer.SetParent(rt, false); layer.anchorMin = Vector2.zero; layer.anchorMax = Vector2.one; layer.sizeDelta = Vector2.zero;

        var manager = new GameObject("Level90Manager");
        var level = manager.AddComponent<Level90Controller>();
        level.levelRoot = rt; level.dragLayer = layer;
        level.winPanel = Find(canvas.transform, "Win").gameObject; level.losePanel = Find(canvas.transform, "Lose").gameObject;
        level.winPanel.SetActive(false); level.losePanel.SetActive(false);
        level.girl = girl; level.it = it; level.cut1 = cut1; level.cut2 = cut2; level.cut3 = cut3; level.cut6 = cut6; level.radio = radio;
        level.helpButton = help; level.hideButton = hide;
        level.knife = knife; level.sponge = sponge; level.bucket = bucket; level.waterBucket = water; level.balloon = balloon;
        level.policeCard = police.GetComponent<L90Tap>(); level.radioTap = radioZone.GetComponent<L90Tap>();
        level.bgm = Load<AudioClip>(Root + "Audio/BG_Horror.mp3");
        level.tapSfx = Load<AudioClip>(Root + "Audio/Tap_Item.wav");
        level.winSound = winSound; level.loseSound = loseSound;
        level.vSanta = V("Santa"); level.vSantaOut = V("SantaOut");
        level.vPolice = V("Police"); level.vPoliceCard = V("PoliceCard"); level.vPoliceOut = V("PoliceOut");
        level.vDoctor = V("Doctor"); level.vDoctorOut = V("DoctorOut");
        level.vDoll = V("Doll"); level.vDollOut = V("DollOut");
        level.vDad = V("Dad"); level.vDadOut = V("DadOut");
        level.vFire = V("Firefighters"); level.vFirePhone = V("FirefightersPhone"); level.vFireOut = V("FirefightersOut");

        var hand = Find(canvas.transform, "TUT");
        if (hand != null) {
            var hint = manager.AddComponent<L90Hint>(); hint.hand = (RectTransform)hand;
            level.hint = hint; hand.gameObject.SetActive(false);
        } else log.AppendLine("TUT hand not found");

        if (levelText != null) { levelText.text = "LEVEL 90"; PrefabUtility.RecordPrefabInstancePropertyModifications(levelText); }
        if (titleText != null) { titleText.text = "Help the girl choose someone she can trust"; PrefabUtility.RecordPrefabInstancePropertyModifications(titleText); }
        var header = Object.FindFirstObjectByType<LevelHeaderUI>(); if (header != null) header.UpdateStepDisplay(0, 7, false);

        var win = level.winPanel.GetComponent<RawImage>(); var lose = level.losePanel.GetComponent<RawImage>();
        var winTex = AssetDatabase.LoadAssetAtPath<Texture2D>("Assets/Game/05 Assets/UI/Levels/Icon/level_90 win.png");
        var loseTex = AssetDatabase.LoadAssetAtPath<Texture2D>("Assets/Game/05 Assets/UI/Levels/Icon/level_90 lose.png");
        if (win != null && winTex != null) win.texture = winTex; else log.AppendLine("No level_90 win.png: Win panel image not replaced");
        if (lose != null && loseTex != null) lose.texture = loseTex; else log.AppendLine("No level_90 lose.png: Lose panel image not replaced");

        var fitter = rt.GetComponent<L104Fitter>(); Canvas.ForceUpdateCanvases(); if (fitter != null) fitter.Apply();
        EditorSceneManager.MarkSceneDirty(scene); EditorSceneManager.SaveScene(scene); AssetDatabase.SaveAssets();
        return "Built " + ScenePath + "\n" + log;
    }

    static SkeletonGraphic Spine(string name, RectTransform parent, Material mat) {
        var data = Load<SkeletonDataAsset>(Root + "Anims/" + name + "/" + name + "_SkeletonData.asset");
        var sg = SkeletonGraphic.NewSkeletonGraphicGameObject(data, parent, mat);
        sg.name = "SkeletonGraphic (" + name + ")"; sg.raycastTarget = false;
        var r = sg.rectTransform; r.anchorMin = r.anchorMax = r.pivot = new Vector2(.5f, .5f);
        r.anchoredPosition = Vector2.zero; r.sizeDelta = new Vector2(1080, 1380); r.localScale = Vector3.one;
        return sg;
    }

    static RectTransform Zone(string name, RectTransform parent, Vector2 pos, Vector2 size) {
        var r = new GameObject(name, typeof(RectTransform)).GetComponent<RectTransform>();
        r.SetParent(parent, false); r.anchoredPosition = pos; r.sizeDelta = size;
        return r;
    }

    static L90Draggable Item(string name, RectTransform parent, string idle, string drag, Vector2 pos, Vector2 hit) {
        var r = Zone(name, parent, pos, hit);
        var img = r.gameObject.AddComponent<Image>(); img.color = new Color(1, 1, 1, 0); img.raycastTarget = true;
        r.gameObject.AddComponent<CanvasGroup>();
        var d = r.gameObject.AddComponent<L90Draggable>(); d.itemName = name;
        d.idleVisual = Visual("Idle", r, S(idle), true); d.dragVisual = Visual("Drag", r, S(drag), false);
        return d;
    }

    static GameObject Visual(string name, RectTransform parent, Sprite sprite, bool active) {
        var r = Zone(name, parent, Vector2.zero, Vector2.one * 100);
        var img = r.gameObject.AddComponent<Image>(); img.sprite = sprite; img.raycastTarget = false;
        if (sprite != null) img.SetNativeSize();
        r.gameObject.SetActive(active);
        return r.gameObject;
    }

    static Button MakeButton(string name, RectTransform parent, string sprite, string label, Vector2 pos, Font font) {
        var r = Zone(name, parent, pos, new Vector2(379, 139));
        var img = r.gameObject.AddComponent<Image>(); img.sprite = S(sprite);
        var b = r.gameObject.AddComponent<Button>(); b.targetGraphic = img;
        var tr = Zone("Text", r, Vector2.zero, Vector2.zero); tr.anchorMin = Vector2.zero; tr.anchorMax = Vector2.one;
        var t = tr.gameObject.AddComponent<Text>(); t.text = label; t.alignment = TextAnchor.MiddleCenter;
        t.fontSize = 60; t.color = Color.white; t.raycastTarget = false; if (font != null) t.font = font;
        var o = tr.gameObject.AddComponent<Outline>(); o.effectColor = new Color(0, 0, 0, .6f); o.effectDistance = new Vector2(3, -3);
        return b;
    }
}
#endif
