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

    // Animate greeting text letter-by-letter
    setTimeout(() => {
      const greeting = document.querySelector('.greeting');
      const text = greeting.textContent;
      greeting.textContent = ''; // clear original
      greeting.classList.remove('hidden');

      // Create spans for each letter
      text.split('').forEach((ch, i) => {
        const span = document.createElement('span');
        span.classList.add('letter');
        span.textContent = ch;
        span.style.animationDelay = `${i * 0.15}s`;
        greeting.appendChild(span);
      });

      greeting.classList.add('show');

      // Then show the rest sequentially
      const e = document.querySelector('.emojis');
      const m = document.querySelector('.message');
      const f = document.querySelector('.from');

      setTimeout(() => { e.classList.remove('hidden'); e.classList.add('show'); }, text.length * 150 + TEXT_GAP_MS);
      setTimeout(() => { m.classList.remove('hidden'); m.classList.add('show'); }, text.length * 150 + TEXT_GAP_MS * 2);
      setTimeout(() => { f.classList.remove('hidden'); f.classList.add('show'); }, text.length * 150 + TEXT_GAP_MS * 3);

    }, SHOW_MAIN_MS + 400);
  });
});
