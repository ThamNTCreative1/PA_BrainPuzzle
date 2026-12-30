using System;
using UnityEngine;

/// <summary>
/// Base chung cho moi level (Level123, Level65, ...).
/// LunaController / LevelHeaderUI / UIResultPanel chi lam viec qua lop nay
/// nen dung chung duoc cho tat ca scene.
/// </summary>
public abstract class LevelControllerBase : MonoBehaviour
{
    /// <summary>Level dang chay trong scene.</summary>
    public static LevelControllerBase Current { get; protected set; }

    public GameState CurrentState { get; protected set; }

    public abstract int CompletedSteps { get; }
    public abstract int RequiredStepsToWin { get; }

    public event Action<int, int> OnStepUpdated;

    protected void RaiseStepUpdated(int completed, int total)
    {
        if (OnStepUpdated != null) OnStepUpdated(completed, total);
    }

    public abstract void TriggerTimeoutLose();
    public abstract void OnCTAButtonClicked();
}
