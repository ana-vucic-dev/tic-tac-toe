import { state } from '../state.js';

const playerScoreSpan = document.getElementById('player-score');
const computerScoreSpan = document.getElementById('computer-score');
const drawsSpan = document.getElementById('draws');

const gameStatus = document.getElementById('game-status');
const liveRegion = document.getElementById('live-region');

export function updateScoresUI() {
  playerScoreSpan.textContent = state.scores.player;
  computerScoreSpan.textContent = state.scores.computer;
  drawsSpan.textContent = state.scores.draws;
}

export function getTurnStatus(player) {
  return player === 'X'
    ? { status: "X's turn!", live: 'Your turn.' }
    : { status: "O's turn!", live: "Computer's turn." };
}

export function getRoundStatus(player, round) {
  return `${player === 'X' ? 'You win' : 'Computer wins'} round ${round}!`;
}

export function getDrawStatus() {
  return `It's a draw!`;
}

export function getWinStatus(winner) {
  return `${winner === 'X' ? 'You' : 'Computer'} won the match! Play again?`;
}

export function getReloadMatchStatus(winner) {
  return winner === 'X'
    ? 'You won! Play again?'
    : 'Computer won! Up for a rematch?';
}

export function updateStatus(text, liveText = text) {
  gameStatus.textContent = text;
  liveRegion.textContent = liveText;
}

export function renderMove(cell, player) {
  cell.classList.add(player.toLowerCase());

  cell.setAttribute('aria-label', `${cell.dataset.cellValue}, ${player}`);
}

export function highlightWinningCells(cells, indices, player) {
  indices.forEach(i => {
    cells[i].classList.add('won', player.toLowerCase());
  });
}

export function resetBoardUI(board, cells) {
  board.classList.remove('game-over');

  cells.forEach(cell => {
    cell.classList.remove('x', 'o', 'won');
    cell.setAttribute('aria-label', `${cell.dataset.cellValue}`);
  });
}
