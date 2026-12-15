document.querySelectorAll('[data-interactive-map]').forEach(container => {
  const overlay = container.querySelector('.contacts__overlay');
  const frame = container.querySelector('iframe');
  if (!overlay || !frame) return;

  const lockMap = () => {
    container.classList.remove('is-active');
    overlay.classList.remove('hidden');
    frame.tabIndex = -1;
  };
  const unlockMap = event => {
    container.classList.add('is-active');
    overlay.classList.add('hidden');
    frame.tabIndex = 0;
    if (event.detail === 0) frame.focus();
  };

  overlay.addEventListener('click', unlockMap);
  document.addEventListener('click', event => {
    if (!container.contains(event.target)) lockMap();
  });
  container.addEventListener('mouseleave', () => {
    if (window.matchMedia('(min-width: 768px)').matches) lockMap();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && container.classList.contains('is-active')) {
      lockMap();
      overlay.focus();
    }
  });
});
