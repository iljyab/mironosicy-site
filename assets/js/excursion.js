(() => {
  const story = document.querySelector('.excursion-story');
  const dialog = document.querySelector('.excursion-image-dialog');
  const image = dialog.querySelector('img');

  story.addEventListener('click', (event) => {
    const link = event.target.closest('.excursion-photos a');
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || !dialog.showModal) return;

    event.preventDefault();
    image.alt = link.querySelector('img').alt;
    image.src = link.href;
    dialog.showModal();
  });

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });

  dialog.addEventListener('close', () => {
    image.removeAttribute('src');
  });
})();
