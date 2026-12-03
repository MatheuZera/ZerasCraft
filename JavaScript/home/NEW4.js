(function () {
  // Modelo ativo padrão (1 a 6)
  const ZWK_ACTIVE_UI_MODEL = 1;

  // Booleanos individuais para testar rapidamente sem sobreposição (se algum for true, tem prioridade)
  const ZWK_UI_TEST_FLAGS = {
    1: false,
    2: false,
    3: false,
    4: false,
    5: false,
    6: false
  };

  const bars = Array.from(document.querySelectorAll('#zwkFixedUiSuite .zwk-fix-bar'));
  if (!bars.length) return;

  function resolveActiveModelId() {
    const flagged = Object.keys(ZWK_UI_TEST_FLAGS).find((key) => Boolean(ZWK_UI_TEST_FLAGS[key]));
    return flagged ? Number(flagged) : Number(ZWK_ACTIVE_UI_MODEL);
  }

  function applyActiveUiModel(modelId) {
    bars.forEach((bar) => {
      const id = Number(bar.dataset.uiModel);
      bar.classList.toggle('is-hidden', id !== Number(modelId));
    });
  }

  // Permite alternar na consola ou por script: zwkSetActiveUiModel(2)
  window.zwkSetActiveUiModel = function (modelId) {
    applyActiveUiModel(modelId);
  };

  bars.forEach((bar) => {
    const closeBtn = bar.querySelector('.zwk-fix-close');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        bar.classList.add('is-hidden');
      });
    }

    const copyBtn = bar.querySelector('.zwk-fix-copy-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        const textToCopy = copyBtn.dataset.copy || '';
        if (!textToCopy || !navigator.clipboard || !navigator.clipboard.writeText) return;

        const icon = copyBtn.querySelector('i');
        const label = copyBtn.querySelector('span');

        navigator.clipboard.writeText(textToCopy).then(() => {
          if (label) label.textContent = 'OK';
          if (icon) {
            icon.classList.remove('fa-copy');
            icon.classList.add('fa-check');
          }
          window.setTimeout(() => {
            if (label) label.textContent = 'IP';
            if (icon) {
              icon.classList.remove('fa-check');
              icon.classList.add('fa-copy');
            }
          }, 1500);
        }).catch(() => { });
      });
    }

    const audioBtn = bar.querySelector('.zwk-fix-audio-toggle');
    if (audioBtn) {
      let playing = false;
      audioBtn.addEventListener('click', () => {
        playing = !playing;
        const icon = audioBtn.querySelector('i');
        const label = audioBtn.querySelector('span');
        if (label) label.textContent = playing ? 'PAUSAR' : 'TOCAR';
        if (icon) {
          icon.classList.toggle('fa-play', !playing);
          icon.classList.toggle('fa-pause', playing);
        }
      });
    }
  });

  applyActiveUiModel(resolveActiveModelId());
})();