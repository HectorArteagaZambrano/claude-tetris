'use strict';

/** Marcador (puntos, líneas, nivel) y overlay de pausa / game over. */
(function (Tetris) {
  const { Status } = Tetris;

  function createHud() {
    const scoreEl = document.getElementById('score');
    const linesEl = document.getElementById('lines');
    const levelEl = document.getElementById('level');
    const overlay = document.getElementById('overlay');
    const overlayTitle = document.getElementById('overlay-title');
    const overlayScore = document.getElementById('overlay-score');

    function renderOverlay(state) {
      const isPlaying = state.status === Status.PLAYING;
      overlay.classList.toggle('hidden', isPlaying);
      if (isPlaying) return;

      if (state.status === Status.GAME_OVER) {
        overlayTitle.textContent = 'GAME OVER';
        overlayScore.textContent = `Puntuación: ${state.score.toLocaleString()}`;
      } else {
        overlayTitle.textContent = 'PAUSA';
        overlayScore.textContent = '';
      }
    }

    return function render(state) {
      scoreEl.textContent = state.score.toLocaleString();
      linesEl.textContent = state.lines;
      levelEl.textContent = state.level;
      renderOverlay(state);
    };
  }

  Tetris.createHud = createHud;
})((window.Tetris = window.Tetris || {}));
