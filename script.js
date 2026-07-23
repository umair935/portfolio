document.getElementById('year').textContent = new Date().getFullYear();

/* ==========================================================
   LOADER
   ========================================================== */
const loader = document.getElementById('loader');
const loaderBar = document.getElementById('loaderBar');
const loaderPct = document.getElementById('loaderPct');
let loadProgress = 0;
const loadInterval = setInterval(() => {
  loadProgress += Math.random() * 18;
  if (loadProgress >= 100) {
    loadProgress = 100;
    clearInterval(loadInterval);
    loaderBar.style.width = '100%';
    loaderPct.textContent = '100%';
    setTimeout(() => {
      loader.classList.add('loaded');
      document.body.style.overflow = '';
      runHeroIntro();
    }, 350);
  } else {
    loaderBar.style.width = loadProgress + '%';
    loaderPct.textContent = String(Math.floor(loadProgress)).padStart(2, '0') + '%';
  }
}, 140);
document.body.style.overflow = 'hidden';

/* ==========================================================
   HERO INTRO (title lines + fades) — runs once loader clears
   ========================================================== */
function runHeroIntro() {
  const lines = document.querySelectorAll('.title-line');
  const fades = document.querySelectorAll('.hero .reveal-fade');

  if (window.gsap) {
    gsap.to(lines, {
      y: '0%',
      duration: 1,
      ease: 'power4.out',
      stagger: 0.12,
      delay: 0.1
    });
    gsap.fromTo('.eyebrow', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', delay: 0.05 });
    gsap.fromTo(fades, { opacity: 0, y: 16 }, {
      opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.12, delay: 0.5
    });
    gsap.fromTo('.hero-topology', { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1, duration: 1.1, ease: 'power3.out', delay: 0.35 });
  } else {
    lines.forEach(l => l.style.transform = 'translateY(0)');
    fades.forEach(f => { f.style.opacity = 1; f.style.transform = 'none'; });
  }
  startTypewriter();
}

/* ==========================================================
   TYPEWRITER ROLES
   ========================================================== */
const roles = ['Flutter Developer', 'Network Engineer', 'Freelance Web Developer', 'BSIT Student @ TUF'];
const typewriterEl = document.getElementById('typewriter');
let roleIndex = 0, charIndex = 0, deleting = false, typeStarted = false;

function startTypewriter() {
  if (typeStarted) return;
  typeStarted = true;
  typeLoop();
}
function typeLoop() {
  const current = roles[roleIndex];
  if (!deleting) {
    charIndex++;
    typewriterEl.textContent = current.slice(0, charIndex);
    if (charIndex === current.length) { deleting = true; setTimeout(typeLoop, 1600); return; }
  } else {
    charIndex--;
    typewriterEl.textContent = current.slice(0, charIndex);
    if (charIndex === 0) { deleting = false; roleIndex = (roleIndex + 1) % roles.length; }
  }
  setTimeout(typeLoop, deleting ? 40 : 75);
}

/* ==========================================================
   CANVAS NETWORK BACKGROUND
   ========================================================== */
const canvas = document.getElementById('netCanvas');
const ctx = canvas.getContext('2d');
let particles = [];
let cw, ch;

function resizeCanvas() {
  cw = canvas.width = window.innerWidth;
  ch = canvas.height = Math.min(window.innerHeight, 900);
  const count = Math.min(60, Math.floor((cw * ch) / 22000));
  particles = Array.from({ length: count }, () => ({
    x: Math.random() * cw,
    y: Math.random() * ch,
    vx: (Math.random() - 0.5) * 0.25,
    vy: (Math.random() - 0.5) * 0.25,
    r: Math.random() * 1.4 + 0.6
  }));
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

function drawNetwork() {
  ctx.clearRect(0, 0, cw, ch);
  const linkDist = 130;

  for (let i = 0; i < particles.length; i++) {
    const p = particles[i];
    p.x += p.vx; p.y += p.vy;
    if (p.x < 0 || p.x > cw) p.vx *= -1;
    if (p.y < 0 || p.y > ch) p.vy *= -1;
  }

  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const a = particles[i], b = particles[j];
      const dx = a.x - b.x, dy = a.y - b.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < linkDist) {
        ctx.strokeStyle = `rgba(94, 234, 212, ${0.12 * (1 - dist / linkDist)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    }
  }

  particles.forEach(p => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(94, 234, 212, 0.35)';
    ctx.fill();
  });

  requestAnimationFrame(drawNetwork);
}
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  drawNetwork();
}

/* ==========================================================
   MOBILE NAV TOGGLE
   ========================================================== */
const nav = document.getElementById('nav');
const navToggle = document.getElementById('navToggle');
navToggle.addEventListener('click', () => nav.classList.toggle('menu-open'));
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => nav.classList.remove('menu-open'));
});

/* ==========================================================
   CUSTOM CURSOR + MAGNETIC ELEMENTS
   ========================================================== */
const cursorDot = document.getElementById('cursorDot');
const cursorRing = document.getElementById('cursorRing');
const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

if (isFinePointer) {
  let ringX = window.innerWidth / 2, ringY = window.innerHeight / 2;
  let targetX = ringX, targetY = ringY;

  window.addEventListener('mousemove', (e) => {
    targetX = e.clientX; targetY = e.clientY;
    cursorDot.style.left = e.clientX + 'px';
    cursorDot.style.top = e.clientY + 'px';
    cursorDot.style.opacity = '1';
    cursorRing.style.opacity = '1';
  });
  document.addEventListener('mouseleave', () => {
    cursorDot.style.opacity = '0';
    cursorRing.style.opacity = '0';
  });

  function animateRing() {
    ringX += (targetX - ringX) * 0.16;
    ringY += (targetY - ringY) * 0.16;
    cursorRing.style.left = ringX + 'px';
    cursorRing.style.top = ringY + 'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();

  document.querySelectorAll('a, button, .tilt').forEach(el => {
    el.addEventListener('mouseenter', () => cursorRing.classList.add('hovering'));
    el.addEventListener('mouseleave', () => cursorRing.classList.remove('hovering'));
  });

  // Magnetic buttons
  document.querySelectorAll('.magnetic').forEach(el => {
    const strength = 18;
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const relX = e.clientX - rect.left - rect.width / 2;
      const relY = e.clientY - rect.top - rect.height / 2;
      const inner = el.querySelector('span') || el;
      el.style.transform = `translate(${relX / rect.width * strength}px, ${relY / rect.height * strength}px)`;
      if (inner !== el) inner.style.transform = `translate(${relX / rect.width * (strength * 0.4)}px, ${relY / rect.height * (strength * 0.4)}px)`;
    });
    el.addEventListener('mouseleave', () => {
      el.style.transform = 'translate(0,0)';
      const inner = el.querySelector('span');
      if (inner) inner.style.transform = 'translate(0,0)';
    });
  });

  // Tilt cards (mouse-driven 3D tilt)
  document.querySelectorAll('.tilt').forEach(card => {
    card.style.transformStyle = 'preserve-3d';
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(700px) rotateX(${-py * 6}deg) rotateY(${px * 6}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(700px) rotateX(0) rotateY(0) translateY(0)';
    });
  });
}

/* ==========================================================
   GSAP SCROLL REVEALS
   ========================================================== */
if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
  document.body.classList.add('gsap-ready');

  gsap.utils.toArray('.reveal').forEach((el, i) => {
    gsap.fromTo(el,
      { opacity: 0, y: 34 },
      {
        opacity: 1, y: 0, duration: 0.85, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%' }
      }
    );
  });

  // Stagger groups: skill/project/cert/service/timeline cards
  ['.skills-grid .skill-card', '.projects-list .project-card', '.cert-grid .cert-card', '.services-grid .service-card', '.timeline .timeline-item'].forEach(sel => {
    gsap.utils.toArray(sel).forEach((el, i) => {
      gsap.fromTo(el,
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', delay: i * 0.08,
          scrollTrigger: { trigger: el, start: 'top 90%' }
        }
      );
    });
  });

  // Section title parallax-ish blur reveal
  gsap.utils.toArray('.section-title').forEach(el => {
    gsap.fromTo(el, { opacity: 0, y: 24, filter: 'blur(6px)' }, {
      opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.9, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 90%' }
    });
  });
} else {
  // Fallback: IntersectionObserver if GSAP fails to load (e.g. offline)
  const revealTargets = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = 1;
        entry.target.style.transform = 'none';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach(el => observer.observe(el));
}

/* ==========================================================
   ANIMATED STAT COUNTERS
   ========================================================== */
const counters = document.querySelectorAll('.stat-num');
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.getAttribute('data-count'), 10);
      const suffix = el.getAttribute('data-suffix') || '';
      let current = 0;
      const duration = 1200;
      const startTime = performance.now();
      function step(now) {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        current = Math.floor(eased * target);
        el.textContent = current + suffix;
        if (progress < 1) requestAnimationFrame(step);
        else el.textContent = target + suffix;
      }
      requestAnimationFrame(step);
      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });
counters.forEach(el => counterObserver.observe(el));

/* ==========================================================
   ACTIVE NAV PILL ON SCROLL
   ========================================================== */
const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.route');
function setActiveLink() {
  let current = '';
  const scrollPos = window.scrollY + 160;
  sections.forEach(section => { if (scrollPos >= section.offsetTop) current = section.getAttribute('id'); });
  navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${current}`));
}
window.addEventListener('scroll', setActiveLink, { passive: true });
setActiveLink();

/* ==========================================================
   CONTACT FORM
   ========================================================== */
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');
contactForm.addEventListener('submit', function (e) {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  if (!name || !email || !message) {
    formStatus.textContent = 'Please fill in all fields.';
    formStatus.style.color = '#f5a623';
    return;
  }
  const subject = encodeURIComponent(`Portfolio contact from ${name}`);
  const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
  window.location.href = `mailto:umairanxari935@gmail.com?subject=${subject}&body=${body}`;
  formStatus.textContent = 'Opening your email client...';
  formStatus.style.color = 'var(--accent)';
  contactForm.reset();
});

/* Fallback: if loader script somehow stalls, force-clear after 4s */
setTimeout(() => {
  if (!loader.classList.contains('loaded')) {
    loader.classList.add('loaded');
    document.body.style.overflow = '';
    runHeroIntro();
  }
}, 4000);
