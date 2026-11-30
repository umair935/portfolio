(function () {
  'use strict';

  var doc = document.documentElement;
  doc.classList.add('js');

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var projects = window.PROJECTS || [];

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function clamp(v, min, max) { return Math.min(max, Math.max(min, v)); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function store(kind, key, value) {
    try { window[kind].setItem(key, value); } catch (e) { /* storage unavailable */ }
  }

  $('#year').textContent = new Date().getFullYear();

  /* ---------- Intro ---------- */
  if (doc.classList.contains('is-intro')) {
    store('sessionStorage', 'intro', '1');
    setTimeout(function () { doc.classList.remove('is-intro'); }, 2500);
  }

  /* ---------- Theme ---------- */
  var themeBtn = $('.theme-toggle');
  function syncThemeLabel() {
    var dark = doc.getAttribute('data-theme') === 'dark';
    themeBtn.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
  }
  syncThemeLabel();
  themeBtn.addEventListener('click', function () {
    var next = doc.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    doc.setAttribute('data-theme', next);
    store('localStorage', 'theme', next);
    syncThemeLabel();
  });

  /* ---------- Nav ---------- */
  var nav = $('.nav');
  var lastY = window.scrollY;
  window.addEventListener('scroll', function () {
    var y = window.scrollY;
    nav.classList.toggle('is-scrolled', y > 20);
    nav.classList.toggle('is-hidden', y > 500 && y > lastY && !menuOpen);
    lastY = y;
  }, { passive: true });

  var navLinks = $all('.nav__links a');
  if ('IntersectionObserver' in window) {
    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (a) {
          a.classList.toggle('is-current', a.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    $all('main section[id]').forEach(function (s) { sectionObserver.observe(s); });
  }

  // Mobile menu
  var menuBtn = $('.nav__menu');
  var menu = $('#mobile-menu');
  var menuOpen = false;
  function setMenu(open) {
    menuOpen = open;
    menu.hidden = !open;
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    doc.style.overflow = open ? 'hidden' : '';
    if (open) { var first = menu.querySelector('a'); if (first) first.focus(); }
  }
  menuBtn.addEventListener('click', function () { setMenu(!menuOpen); });
  $all('a', menu).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menuOpen) { setMenu(false); menuBtn.focus(); }
  });

  /* ---------- Heading reveals ---------- */
  var reveals = $all('.reveal-line');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('is-in'); revealObserver.unobserve(entry.target); }
      });
    }, { threshold: .2 });
    reveals.forEach(function (el) { revealObserver.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- Hero lens ---------- */
  var hero = $('.hero');
  var heroName = $('.hero__name', hero);
  var lens = $('.lens', hero);
  var lensContent = $('.lens__content', lens);
  var copy = heroName.cloneNode(true);
  copy.removeAttribute('aria-label');
  copy.setAttribute('aria-hidden', 'true');
  copy.removeAttribute('id');
  lensContent.appendChild(copy);

  var SCALE = 1.4;
  var lensState = { x: 0, y: 0, tx: 0, ty: 0, r: 0, w: 0, h: 0, pointer: false, lastMove: 0, t: 0, visible: true };

  function layoutLens() {
    lensState.w = hero.clientWidth;
    lensState.h = hero.clientHeight;
    lensState.r = lens.offsetWidth / 2;
    lensContent.style.width = lensState.w + 'px';
    lensContent.style.height = lensState.h + 'px';
    copy.style.left = heroName.offsetLeft + 'px';
    copy.style.top = heroName.offsetTop + 'px';
    copy.style.width = heroName.offsetWidth + 'px';
    copy.style.right = 'auto';
    if (!lensState.x && !lensState.y) {
      // Start over the second line of the name.
      lensState.x = lensState.tx = lensState.w * .62 - lensState.r;
      lensState.y = lensState.ty = heroName.offsetTop + heroName.offsetHeight * .62 - lensState.r;
    }
    renderLens();
  }

  function renderLens() {
    var r = lensState.r;
    var cx = lensState.x + r, cy = lensState.y + r;
    lens.style.transform = 'translate3d(' + lensState.x + 'px,' + lensState.y + 'px,0)';
    lensContent.style.transformOrigin = '0 0';
    lensContent.style.transform = 'translate3d(' + (r - SCALE * cx) + 'px,' + (r - SCALE * cy) + 'px,0) scale(' + SCALE + ')';
  }

  function idleTarget(time) {
    // Slow figure-eight drift across the name when nobody is steering.
    var t = time / 1000;
    var midX = lensState.w / 2 - lensState.r;
    var midY = heroName.offsetTop + heroName.offsetHeight / 2 - lensState.r;
    lensState.tx = midX + Math.sin(t * .35) * lensState.w * .3;
    lensState.ty = midY + Math.sin(t * .7) * heroName.offsetHeight * .28;
  }

  function tickLens(time) {
    if (lensState.visible) {
      if (!lensState.pointer || time - lensState.lastMove > 3500) idleTarget(time);
      var ease = lensState.pointer && time - lensState.lastMove < 3500 ? .12 : .025;
      lensState.x = lerp(lensState.x, lensState.tx, ease);
      lensState.y = lerp(lensState.y, lensState.ty, ease);
      renderLens();
    }
    requestAnimationFrame(tickLens);
  }

  hero.addEventListener('pointermove', function (e) {
    var rect = hero.getBoundingClientRect();
    lensState.pointer = true;
    lensState.lastMove = performance.now();
    lensState.tx = clamp(e.clientX - rect.left - lensState.r, -lensState.r, lensState.w - lensState.r);
    lensState.ty = clamp(e.clientY - rect.top - lensState.r, -lensState.r, lensState.h - lensState.r);
  });
  hero.addEventListener('pointerleave', function () { lensState.lastMove = 0; });

  layoutLens();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layoutLens);
  var resizeTimer;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(layoutLens, 120);
  });
  if (!reduceMotion) {
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        lensState.visible = entries[0].isIntersecting;
      }).observe(hero);
    }
    requestAnimationFrame(tickLens);
  }

  /* ---------- Work list ---------- */
  var list = $('#work-list');
  var areaNames = window.AREAS || {};
  list.innerHTML = projects.map(function (p, i) {
    return '<li class="work-row" data-area="' + p.area + '">' +
      '<button class="work-row__link" type="button" data-slug="' + p.slug + '" data-index="' + i + '">' +
        '<span class="work-row__title">' + esc(p.title) + '</span>' +
        '<span class="work-row__meta"><strong>' + esc(p.kind) + '</strong><span>' + esc(p.stack.slice(0, 4).join(', ')) + '</span></span>' +
        '<span class="work-row__year">' + esc(p.year) + '</span>' +
      '</button></li>';
  }).join('');

  list.addEventListener('click', function (e) {
    var btn = e.target.closest('.work-row__link');
    if (btn) openProject(btn.getAttribute('data-slug'), true, btn);
  });

  // Filters
  var filterBtns = $all('.filter');
  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var f = btn.getAttribute('data-filter');
      filterBtns.forEach(function (b) {
        var on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      var delay = 0;
      $all('.work-row', list).forEach(function (row) {
        var show = f === 'all' || row.getAttribute('data-area') === f;
        var wasHidden = row.hidden;
        row.hidden = !show;
        if (show && !reduceMotion) {
          row.classList.remove('is-entering');
          void row.offsetWidth;
          row.style.animationDelay = (delay++ * 50) + 'ms';
          row.classList.add('is-entering');
        }
        if (wasHidden === row.hidden) return;
      });
    });
  });

  // Hover preview that follows the pointer and leans with its velocity
  var preview = $('.work-preview');
  var previewImg = $('img', preview);
  var pv = { x: 0, y: 0, tx: 0, ty: 0, active: false, running: false };
  function tickPreview() {
    var dx = pv.tx - pv.x;
    pv.x = lerp(pv.x, pv.tx, .16);
    pv.y = lerp(pv.y, pv.ty, .16);
    var tilt = clamp(dx * .08, -10, 10);
    preview.style.transform = 'translate3d(' + (pv.x + 24) + 'px,' + (pv.y - preview.offsetHeight / 2) + 'px,0) rotate(' + tilt + 'deg) perspective(800px) rotateY(' + (-tilt) + 'deg)';
    if (pv.active || Math.abs(dx) > .5) requestAnimationFrame(tickPreview);
    else pv.running = false;
  }
  if (finePointer && !reduceMotion) {
    list.addEventListener('pointermove', function (e) {
      pv.tx = e.clientX; pv.ty = e.clientY;
      if (!pv.running) { pv.running = true; if (!pv.active) { pv.x = pv.tx; pv.y = pv.ty; } requestAnimationFrame(tickPreview); }
    });
    list.addEventListener('pointerover', function (e) {
      var btn = e.target.closest('.work-row__link');
      if (!btn) return;
      var p = projects[+btn.getAttribute('data-index')];
      if (p && p.image) {
        if (previewImg.getAttribute('src') !== p.image) previewImg.setAttribute('src', p.image);
        pv.active = true;
        preview.classList.add('is-visible');
      } else {
        pv.active = false;
        preview.classList.remove('is-visible');
      }
    });
    list.addEventListener('pointerleave', function () {
      pv.active = false;
      preview.classList.remove('is-visible');
    });
  }

  /* ---------- Stack map ---------- */
  var stackRoot = $('#stack-groups');
  var stackUsed = $('#stack-used');
  function projectsUsing(skill) {
    return projects.filter(function (p) { return p.stack.indexOf(skill) !== -1; });
  }
  stackRoot.innerHTML = (window.SKILLS || []).map(function (g) {
    return '<div class="stack__group"><h3 class="stack__name">' + esc(g.group) + '</h3><div class="stack__items">' +
      g.items.map(function (s) {
        var n = projectsUsing(s).length;
        return n
          ? '<button type="button" class="chip" data-skill="' + esc(s) + '">' + esc(s) + '<span class="chip__count" aria-label="' + n + ' projects">' + n + '</span></button>'
          : '<span class="chip" data-skill="' + esc(s) + '">' + esc(s) + '</span>';
      }).join('') + '</div></div>';
  }).join('');

  var stackEl = $('.stack');
  var pinnedChip = null;
  var shownChip = null;
  function showSkill(chip) {
    if (shownChip === chip) return;
    shownChip = chip;
    var skill = chip.getAttribute('data-skill');
    var used = projectsUsing(skill);
    var related = {};
    used.forEach(function (p) { p.stack.forEach(function (s) { related[s] = true; }); });
    stackEl.classList.add('is-focused');
    $all('.chip', stackEl).forEach(function (c) {
      c.classList.toggle('is-related', !!related[c.getAttribute('data-skill')]);
      c.classList.toggle('is-active', c === chip);
    });
    stackUsed.innerHTML = esc(skill) + ' used in ' + used.map(function (p) {
      return '<button type="button" data-slug="' + p.slug + '">' + esc(p.title) + '</button>';
    }).join(', ') + '.';
  }
  function clearSkill() {
    shownChip = null;
    stackEl.classList.remove('is-focused');
    $all('.chip', stackEl).forEach(function (c) { c.classList.remove('is-related', 'is-active'); });
    stackUsed.textContent = '';
  }
  $all('button.chip', stackEl).forEach(function (chip) {
    chip.addEventListener('mouseenter', function () { if (!pinnedChip) showSkill(chip); });
    chip.addEventListener('focus', function () { showSkill(chip); });
    chip.addEventListener('click', function () {
      if (pinnedChip === chip) { pinnedChip = null; clearSkill(); return; }
      pinnedChip = chip; showSkill(chip);
    });
  });
  // Listen on the whole section so moving down to the "used in" links keeps them visible.
  $('#stack').addEventListener('mouseleave', function () { if (!pinnedChip) clearSkill(); else showSkill(pinnedChip); });
  stackUsed.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-slug]');
    if (b) openProject(b.getAttribute('data-slug'), true, b);
  });

  /* ---------- Project detail ---------- */
  var panel = $('#project');
  var panelBody = $('#project-body');
  var panelScroll = $('.project__scroll', panel);
  var currentIndex = -1;
  var pushedByUs = false;
  var returnFocus = null;

  function flowHtml(nodes) {
    return '<div class="flow" role="img" aria-label="' + esc(nodes.join(' to ')) + '">' +
      nodes.map(function (n, i) {
        return (i ? '<span class="flow__arrow" aria-hidden="true"></span>' : '') + '<span class="flow__node">' + esc(n) + '</span>';
      }).join('') + '</div>';
  }

  function renderProject(p) {
    var media = '';
    if (p.image) {
      var imgs = [{ src: p.image, alt: p.imageAlt || p.title }].concat(p.gallery || []);
      media = '<div class="p-media' + (p.tall ? ' p-media--tall' : '') + '">' + imgs.map(function (im) {
        return '<img src="' + im.src + '" alt="' + esc(im.alt) + '" loading="lazy">';
      }).join('') + '</div>';
    }
    var links = '';
    if (p.repo) links += '<a class="btn btn--solid" href="' + p.repo + '" target="_blank" rel="noopener">View on GitHub</a>';
    if (p.live) links += '<a class="btn btn--ghost" href="' + p.live + '" target="_blank" rel="noopener">Open live site</a>';
    if (p.note) links += '<p class="p-note">' + esc(p.note) + '</p>';

    var rows = [
      ['The problem', '<p>' + esc(p.problem) + '</p>'],
      ['The solution', '<p>' + esc(p.solution) + '</p>']
    ];
    if (p.diagram) rows.push(['How it fits together', flowHtml(p.diagram)]);
    rows.push(['Key features', '<ul>' + p.features.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul>']);
    rows.push(['My role', '<p>' + esc(p.role) + '</p>']);
    rows.push(['Stack', '<div class="p-stack">' + p.stack.map(function (s) { return '<span class="chip">' + esc(s) + '</span>'; }).join('') + '</div>']);

    panelBody.innerHTML =
      '<p class="p-kind">' + esc(p.kind) + ', ' + esc(p.year) + ', ' + esc(areaNames[p.area] || '') + '</p>' +
      '<h2 class="p-title" id="project-title">' + esc(p.title) + '</h2>' +
      '<div><p class="p-lead">' + esc(p.summary) + '</p><div class="p-links">' + links + '</div></div>' +
      media +
      '<div class="p-grid">' + rows.map(function (r) { return '<h3>' + r[0] + '</h3><div>' + r[1] + '</div>'; }).join('') + '</div>';
    document.title = p.title + ', Umair Aslam';
  }

  function slugIndex(slug) {
    for (var i = 0; i < projects.length; i++) if (projects[i].slug === slug) return i;
    return -1;
  }

  function showPanel(index) {
    currentIndex = index;
    renderProject(projects[index]);
    panelScroll.scrollTop = 0;
    if (panel.hidden) {
      panel.hidden = false;
      void panel.offsetWidth;
      panel.classList.add('is-open');
      doc.style.overflow = 'hidden';
      $('.project__close', panel).focus({ preventScroll: true });
    }
  }

  function hidePanel() {
    if (panel.hidden) return;
    panel.classList.remove('is-open');
    doc.style.overflow = '';
    document.title = 'Umair Aslam, Flutter and Cloud Developer';
    var done = function () { panel.hidden = true; };
    if (reduceMotion) done(); else setTimeout(done, 750);
    if (returnFocus && document.contains(returnFocus)) returnFocus.focus({ preventScroll: true });
    currentIndex = -1;
  }

  function openProject(slug, push, from) {
    var i = slugIndex(slug);
    if (i === -1) return;
    if (from) returnFocus = from;
    if (push) {
      history.pushState({ project: slug }, '', '#/work/' + slug);
      pushedByUs = true;
    }
    showPanel(i);
  }

  function closeProject() {
    if (pushedByUs && history.state && history.state.project) {
      history.back();
    } else {
      history.replaceState(null, '', '#work');
      hidePanel();
    }
    pushedByUs = false;
  }

  function stepProject(dir) {
    var i = (currentIndex + dir + projects.length) % projects.length;
    history.replaceState({ project: projects[i].slug }, '', '#/work/' + projects[i].slug);
    showPanel(i);
    $('.project__close', panel).focus({ preventScroll: true });
  }

  function routeFromHash() {
    var m = location.hash.match(/^#\/work\/([\w-]+)/);
    if (m) {
      if (slugIndex(m[1]) === -1) { history.replaceState(null, '', '#work'); hidePanel(); return; }
      showPanel(slugIndex(m[1]));
    } else {
      hidePanel();
      pushedByUs = false;
    }
  }

  window.addEventListener('popstate', routeFromHash);
  $('.project__close', panel).addEventListener('click', closeProject);
  $('.project__prev', panel).addEventListener('click', function () { stepProject(-1); });
  $('.project__next', panel).addEventListener('click', function () { stepProject(1); });
  panel.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeProject(); return; }
    if (e.key !== 'Tab') return;
    var focusables = $all('a[href], button:not([disabled])', panel).filter(function (el) { return el.offsetParent !== null; });
    if (!focusables.length) return;
    var first = focusables[0], last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  routeFromHash();

  /* ---------- Magnetic buttons ---------- */
  if (finePointer && !reduceMotion) {
    $all('.magnetic').forEach(function (el) {
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        var x = e.clientX - (r.left + r.width / 2);
        var y = e.clientY - (r.top + r.height / 2);
        el.style.transform = 'translate(' + (x * .25) + 'px,' + (y * .35) + 'px)';
      });
      el.addEventListener('pointerleave', function () { el.style.transform = ''; });
    });
  }

  /* ---------- Cursor ---------- */
  if (finePointer && !reduceMotion) {
    doc.classList.add('has-cursor');
    var cursor = $('.cursor');
    var cs = { x: -100, y: -100, tx: -100, ty: -100 };
    window.addEventListener('pointermove', function (e) {
      cs.tx = e.clientX; cs.ty = e.clientY;
      cursor.classList.remove('is-hidden');
      var hit = e.target.closest && e.target.closest('a, button, input, textarea, label');
      cursor.classList.toggle('is-hover', !!hit);
    }, { passive: true });
    document.addEventListener('pointerleave', function () { cursor.classList.add('is-hidden'); });
    (function loop() {
      cs.x = lerp(cs.x, cs.tx, .25);
      cs.y = lerp(cs.y, cs.ty, .25);
      cursor.style.transform = 'translate3d(' + cs.x + 'px,' + cs.y + 'px,0)';
      requestAnimationFrame(loop);
    })();
  }

  /* ---------- Contact form ---------- */
  var form = $('#contact-form');
  var status = $('#form-status');
  var rules = {
    name: function (v) { return v.trim().length >= 2 ? '' : 'Enter your name.'; },
    email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Enter a valid email address, like name@example.com.'; },
    message: function (v) { return v.trim().length >= 10 ? '' : 'Write a message of at least 10 characters.'; }
  };
  function checkField(field) {
    var msg = rules[field.name](field.value);
    var err = $('#' + field.id + '-error');
    err.textContent = msg;
    if (msg) {
      field.setAttribute('aria-invalid', 'true');
      field.setAttribute('aria-describedby', err.id);
    } else {
      field.removeAttribute('aria-invalid');
      field.removeAttribute('aria-describedby');
    }
    return !msg;
  }
  $all('input, textarea', form).forEach(function (field) {
    field.addEventListener('blur', function () { if (field.value) checkField(field); });
    field.addEventListener('input', function () { if (field.getAttribute('aria-invalid')) checkField(field); });
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var fields = $all('input, textarea', form);
    var firstBad = null;
    fields.forEach(function (f) { if (!checkField(f) && !firstBad) firstBad = f; });
    if (firstBad) {
      status.textContent = 'Fix the highlighted fields and try again.';
      firstBad.focus();
      return;
    }
    var data = new FormData(form);
    var subject = 'Portfolio enquiry from ' + data.get('name').trim();
    var body = data.get('message').trim() + '\n\n' + data.get('name').trim() + '\n' + data.get('email').trim();
    window.location.href = 'mailto:umairanxari935@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    status.textContent = 'Your email app should open with the message ready to send. If it does not, email umairanxari935@gmail.com directly.';
  });
})();
