using System.Collections.Generic;
using DG.Tweening;
using TMPro;
using UnityEngine;
using UnityEngine.UI;

namespace Playable
{
    public class GameManager : MonoBehaviour
    {
        public static GameManager Instance;

        [Header("Luna Field")] [LunaPlaygroundField("Total Event For CTA")] [SerializeField]
        private int _totalEvent;

        [LunaPlaygroundField("End Time")] [SerializeField]
        private int _endTime = 30;

        [LunaPlaygroundAsset("Background Music")] [SerializeField]
        private AudioClip _backgroundMusic;

        [LunaPlaygroundAsset("Background Texture")] [SerializeField]
        private Texture2D _backgroundTexture;

        [LunaPlaygroundField("Background Color")] [SerializeField]
        private Color _backgroundColor = Color.white;

        [SerializeField] private Image _progressCount;
        [SerializeField] private TMP_Text _txtCount;
        [SerializeField] private TMP_Text _txtTime;
        [SerializeField] private List<Button> _btnCTA;
        [SerializeField] private Button _endCardButton;
        [SerializeField] private Image _background;

        private int _quantityEvent = -1;
        private float _currentTime;
        private Tween _countdown;
        private bool _ended;

        private void Awake()
        {
            Instance = this;
        }

        private void Start()
        {
            _endCardButton.gameObject.SetActive(false);
            _endCardButton.onClick.AddListener(OnEndCardClick);
            foreach (var t in _btnCTA)
            {
                t.onClick.AddListener(EndGame);
            }

            if (_backgroundTexture) _background.sprite = CreateSprite(_backgroundTexture);
            if (_backgroundMusic) AudioManager.Instance.PlayMusic(_backgroundMusic);
            _background.color = _backgroundColor;
            CountEvent();
            CountdownEndGame();
        }

        private void OnDestroy()
        {
            _countdown?.Kill();
            if (_endCardButton != null) _endCardButton.onClick.RemoveListener(OnEndCardClick);
            foreach (var t in _btnCTA)
            {
                if (t != null) t.onClick.RemoveListener(EndGame);
            }
            if (Instance == this) Instance = null;
        }

        public void EndGame()
        {
            if (_ended) return;
            _ended = true;
            _countdown?.Kill();
            Item.SetAllInteractable(false);
            Target.SetAllInteractable(false);
            _endCardButton.interactable = false;
            _endCardButton.gameObject.SetActive(true);
            Luna.Unity.LifeCycle.GameEnded();
        }

        private void LateUpdate()
        {
            // Let the EventSystem finish the last gameplay gesture before accepting a new click.
            if (_ended && !_endCardButton.interactable && Input.touchCount == 0 && !Input.GetMouseButton(0))
                _endCardButton.interactable = true;
        }

        private void OnEndCardClick()
        {
            if (!_ended || !_endCardButton.interactable) return;
            Luna.Unity.Playable.InstallFullGame();
        }

        public void CountEvent()
        {
            if (_ended) return;
            _quantityEvent++;
            _txtCount.text = _quantityEvent + " / " + _totalEvent;
            _progressCount.fillAmount = (float)_quantityEvent / _totalEvent;
            if (_quantityEvent >= _totalEvent)
            {
                EndGame();
            }
        }

        public void CountdownEndGame()
        {
            if (_ended) return;
            _countdown?.Kill();
            _currentTime = _endTime;
            UpdateText(_currentTime);

            _countdown = DOTween.To(() => _currentTime, x => _currentTime = x, 0f, _endTime)
                .SetEase(Ease.Linear)
                .OnUpdate(() => UpdateText(_currentTime))
                .OnComplete(() =>
                {
                    _countdown = null;
                    EndGame();
                });
        }

        private void UpdateText(float time)
        {
            _txtTime.text = Mathf.CeilToInt(time).ToString();
        }

        protected Sprite CreateSprite(Texture2D texture)
        {
            return Sprite.Create(
                texture,
                new Rect(0f, 0f, texture.width, texture.height),
                new Vector2(0.5f, 0.5f));
        }
    }
}