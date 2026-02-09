import { trapFocus } from './trap-focus.js';

export function initNavbar() {
  const menuButton = document.getElementById('menu-button');
  const bar1 = document.querySelector('.bar1');
  const bar2 = document.querySelector('.bar2');
  const bar3 = document.querySelector('.bar3');
  const navbar = document.querySelector('.navbar');
  const gameContainer = document.getElementById('game-container');

  if (!menuButton || !navbar) return;

  let releaseFocus = null;

  function openMenu() {
    bar1.classList.add('animateBar1');
    bar2.classList.add('animateBar2');
    bar3.classList.add('animateBar3');

    navbar.classList.add('open-navbar');
    navbar.hidden = false;

    navbar.querySelectorAll('button, a').forEach(element => {
      element.tabIndex = 0;
    });

    menuButton.setAttribute('aria-expanded', 'true');
    menuButton.setAttribute('aria-label', 'Close menu');

    gameContainer.setAttribute('aria-hidden', 'true');
    gameContainer.classList.add('is-inactive');

    releaseFocus = trapFocus(navbar);
  }

  function closeMenu() {
    bar1.classList.remove('animateBar1');
    bar2.classList.remove('animateBar2');
    bar3.classList.remove('animateBar3');

    navbar.classList.remove('open-navbar');
    navbar.hidden = true;

    navbar.querySelectorAll('button, a').forEach(element => {
      element.tabIndex = -1;
    });

    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open menu');

    gameContainer.setAttribute('aria-hidden', 'false');
    gameContainer.classList.remove('is-inactive');

    releaseFocus?.();
    menuButton.focus();
  }

  menuButton.addEventListener('click', () => {
    const isOpen = navbar.classList.contains('open-navbar');

    isOpen ? closeMenu() : openMenu();
  });

  navbar.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeMenu();
    }
  });

  document.addEventListener('gameModeConfirmed', () => {
    closeMenu();
  });
}
