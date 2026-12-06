'use strict';

/** Traduce teclado y botones en acciones del store. */
(function (Tetris) {
  const { actions } = Tetris;

  // Cada tecla se asocia a un action creator.
  const KEY_BINDINGS = {
    KeyP: actions.togglePause,
    ArrowLeft: () => actions.move(-1),
    ArrowRight: () => actions.move(1),
    ArrowDown: actions.softDrop,
    ArrowUp: actions.rotate,
    KeyX: actions.rotate,
    Space: actions.hardDrop,
  };

  function bindInput(store) {
    document.addEventListener('keydown', e => {
      const createAction = KEY_BINDINGS[e.code];
      if (!createAction) return;
      e.preventDefault();
      store.dispatch(createAction());
    });

    document.getElementById('restart-btn').addEventListener('click', () => {
      store.dispatch(actions.restart());
    });
  }

  Tetris.bindInput = bindInput;
})((window.Tetris = window.Tetris || {}));
