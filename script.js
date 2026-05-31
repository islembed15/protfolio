/* =============================================================
   PARTICLE BACKGROUND
   ============================================================= */
(function () {
  const canvas = document.getElementById('particle-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let W, H, particles = [];
  const NUM = 120;

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function random(min, max) { return Math.random() * (max - min) + min; }

  function Particle() {
    this.x  = random(0, W);
    this.y  = random(0, H);
    this.vx = random(-0.4, 0.4);
    this.vy = random(-0.4, 0.4);
    this.r  = random(1, 2.5);
    this.alpha = random(0.4, 0.85);
  }

  Particle.prototype.update = function () {
    this.x += this.vx;
    this.y += this.vy;
    if (this.x < 0) this.x = W;
    if (this.x > W) this.x = 0;
    if (this.y < 0) this.y = H;
    if (this.y > H) this.y = 0;
  };

  function init() {
    resize();
    particles = [];
    for (let i = 0; i < NUM; i++) particles.push(new Particle());
  }

  function drawLines() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(199,112,240,${0.18 * (1 - dist / 120)})`;
          ctx.lineWidth = 0.8;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
  }

  function frame() {
    ctx.clearRect(0, 0, W, H);
    for (const p of particles) {
      p.update();
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(199,112,240,${p.alpha})`;
      ctx.fill();
    }
    drawLines();
    requestAnimationFrame(frame);
  }

  window.addEventListener('resize', init);
  init();
  frame();
})();


/* =============================================================
   TYPEWRITER EFFECT
   ============================================================= */
(function () {
  const el = document.getElementById('typewriter');
  if (!el) return;

  const strings = [
    'a CS Student 🎓',
    'a Software Developer 💻',
    'a Problem Solver 🔍',
    'a Python Enthusiast 🐍',
    'a Java Developer ☕',
    'a Lifelong Learner 📚',
  ];

  let si = 0, ci = 0, deleting = false, paused = false;

  function type() {
    const current = strings[si];

    if (paused) {
      paused = false;
      deleting = true;
      setTimeout(type, 80);
      return;
    }

    if (!deleting) {
      el.textContent = current.slice(0, ci + 1);
      ci++;
      if (ci === current.length) {
        paused = true;
        setTimeout(type, 1800);
        return;
      }
      setTimeout(type, 90);
    } else {
      el.textContent = current.slice(0, ci - 1);
      ci--;
      if (ci === 0) {
        deleting = false;
        si = (si + 1) % strings.length;
        setTimeout(type, 400);
        return;
      }
      setTimeout(type, 50);
    }
  }

  setTimeout(type, 800);
})();


/* =============================================================
   NAVBAR — scroll effect + active link highlight
   ============================================================= */
(function () {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  /* Add scrolled class */
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  /* Smooth close mobile menu on link click */
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      const collapse = document.getElementById('navMenu');
      if (collapse && collapse.classList.contains('show')) {
        collapse.classList.remove('show');
      }
    });
  });

  /* Active nav link on scroll */
  const sections = document.querySelectorAll('section[id], footer[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  function setActive() {
    let current = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 100;
      if (window.scrollY >= top) current = sec.id;
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === '#' + current);
    });
  }

  window.addEventListener('scroll', setActive, { passive: true });
  setActive();
})();


/* =============================================================
   SCROLL REVEAL — fade-in on entrance
   ============================================================= */
(function () {
  const style = document.createElement('style');
  style.textContent = `
    .reveal { opacity: 0; transform: translateY(30px); transition: opacity 0.7s ease, transform 0.7s ease; }
    .reveal.visible { opacity: 1; transform: none; }
  `;
  document.head.appendChild(style);

  const targets = document.querySelectorAll(
    '.project-card-view, .tech-icons, .strength-card, .resume-item, .language-section, .home-about-body, .about-activity'
  );

  targets.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });

  targets.forEach(el => observer.observe(el));
})();
