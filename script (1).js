document.getElementById('year').textContent = new Date().getFullYear();

/* ==========================================================
   HERO INTRO — runs immediately on load, no loading screen
   ========================================================== */
window.addEventListener('DOMContentLoaded', () => {
  const lines = document.querySelectorAll('.title-line');
  const fades = document.querySelectorAll('.hero .reveal');

  if (window.gsap) {
    gsap.to(lines, { y: '0%', duration: 0.9, ease: 'power4.out', stagger: 0.1, delay: 0.1 });
    gsap.fromTo(fades, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', stagger: 0.1, delay: 0.35 });
  } else {
    lines.forEach(l => l.style.transform = 'translateY(0)');
    fades.forEach(f => { f.style.opacity = 1; f.style.transform = 'none'; });
  }
  startTypewriter();
});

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
   MOBILE NAV TOGGLE
   ========================================================== */
const nav = document.getElementById('nav');
const navToggle = document.getElementById('navToggle');
navToggle.addEventListener('click', () => nav.classList.toggle('menu-open'));
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => nav.classList.remove('menu-open'));
});

/* ==========================================================
   GSAP SCROLL REVEALS (sections below hero)
   ========================================================== */
if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);

  gsap.utils.toArray('.section .reveal').forEach((el) => {
    gsap.fromTo(el, { opacity: 0, y: 30 }, {
      opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 88%' }
    });
  });

  ['.skills-grid .skill-card', '.projects-list .project-card', '.cert-grid .cert-card', '.services-grid .service-card', '.timeline .timeline-item'].forEach(sel => {
    gsap.utils.toArray(sel).forEach((el, i) => {
      gsap.fromTo(el, { opacity: 0, y: 36 }, {
        opacity: 1, y: 0, duration: 0.65, ease: 'power3.out', delay: i * 0.07,
        scrollTrigger: { trigger: el, start: 'top 92%' }
      });
    });
  });
} else {
  const revealTargets = document.querySelectorAll('.section .reveal');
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
      const duration = 1200;
      const startTime = performance.now();
      function step(now) {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.floor(eased * target) + suffix;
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
    formStatus.style.color = '#f2a93c';
    return;
  }
  const subject = encodeURIComponent(`Portfolio contact from ${name}`);
  const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
  window.location.href = `mailto:umairanxari935@gmail.com?subject=${subject}&body=${body}`;
  formStatus.textContent = 'Opening your email client...';
  formStatus.style.color = 'var(--accent)';
  contactForm.reset();
});
