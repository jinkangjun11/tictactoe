import test from 'node:test';
import assert from 'node:assert/strict';
import { createGame, playMove } from '../src/game.js';

const play = (moves) => moves.reduce((game, move) => playMove(game, move), createGame());

test('starts with an empty board and X to move', () => {
  const game = createGame();
  assert.equal(game.currentPlayer, 'X');
  assert.deepEqual(game.board, Array(9).fill(null));
  assert.equal(game.winner, null);
  assert.equal(game.isDraw, false);
});

test('alternates turns and places marks in the chosen cells', () => {
  const game = play([0, 4]);
  assert.deepEqual(game.board.slice(0, 5), ['X', null, null, null, 'O']);
  assert.equal(game.currentPlayer, 'X');
});

test('detects a win and records the winning line', () => {
  const game = play([0, 3, 1, 4, 2]);
  assert.equal(game.winner, 'X');
  assert.deepEqual(game.winningLine, [0, 1, 2]);
  assert.deepEqual(game.board.slice(0, 3), ['X', 'X', 'X']);
});

test('detects a draw without declaring a winner', () => {
  const game = play([0, 1, 2, 4, 3, 5, 7, 6, 8]);
  assert.equal(game.winner, null);
  assert.equal(game.isDraw, true);
});

test('does not overwrite an occupied cell or change turn', () => {
  const game = playMove(playMove(createGame(), 0), 0);
  assert.equal(game.board[0], 'X');
  assert.equal(game.currentPlayer, 'O');
});

test('rejects out-of-range moves and moves after the game ends', () => {
  const start = createGame();
  assert.equal(playMove(start, -1), start);
  assert.equal(playMove(start, 9), start);
  const finished = play([0, 3, 1, 4, 2]);
  assert.equal(playMove(finished, 8), finished);
});
