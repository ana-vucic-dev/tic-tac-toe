import { state } from './state.js';

export const winConditions = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
];

function checkWinner() {
  for (const condition of winConditions) {
    const [a, b, c] = condition;

    if (
      state.board[a] &&
      state.board[a] === state.board[b] &&
      state.board[a] === state.board[c]
    ) {
      return condition;
    }
  }

  return null;
}

export function applyWin() {
  state.gameActive = false;
  state.roundComplete = true;

  if (state.currentPlayer === 'X') {
    state.scores.player++;
  } else {
    state.scores.computer++;
  }
}

function isDraw() {
  return !state.board.includes('');
}

export function applyDraw() {
  state.scores.draws++;
  state.gameActive = false;
  state.roundComplete = true;
}

export function checkResult() {
  const winningCells = checkWinner();

  if (winningCells) {
    return {
      type: 'win',
      winner: state.currentPlayer,
      cells: winningCells
    };
  }

  if (isDraw()) {
    return { type: 'draw' };
  }

  return { type: 'continue' };
}

export function placeMark(index) {
  state.board[index] = state.currentPlayer;

  return checkResult();
}

export function switchPlayer() {
  state.currentPlayer = state.currentPlayer === 'X' ? 'O' : 'X';
  return state.currentPlayer;
}

export function advanceRound() {
  state.board = Array(9).fill('');
  state.gameActive = true;
  state.roundComplete = false;
  state.round++;
}

export function resetGame() {
  state.board = Array(9).fill('');
  state.gameActive = true;
  state.roundComplete = false;
  state.round = 1;
  state.currentPlayer = 'X';
  state.scores.player = 0;
  state.scores.computer = 0;
  state.scores.draws = 0;
}
