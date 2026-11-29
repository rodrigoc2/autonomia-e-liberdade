(() => {
  const album = document.querySelector('#album');
  if (typeof album.showModal !== 'function') return;
  const photo = album.querySelector('.album-photo');
  const count = album.querySelector('.album-count');
  let photos = [];
  let index = 0;
  let opener;

  function show(position) {
    index = (position + photos.length) % photos.length;
    const link = photos[index];
    photo.alt = link.querySelector('img').alt;
    photo.src = link.href;
    count.textContent = (index + 1) + ' de ' + photos.length;
  }

  for (const gallery of document.querySelectorAll('.gallery')) {
    gallery.addEventListener('click', event => {
      const link = event.target.closest('a[href]');
      if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      photos = Array.from(gallery.querySelectorAll('a[href]'));
      opener = link;
      show(photos.indexOf(link));
      album.showModal();
    });
  }

  album.querySelector('.album-prev').onclick = () => show(index - 1);
  album.querySelector('.album-next').onclick = () => show(index + 1);
  album.querySelector('.album-close').onclick = () => album.close();
  album.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    show(index + (event.key === 'ArrowRight' ? 1 : -1));
  });
  album.addEventListener('close', () => opener.focus({ preventScroll: true }));
})();
