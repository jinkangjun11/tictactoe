import { createGame, playMove } from './game.js';

const cells = [...document.querySelectorAll('[data-cell]')];
const status = document.querySelector('#status');
const statusLabel = document.querySelector('#status-label');
const nextButton = document.querySelector('#next-round');
const resetButton = document.querySelector('#reset-scores');
const scoreEls = { X: document.querySelector('#score-x'), O: document.querySelector('#score-o') };
const scoreKey = 'tic-tac-toe-scores-v1';
let game = createGame();
let scores = loadScores();
let roundScored = false;

function loadScores() {
  try {
    const saved = JSON.parse(localStorage.getItem(scoreKey));
    return saved && Number.isInteger(saved.X) && Number.isInteger(saved.O) ? saved : { X: 0, O: 0 };
  } catch {
    return { X: 0, O: 0 };
  }
}

function saveScores() {
  try { localStorage.setItem(scoreKey, JSON.stringify(scores)); } catch { /* Storage may be disabled. */ }
}

function render() {
  cells.forEach((cell, index) => {
    const mark = game.board[index];
    cell.textContent = mark ?? '';
    cell.classList.toggle('mark-x', mark === 'X');
    cell.classList.toggle('mark-o', mark === 'O');
    cell.classList.toggle('winning-cell', game.winningLine?.includes(index) ?? false);
    cell.disabled = Boolean(mark || game.winner || game.isDraw);
    cell.setAttribute('aria-label', `칸 ${index + 1}${mark ? `, ${mark}` : ', 비어 있음'}`);
  });

  status.classList.toggle('is-finished', Boolean(game.winner || game.isDraw));
  if (game.winner) {
    statusLabel.textContent = `${game.winner} 승리!`;
    if (!roundScored) {
      scores[game.winner] += 1;
      roundScored = true;
      saveScores();
    }
    nextButton.hidden = false;
  } else if (game.isDraw) {
    statusLabel.textContent = '무승부예요';
    nextButton.hidden = false;
  } else {
    statusLabel.textContent = `${game.currentPlayer} 차례`;
    nextButton.hidden = true;
  }

  scoreEls.X.textContent = scores.X;
  scoreEls.O.textContent = scores.O;
  document.querySelector('#player-x').classList.toggle('is-active', !game.winner && !game.isDraw && game.currentPlayer === 'X');
  document.querySelector('#player-o').classList.toggle('is-active', !game.winner && !game.isDraw && game.currentPlayer === 'O');
}

cells.forEach((cell, index) => cell.addEventListener('click', () => {
  game = playMove(game, index);
  render();
}));

nextButton.addEventListener('click', () => {
  game = createGame();
  roundScored = false;
  render();
  cells[0].focus();
});

resetButton.addEventListener('click', () => {
  scores = { X: 0, O: 0 };
  game = createGame();
  roundScored = false;
  saveScores();
  render();
  cells[0].focus();
});

render();
