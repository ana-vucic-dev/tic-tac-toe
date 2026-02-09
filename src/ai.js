import { state } from './state.js';

export function getComputerMove() {
  const available = state.board
    .map((cell, i) => (cell === '' ? i : null))
    .filter(i => i !== null);

  return available[Math.floor(Math.random() * available.length)];
}
