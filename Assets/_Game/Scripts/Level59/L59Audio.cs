using UnityEngine;

// Audio for Level 59 (Luna friendly).
// Browsers block audio until the first user gesture, so BGM / title voice are
// re-started on the first touch if they did not actually start.
public class L59Audio : MonoBehaviour
{
    private AudioSource bgm;
    private AudioSource sfx;
    private AudioSource voice;

    private bool wantBgm;           // BGM should be playing
    private AudioClip pendingVoice; // voice requested before audio was unlocked
    private bool unlocked;

    private void Awake()
    {
        // Reuse an AudioSource already placed on this object (e.g. BGM set in the Inspector).
        AudioSource existing = GetComponent<AudioSource>();
        if (existing != null)
        {
            existing.playOnAwake = false;
            existing.Stop();
            existing.loop = true;
            bgm = existing;
        }
        else
        {
            bgm = CreateSource(true);
        }
        sfx = CreateSource(false);
        voice = CreateSource(false);
    }

    private AudioSource CreateSource(bool loop)
    {
        AudioSource s = gameObject.AddComponent<AudioSource>();
        s.playOnAwake = false;
        s.loop = loop;
        return s;
    }

    private void Update()
    {
        if (unlocked) return;
        // If the voice is audibly playing, audio is not blocked -> nothing to replay later.
        if (pendingVoice != null && voice.isPlaying && voice.time > 0.05f) pendingVoice = null;
        if (Input.GetMouseButtonDown(0) || Input.touchCount > 0)
        {
            unlocked = true;
            if (wantBgm && bgm.clip != null && !bgm.isPlaying) bgm.Play();
            if (pendingVoice != null && !voice.isPlaying)
            {
                voice.clip = pendingVoice;
                voice.Play();
            }
            pendingVoice = null;
        }
    }

    public void PlayBgm(AudioClip clip, float volume)
    {
        if (clip == null) return;
        wantBgm = true;
        bgm.clip = clip;
        bgm.volume = volume;
        bgm.loop = true;
        bgm.Play();
    }

    public void StopBgm()
    {
        wantBgm = false;
        if (bgm != null) bgm.Stop();
    }

    public void PlaySfx(AudioClip clip)
    {
        if (clip != null) sfx.PlayOneShot(clip);
    }

    public void PlayVoice(AudioClip clip)
    {
        if (clip == null) return;
        voice.Stop();
        voice.clip = clip;
        voice.Play();
        if (!unlocked) pendingVoice = clip;
    }
}
