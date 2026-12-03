using System.Collections;
using UnityEngine;
using UnityEngine.UI;
using Spine.Unity;

public class Level93Gameplay : MonoBehaviour
{
    [System.Serializable]
    public class Round
    {
        public string question;
        public AudioClip questionVoice;
        public string[] answers;
        public AudioClip[] answerVoices;
        public int correct;
    }

    [SerializeField] private GameController game;
    [SerializeField] private SkeletonGraphic artwork;
    [SerializeField] private AudioSource voice;
    [SerializeField] private Level93Scratch scratch;
    [SerializeField] private Text question, reply;
    [SerializeField] private GameObject questionBubble, replyBubble, choices;
    [SerializeField] private Button[] buttons;
    [SerializeField] private RectTransform tutorialHand;
    [SerializeField] private Text[] labels;
    [SerializeField] private Round[] rounds;
    [SerializeField] private AudioClip winVoice, failVoice;
    private int round;
    private bool accepting;
    private bool openingDelayPending = true;
    private bool waitingForKillerFace;
    private Spine.Slot killerFace;

    private void Start()
    {
        artwork.Initialize(false);
        killerFace = artwork.Skeleton.FindSlot("killer_jumpscare");
        for (int i = 0; i < buttons.Length; i++)
        {
            int index = i;
            buttons[i].onClick.AddListener(() => Choose(index));
        }
        game.OnRetry += ResetAttempt;
        game.OnEnd += StopDialogue;
        game.OnComplete += HideDialogueOnFail;
        ResetAttempt();
    }

    private void OnDestroy()
    {
        if (!game) return;
        game.OnRetry -= ResetAttempt;
        game.OnEnd -= StopDialogue;
        game.OnComplete -= HideDialogueOnFail;
    }

    private void HideDialogueOnFail()
    {
        if (game.HasWon) return;
        questionBubble.SetActive(false);
        replyBubble.SetActive(false);
    }

    private void StopDialogue()
    {
        StopAllCoroutines();
        waitingForKillerFace = false;
        accepting = false;
        voice.Stop();
        scratch.gameObject.SetActive(false);
        choices.SetActive(false);
    }

    private void ResetAttempt()
    {
        StopDialogue();
        round = 0;
        StartCoroutine(Ask());
    }

    private float Speak(AudioClip clip)
    {
        voice.clip = clip;
        voice.Play();
        return Mathf.Max(1f, clip.length);
    }

    private IEnumerator Ask()
    {
        waitingForKillerFace = false;
        artwork.AnimationState.SetAnimation(0, "Act 1", true);
        Round data = rounds[round];
        replyBubble.SetActive(false);
        if (openingDelayPending)
        {
            openingDelayPending = false;
            questionBubble.SetActive(false);
            yield return new WaitForSeconds(2f);
        }
        questionBubble.SetActive(true);
        question.text = data.question;
        for (int i = 0; i < labels.Length; i++)
        {
            labels[i].text = data.answers[i];
            labels[i].color = Color.black;
        }
        yield return new WaitForSeconds(Speak(data.questionVoice));
        accepting = true;
        tutorialHand.gameObject.SetActive(round == 0);
        choices.SetActive(true);
        if (round == 0)
        {
            tutorialHand.SetParent(buttons[data.correct].transform, false);
            float elapsed = 0f;
            while (accepting)
            {
                float scale = 1f - 0.16f * Mathf.PingPong(elapsed * 2.5f, 1f);
                tutorialHand.localScale = Vector3.one * scale;
                yield return null;
                elapsed += Time.deltaTime;
            }
        }
    }

    private void Choose(int index)
    {
        if (!accepting || game.IsComplete) return;
        accepting = false;
        choices.SetActive(false);
        StartCoroutine(Respond(index));
    }

    private void LateUpdate()
    {
        if (!waitingForKillerFace || killerFace.Attachment == null) return;
        waitingForKillerFace = false;
        HideDialogueOnFail();
        scratch.Play();
    }

    private IEnumerator Respond(int index)
    {
        Round data = rounds[round];
        questionBubble.SetActive(false);
        replyBubble.SetActive(true);
        reply.text = data.answers[index];
        yield return new WaitForSeconds(Speak(data.answerVoices[index]));
        if (index != data.correct)
        {
            waitingForKillerFace = true;
            replyBubble.SetActive(false);
            questionBubble.SetActive(true);
            question.text = "So you were only pretending to be blind";
            artwork.AnimationState.SetAnimation(0, "Thao Tac Sai", false);
            artwork.AnimationState.AddAnimation(0, "Thao Tac Sai_Loop", true, 0);
            yield return new WaitForSeconds(Speak(failVoice));
            while (waitingForKillerFace || scratch.gameObject.activeSelf)
                yield return null;
            game.LoseFromMove(0f);
            yield break;
        }
        else
        {
            round++;
            if (round == rounds.Length)
            {
                reply.text = "Phew, I got away!";
                artwork.AnimationState.SetAnimation(0, "Outro", false);
                artwork.AnimationState.AddAnimation(0, "Outro_Loop", true, 0);
                yield return new WaitForSeconds(Speak(winVoice));
                game.UpdateStep();
                yield break;
            }
            game.UpdateStep();
        }
        yield return Ask();
    }
}
