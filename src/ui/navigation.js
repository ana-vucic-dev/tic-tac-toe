let currentIndex = 0;
let cells = [];

export function initNavigation() {
  cells = document.querySelectorAll('#game-board .cell');

  cells[0]?.focus();

  cells.forEach((cell, index) => {
    cell.addEventListener('focus', () => {
      currentIndex = index;
    });
  });

  document.addEventListener('keydown', handleNavigation);
}

function handleNavigation(e) {
  if (!e.key.startsWith('Arrow')) {
    return;
  }

  if (document.querySelector('.open-navbar')) {
    return;
  }

  e.preventDefault();

  const boardSize = 3;
  let newIndex = currentIndex;

  switch (e.key) {
    case 'ArrowUp':
      newIndex -= boardSize;
      break;

    case 'ArrowDown':
      newIndex += boardSize;
      break;

    case 'ArrowLeft':
      newIndex--;
      break;

    case 'ArrowRight':
      newIndex++;
      break;

    case 'Enter':
    case ' ':
      cells[currentIndex]?.click();
      return;
  }

  if (newIndex >= 0 && newIndex < cells.length) {
    currentIndex = newIndex;
    cells[currentIndex].focus();
  }
}

export function resetNavigation() {
  currentIndex = 0;
  cells[0]?.focus();
}
