import { setGameMode } from '../game-controller.js';

export function initGameModeModal() {
  const gameModeBtn = document.getElementById('game-mode');
  const dialog = document.getElementById('game-mode-dialog');
  const form = document.getElementById('game-mode-form');
  const cancelBtn = document.getElementById('cancel-mode-btn');

  gameModeBtn.addEventListener('click', () => {
    dialog.showModal();
    form.querySelector('input[name="game-mode"]:checked')?.focus();
  });

  cancelBtn.addEventListener('click', () => {
    dialog.close();
  });

  dialog.addEventListener('click', e => {
    if (e.target === dialog) {
      dialog.close();
    }
  });

  form.addEventListener('submit', e => {
    e.preventDefault();

    const selectedMode = form.querySelector(
      'input[name="game-mode"]:checked'
    ).value;

    setGameMode(selectedMode);
    dialog.close();

    document.dispatchEvent(new CustomEvent('gameModeConfirmed'));
  });
}
