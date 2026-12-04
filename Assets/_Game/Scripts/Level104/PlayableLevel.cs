using System;
public interface IPlayableLevel {
    GameState CurrentState { get; }
    int CompletedSteps { get; }
    int RequiredStepsToWin { get; }
    event Action<int,int> OnStepUpdated;
    void TriggerTimeoutLose();
    void OnCTAButtonClicked();
}
public static class PlayableLevel {
    public static IPlayableLevel Current {
        get {
            if(Level107Controller.Instance!=null) return Level107Controller.Instance;
            if(Level104Controller.Instance!=null) return Level104Controller.Instance;
            return Level59Controller.Instance;
        }
    }
}
