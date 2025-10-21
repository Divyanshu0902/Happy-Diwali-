const firecracker = document.getElementById('firecracker');
const burstText = document.getElementById('burst-text');
const landing = document.getElementById('landing');
const greeting = document.getElementById('greeting');
const diwaliText = document.getElementById('diwali-text');
const greetingText = document.getElementById('greeting-text');
const fromText = document.getElementById('from-text');

const rocketSound = new Audio('sounds/rocket.mp3');
const burstSound = new Audio('sounds/burst.mp3');
const fireworksMix = new Audio('sounds/fireworks-mix.mp3');
fireworksMix.loop = true;

firecracker.addEventListener('click', () => {
  // Disable repeated clicks
  firecracker.style.pointerEvents = 'none';
  burstText.style.opacity = '0.3';

  // Play initial rocket + burst sound combo
  rocketSound.play();
  setTimeout(() => burstSound.play(), 600);

  // Burst animation
  firecracker.style.animation = 'none';
  firecracker.style.transform = 'scale(1.2)';
  firecracker.style.transition = 'transform 0.4s ease';
  setTimeout(() => {
    firecracker.style.opacity = '0';
    burstText.style.opacity = '0';
  }, 800);

  // After small pause → start greeting + fireworks + ambient sound
  setTimeout(() => {
    landing.style.display = 'none';
    greeting.classList.add('visible');
    fireworksMix.play();
    startFireworks();

    // Animate greeting text
    diwaliText.style.opacity = '1';
    greetingText.style.opacity = '1';

    setTimeout(() => {
      typeWriter(fromText, "— From Divyanshu 💛", 100);
    }, 3500);

  }, 2200);
});

function typeWriter(element, text, delay) {
  element.textContent = '';
  element.style.opacity = '1';
  let i = 0;
  const interval = setInterval(() => {
    element.textContent += text.charAt(i);
    i++;
    if (i === text.length) clearInterval(interval);
  }, delay);
}
