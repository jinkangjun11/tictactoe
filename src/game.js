export const WINNING_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

export function createGame() {
  return { board: Array(9).fill(null), currentPlayer: 'X', winner: null, winningLine: null, isDraw: false };
}

export function playMove(game, index) {
  if (!Number.isInteger(index) || index < 0 || index > 8) return game;
  if (game.winner || game.isDraw || game.board[index]) return game;

  const board = [...game.board];
  board[index] = game.currentPlayer;
  const winningLine = WINNING_LINES.find((line) => line.every((cell) => board[cell] === game.currentPlayer)) ?? null;
  const winner = winningLine ? game.currentPlayer : null;
  const isDraw = !winner && board.every(Boolean);

  return {
    board,
    currentPlayer: winner || isDraw ? game.currentPlayer : game.currentPlayer === 'X' ? 'O' : 'X',
    winner,
    winningLine,
    isDraw,
  };
}
