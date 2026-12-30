using UnityEngine;

namespace EscapeBigHead
{
    public enum GameState
    {
        Intro,
        Playing,
        Win,
        Lose
    }

    /// <summary>
    /// Base cho moi level playable. LevelHeaderUI / UIResultPanel (UIBrain) doc trang thai qua PlayableLevel.Current.
    /// </summary>
    public class PlayableLevel : MonoBehaviour
    {
        public static PlayableLevel Current { get; private set; }

        public event System.Action<int, int> OnStepUpdated;

        [SerializeField] protected int requiredStepsToWin = 10;
        [SerializeField] protected GameObject winPanel;
        [SerializeField] protected GameObject losePanel;
        [Header("Fail flash (chi doi alpha)")]
        [SerializeField] protected CanvasGroup failFlash;
        [SerializeField] protected float failFlashMaxAlpha = 0.6f;
        [SerializeField] protected int failFlashCount = 0;        // 0 = nhay mai
        [SerializeField] protected float failFlashPeriod = 0.6f;

        protected System.Collections.IEnumerator FailFlashRoutine()
        {
            if (failFlash == null) yield break;
            failFlash.gameObject.SetActive(true);
            failFlash.blocksRaycasts = false;
            // Nhay lien tuc (ke ca khi popup Lose da hien). failFlashCount > 0 thi chi nhay so lan do.
            int n = 0;
            while (failFlashCount <= 0 || n < failFlashCount)
            {
                float t = 0f;
                while (t < failFlashPeriod)
                {
                    t += Time.deltaTime;
                    float k = t / failFlashPeriod;
                    failFlash.alpha = Mathf.Sin(k * Mathf.PI) * failFlashMaxAlpha;
                    yield return null;
                }
                n = n + 1;
            }
            failFlash.alpha = 0f;
            failFlash.gameObject.SetActive(false);
        }

        public int CompletedSteps { get; protected set; }
        public int RequiredStepsToWin { get { return requiredStepsToWin; } }
        public GameState CurrentState { get; protected set; }

        protected virtual void Awake()
        {
            Current = this;
            CurrentState = GameState.Intro;
            if (winPanel != null) winPanel.SetActive(false);
            if (losePanel != null) losePanel.SetActive(false);
        }

        protected void AddStep()
        {
            CompletedSteps = CompletedSteps + 1;
            if (OnStepUpdated != null) OnStepUpdated(CompletedSteps, requiredStepsToWin);
        }

        public virtual void TriggerTimeoutLose()
        {
            if (CurrentState != GameState.Playing) return;
            ShowLosePanel();
        }

        protected void ShowLosePanel()
        {
            CurrentState = GameState.Lose;
            Luna.Unity.LifeCycle.GameEnded();
            if (losePanel != null) losePanel.SetActive(true);
        }

        protected void ShowWinPanel()
        {
            CurrentState = GameState.Win;
            Luna.Unity.LifeCycle.GameEnded();
            if (winPanel != null) winPanel.SetActive(true);
        }

        public virtual void OnCTAButtonClicked()
        {
            Luna.Unity.Playable.InstallFullGame();
        }
    }
}
