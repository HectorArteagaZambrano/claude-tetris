'use strict';

/**
 * Implementación manual y mínima de Redux.
 *
 * Contrato (idéntico al de Redux):
 *   - El estado vive en un único árbol, solo se modifica con `dispatch(action)`.
 *   - El `reducer` es una función pura: (state, action) => nuevoState.
 *   - Los suscriptores se notifican después de cada dispatch.
 */
(function (Tetris) {
  function createStore(reducer, preloadedState) {
    let state = preloadedState;
    let listeners = [];
    let isDispatching = false;

    function getState() {
      return state;
    }

    function subscribe(listener) {
      listeners.push(listener);
      return function unsubscribe() {
        listeners = listeners.filter(l => l !== listener);
      };
    }

    function dispatch(action) {
      if (!action || typeof action.type !== 'string') {
        throw new Error('Las acciones deben ser objetos con un "type" de tipo string.');
      }
      if (isDispatching) {
        throw new Error('Un reducer no puede despachar acciones.');
      }

      try {
        isDispatching = true;
        state = reducer(state, action);
      } finally {
        isDispatching = false;
      }

      // Copia para que (des)suscribirse durante la notificación sea seguro.
      listeners.slice().forEach(listener => listener());
      return action;
    }

    // Acción interna para que el reducer calcule el estado inicial.
    dispatch({ type: '@@INIT' });

    return { getState, subscribe, dispatch };
  }

  Tetris.createStore = createStore;
})((window.Tetris = window.Tetris || {}));
