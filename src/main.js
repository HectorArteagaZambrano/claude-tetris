'use strict';

/** Punto de entrada: crea el store y conecta las capas de UI. */
(function (Tetris) {
  const store = Tetris.createStore(Tetris.gameReducer);

  const renderBoard = Tetris.createRenderer(
    document.getElementById('board'),
    document.getElementById('next-canvas')
  );
  const renderHud = Tetris.createHud();
  const loop = Tetris.createGameLoop(store);

  function render() {
    const state = store.getState();
    renderBoard(state);
    renderHud(state);
  }

  // El bucle de gravedad solo corre mientras se está jugando.
  function syncLoop() {
    if (store.getState().status === Tetris.Status.PLAYING) loop.start();
    else loop.stop();
  }

  store.subscribe(render);
  store.subscribe(syncLoop);

  Tetris.bindInput(store);
  Tetris.bindTheme(render); // al cambiar de tema se redibuja el tablero
  store.dispatch(Tetris.actions.restart());
})((window.Tetris = window.Tetris || {}));
