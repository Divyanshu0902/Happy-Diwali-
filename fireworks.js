const canvas = document.getElementById('fireworks');
const ctx = canvas.getContext('2d');

let w = canvas.width = window.innerWidth;
let h = canvas.height = window.innerHeight;

window.addEventListener('resize', () => {
  w = canvas.width = window.innerWidth;
  h = canvas.height = window.innerHeight;
});

const fireworks = [];
const particles = [];
let fireworksRunning = false; // 🔹 Start paused

class Firework {
  constructor() {
    this.x = Math.random() * w;
    this.y = h;
    this.targetY = Math.random() * h/2;
    this.speed = 2 + Math.random()*2;
    this.color = `hsl(${Math.random()*360}, 100%, 50%)`;
    this.exploded = false;
  }
  update() {
    this.y -= this.speed;
    if (this.y <= this.targetY && !this.exploded) {
      this.explode();
      this.exploded = true;
    }
  }
  explode() {
    for (let i=0;i<50;i++){
      particles.push(new Particle(this.x, this.y, this.color));
    }
  }
  draw() {
    if (!this.exploded) {
      ctx.beginPath();
      ctx.arc(this.x, this.y, 3, 0, Math.PI*2);
      ctx.fillStyle = this.color;
      ctx.fill();
    }
  }
}

class Particle {
  constructor(x, y, color){
    this.x = x;
    this.y = y;
    this.color = color;
    this.velX = (Math.random()-0.5)*5;
    this.velY = (Math.random()-0.5)*5;
    this.alpha = 1;
    this.size = 2 + Math.random()*2;
  }
  update(){
    this.x += this.velX;
    this.y += this.velY;
    this.alpha -= 0.02;
  }
  draw(){
    ctx.save();
    ctx.globalAlpha = this.alpha;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI*2);
    ctx.fillStyle = this.color;
    ctx.fill();
    ctx.restore();
  }
}

function animate(){
  if (!fireworksRunning) return; // 🔹 Stop loop until started
  ctx.fillStyle = 'rgba(10,10,10,0.2)';
  ctx.fillRect(0,0,w,h);

  if (Math.random() < 0.05) {
    fireworks.push(new Firework());
  }

  for (let i=fireworks.length-1; i>=0; i--){
    fireworks[i].update();
    fireworks[i].draw();
    if (fireworks[i].exploded) fireworks.splice(i,1);
  }

  for (let i=particles.length-1; i>=0; i--){
    particles[i].update();
    particles[i].draw();
    if (particles[i].alpha <= 0) particles.splice(i,1);
  }

  requestAnimationFrame(animate);
}

// 🔹 Function to start the fireworks animation when ready
function startFireworks(){
  if (!fireworksRunning) {
    fireworksRunning = true;
    canvas.style.display = 'block';
    animate();
  }
}

// Expose function globally
window.startFireworks = startFireworks;
