'use strict';

/**
 * Tipos de acción y action creators.
 *
 * Los reducers deben ser puros, así que la aleatoriedad (qué pieza viene
 * después) se resuelve aquí y viaja dentro de la acción como `nextType`.
 */
(function (Tetris) {
  const { randomPieceType } = Tetris.board;

  const ActionTypes = {
    RESTART: 'RESTART',
    TOGGLE_PAUSE: 'TOGGLE_PAUSE',
    MOVE: 'MOVE',
    ROTATE: 'ROTATE',
    TICK: 'TICK',
    SOFT_DROP: 'SOFT_DROP',
    HARD_DROP: 'HARD_DROP',
  };

  const actions = {
    restart: () => ({
      type: ActionTypes.RESTART,
      currentType: randomPieceType(),
      nextType: randomPieceType(),
    }),
    togglePause: () => ({ type: ActionTypes.TOGGLE_PAUSE }),
    move: dx => ({ type: ActionTypes.MOVE, dx }),
    rotate: () => ({ type: ActionTypes.ROTATE }),
    tick: () => ({ type: ActionTypes.TICK, nextType: randomPieceType() }),
    softDrop: () => ({ type: ActionTypes.SOFT_DROP, nextType: randomPieceType() }),
    hardDrop: () => ({ type: ActionTypes.HARD_DROP, nextType: randomPieceType() }),
  };

  Tetris.ActionTypes = ActionTypes;
  Tetris.actions = actions;
})((window.Tetris = window.Tetris || {}));
