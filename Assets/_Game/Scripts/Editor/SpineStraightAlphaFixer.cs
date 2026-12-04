#if UNITY_EDITOR
using System.Collections.Generic;
using UnityEditor;
using UnityEngine;
using Spine.Unity;

// Turns on `Straight Alpha Texture` on every Spine material and `Alpha Is Transparency` on its texture
// (atlases are exported without premultiplied alpha). Runs automatically after imports
// and can be run manually from Tools > Spine > Fix Straight Alpha Textures.
public class SpineStraightAlphaFixer : AssetPostprocessor {
    const string StraightProp = "_StraightAlphaInput", StraightKeyword = "_STRAIGHT_ALPHA_INPUT";
    static bool scheduled;

    static void OnPostprocessAllAssets(string[] imported, string[] deleted, string[] moved, string[] movedFrom) {
        for (int i = 0; i < imported.Length; i++) {
            var p = imported[i];
            if (p.EndsWith(".mat") || p.EndsWith(".png") || p.EndsWith(".jpg") || p.EndsWith(".asset")) { Schedule(); return; }
        }
    }

    static void Schedule() {
        if (scheduled) return;
        scheduled = true;
        // Reimporting from inside a postprocessor is unsafe; run on the next editor tick.
        EditorApplication.delayCall += () => { scheduled = false; FixAll(false); };
    }

    [MenuItem("Tools/Spine/Fix Straight Alpha Textures")]
    static void Menu() { Debug.Log("[SpineStraightAlphaFixer] Fixed " + FixAll(true) + " texture(s)."); }

    public static int FixAll(bool verbose) {
        var done = new HashSet<string>();
        var fixedPaths = new List<string>();
        foreach (var guid in AssetDatabase.FindAssets("t:Material", new[] { "Assets" })) {
            var mat = AssetDatabase.LoadAssetAtPath<Material>(AssetDatabase.GUIDToAssetPath(guid));
            if (mat == null || mat.shader == null || !MaterialChecks.UsesSpineShader(mat) || !mat.HasProperty(StraightProp)) continue;
            // 1) Material: turn on `Straight Alpha Texture`.
            if (mat.GetFloat(StraightProp) < 0.5f) {
                mat.SetFloat(StraightProp, 1f); mat.EnableKeyword(StraightKeyword);
                EditorUtility.SetDirty(mat); fixedPaths.Add(AssetDatabase.GetAssetPath(mat));
            }
            // 2) Texture: straight alpha textures need `Alpha Is Transparency`.
            if (!mat.HasProperty("_MainTex")) continue;
            var tex = mat.GetTexture("_MainTex");
            if (tex == null) continue;
            var texPath = AssetDatabase.GetAssetPath(tex);
            if (string.IsNullOrEmpty(texPath) || !done.Add(texPath)) continue;
            var importer = AssetImporter.GetAtPath(texPath) as TextureImporter;
            if (importer == null || importer.alphaIsTransparency) continue;
            importer.alphaIsTransparency = true;
            importer.SaveAndReimport();
            fixedPaths.Add(texPath);
        }
        if (fixedPaths.Count > 0) AssetDatabase.SaveAssets();
        if (verbose || fixedPaths.Count > 0)
            for (int i = 0; i < fixedPaths.Count; i++) Debug.Log("[SpineStraightAlphaFixer] Alpha Is Transparency ON: " + fixedPaths[i]);
        return fixedPaths.Count;
    }
}
#endif
