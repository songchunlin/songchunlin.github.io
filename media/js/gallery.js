const viewer = document.querySelector('dialog');
const photos = [...document.querySelectorAll('.photos a')];
let current;
function showPhoto(index) {
  current = (index + photos.length) % photos.length;
  const image = viewer.querySelector('img');
  image.src = photos[current].href;
  image.alt = photos[current].querySelector('img').alt;
  viewer.querySelector('output').textContent = (current + 1) + ' / ' + photos.length;
}
photos.forEach((link, index) => link.onclick = event => {
  if (!viewer.showModal || event.metaKey || event.ctrlKey || event.shiftKey) return;
  event.preventDefault();
  showPhoto(index);
  viewer.showModal();
});
viewer.querySelector('.close').onclick = () => viewer.close();
viewer.querySelector('.prev').onclick = () => showPhoto(current - 1);
viewer.querySelector('.next').onclick = () => showPhoto(current + 1);
viewer.onkeydown = event => {
  if (event.key === 'ArrowLeft') showPhoto(current - 1);
  if (event.key === 'ArrowRight') showPhoto(current + 1);
};
viewer.onclick = event => { if (event.target === viewer) viewer.close(); };
let start;
viewer.ontouchstart = event => { start = event.touches[0].clientX; };
viewer.ontouchend = event => {
  const delta = event.changedTouches[0].clientX - start;
  if (Math.abs(delta) > 60) showPhoto(current - Math.sign(delta));
};
