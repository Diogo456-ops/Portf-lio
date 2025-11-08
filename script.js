let body = document.querySelector('body');

const toggle = document.querySelector('.dark input');
  toggle.addEventListener('change', () => {
    document.body.classList.toggle('dark-mode');
    });

// ===== FUNDO ANIMADO =====
const canvas = document.getElementById("bg-animation");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];
const colors = ["#0080ff", "#00ffff", "#0077b6", "#00b4d8", "#90e0ef"];

class Particle {
  constructor(x, y, size, color, velocity) {
    this.x = x;
    this.y = y;
    this.size = size;
    this.color = color;
    this.velocity = velocity;
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.fill();
  }
  update() {
    this.x += this.velocity.x;
    this.y += this.velocity.y;
    if (this.x < 0 || this.x > canvas.width) this.velocity.x *= -1;
    if (this.y < 0 || this.y > canvas.height) this.velocity.y *= -1;
    this.draw();
  }
}

function initParticles() {
  for (let i = 0; i < 70; i++) {
    const size = Math.random() * 2 + 1;
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height;
    const color = colors[Math.floor(Math.random() * colors.length)];
    const velocity = { x: (Math.random() - 0.5) * 0.7, y: (Math.random() - 0.5) * 0.7 };
    particles.push(new Particle(x, y, size, color, velocity));
  }
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let p of particles) p.update();
  requestAnimationFrame(animate);
}

initParticles();
animate();
window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});


