(function () {
  'use strict';

  var doc = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var projects = window.PROJECTS || [];
  var areaNames = window.AREAS || {};
  var FEATURED = ['projectbridge-pakistan', 'multicloud-run', 'campus-attend', 'devsecops-pipeline'];

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  $('#year').textContent = new Date().getFullYear();

  /* ---------- Theme ---------- */
  var themeBtn = $('.theme-toggle');
  function syncTheme() {
    var dark = doc.getAttribute('data-theme') === 'dark';
    themeBtn.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
    var meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', dark ? '#0c0c0f' : '#ffffff');
  }
  syncTheme();
  themeBtn.addEventListener('click', function () {
    var next = doc.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    doc.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) { /* ignore */ }
    syncTheme();
  });

  /* ---------- Nav ---------- */
  var nav = $('.nav');
  window.addEventListener('scroll', function () { nav.classList.toggle('is-scrolled', window.scrollY > 8); }, { passive: true });

  var navLinks = $all('.nav__links a');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        navLinks.forEach(function (a) { a.classList.toggle('is-current', a.getAttribute('href') === '#' + e.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    $all('main section[id]').forEach(function (s) { io.observe(s); });
  }

  var menuBtn = $('.nav__menu');
  var menu = $('#mobile-menu');
  function setMenu(open) {
    menu.hidden = !open;
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  menuBtn.addEventListener('click', function () { setMenu(menu.hidden); });
  $all('a', menu).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });

  /* ---------- Featured projects ---------- */
  function bySlug(slug) {
    for (var i = 0; i < projects.length; i++) if (projects[i].slug === slug) return i;
    return -1;
  }
  function diagramHtml(nodes, max) {
    var list = max && nodes.length > max ? nodes.slice(0, max) : nodes;
    return '<span class="diagram" aria-hidden="true">' + list.map(function (n, i) {
      return (i ? '<span class="diagram__arrow"></span>' : '') + '<span class="diagram__node">' + esc(n) + '</span>';
    }).join('') + '</span>';
  }

  var factProjects = $('#fact-projects');
  if (factProjects && projects.length) factProjects.textContent = projects.length;

  var featured = FEATURED.map(bySlug).filter(function (i) { return i !== -1; });
  $('#featured').innerHTML = featured.map(function (i) {
    var p = projects[i];
    var visual = p.diagram ? diagramHtml(p.diagram, 6) : diagramHtml(p.stack.slice(0, 4));
    return '<button class="feature" type="button" data-slug="' + p.slug + '" aria-label="' + esc(p.title) + ', read case study">' +
      '<span class="feature__visual">' + visual + '</span>' +
      '<span class="feature__body">' +
        '<span class="feature__meta"><span class="feature__area">' + esc(areaNames[p.area] || p.area) + '</span><span>' + esc(p.year) + '</span></span>' +
        '<span class="feature__title">' + esc(p.title) + '</span>' +
        '<span class="feature__summary">' + esc(p.summary) + '</span>' +
        '<span class="feature__foot">' +
          '<span class="feature__stack">' + p.stack.slice(0, 4).map(function (s) { return '<span class="tag">' + esc(s) + '</span>'; }).join('') + '</span>' +
          '<span class="feature__arrow" aria-hidden="true"><svg viewBox="0 0 24 24" width="14" height="14"><path d="M5 12h14m-5-5 5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></span>' +
        '</span>' +
      '</span>' +
    '</button>';
  }).join('');

  /* ---------- Archive ---------- */
  var archive = $('#archive');
  archive.innerHTML = projects.map(function (p) {
    return '<li class="row" data-area="' + p.area + '">' +
      '<button class="row__btn" type="button" data-slug="' + p.slug + '">' +
        '<span class="row__year">' + esc(p.year) + '</span>' +
        '<span class="row__title">' + esc(p.title) + '<span class="row__area">' + esc(areaNames[p.area] || p.area) + '</span></span>' +
        '<span class="row__stack">' + esc(p.stack.slice(0, 4).join(' · ')) + '</span>' +
        '<span class="row__arrow" aria-hidden="true">→</span>' +
      '</button></li>';
  }).join('');

  var countEl = $('#archive-count');
  var moreBtn = $('#archive-more');
  var LIMIT = 8;
  var expanded = false;
  var currentFilter = 'all';
  function applyFilter(f) {
    currentFilter = f;
    var matches = 0;
    $all('.row', archive).forEach(function (r) {
      var on = f === 'all' || r.getAttribute('data-area') === f;
      r.hidden = !on || (!expanded && matches >= LIMIT);
      if (on) matches++;
    });
    countEl.textContent = '(' + matches + ')';
    moreBtn.parentNode.hidden = expanded || matches <= LIMIT;
    moreBtn.textContent = 'Show all ' + matches + ' projects';
  }
  moreBtn.addEventListener('click', function () { expanded = true; applyFilter(currentFilter); });
  applyFilter('all');
  $all('.filter').forEach(function (btn) {
    btn.addEventListener('click', function () {
      $all('.filter').forEach(function (b) {
        var on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      applyFilter(btn.getAttribute('data-filter'));
    });
  });

  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-slug]');
    if (t && !t.closest('#project')) openProject(t.getAttribute('data-slug'), true, t);
  });

  /* ---------- Skills ---------- */
  function uses(skill) { return projects.filter(function (p) { return p.stack.indexOf(skill) !== -1; }).length; }
  $('#skills-list').innerHTML = (window.SKILLS || []).map(function (g) {
    var items = g.items.map(function (s, i) { return { name: s, n: uses(s), i: i }; })
      .sort(function (a, b) { return b.n - a.n || a.i - b.i; });
    return '<div class="skill-group"><h3>' + esc(g.group) + '<span>' + items.length + '</span></h3><ul>' +
      items.map(function (it) { return '<li>' + esc(it.name) + '</li>'; }).join('') +
      '</ul></div>';
  }).join('');

  /* ---------- Reveal ---------- */
  var revealEls = $all('.section__head, .feature, .archive, .job, .skill-group, .about__text, .info, .contact__inner');
  if ('IntersectionObserver' in window && !reduceMotion) {
    revealEls.forEach(function (el) { el.classList.add('reveal'); });
    var ro = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); ro.unobserve(e.target); } });
    }, { threshold: .1, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { ro.observe(el); });
  }

  /* ---------- Case study panel ---------- */
  var panel = $('#project');
  var body = $('#project-body');
  var scroller = $('.project__scroll', panel);
  var current = -1;
  var pushed = false;
  var returnFocus = null;

  function render(p) {
    var media = '';
    if (p.image) {
      var imgs = [{ src: p.image, alt: p.imageAlt || p.title }].concat(p.gallery || []);
      media = '<div class="p-media' + (p.tall ? ' p-media--tall' : '') + '">' +
        imgs.map(function (im) { return '<img src="' + im.src + '" alt="' + esc(im.alt) + '" loading="lazy">'; }).join('') + '</div>';
    }
    var links = '';
    if (p.repo) links += '<a class="btn btn--dark btn--sm" href="' + p.repo + '" target="_blank" rel="noopener">View code ↗</a>';
    if (p.live) links += '<a class="btn btn--line btn--sm" href="' + p.live + '" target="_blank" rel="noopener">Live site ↗</a>';
    if (p.note) links += '<span class="p-note">' + esc(p.note) + '</span>';

    var sections = [
      ['Problem', '<p>' + esc(p.problem) + '</p>'],
      ['Solution', '<p>' + esc(p.solution) + '</p>'],
      ['Features', '<ul>' + p.features.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul>'],
      ['My role', '<p>' + esc(p.role) + '</p>'],
      ['Stack', '<div class="p-stack">' + p.stack.map(function (s) { return '<span class="tag">' + esc(s) + '</span>'; }).join('') + '</div>']
    ];
    var diagram = p.diagram
      ? '<div class="p-diagram" role="img" aria-label="Architecture: ' + esc(p.diagram.join(' to ')) + '">' + diagramHtml(p.diagram) + '</div>'
      : '';

    body.innerHTML =
      '<p class="p-meta">' + esc(areaNames[p.area] || '') + ' · ' + esc(p.year) + ' · ' + esc(p.kind) + '</p>' +
      '<h2 class="p-title" id="project-title">' + esc(p.title) + '</h2>' +
      '<p class="p-lead">' + esc(p.summary) + '</p>' +
      '<div class="p-links">' + links + '</div>' + diagram + media +
      '<div class="p-sections">' + sections.map(function (s) { return '<section class="p-section"><h3>' + s[0] + '</h3><div>' + s[1] + '</div></section>'; }).join('') + '</div>';
    document.title = p.title + ', Umair Aslam';
  }

  function show(i) {
    current = i;
    render(projects[i]);
    scroller.scrollTop = 0;
    if (panel.hidden) {
      panel.hidden = false;
      void panel.offsetWidth;
      panel.classList.add('is-open');
      doc.style.overflow = 'hidden';
      $('.project__close', panel).focus({ preventScroll: true });
    }
  }
  function hide() {
    if (panel.hidden) return;
    panel.classList.remove('is-open');
    doc.style.overflow = '';
    document.title = 'Umair Aslam, Flutter and Cloud Developer';
    setTimeout(function () { panel.hidden = true; }, reduceMotion ? 0 : 400);
    if (returnFocus && document.contains(returnFocus)) returnFocus.focus({ preventScroll: true });
    current = -1;
  }
  function openProject(slug, push, from) {
    var i = bySlug(slug);
    if (i === -1) return;
    if (from) returnFocus = from;
    if (push) { history.pushState({ project: slug }, '', '#/work/' + slug); pushed = true; }
    show(i);
  }
  function close() {
    if (pushed && history.state && history.state.project) history.back();
    else { history.replaceState(null, '', '#work'); hide(); }
    pushed = false;
  }
  function step(d) {
    var i = (current + d + projects.length) % projects.length;
    history.replaceState({ project: projects[i].slug }, '', '#/work/' + projects[i].slug);
    show(i);
  }
  function route() {
    var m = location.hash.match(/^#\/work\/([\w-]+)/);
    if (m && bySlug(m[1]) !== -1) show(bySlug(m[1]));
    else { hide(); pushed = false; }
  }
  window.addEventListener('popstate', route);
  $('.project__close', panel).addEventListener('click', close);
  $('[data-close]', panel).addEventListener('click', close);
  $('.project__prev', panel).addEventListener('click', function () { step(-1); });
  $('.project__next', panel).addEventListener('click', function () { step(1); });
  panel.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') return close();
    if (e.key === 'ArrowRight') return step(1);
    if (e.key === 'ArrowLeft') return step(-1);
    if (e.key !== 'Tab') return;
    var f = $all('a[href], button', panel).filter(function (el) { return el.offsetParent !== null; });
    if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  });
  route();

  /* ---------- Copy email ---------- */
  $all('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var v = btn.getAttribute('data-copy');
      var labelEl = $('.copy__label', btn) || btn;
      var label = labelEl.textContent;
      if (!navigator.clipboard) { window.location.href = 'mailto:' + v; return; }
      navigator.clipboard.writeText(v).then(function () {
        btn.classList.add('is-copied');
        labelEl.textContent = 'Copied to clipboard';
        setTimeout(function () { btn.classList.remove('is-copied'); labelEl.textContent = label; }, 1800);
      });
    });
  });
})();
