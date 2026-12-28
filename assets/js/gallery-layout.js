(() => {
  const gallery = document.querySelector('.gallery-photos');
  if (!gallery || !window.justifiedLayout || !window.ResizeObserver) return;

  const photos = Array.from(gallery.querySelectorAll('a'));
  const sizes = photos.map((photo) => {
    const image = photo.querySelector('img');
    return {
      width: Number(image.getAttribute('width')),
      height: Number(image.getAttribute('height')),
    };
  });
  let previousWidth = 0;

  const observer = new ResizeObserver(() => {
    const width = gallery.clientWidth;
    if (!width || width === previousWidth) return;

    const layout = window.justifiedLayout(sizes, {
      containerWidth: width,
      containerPadding: 0,
      boxSpacing: 12,
      targetRowHeight: width < 576 ? 140 : 190,
    });

    layout.boxes.forEach(({ left, top, width, height }, index) => {
      Object.assign(photos[index].style, {
        left: `${left}px`,
        top: `${top}px`,
        width: `${width}px`,
        height: `${height}px`,
      });
    });
    gallery.style.height = `${layout.containerHeight}px`;
    gallery.classList.add('is-justified');
    previousWidth = width;
  });

  observer.observe(gallery);
})();
