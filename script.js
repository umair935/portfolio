// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// ---------- Typewriter roles ----------
const roles = [
  'Flutter Developer',
  'Network Engineer',
  'Freelance Web Developer',
  'BSIT Student @ TUF'
];
const typewriterEl = document.getElementById('typewriter');
let roleIndex = 0, charIndex = 0, deleting = false;

function typeLoop() {
  const current = roles[roleIndex];
  if (!deleting) {
    charIndex++;
    typewriterEl.textContent = current.slice(0, charIndex);
    if (charIndex === current.length) {
      deleting = true;
      setTimeout(typeLoop, 1600);
      return;
    }
  } else {
    charIndex--;
    typewriterEl.textContent = current.slice(0, charIndex);
    if (charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }
  setTimeout(typeLoop, deleting ? 40 : 75);
}
typeLoop();

// ---------- Mobile nav toggle ----------
const nav = document.getElementById('nav');
const navToggle = document.getElementById('navToggle');
navToggle.addEventListener('click', () => {
  nav.classList.toggle('menu-open');
});
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => nav.classList.remove('menu-open'));
});

// ---------- Custom cursor glow (desktop only) ----------
const cursorDot = document.getElementById('cursorDot');
if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  window.addEventListener('mousemove', (e) => {
    cursorDot.style.left = e.clientX + 'px';
    cursorDot.style.top = e.clientY + 'px';
    cursorDot.style.opacity = '1';
  });
  document.addEventListener('mouseleave', () => cursorDot.style.opacity = '0');
}

// ---------- Scroll reveal ----------
const revealTargets = document.querySelectorAll(
  '.section-tag, .section-title, .about-copy, .about-education, .skill-card, .project-card, .timeline-item, .cert-card, .contact-form, .contact-info'
);
revealTargets.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

revealTargets.forEach(el => observer.observe(el));

// Stagger skill/project/cert/timeline cards slightly
function staggerGroup(selector, delay = 90) {
  document.querySelectorAll(selector).forEach((el, i) => {
    el.style.transitionDelay = `${Math.min(i * delay, 400)}ms`;
  });
}
staggerGroup('.skill-card');
staggerGroup('.project-card', 120);
staggerGroup('.cert-card');
staggerGroup('.timeline-item', 100);

// ---------- Active nav link on scroll ----------
const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.route');

function setActiveLink() {
  let current = '';
  const scrollPos = window.scrollY + 140;
  sections.forEach(section => {
    if (scrollPos >= section.offsetTop) {
      current = section.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.style.color = link.getAttribute('href') === `#${current}` ? 'var(--accent)' : '';
  });
}
window.addEventListener('scroll', setActiveLink, { passive: true });
setActiveLink();

// ---------- Contact form (front-end only placeholder) ----------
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

  // Opens the user's email client pre-filled with the message.
  // Swap this for Formspree / EmailJS / a backend endpoint if you want
  // messages delivered without opening the visitor's mail app.
  const subject = encodeURIComponent(`Portfolio contact from ${name}`);
  const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
  window.location.href = `mailto:umairanxari935@gmail.com?subject=${subject}&body=${body}`;

  formStatus.textContent = 'Opening your email client...';
  formStatus.style.color = 'var(--accent)';
  contactForm.reset();
});
