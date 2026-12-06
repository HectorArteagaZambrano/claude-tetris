'use strict';

/** Dibujo en los canvas del tablero y de la pieza siguiente. */
(function (Tetris) {
  const { COLS, ROWS, BLOCK, COLORS } = Tetris;
  const { forEachCell } = Tetris.board;

  const HIGHLIGHT_COLOR = 'rgba(255,255,255,0.12)';
  const GHOST_ALPHA = 0.2;
  const NEXT_GRID_SIZE = 4; // la pieza siguiente se centra en una rejilla de 4x4

  function createRenderer(boardCanvas, nextCanvas) {
    const ctx = boardCanvas.getContext('2d');
    const nextCtx = nextCanvas.getContext('2d');

    function drawBlock(context, x, y, colorIndex, alpha = 1) {
      context.globalAlpha = alpha;
      context.fillStyle = COLORS[colorIndex];
      context.fillRect(x * BLOCK + 1, y * BLOCK + 1, BLOCK - 2, BLOCK - 2);
      context.fillStyle = HIGHLIGHT_COLOR;
      context.fillRect(x * BLOCK + 1, y * BLOCK + 1, BLOCK - 2, 4);
      context.globalAlpha = 1;
    }

    function drawGrid() {
      ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue('--grid').trim();
      ctx.lineWidth = 0.5;
      ctx.beginPath();
      for (let c = 1; c < COLS; c++) {
        ctx.moveTo(c * BLOCK, 0);
        ctx.lineTo(c * BLOCK, ROWS * BLOCK);
      }
      for (let r = 1; r < ROWS; r++) {
        ctx.moveTo(0, r * BLOCK);
        ctx.lineTo(COLS * BLOCK, r * BLOCK);
      }
      ctx.stroke();
    }

    function drawBoardCells(board) {
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          if (board[r][c]) drawBlock(ctx, c, r, board[r][c]);
        }
      }
    }

    function drawPiece(piece, y, alpha) {
      forEachCell(piece.shape, (r, c, value) => {
        drawBlock(ctx, piece.x + c, y + r, value, alpha);
      });
    }

    function renderBoard(state) {
      ctx.clearRect(0, 0, boardCanvas.width, boardCanvas.height);
      drawGrid();
      drawBoardCells(state.board);
      drawPiece(state.current, Tetris.selectors.selectGhostY(state), GHOST_ALPHA);
      drawPiece(state.current, state.current.y, 1);
    }

    function renderNext(state) {
      nextCtx.clearRect(0, 0, nextCanvas.width, nextCanvas.height);
      const { shape } = state.next;
      const offX = Math.floor((NEXT_GRID_SIZE - shape[0].length) / 2);
      const offY = Math.floor((NEXT_GRID_SIZE - shape.length) / 2);
      forEachCell(shape, (r, c, value) => {
        drawBlock(nextCtx, offX + c, offY + r, value);
      });
    }

    let lastNext = null;

    /** Redibuja el tablero siempre y la pieza siguiente solo si cambió. */
    return function render(state) {
      renderBoard(state);
      if (state.next !== lastNext) {
        lastNext = state.next;
        renderNext(state);
      }
    };
  }

  Tetris.createRenderer = createRenderer;
})((window.Tetris = window.Tetris || {}));
