import { winConditions } from './game-logic.js';

function getEmptyCells(board) {
  return board
    .map((cell, i) => (cell === '' ? i : null))
    .filter(i => i !== null);
}

export function getRandomMove(board) {
  const available = getEmptyCells(board);

  return available[Math.floor(Math.random() * available.length)];
}

function isWinner(board, player) {
  let win = false;

  for (const condition of winConditions) {
    if (condition.every(index => board[index] === player)) {
      win = true;
      break;
    }
  }

  return win;
}

function minimax(newBoard, player) {
  const emptyCells = getEmptyCells(newBoard);

  if (isWinner(newBoard, 'X')) {
    return { score: -10 };
  } else if (isWinner(newBoard, 'O')) {
    return { score: 10 };
  } else if (emptyCells.length === 0) {
    return { score: 0 };
  }

  const moves = [];

  for (let i = 0; i < emptyCells.length; i++) {
    const move = {};
    move.index = emptyCells[i];

    newBoard[emptyCells[i]] = player;

    if (player === 'O') {
      const result = minimax(newBoard, 'X');
      move.score = result.score;
    } else {
      const result = minimax(newBoard, 'O');
      move.score = result.score;
    }

    newBoard[emptyCells[i]] = '';
    moves.push(move);
  }

  let bestMove;

  if (player === 'O') {
    let bestScore = -Infinity;

    for (let i = 0; i < moves.length; i++) {
      if (moves[i].score > bestScore) {
        bestScore = moves[i].score;
        bestMove = i;
      }
    }
  } else {
    let bestScore = Infinity;

    for (let i = 0; i < moves.length; i++) {
      if (moves[i].score < bestScore) {
        bestScore = moves[i].score;
        bestMove = i;
      }
    }
  }

  return moves[bestMove];
}

export function getMinimaxMove(board) {
  const AI_ACCURACY = 0.8;

  if (Math.random() < AI_ACCURACY) {
    return minimax([...board], 'O').index;
  }

  return getRandomMove(board);
}
