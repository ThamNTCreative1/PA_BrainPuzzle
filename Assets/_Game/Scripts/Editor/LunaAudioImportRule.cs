#if UNITY_EDITOR
using UnityEditor;
using UnityEngine;

// Luna reads raw samples with AudioClip.GetData when exporting. That fails for compressed/streamed
// clips ("Cannot get data on compressed samples ...") and the clip is dropped from the build.
// Force every audio clip to Decompress On Load + Preload, including platform overrides.
public class LunaAudioImportRule : AssetPostprocessor {
    static readonly string[] Platforms = { "WebGL", "Standalone", "Android", "iPhone" };

    void OnPreprocessAudio() {
        if (!assetPath.StartsWith("Assets/")) return;
        var imp = (AudioImporter)assetImporter;
        imp.loadInBackground = false;
        var st = imp.defaultSampleSettings;
        if (st.loadType != AudioClipLoadType.DecompressOnLoad || !st.preloadAudioData) {
            st.loadType = AudioClipLoadType.DecompressOnLoad; st.preloadAudioData = true;
            imp.defaultSampleSettings = st;
        }
        for (int i = 0; i < Platforms.Length; i++) {
            if (!imp.ContainsSampleSettingsOverride(Platforms[i])) continue;
            var o = imp.GetOverrideSampleSettings(Platforms[i]);
            if (o.loadType == AudioClipLoadType.DecompressOnLoad && o.preloadAudioData) continue;
            o.loadType = AudioClipLoadType.DecompressOnLoad; o.preloadAudioData = true;
            imp.SetOverrideSampleSettings(Platforms[i], o);
        }
    }
}
#endif
