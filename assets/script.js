(() => {
  const drawer = document.querySelector('[data-drawer]');
  const overlay = document.querySelector('[data-overlay]');
  const openBtn = document.querySelector('[data-open-drawer]');
  const closeBtn = document.querySelector('[data-close-drawer]');

  const open = () => {
    drawer?.classList.add('open');
    overlay?.classList.add('open');
    openBtn?.setAttribute('aria-expanded', 'true');
  };

  const close = () => {
    drawer?.classList.remove('open');
    overlay?.classList.remove('open');
    openBtn?.setAttribute('aria-expanded', 'false');
  };

  openBtn?.addEventListener('click', open);
  closeBtn?.addEventListener('click', close);
  overlay?.addEventListener('click', close);

  // Close on ESC
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
  });

  // Close drawer when a menu link is clicked (mobile UX)
  drawer?.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
})();
