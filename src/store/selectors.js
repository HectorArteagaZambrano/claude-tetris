'use strict';

/** Funciones que derivan datos del estado sin almacenarlos en él. */
(function (Tetris) {
  /** Fila Y donde aterrizaría la pieza actual (para dibujar el "fantasma"). */
  function selectGhostY(state) {
    return Tetris.board.landingY(state.board, state.current);
  }

  Tetris.selectors = { selectGhostY };
})((window.Tetris = window.Tetris || {}));
