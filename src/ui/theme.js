'use strict';

/** Toggle claro/oscuro. Es preferencia de UI (no estado del juego); por defecto oscuro. */
(function (Tetris) {
  const STORAGE_KEY = 'tetris-theme';
  const root = document.documentElement;

  function savedTheme() {
    try {
      return localStorage.getItem(STORAGE_KEY) === 'light' ? 'light' : 'dark';
    } catch (e) {
      return 'dark';
    }
  }

  function bindTheme(onChange) {
    const button = document.getElementById('theme-toggle');
    const label = document.getElementById('theme-label');

    function apply(theme) {
      if (theme === 'light') root.setAttribute('data-theme', 'light');
      else root.removeAttribute('data-theme');
      button.setAttribute('aria-checked', String(theme === 'light'));
      label.textContent = theme === 'light' ? 'Claro' : 'Oscuro';
    }

    apply(savedTheme());

    button.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      apply(next);
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch (e) {}
      button.blur(); // evita que Espacio (caída) reactive el botón
      onChange();
    });
  }

  Tetris.bindTheme = bindTheme;
})((window.Tetris = window.Tetris || {}));
