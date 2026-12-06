# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Vanilla JavaScript Tetris (HTML5 Canvas + CSS). No dependencies, no `package.json`, no build, no tests, no linter. The README and UI text are in Spanish.

## Running

Open `index.html` directly in a browser, or serve statically (e.g. `python -m http.server 8000`) and visit `http://localhost:8000`. Verify changes manually in the browser.

## Architecture

Classic scripts (no ES modules, so `index.html` still opens via `file://`) sharing one global namespace `window.Tetris`. Script order in `index.html` matters. Relies on DOM ids in `index.html` (`board`, `next-canvas`, `score`, `lines`, `level`, `overlay`, `overlay-title`, `overlay-score`, `restart-btn`).

Hand-written Redux; the state is the only source of truth and every change goes through `store.dispatch(action)`.

- `src/game/constants.js`: sizes, `COLORS`/`SHAPES` (indexed by piece type 1–7, index 0 is `null`; edit both together), scoring and speed constants.
- `src/game/board.js`: pure board/piece logic (`collides`, `rotatePiece` with kicks, `mergePiece`, `clearFullRows`, `landingY`). Never mutates arguments.
- `src/store/actions.js`: `ActionTypes` and creators. Randomness lives here (`nextType` travels in the action) so the reducer stays pure.
- `src/store/reducer.js`: `gameReducer` with state `{board, current, next, score, lines, level, dropInterval, status}`; `status` is `playing|paused|gameover`. Hard drop, soft drop and tick all end in `lockPiece()`, which merges, clears lines, scores and spawns (game over if the spawn collides).
- `src/ui/`: `renderer.js` (canvas), `hud.js` (score + overlay), `input.js` (keys/button → actions), `gameLoop.js` (rAF gravity timer that only dispatches `tick`; resets `lastTime` on start).
- **Canvas size is hard-coded in HTML** (`300x600` board, `120x120` preview). If `COLS`, `ROWS` or `BLOCK` change, update the canvas attributes.
