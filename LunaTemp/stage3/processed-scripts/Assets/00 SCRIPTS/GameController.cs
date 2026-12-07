using System;
using System.Collections;
using System.Collections.Generic;
using UnityEngine;
using UnityEngine.UI;

public class GameController : MonoBehaviour
{
    [Header("Skeleton")]
    [SerializeField] private List<AnimationController> skeletons;

    [Header("Progress")]
    [SerializeField] private GameObject winScene;
    [SerializeField] private GameObject failScene;

    [SerializeField] private AudioClip stepSound;
    [SerializeField] private bool complete;
    public bool IsComplete { get { return complete; } }
    public bool HasWon { get { return complete && currentStep >= maxStep; } }
    [SerializeField] private int currentStep;
    [SerializeField] private int maxStep;
    [SerializeField] private GameObject normalStep;
    [SerializeField] private GameObject lastStep;
    [SerializeField] private Text currentStepText;
    [SerializeField] private Text maxStepText;
    [SerializeField] private Slider slider;
    [SerializeField] private float DelayComplete;

    [Header("Sub")]
    [SerializeField] private bool hideSubtitles;
    [SerializeField] private float subTime;
    [SerializeField] private string startSub;
    [SerializeField] private List<Sub> subs;
    [SerializeField] private RectTransform sub;
    [SerializeField] private Text subText;
    private Dictionary<GameObject, Sub> subMap;
    private Coroutine subCoroutine;

    public static GameController Ins;
    private void CreateIns()
    {
        if (Ins && Ins != this)
        {
            Destroy(gameObject);
            return;
        }
        Ins = this;
        DontDestroyOnLoad(gameObject);
    }
    private void InitSubMap()
    {
        subMap = new Dictionary<GameObject, Sub>();
        foreach (Sub sub in subs)
        {
            subMap.Add(sub.Item, sub);
        }
    }
    private void Awake()
    {
        currentStep = 0;
        CreateIns();
        InitSubMap();
        currentStepText.text = currentStep.ToString();
        maxStepText.text = maxStep.ToString();
        slider.value = (float)currentStep / maxStep;
    }
    public bool PlayAnimation(GameObject item)
    {
        LockPlay(true);
        bool check = false;
        foreach (AnimationController skeleton in skeletons)
        {
            if (skeleton && skeleton.StartAction(item))
            {
                check = true;
            }
        }
        if (subMap.ContainsKey(item)) ShowSub(subMap[item].SubText, subMap[item].Delay);

        if (!check)
        {
            LockPlay(false);
            return false;
        }
        UpdateStep();
        return true;
    }
    public void UpdateStep()
    {
        UpdateStep(DelayComplete, null);
    }

    public void UpdateStep(float winDelay, Func<bool> winAnimationStarted)
    {
        if (complete || currentStep >= maxStep) return;
        if (normalStep && lastStep && currentStep >= maxStep - 2)
        {
            Invoke(nameof(ShowLast), 0.5f);
        }
        currentStep++;
        currentStepText.text = currentStep.ToString();
        slider.value = (float)currentStep / maxStep;
        MovePlayed?.Invoke();
        if (stepSound) AudioController.Ins.PlaySFX(stepSound);
        if (!complete && currentStep >= maxStep) Complete(winDelay, winAnimationStarted);
    }
    private void ShowLast()
    {
        normalStep.SetActive(false);
        lastStep.SetActive(true);
    }
    public void LockPlay(bool isLock)
    {
        SetLockPlay?.Invoke(isLock);
    }
    public void Complete(float delay)
    {
        Complete(delay, null);
    }

    private void Complete(float delay, Func<bool> resultReady)
    {
        if (complete) return;
        complete = true;
        StartCoroutine(CompleteAfterTime(delay, resultReady));
    }
    private void Start()
    {
        AudioController.Ins.PlayMusic();
        ShowSub(startSub, 0);
    }
    public void ShowSub(string text, float delay)
    {
        if (hideSubtitles || string.IsNullOrEmpty(text)) return;
        if (subCoroutine != null) StopCoroutine(subCoroutine);

        subCoroutine = StartCoroutine(ActiveSub(text, delay));
    }
    public Action OnEnd;
    public Action OnComplete;
    public Action OnRetry;
    public void RestartAttempt()
    {
        failScene.SetActive(false);
        complete = false;
        currentStep = 0;
        currentStepText.text = "0";
        slider.value = 0f;
        OnRetry?.Invoke();
    }
    public event Action MovePlayed;
    public void LoseFromMove(float delay)
    {
        if (complete) return;
        Complete(delay);
        MovePlayed?.Invoke();
    }
    public Action<bool> SetLockPlay;
    private IEnumerator ActiveSub(string text, float delay)
    {
        yield return new WaitForSeconds(delay);
        subText.text = text;
        sub.gameObject.SetActive(true);
        yield return new WaitForSeconds(subTime);
        sub.gameObject.SetActive(false);
    }
    private IEnumerator CompleteAfterTime(float delay, Func<bool> resultReady)
    {
        OnEnd?.Invoke();
        while (resultReady != null && !resultReady()) yield return null;
        yield return new WaitForSeconds(delay);
        End(currentStep >= maxStep);
        OnComplete?.Invoke();
    }
    private void End(bool isDone)
    {
        if (isDone) winScene.SetActive(true);
        else failScene.SetActive(true);
    }
}
[System.Serializable]
public struct Sub
{
    public GameObject Item;
    public float Delay;
    public string SubText;
}




