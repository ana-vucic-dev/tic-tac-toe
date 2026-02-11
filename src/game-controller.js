import { state, WINNING_SCORE } from './state.js';
import { getRandomMove, getMinimaxMove } from './ai.js';

import {
  placeMark,
  applyWin,
  applyDraw,
  switchPlayer,
  checkResult,
  advanceRound,
  resetGame
} from './game-logic.js';

import {
  updateScoresUI,
  getTurnStatus,
  getRoundStatus,
  getDrawStatus,
  getWinStatus,
  getReloadMatchStatus,
  updateStatus,
  highlightWinningCells,
  resetBoardUI,
  renderMove
} from './ui/game-ui.js';

import { resetNavigation } from './ui/navigation.js';

const board = document.getElementById('game-board');
const cells = document.querySelectorAll('.cell');

const nextRoundBtn = document.getElementById('next-round-btn');
const restartBtn = document.getElementById('restart-btn');

function saveGame() {
  localStorage.setItem('TicTacToeGame', JSON.stringify(state));
}

function loadGame() {
  const saved = localStorage.getItem('TicTacToeGame');

  if (!saved) return;
  Object.assign(state, JSON.parse(saved));
  renderGame();
}

function renderGame() {
  renderBoard();
  renderStatus();
  updateModeIndicator();
}

function renderBoard() {
  state.board.forEach((mark, index) => {
    if (mark === 'X') {
      cells[index].classList.add('x');
    }

    if (mark === 'O') {
      cells[index].classList.add('o');
    }

    cells[index].style.pointerEvents =
      mark || !state.gameActive ? 'none' : 'auto';

    cells[index].setAttribute(
      'aria-label',
      `${cells[index].dataset.cellValue}, ${mark ? mark : 'empty'}`
    );

    cells[index].setAttribute(
      'aria-disabled',
      mark || !state.gameActive ? 'true' : 'false'
    );
  });

  const result = checkResult();

  if (result.type === 'win') {
    highlightWinningCells(cells, result.cells, result.winner);
  }

  nextRoundBtn.disabled = !state.roundComplete;
  nextRoundBtn.setAttribute('aria-disabled', !state.roundComplete);
}

function renderStatus() {
  if (state.round === 1 && !state.roundComplete) {
    const { status, live } = getTurnStatus(state.currentPlayer);
    updateStatus(status, live);
  } else {
    if (
      state.scores.player === WINNING_SCORE ||
      state.scores.computer === WINNING_SCORE
    ) {
      const winner = state.scores.player === WINNING_SCORE ? 'X' : 'O';
      updateStatus(getReloadMatchStatus(winner));
      blockGameAfterWin();
    } else {
      if (state.roundComplete) {
        const result = checkResult();

        if (result.type === 'win') {
          updateStatus(getRoundStatus(state.currentPlayer, state.round));
        } else if (result.type === 'draw') {
          updateStatus(getDrawStatus());
        }
      } else {
        const { status, live } = getTurnStatus(state.currentPlayer);
        updateStatus(status, live);
      }
    }
  }
}

function enableCells() {
  cells.forEach(cell => {
    cell.addEventListener('click', handleClick);
    cell.setAttribute('aria-disabled', 'false');
  });
}

function disableCells() {
  cells.forEach(cell => {
    cell.removeEventListener('click', handleClick);
    cell.setAttribute('aria-disabled', 'true');
  });
}

function updateModeIndicator() {
  const modeIndicator = document.getElementById('mode-indicator');

  modeIndicator.textContent =
    state.mode === 'casual' ? 'Casual Mode' : 'AI Mode';
}

export function setGameMode(mode) {
  if (state.mode === mode) return;

  state.mode = mode;

  resetGame();
  saveGame();
  renderGame();
  updateScoresUI();
  resetBoardUI(board, cells);
  enableCells();

  updateModeIndicator();
}

function getComputerMove() {
  if (state.mode === 'casual') {
    return getRandomMove(state.board);
  }

  if (state.mode === 'ai') {
    return getMinimaxMove(state.board);
  }
}

function computerMove() {
  if (!state.gameActive || state.currentPlayer !== 'O') {
    return;
  }

  const index = getComputerMove();
  const cell = cells[index];

  const result = placeMark(index);

  renderMove(cell, 'O');
  handleResult(result);
}

function handleClick(e) {
  const clickedCell = e.target.closest('.cell');
  if (!clickedCell) return;

  const index = Number.parseInt(clickedCell.dataset.cellIndex, 10);

  if (
    !state.gameActive ||
    state.board[index] !== '' ||
    state.currentPlayer === 'O'
  ) {
    return;
  }

  const result = placeMark(index);

  renderMove(clickedCell, 'X');
  handleResult(result);
}

function endMatch() {
  state.gameActive = false;
  state.roundComplete = true;

  const winner = state.scores.player === WINNING_SCORE ? 'X' : 'O';
  updateStatus(getWinStatus(winner));

  disableCells();
}

function handleResult(result) {
  if (result.type === 'win') {
    applyWin();
    saveGame();
    highlightWinningCells(cells, result.cells, result.winner);
    renderGame();
    updateScoresUI();

    if (
      state.scores.player === WINNING_SCORE ||
      state.scores.computer === WINNING_SCORE
    ) {
      endMatch();
    } else {
      updateStatus(getRoundStatus(state.currentPlayer, state.round));
      saveGame();
      renderGame();
    }

    board.classList.add('game-over');
    return;
  }

  if (result.type === 'draw') {
    applyDraw();
    saveGame();
    renderGame();
    updateScoresUI();

    updateStatus(getDrawStatus());
    board.classList.add('game-over');
    return;
  }

  const nextPlayer = switchPlayer();

  const { status, live } = getTurnStatus(nextPlayer);
  updateStatus(status, live);

  if (state.currentPlayer === 'O') {
    setTimeout(computerMove, 1000);
  }
}

function startNewRound() {
  advanceRound();
  resetBoardUI(board, cells);
  resetNavigation();
  saveGame();
  renderGame();

  const { status, live } = getTurnStatus(state.currentPlayer);
  updateStatus(status, live);

  if (state.currentPlayer === 'O') {
    setTimeout(computerMove, 1000);
  }
}

function restartGame() {
  resetGame();
  resetNavigation();
  saveGame();
  renderGame();
  updateScoresUI();
  resetBoardUI(board, cells);
  updateStatus(`X's turn`, 'Game restarted. Your turn.');

  enableCells();
}

function blockGameAfterWin() {
  state.gameActive = false;
  nextRoundBtn.disabled = true;
  nextRoundBtn.setAttribute('aria-disabled', 'true');

  disableCells();
}

export function initGame() {
  loadGame();
  renderGame();
  updateScoresUI();

  cells.forEach(cell => cell.addEventListener('click', handleClick));
  nextRoundBtn.addEventListener('click', startNewRound);
  restartBtn.addEventListener('click', restartGame);
}
