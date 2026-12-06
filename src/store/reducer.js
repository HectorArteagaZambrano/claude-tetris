'use strict';

/**
 * Reducer del juego: única fuente de verdad de las reglas.
 *
 * Forma del estado:
 *   board        matriz ROWS x COLS (0 = vacío, 1-7 = tipo de pieza)
 *   current      pieza en juego { type, shape, x, y }
 *   next         siguiente pieza
 *   score, lines, level
 *   dropInterval ms entre caídas por gravedad
 *   status       'playing' | 'paused' | 'gameover'
 */
(function (Tetris) {
  const { ActionTypes, LINE_SCORES } = Tetris;
  const { createBoard, createPiece, collides, rotatePiece, mergePiece, clearFullRows, landingY } = Tetris.board;

  const Status = { PLAYING: 'playing', PAUSED: 'paused', GAME_OVER: 'gameover' };

  function levelForLines(lines) {
    return Math.floor(lines / Tetris.LINES_PER_LEVEL) + 1;
  }

  function dropIntervalForLevel(level) {
    const interval = Tetris.MAX_DROP_INTERVAL - (level - 1) * Tetris.DROP_INTERVAL_STEP;
    return Math.max(Tetris.MIN_DROP_INTERVAL, interval);
  }

  function createInitialState(currentType = 1, nextType = 1) {
    return {
      board: createBoard(),
      current: createPiece(currentType),
      next: createPiece(nextType),
      score: 0,
      lines: 0,
      level: 1,
      dropInterval: dropIntervalForLevel(1),
      status: Status.PLAYING,
    };
  }

  /** Fija la pieza actual, puntúa las líneas y hace aparecer la siguiente. */
  function lockPiece(state, nextType) {
    const merged = mergePiece(state.board, state.current);
    const { board, cleared } = clearFullRows(merged);

    const lines = state.lines + cleared;
    const level = levelForLines(lines);
    const score = state.score + (LINE_SCORES[cleared] || 0) * state.level;

    const current = state.next;
    const gameOver = collides(board, current.shape, current.x, current.y);

    return {
      ...state,
      board,
      current,
      next: createPiece(nextType),
      score,
      lines,
      level,
      dropInterval: dropIntervalForLevel(level),
      status: gameOver ? Status.GAME_OVER : state.status,
    };
  }

  function movePiece(state, dx) {
    const { board, current } = state;
    if (collides(board, current.shape, current.x + dx, current.y)) return state;
    return { ...state, current: { ...current, x: current.x + dx } };
  }

  function rotate(state) {
    const rotated = rotatePiece(state.board, state.current);
    return rotated ? { ...state, current: rotated } : state;
  }

  /** Baja una fila; si no puede, fija la pieza. `reward` son los puntos por bajar. */
  function stepDown(state, nextType, reward) {
    const { board, current } = state;
    if (collides(board, current.shape, current.x, current.y + 1)) {
      return lockPiece(state, nextType);
    }
    return {
      ...state,
      current: { ...current, y: current.y + 1 },
      score: state.score + reward,
    };
  }

  function hardDrop(state, nextType) {
    const { board, current } = state;
    const y = landingY(board, current);
    const dropped = {
      ...state,
      current: { ...current, y },
      score: state.score + (y - current.y) * 2,
    };
    return lockPiece(dropped, nextType);
  }

  function togglePause(state) {
    if (state.status === Status.GAME_OVER) return state;
    const status = state.status === Status.PAUSED ? Status.PLAYING : Status.PAUSED;
    return { ...state, status };
  }

  function gameReducer(state = createInitialState(), action) {
    if (action.type === ActionTypes.RESTART) {
      return createInitialState(action.currentType, action.nextType);
    }
    if (action.type === ActionTypes.TOGGLE_PAUSE) {
      return togglePause(state);
    }

    // El resto de acciones solo tienen efecto mientras se está jugando.
    if (state.status !== Status.PLAYING) return state;

    switch (action.type) {
      case ActionTypes.MOVE:      return movePiece(state, action.dx);
      case ActionTypes.ROTATE:    return rotate(state);
      case ActionTypes.TICK:      return stepDown(state, action.nextType, 0);
      case ActionTypes.SOFT_DROP: return stepDown(state, action.nextType, 1);
      case ActionTypes.HARD_DROP: return hardDrop(state, action.nextType);
      default:                    return state;
    }
  }

  Tetris.Status = Status;
  Tetris.gameReducer = gameReducer;
})((window.Tetris = window.Tetris || {}));
