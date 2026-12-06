'use strict';

/**
 * Bucle de gravedad. Solo mide el tiempo y despacha `tick`; no dibuja
 * (el render ocurre al cambiar el estado) ni conoce las reglas del juego.
 */
(function (Tetris) {
  function createGameLoop(store) {
    let rafId = null;
    let running = false;
    let lastTime = 0;
    let accumulated = 0;

    function frame(timestamp) {
      if (!running) return;

      accumulated += timestamp - lastTime;
      lastTime = timestamp;

      if (accumulated >= store.getState().dropInterval) {
        accumulated = 0;
        // El tick puede terminar la partida y detener el bucle (ver main.js).
        store.dispatch(Tetris.actions.tick());
        if (!running) return;
      }
      rafId = requestAnimationFrame(frame);
    }

    function start() {
      if (running) return;
      running = true;
      accumulated = 0;
      // Reiniciar lastTime evita un dt enorme en el primer frame tras una pausa.
      lastTime = performance.now();
      rafId = requestAnimationFrame(frame);
    }

    function stop() {
      running = false;
      cancelAnimationFrame(rafId);
    }

    return { start, stop };
  }

  Tetris.createGameLoop = createGameLoop;
})((window.Tetris = window.Tetris || {}));
