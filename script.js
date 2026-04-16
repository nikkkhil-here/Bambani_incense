/* =========================================
   SUGANDH AGARBATTI — script.js
   ========================================= */

/* ── Nav scroll ── */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
});

/* ── Hamburger menu ── */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});
document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

/* ── Smooth scroll for anchor links ── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ── Reveal on scroll ── */
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger siblings inside same parent grid
      const siblings = [...entry.target.parentElement.querySelectorAll('.reveal')];
      const idx = siblings.indexOf(entry.target);
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, idx * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
revealEls.forEach(el => revealObserver.observe(el));

/* ── Smoke Canvas Animation ── */
(function () {
  const canvas = document.getElementById('smokeCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width  = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const particles = [];
  const PARTICLE_COUNT = 28;

  class Particle {
    constructor() { this.reset(true); }

    reset(initial = false) {
      this.x    = canvas.width * (.35 + Math.random() * .3);
      this.y    = initial
        ? Math.random() * canvas.height
        : canvas.height + 20;
      this.vy   = -(0.4 + Math.random() * 0.6);
      this.vx   = (Math.random() - .5) * 0.4;
      this.life = 0;
      this.maxLife = 180 + Math.random() * 120;
      this.radius  = 18 + Math.random() * 22;
      this.wiggle  = Math.random() * Math.PI * 2;
      this.wiggleSpeed = 0.012 + Math.random() * 0.015;
    }

    update() {
      this.life++;
      this.wiggle += this.wiggleSpeed;
      this.x += Math.sin(this.wiggle) * 0.5 + this.vx;
      this.y += this.vy;
      this.radius += 0.15;
      if (this.life >= this.maxLife || this.y < -40) this.reset();
    }

    draw() {
      const t = this.life / this.maxLife;
      // Fade in for first 20%, fade out for last 30%
      let alpha = 0;
      if (t < .2) alpha = (t / .2) * 0.06;
      else if (t > .7) alpha = ((1 - t) / .3) * 0.06;
      else alpha = 0.06;

      const grad = ctx.createRadialGradient(
        this.x, this.y, 0,
        this.x, this.y, this.radius
      );
      grad.addColorStop(0, `rgba(201,168,122,${alpha})`);
      grad.addColorStop(.5, `rgba(220,190,150,${alpha * .5})`);
      grad.addColorStop(1, `rgba(250,246,240,0)`);

      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();
    }
  }

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    particles.push(new Particle());
  }

  function loop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(loop);
  }
  loop();
})();

/* ── Product card stagger on load ── */
document.querySelectorAll('.product-card').forEach((card, i) => {
  card.style.transitionDelay = `${i * 60}ms`;
});
