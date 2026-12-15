(() => {
  const hero = document.querySelector('.hero');
  const picture = hero.querySelector('picture');
  const controls = hero.querySelector('.slide-controls');
  const playback = controls.querySelector('.playback');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const photos = [
    ['river', 'Yellow River source region'],
    ['fhs_winter', 'Snow-dusted mountain ridges in winter'],
    ['beiluhe_ponds', 'Ponds scattered across the Beiluhe grasslands'],
    ['chumar', 'The Chumar River winding past sediment bars'],
    ['longbao', 'Wetland channels at Longbao beneath summer clouds'],
    ['sewuhe', 'A bridge across the braided Sewuhe River'],
    ['tuotuohe', 'Braided channels of the Tuotuohe River'],
    ['zhaqu', 'The Zhaqu River winding through a mountain valley']
  ];
  let current = 0;
  let playing = !reduced.matches;
  let timer;
  let request = 0;
  let fade;

  const dots = photos.map(([, description], index) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.setAttribute('aria-label', (index + 1) + ' of ' + photos.length + ': ' + description);
    dot.onclick = () => show(index);
    controls.querySelector('.dots').append(dot);
    return dot;
  });

  function schedule() {
    clearTimeout(timer);
    if (playing && !document.hidden) {
      timer = setTimeout(() => show(current + 1, true), 8000);
    }
  }

  function setPlaying(value) {
    playing = value;
    playback.textContent = playing ? 'Ⅱ' : '▶';
    playback.setAttribute('aria-label', playing ? 'Pause slideshow' : 'Play slideshow');
    schedule();
  }

  async function show(index, automatic = false) {
    clearTimeout(timer);
    const id = ++request;
    if (!automatic) setPlaying(false);
    const next = (index + photos.length) % photos.length;
    if (next === current) return;

    const [file, description] = photos[next];
    const image = new Image();
    image.alt = description;
    image.sizes = '(max-width: 600px) min(100vw, 400px), 100vw';
    image.srcset = [800, 1440, 2160].map(width =>
      '/media/photos/' + file + '-' + width + '.webp ' + width + 'w'
    ).join(', ');
    image.src = '/media/photos/' + file + '-800.webp';
    try {
      await image.decode();
    } catch {
      if (id === request) schedule();
      return;
    }
    if (id !== request || (automatic && (!playing || document.hidden))) return;

    // Keep the outgoing photo opaque under the incoming one to avoid a dark flash.
    if (fade) fade.finish();
    picture.querySelector('source')?.remove();
    const previous = picture.querySelector('img');
    previous.alt = '';
    picture.append(image);
    current = next;
    dots.forEach((dot, i) => {
      if (i === current) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
    fade = image.animate([{opacity: 0}, {opacity: 1}], {
      duration: reduced.matches ? 0 : automatic ? 1500 : 350,
      easing: 'ease-in-out'
    });
    await fade.finished;
    previous.remove();
    if (id === request) schedule();
  }

  playback.onclick = () => setPlaying(!playing);
  controls.querySelector('.back').onclick = () => show(current - 1);
  controls.querySelector('.forward').onclick = () => show(current + 1);
  controls.onkeydown = event => {
    if (event.key === 'ArrowLeft') show(current - 1);
    if (event.key === 'ArrowRight') show(current + 1);
  };
  let start;
  hero.addEventListener('touchstart', event => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  }, {passive: true});
  hero.addEventListener('touchend', event => {
    if (!start) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - start.clientX;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(end.clientY - start.clientY)) {
      show(current - Math.sign(dx));
    }
  });
  document.addEventListener('visibilitychange', schedule);
  reduced.addEventListener('change', () => setPlaying(false));
  dots[0].setAttribute('aria-current', 'true');
  controls.hidden = false;
  setPlaying(playing);
})();
