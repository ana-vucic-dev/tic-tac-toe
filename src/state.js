export const WINNING_SCORE = 5;

export const state = {
  board: Array(9).fill(''),
  currentPlayer: 'X',
  mode: 'casual',
  gameActive: true,
  roundComplete: false,
  round: 1,
  scores: {
    player: 0,
    computer: 0,
    draws: 0
  }
};
