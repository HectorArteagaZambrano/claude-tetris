'use strict';

/**
 * Lógica pura del tablero y las piezas. Ninguna función muta sus argumentos
 * ni toca el DOM, por lo que pueden usarse con seguridad dentro de reducers.
 */
(function (Tetris) {
  const { COLS, ROWS, SHAPES } = Tetris;

  function createBoard() {
    return Array.from({ length: ROWS }, () => new Array(COLS).fill(0));
  }

  function randomPieceType() {
    return Math.floor(Math.random() * Tetris.PIECE_TYPES) + 1;
  }

  /** Crea una pieza nueva centrada en la fila superior. */
  function createPiece(type) {
    const shape = SHAPES[type].map(row => [...row]);
    const x = Math.floor(COLS / 2) - Math.floor(shape[0].length / 2);
    return { type, shape, x, y: 0 };
  }

  /** Recorre las celdas ocupadas de una forma con su fila/columna local. */
  function forEachCell(shape, callback) {
    for (let r = 0; r < shape.length; r++) {
      for (let c = 0; c < shape[r].length; c++) {
        if (shape[r][c]) callback(r, c, shape[r][c]);
      }
    }
  }

  /** ¿La forma colisiona con las paredes, el suelo o bloques ya fijados? */
  function collides(board, shape, ox, oy) {
    let hit = false;
    forEachCell(shape, (r, c) => {
      const x = ox + c;
      const y = oy + r;
      if (x < 0 || x >= COLS || y >= ROWS) hit = true;
      else if (y >= 0 && board[y][x]) hit = true;
    });
    return hit;
  }

  function rotateClockwise(shape) {
    const rows = shape.length;
    const cols = shape[0].length;
    const result = Array.from({ length: cols }, () => new Array(rows).fill(0));
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        result[c][rows - 1 - r] = shape[r][c];
      }
    }
    return result;
  }

  /**
   * Devuelve la pieza rotada aplicando el primer kick que no colisione,
   * o `null` si ninguno cabe.
   */
  function rotatePiece(board, piece) {
    const shape = rotateClockwise(piece.shape);
    for (const kick of Tetris.ROTATION_KICKS) {
      if (!collides(board, shape, piece.x + kick, piece.y)) {
        return { ...piece, shape, x: piece.x + kick };
      }
    }
    return null;
  }

  /** Devuelve un tablero nuevo con la pieza fijada. */
  function mergePiece(board, piece) {
    const result = board.map(row => [...row]);
    forEachCell(piece.shape, (r, c, value) => {
      result[piece.y + r][piece.x + c] = value;
    });
    return result;
  }

  /** Elimina las filas completas. Devuelve el nuevo tablero y cuántas se borraron. */
  function clearFullRows(board) {
    const remaining = board.filter(row => row.some(cell => cell === 0));
    const cleared = ROWS - remaining.length;
    const emptyRows = Array.from({ length: cleared }, () => new Array(COLS).fill(0));
    return { board: [...emptyRows, ...remaining], cleared };
  }

  /** Fila Y en la que aterrizaría la pieza si cayera en vertical. */
  function landingY(board, piece) {
    let y = piece.y;
    while (!collides(board, piece.shape, piece.x, y + 1)) y++;
    return y;
  }

  Tetris.board = {
    createBoard,
    randomPieceType,
    createPiece,
    forEachCell,
    collides,
    rotatePiece,
    mergePiece,
    clearFullRows,
    landingY,
  };
})((window.Tetris = window.Tetris || {}));
