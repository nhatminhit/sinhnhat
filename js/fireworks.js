/**
 * Fireworks Canvas Effect — romantic pink/gold palette
 */
const Fireworks = (() => {
  let canvas, ctx;
  let particles = [];
  let fireworks = [];
  let running = false;
  let rafId = null;

  const COLORS = [
    'hsl(340, 80%, 65%)', 'hsl(350, 85%, 60%)',
    'hsl(0, 75%, 55%)', 'hsl(45, 90%, 60%)',
    'hsl(30, 100%, 70%)', 'hsl(350, 60%, 80%)',
    '#fff'
  ];

  function init() {
    canvas = document.getElementById('fireworksCanvas');
    if (!canvas) return;
    ctx = canvas.getContext('2d');
    resize();
    window.addEventListener('resize', resize);
  }

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  class Particle {
    constructor(x, y, color) {
      this.x = x;
      this.y = y;
      this.color = color;
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 5 + 2;
      this.vx = Math.cos(angle) * speed;
      this.vy = Math.sin(angle) * speed;
      this.life = 1;
      this.decay = Math.random() * 0.015 + 0.01;
      this.size = Math.random() * 2.5 + 1;
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      this.vy += 0.04; // gravity
      this.vx *= 0.99;
      this.life -= this.decay;
    }
    draw(ctx) {
      ctx.globalAlpha = this.life;
      ctx.fillStyle = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  class Firework {
    constructor() {
      this.x = Math.random() * canvas.width * 0.6 + canvas.width * 0.2;
      this.y = canvas.height;
      this.targetY = Math.random() * canvas.height * 0.4 + canvas.height * 0.1;
      this.speed = Math.random() * 3 + 4;
      this.color = COLORS[Math.floor(Math.random() * COLORS.length)];
      this.exploded = false;
    }
    update() {
      if (!this.exploded) {
        this.y -= this.speed;
        if (this.y <= this.targetY) this.explode();
      }
    }
    explode() {
      this.exploded = true;
      const count = Math.floor(Math.random() * 40) + 60;
      for (let i = 0; i < count; i++) {
        particles.push(new Particle(this.x, this.y, this.color));
      }
    }
    draw(ctx) {
      if (this.exploded) return;
      ctx.fillStyle = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, 2, 0, Math.PI * 2);
      ctx.fill();
      // trail
      ctx.globalAlpha = 0.4;
      ctx.beginPath();
      ctx.arc(this.x, this.y + 8, 1.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    }
  }

  function loop() {
    if (!running) return;
    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillStyle = 'rgba(0,0,0,0.15)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.globalCompositeOperation = 'lighter';

    // Update & draw fireworks
    fireworks = fireworks.filter(f => !f.exploded);
    fireworks.forEach(f => { f.update(); f.draw(ctx); });

    // Update & draw particles
    particles = particles.filter(p => p.life > 0);
    particles.forEach(p => { p.update(); p.draw(ctx); });

    // Cap particles
    if (particles.length > 600) particles.splice(0, particles.length - 600);

    ctx.globalAlpha = 1;
    rafId = requestAnimationFrame(loop);
  }

  function start() {
    if (running) return;
    running = true;
    // Launch fireworks periodically
    const launcher = setInterval(() => {
      if (!running) { clearInterval(launcher); return; }
      fireworks.push(new Firework());
      if (Math.random() > 0.5) fireworks.push(new Firework()); // double sometimes
    }, 1800);
    loop();
  }

  function burst() {
    // Quick burst for celebration moments
    for (let i = 0; i < 5; i++) {
      setTimeout(() => fireworks.push(new Firework()), i * 200);
    }
  }

  function stop() {
    running = false;
    if (rafId) cancelAnimationFrame(rafId);
  }

  return { init, start, burst, stop };
})();
