#if UNITY_EDITOR
using UnityEditor;
using UnityEditor.SceneManagement;
using UnityEngine;
using UnityEngine.UI;
using EscapeBigHead;

public static class Level104Builder {
    static Transform Find(Transform root,string name) {
        foreach(var t in root.GetComponentsInChildren<Transform>(true)) if(t.name==name) return t;
        return null;
    }
    static AudioClip Audio(string path) { return AssetDatabase.LoadAssetAtPath<AudioClip>("Assets/"+path); }
    static void SetRef(Object obj,string field,Object value) { var so=new SerializedObject(obj);so.FindProperty(field).objectReferenceValue=value;so.ApplyModifiedPropertiesWithoutUndo(); }
    public static string Build() {
        const string path="Assets/Scenes/Level104.unity";
        if(AssetDatabase.LoadAssetAtPath<SceneAsset>(path)==null && !AssetDatabase.CopyAsset("Assets/Scenes/SampleScene.unity",path)) return "Could not copy source scene";
        var scene=EditorSceneManager.OpenScene(path,OpenSceneMode.Single);
        if(Object.FindFirstObjectByType<Level104Controller>()!=null) return "Scene already built; refusing to overwrite.";
        var canvas=Object.FindFirstObjectByType<Canvas>();
        var old=Find(canvas.transform,"Level59"); if(old!=null) Object.DestroyImmediate(old.gameObject);
        var oldManager=Object.FindFirstObjectByType<Level59Controller>(); if(oldManager!=null) Object.DestroyImmediate(oldManager.gameObject);
        var prefab=AssetDatabase.LoadAssetAtPath<GameObject>("Assets/_Game/Level104/Level104.prefab");
        var root=(GameObject)PrefabUtility.InstantiatePrefab(prefab,canvas.transform);
        root.name="Level104";
        PrefabUtility.UnpackPrefabInstance(root,PrefabUnpackMode.Completely,InteractionMode.AutomatedAction);
        root.transform.SetSiblingIndex(1);
        // A UI flipbook replaces the package-dependent UI particle renderer.
        var fx=Find(root.transform,"LightningFX");
        if(fx!=null) {
            foreach(var p in fx.GetComponentsInChildren<ParticleSystem>(true)) if(p!=null && p.transform!=fx) Object.DestroyImmediate(p.gameObject);
            var image=fx.GetComponent<Image>(); if(image==null) image=fx.gameObject.AddComponent<Image>();
            image.raycastTarget=false; image.color=Color.white;
            var texture=AssetDatabase.LoadAssetAtPath<Texture2D>("Assets/Fx/Texture/lightning_v2_3x3.png");
            var frames=new Sprite[9];
            for(int i=0;i<9;i++) {
                frames[i]=Sprite.Create(texture,new Rect((i%3)*texture.width/3,(2-i/3)*texture.height/3,texture.width/3,texture.height/3),new Vector2(.5f,.5f),100);
                AssetDatabase.CreateAsset(frames[i],"Assets/_Game/Level104/LightningFrame"+i+".asset");
            }
            var flip=fx.gameObject.AddComponent<L104Lightning>();flip.frames=frames;image.sprite=frames[0];flip.Setup();fx.SetAsLastSibling();
        }
        var manager=new GameObject("Level104Manager"); var level=manager.AddComponent<Level104Controller>();
        level.levelRoot=(RectTransform)root.transform;
        var layer=new GameObject("DragLayer",typeof(RectTransform)); layer.transform.SetParent(root.transform,false);
        level.dragLayer=(RectTransform)layer.transform;
        level.dragLayer.anchorMin=Vector2.zero;level.dragLayer.anchorMax=Vector2.one;level.dragLayer.sizeDelta=Vector2.zero;
        level.winPanel=Find(canvas.transform,"Win").gameObject;level.losePanel=Find(canvas.transform,"Lose").gameObject;
        level.winPanel.SetActive(false);level.losePanel.SetActive(false);
        level.bgm=Audio("Game/03 Audios/Music/BGM_Halloween_104.ogg");
        level.moneySound=Audio("Game/03 Audios/Sound level/common/kaching-money-sound-fx.ogg");
        // Reuse the result jingles already configured for the existing playable.
        var oldScript=AssetDatabase.LoadAssetAtPath<MonoScript>("Assets/_Game/Scripts/Level59/Level59Controller.cs");
        var original=EditorSceneManager.OpenScene("Assets/Scenes/SampleScene.unity",OpenSceneMode.Additive);
        foreach(var r in original.GetRootGameObjects()) {
            var l=r.GetComponent<Level59Controller>(); if(l==null) continue;
            var so=new SerializedObject(l);level.winSound=so.FindProperty("winResultClip").objectReferenceValue as AudioClip;level.loseSound=so.FindProperty("loseClip").objectReferenceValue as AudioClip;
        }
        EditorSceneManager.CloseScene(original,true);UnityEngine.SceneManagement.SceneManager.SetActiveScene(scene);
        var fitter=root.AddComponent<L104Fitter>();
        fitter.header=(RectTransform)Find(canvas.transform,"HeaderUI Variant");fitter.footer=(RectTransform)Find(canvas.transform,"Footer Variant");
        var hand=Find(canvas.transform,"TUT");
        if(hand!=null) {
            var oldTutorial=hand.GetComponent<TutorialHandController>();if(oldTutorial!=null) Object.DestroyImmediate(oldTutorial);
            var hint=manager.AddComponent<L104Hint>();hint.level=level;hint.hand=(RectTransform)hand;
            hint.wallAnchor=Find(root.transform,"HintAnchor_Wall") as RectTransform;hint.floorAnchor=Find(root.transform,"HintAnchor_Floor") as RectTransform;
            level.hint=hint;hand.gameObject.SetActive(false);
        }
        // Decorative graphics must not hide draggable items or drop zones.
        foreach(var g in root.GetComponentsInChildren<Graphic>(true)) g.raycastTarget=false;
        foreach(var d in root.GetComponentsInChildren<L104Draggable>(true)) {
            var g=d.GetComponent<Graphic>();if(g!=null) g.raycastTarget=true;
            for(int i=0;i<d.transform.childCount;i++) d.transform.GetChild(i).gameObject.SetActive(i==0);
        }
        foreach(var r in root.GetComponentsInChildren<L104Receiver>(true)) { var g=r.GetComponent<Graphic>();if(g!=null) g.raycastTarget=true;r.Initialize(); }
        var luna=Object.FindFirstObjectByType<LunaController>();
        if(luna!=null) {
            var so=new SerializedObject(luna);so.FindProperty("TimePlay").floatValue=90;so.FindProperty("CountPlay").intValue=0;so.ApplyModifiedPropertiesWithoutUndo(); var lt=so.FindProperty("levelText").objectReferenceValue as Text;var title=so.FindProperty("titleText").objectReferenceValue as Text;
            if(lt!=null) {lt.text="LEVEL 104";PrefabUtility.RecordPrefabInstancePropertyModifications(lt);}if(title!=null) {title.text="Help her reinforce the house";PrefabUtility.RecordPrefabInstancePropertyModifications(title);}
        }
        var header=Object.FindFirstObjectByType<LevelHeaderUI>();if(header!=null) header.UpdateStepDisplay(0,15,false);
        // Result backgrounds keep their original layout but show the matching Level 104 artwork.
        var win=level.winPanel.GetComponent<RawImage>();var lose=level.losePanel.GetComponent<RawImage>();
        if(win!=null && win.texture!=null && win.texture.name.Contains("59")) win.texture=AssetDatabase.LoadAssetAtPath<Texture2D>("Assets/Game/05 Assets/UI/Levels/Icon/level_104 win.png");
        if(lose!=null && lose.texture!=null && lose.texture.name.Contains("59")) lose.texture=AssetDatabase.LoadAssetAtPath<Texture2D>("Assets/Game/05 Assets/UI/Levels/Icon/level_104 lose.png");
        Canvas.ForceUpdateCanvases();fitter.Apply();
        EditorSceneManager.MarkSceneDirty(scene);EditorSceneManager.SaveScene(scene);AssetDatabase.SaveAssets();
        return "Created "+path+" with "+root.GetComponentsInChildren<L104Receiver>(true).Length+" receivers and "+root.GetComponentsInChildren<L104Draggable>(true).Length+" items.";
    }
}
#endif
