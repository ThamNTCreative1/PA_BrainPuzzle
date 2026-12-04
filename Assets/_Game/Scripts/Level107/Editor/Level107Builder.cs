#if UNITY_EDITOR
using System.Text;
using UnityEditor;
using UnityEditor.SceneManagement;
using UnityEngine;
using UnityEngine.UI;
using Spine.Unity;
using EscapeBigHead;

// Builds Assets/Scenes/Level107.unity from Level104.unity: only the gameplay node is replaced,
// header/footer/logo/TUT/Win/Lose/LunaController/CTA are kept as they are.
public static class Level107Builder {
    const string ScenePath = "Assets/Scenes/Level107.unity";
    const string SourceScene = "Assets/Scenes/Level104.unity";
    const string PrefabPath = "Assets/_Game/Level107/Level107.prefab";
    const string Sfx = "Assets/Game/03 Audios/Sound level/";
    const string Voice = "Assets/_Game/Level107/Voice/";
    static StringBuilder log;

    [MenuItem("Tools/Level107/Build Scene")]
    static void Menu() { Debug.Log(Build()); }

    static Transform Find(Transform root, string name) {
        foreach (var t in root.GetComponentsInChildren<Transform>(true)) if (t.name == name) return t;
        return null;
    }
    static AudioClip A(string path) {
        var c = AssetDatabase.LoadAssetAtPath<AudioClip>(path);
        if (c == null) log.AppendLine("Missing audio: " + path);
        return c;
    }

    public static string Build() {
        log = new StringBuilder();
        if (AssetDatabase.LoadAssetAtPath<SceneAsset>(ScenePath) == null && !AssetDatabase.CopyAsset(SourceScene, ScenePath)) return "Could not copy " + SourceScene;
        var scene = EditorSceneManager.OpenScene(ScenePath, OpenSceneMode.Single);
        if (Object.FindFirstObjectByType<Level107Controller>() != null) return "Scene already built; refusing to overwrite.";

        var canvas = Object.FindFirstObjectByType<Canvas>().rootCanvas;
        var oldRoot = Find(canvas.transform, "Level104");
        int sibling = oldRoot != null ? oldRoot.GetSiblingIndex() : 1;
        AudioClip winSound = null, loseSound = null;
        var oldLevel = Object.FindFirstObjectByType<Level104Controller>();
        if (oldLevel != null) { winSound = oldLevel.winSound; loseSound = oldLevel.loseSound; Object.DestroyImmediate(oldLevel.gameObject); }
        if (oldRoot != null) Object.DestroyImmediate(oldRoot.gameObject);

        // Gameplay node from the original prefab.
        var prefab = AssetDatabase.LoadAssetAtPath<GameObject>(PrefabPath);
        var root = (GameObject)PrefabUtility.InstantiatePrefab(prefab, canvas.transform);
        PrefabUtility.UnpackPrefabInstance(root, PrefabUnpackMode.Completely, InteractionMode.AutomatedAction);
        root.name = "Level107"; root.transform.SetSiblingIndex(sibling);
        var rt = root.transform;
        foreach (var n in new[] { "TalkStep", "imgBlockInteractive" }) { var t = Find(rt, n); if (t != null) Object.DestroyImmediate(t.gameObject); }
        // Drop the full-game framework (missing scripts) and Physics2D colliders.
        foreach (var t in root.GetComponentsInChildren<Transform>(true)) {
            GameObjectUtility.RemoveMonoBehavioursWithMissingScript(t.gameObject);
            foreach (var c in t.GetComponents<Collider2D>()) Object.DestroyImmediate(c);
        }
        foreach (var g in root.GetComponentsInChildren<Graphic>(true)) g.raycastTarget = false;

        var door = Find(rt, "SkeletonGraphic (door)").GetComponent<SkeletonGraphic>();
        var man = Find(rt, "SkeletonGraphic (man)").GetComponent<SkeletonGraphic>();
        var boi = Find(rt, "SkeletonGraphic (boi)").GetComponent<SkeletonGraphic>();
        string magic = Sfx + "Level_10/Magic.ogg", bubble = Sfx + "Level_64/Bubble Pop.ogg", sparkle = Sfx + "common/Sparkle.ogg";
        string catGirl = Sfx + "Level_75/anime-cat-girl-6731 (mp3cut.net).ogg";

        R(rt, "Bike", 1, true, Sfx + "common/anime-wow-sound-effect.ogg", null).enableOnReceive = new[] { Find(rt, "Window").gameObject };
        R(rt, "Floor", 1, true, magic, "v107_06_floor");
        R(rt, "FloorDrop", 2, false, Sfx + "Level_13/wood put.ogg", "v107_07_dumbbell").enableOnReceive = new[] { Find(rt, "DumbbellFloor").gameObject, Find(rt, "Boy").gameObject };
        var window = R(rt, "Window", 1, false, Sfx + "common/rolling-rotation-swish.ogg", "v107_10_window");
        var wv = Find(rt, "WindowVisual"); window.swapOff = wv.GetChild(0).gameObject; window.swapOn = wv.GetChild(1).gameObject;
        // The bike is tiny and sits inside the window: accept drops on the whole window for it.
        Find(rt, "Bike").GetComponent<L107Receiver>().extraHitArea = (RectTransform)wv;
        R(rt, "Pic", 1, true, Sfx + "common/cartoon-kiss.ogg", "v107_04_poster");
        R(rt, "Mirror", 1, true, sparkle, "v107_05_mirror");
        R(rt, "PC", 1, true, magic, "v107_01_pc");
        R(rt, "Mat", 1, true, bubble, null);
        R(rt, "DumbbellFloor", 1, true, catGirl, "v107_03_gloves");
        R(rt, "Shoes", 1, true, sparkle, "v107_02_shoes");
        R(rt, "Bed", 1, true, bubble, null);
        R(rt, "Controller", 1, true, Sfx + "Level_72/meow.ogg", null);
        var boy = R(rt, "Boy", 1, false, Sfx + "common/Girl/girl-gasp.ogg", "v107_08_outfit");
        boy.sfx2 = A(catGirl); boy.sfx2Delay = 0.6f; boy.voice2 = A(Voice + "v107_09_heels.mp3");
        boy.skeleton = boi; boy.animation = "action2"; boy.loop = true;
        var doorR = R(rt, "Door", 1, false, null, null);
        doorR.requireAllOthers = true; doorR.skeleton = door; doorR.skin = "pink";

        // Draggables: 13 tickets + the dumbbell held by the boy.
        var tickets = Find(rt, "Tickets");
        for (int i = 0; i < tickets.childCount; i++) D(tickets.GetChild(i).gameObject, "Ticket", 1);
        var dumbbell = D(Find(rt, "DumbbellHand").gameObject, "Dumbbell", 2);
        dumbbell.dragSkeleton = boi; dumbbell.dragAnimation = "action1"; dumbbell.idleAnimation = "idle";
        dumbbell.showWhileDragging = dumbbell.transform.GetChild(0).gameObject;

        var manager = new GameObject("Level107Manager");
        var level = manager.AddComponent<Level107Controller>();
        level.levelRoot = (RectTransform)rt;
        var layer = new GameObject("DragLayer", typeof(RectTransform)); layer.transform.SetParent(rt, false);
        level.dragLayer = (RectTransform)layer.transform;
        level.dragLayer.anchorMin = Vector2.zero; level.dragLayer.anchorMax = Vector2.one; level.dragLayer.sizeDelta = Vector2.zero;
        level.winPanel = Find(canvas.transform, "Win").gameObject; level.losePanel = Find(canvas.transform, "Lose").gameObject;
        level.winPanel.SetActive(false); level.losePanel.SetActive(false);
        level.door = door; level.man = man; level.boi = boi;
        level.bgm = A("Assets/_Game/Level107/Audio/BEQ_BMG_V41.mp3");
        level.winSound = winSound; level.loseSound = loseSound;
        level.introVoice = A(Voice + "v107_00_intro.mp3");
        level.roomDoneVoice = A(Voice + "v107_11_roomdone.mp3");
        level.boyfriendVoice = A(Voice + "v107_12_boyfriend.mp3");
        level.revealVoice = A(Voice + "v107_13_reveal.mp3");
        level.winLaugh = A(Sfx + "level_20/girl laughing 33.ogg");
        level.winYay = A(Sfx + "Level_4/vi/cartoon-character-yelling-yay-08-sound-effect-156979063_nw_prev (mp3cut.net).ogg");
        level.winKiss = A(Sfx + "level_24/kisses-90109 (mp3cut.net).ogg");
        level.loseAngry = A(Sfx + "Level_9/Angry_man.ogg");

        var fitter = root.AddComponent<L104Fitter>();
        fitter.header = (RectTransform)Find(canvas.transform, "HeaderUI Variant");
        fitter.footer = (RectTransform)Find(canvas.transform, "Footer Variant");

        var hand = Find(canvas.transform, "TUT");
        if (hand != null) {
            var hint = manager.AddComponent<L107Hint>();
            hint.level = level; hint.hand = (RectTransform)hand;
            hint.floorAnchor = Find(rt, "HintAnchor_Floor") as RectTransform;
            hint.dumbbellAnchor = Find(rt, "HintAnchor_Dumbbell") as RectTransform;
            level.hint = hint; hand.gameObject.SetActive(false);
        } else log.AppendLine("TUT hand not found");

        var luna = Object.FindFirstObjectByType<LunaController>();
        if (luna != null) {
            var so = new SerializedObject(luna);
            var lt = so.FindProperty("levelText").objectReferenceValue as Text;
            var title = so.FindProperty("titleText").objectReferenceValue as Text;
            if (lt != null) { lt.text = "LEVEL 107"; PrefabUtility.RecordPrefabInstancePropertyModifications(lt); }
            if (title != null) { title.text = "Unlock his inner femboy"; PrefabUtility.RecordPrefabInstancePropertyModifications(title); }
        }
        var header = Object.FindFirstObjectByType<LevelHeaderUI>(); if (header != null) header.UpdateStepDisplay(0, 14, false);

        var win = level.winPanel.GetComponent<RawImage>(); var lose = level.losePanel.GetComponent<RawImage>();
        if (win != null) win.texture = AssetDatabase.LoadAssetAtPath<Texture2D>("Assets/Game/05 Assets/UI/Levels/Icon/level_107 win.png");
        if (lose != null) lose.texture = AssetDatabase.LoadAssetAtPath<Texture2D>("Assets/Game/05 Assets/UI/Levels/Icon/level_107 lose.png");

        Canvas.ForceUpdateCanvases(); fitter.Apply();
        EditorSceneManager.MarkSceneDirty(scene); EditorSceneManager.SaveScene(scene); AssetDatabase.SaveAssets();
        return "Created " + ScenePath + ": " + root.GetComponentsInChildren<L107Receiver>(true).Length + " receivers, "
            + root.GetComponentsInChildren<L107Draggable>(true).Length + " items.\n" + log;
    }

    static L107Receiver R(Transform root, string name, int itemId, bool toggle, string sfx, string voice) {
        var t = Find(root, name);
        var r = t.gameObject.AddComponent<L107Receiver>();
        r.elementName = name; r.itemId = itemId; r.toggleChildren = toggle;
        if (sfx != null) r.sfx = A(sfx);
        if (voice != null) r.voice = A(Voice + voice + ".mp3");
        return r;
    }

    static L107Draggable D(GameObject go, string name, int itemId) {
        if (go.GetComponent<CanvasGroup>() == null) go.AddComponent<CanvasGroup>();
        var d = go.AddComponent<L107Draggable>(); d.itemName = name; d.itemId = itemId;
        var g = go.GetComponent<Graphic>(); if (g != null) g.raycastTarget = true;
        return d;
    }
}
#endif
