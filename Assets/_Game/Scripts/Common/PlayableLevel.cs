using System;
public enum GameState { Playing = 0, Win, Lose }
public interface IPlayableLevel {
    GameState CurrentState { get; }
    int CompletedSteps { get; }
    int RequiredStepsToWin { get; }
    event Action<int,int> OnStepUpdated;
    void TriggerTimeoutLose();
    void OnCTAButtonClicked();
}
public static class PlayableLevel {
    public static IPlayableLevel Current { get { return Level90Controller.Instance; } }
}
