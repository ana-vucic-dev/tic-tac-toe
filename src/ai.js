export function getRandomMove(board) {
  const available = board
    .map((cell, i) => (cell === '' ? i : null))
    .filter(i => i !== null);

  return available[Math.floor(Math.random() * available.length)];
}

export function getMinimaxMove(board) {
  // TODO: Implement the Minimax algorithm
  return;
}
