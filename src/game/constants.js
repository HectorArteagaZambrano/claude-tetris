'use strict';

/**
 * Constantes del juego.
 *
 * `COLORS` y `SHAPES` se indexan por tipo de pieza (1-7); el índice 0 es
 * `null` porque en el tablero 0 significa "celda vacía". Si se añade o
 * reordena una pieza hay que editar ambos arrays a la vez.
 *
 * Si cambian COLS, ROWS o BLOCK hay que actualizar el tamaño de los
 * <canvas> en index.html.
 */
(function (Tetris) {
  Tetris.COLS = 10;
  Tetris.ROWS = 20;
  Tetris.BLOCK = 30;

  Tetris.PIECE_TYPES = 7;

  Tetris.COLORS = [
    null,
    '#4dd0e1', // I - cyan
    '#ffd54f', // O - yellow
    '#ba68c8', // T - purple
    '#81c784', // S - green
    '#e57373', // Z - red
    '#90caf9', // J - pale blue
    '#ffb74d', // L - orange
  ];

  Tetris.SHAPES = [
    null,
    [[0, 0, 0, 0], [1, 1, 1, 1], [0, 0, 0, 0], [0, 0, 0, 0]], // I
    [[2, 2], [2, 2]],                                         // O
    [[0, 3, 0], [3, 3, 3], [0, 0, 0]],                        // T
    [[0, 4, 4], [4, 4, 0], [0, 0, 0]],                        // S
    [[5, 5, 0], [0, 5, 5], [0, 0, 0]],                        // Z
    [[6, 0, 0], [6, 6, 6], [0, 0, 0]],                        // J
    [[0, 0, 7], [7, 7, 7], [0, 0, 0]],                        // L
  ];

  // Puntos por número de líneas eliminadas de golpe (se multiplican por el nivel).
  Tetris.LINE_SCORES = [0, 100, 300, 500, 800];

  Tetris.LINES_PER_LEVEL = 10;
  Tetris.MAX_DROP_INTERVAL = 1000; // ms por caída en el nivel 1
  Tetris.MIN_DROP_INTERVAL = 100;
  Tetris.DROP_INTERVAL_STEP = 90;  // ms que se restan por nivel

  // Intentos de desplazamiento horizontal al rotar (wall kicks simples).
  Tetris.ROTATION_KICKS = [0, -1, 1, -2, 2];
})((window.Tetris = window.Tetris || {}));
