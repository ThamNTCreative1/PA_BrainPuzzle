using UnityEngine;

/// <summary>
/// Single entry point for all Luna playable lifecycle / CTA calls.
/// </summary>
public static class LunaPlayableAdapter
{
    private static bool gameEndedSent;

    public static void GameStarted()
    {
        gameEndedSent = false;
        Luna.Unity.LifeCycle.GameStarted();
#if UNITY_EDITOR
        Debug.Log("[Luna] GameStarted");
#endif
    }

    public static void GameEnded()
    {
        if (gameEndedSent) return;
        gameEndedSent = true;
        Luna.Unity.LifeCycle.GameEnded();
#if UNITY_EDITOR
        Debug.Log("[Luna] GameEnded");
#endif
    }

    public static void InstallFullGame()
    {
        Luna.Unity.Playable.InstallFullGame();
#if UNITY_EDITOR
        Debug.Log("[Luna] InstallFullGame (Click on CTA)");
#endif
    }
}
