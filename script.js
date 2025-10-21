document.addEventListener('DOMContentLoaded', () => {
  const firecracker = document.getElementById('firecracker');
  const landing = document.getElementById('landing');
  const caption = document.querySelector('.burst-caption');
  const canvas = document.getElementById('fireworks');
  const main = document.getElementById('main-content');

  const burstClick = document.getElementById('burst-click');
  const rocket = document.getElementById('rocket-sound');
  const mix = document.getElementById('mix-sound');

  burstClick.volume = 0.9;
  rocket.volume = 0.5;
  mix.volume = 0.45;

  canvas.style.display = 'none';

  firecracker.addEventListener('click', () => {
    firecracker.style.pointerEvents = 'none';
    caption.style.pointerEvents = 'none';

    burstClick.currentTime = 0;
    burstClick.play();

    firecracker.style.animation = 'none';
    firecracker.style.transition = 'transform 1.2s ease, opacity 1.2s ease';
    firecracker.style.transform = 'scale(1.35)';
    firecracker.style.opacity = '0';

    const START_FADE_MS = 1400;
    const SHOW_MAIN_MS = 2600;
    const SOUNDS_START_MS = 2800;
    const TEXT_GAP_MS = 1400;

    setTimeout(() => landing.classList.add('landing-fade'), START_FADE_MS);

    setTimeout(() => {
      landing.style.display = 'none';
      main.classList.remove('hidden');
    }, SHOW_MAIN_MS);

    setTimeout(() => {
      rocket.currentTime = 0;
      rocket.play();
      setTimeout(() => burstClick.play(), 700);
      setTimeout(() => mix.play(), 1500);
    }, SOUNDS_START_MS);

    setTimeout(() => {
      if (typeof startFireworks === 'function') startFireworks();
    }, SOUNDS_START_MS + 1000);

    // Animate text visibility
    setTimeout(() => {
      const g = document.querySelector('.greeting');
      const e = document.querySelector('.emojis');
      const m = document.querySelector('.message');
      const f = document.querySelector('.from');

      [g, e, m, f].forEach(el => {
        el.style.display = 'block';
      });

      // use forced reflow before class toggle to ensure transitions trigger
      const forceReflow = el => void el.offsetWidth;

      g.classList.remove('hidden'); forceReflow(g); g.classList.add('show');
      setTimeout(() => { e.classList.remove('hidden'); forceReflow(e); e.classList.add('show'); }, TEXT_GAP_MS);
      setTimeout(() => { m.classList.remove('hidden'); forceReflow(m); m.classList.add('show'); }, TEXT_GAP_MS*2);
      setTimeout(() => { f.classList.remove('hidden'); forceReflow(f); f.classList.add('show'); }, TEXT_GAP_MS*3);
    }, SHOW_MAIN_MS + 400);
  });
});
