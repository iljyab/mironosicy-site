(() => {
  const albums = document.getElementById('gallery-albums');
  albums.dataset.enhanced = '';

  albums.querySelectorAll('.album-toggle').forEach((toggle) => {
    toggle.addEventListener('click', () => {
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));
    });
  });
})();
