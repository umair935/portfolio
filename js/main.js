(function () {
  'use strict';

  var doc = document.documentElement;
  doc.classList.add('js');

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var projects = window.PROJECTS || [];
  var areaNames = window.AREAS || {};
  var INITIAL = 6;

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function store(key, value) {
    try { localStorage.setItem(key, value); } catch (e) { /* storage unavailable */ }
  }

  $('#year').textContent = new Date().getFullYear();
  var statProjects = $('#stat-projects');
  if (statProjects && projects.length) statProjects.textContent = projects.length;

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
    store('theme', next);
    syncThemeLabel();
  });

  /* ---------- Nav ---------- */
  var nav = $('.nav');
  window.addEventListener('scroll', function () {
    nav.classList.toggle('is-scrolled', window.scrollY > 8);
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

  /* ---------- Terminal ---------- */
  var term = $('#terminal');
  var skillCount = (window.SKILLS || []).reduce(function (n, g) { return n + g.items.length; }, 0);
  var script = [
    { cmd: 'whoami', out: '<span class="t-key">Umair Aslam</span> — Flutter &amp; Cloud Engineer' },
    { cmd: 'cat role.txt', out: 'Cloud Intern @ HashX Ltd.\nBS IT (final year) @ The University of Faisalabad' },
    { cmd: 'ls ~/stack', out: 'flutter  dart  docker  kubernetes  terraform\naws  azure  gcp  github-actions  python' },
    { cmd: 'git log --oneline | wc -l', out: projects.length + ' projects · ' + skillCount + ' tools · 4 certifications' },
    { cmd: 'echo $STATUS', out: '<span class="t-prompt">●</span> open to cloud, DevOps &amp; Flutter roles' }
  ];
  var PROMPT = '<span class="t-prompt">➜</span> <span class="t-path">~</span> ';

  function renderTerminalStatic() {
    term.innerHTML = script.map(function (s) {
      return PROMPT + esc(s.cmd) + '\n' + s.out;
    }).join('\n\n') + '\n\n' + PROMPT + '<span class="t-cursor"></span>';
  }

  function typeTerminal() {
    var html = '';
    var i = 0;
    function nextLine() {
      if (i >= script.length) { term.innerHTML = html + PROMPT + '<span class="t-cursor"></span>'; return; }
      var s = script[i];
      var chars = 0;
      (function typeChar() {
        chars++;
        term.innerHTML = html + PROMPT + esc(s.cmd.slice(0, chars)) + '<span class="t-cursor"></span>';
        if (chars < s.cmd.length) { setTimeout(typeChar, 38 + Math.random() * 40); return; }
        setTimeout(function () {
          html += PROMPT + esc(s.cmd) + '\n' + s.out + '\n\n';
          term.innerHTML = html;
          i++;
          setTimeout(nextLine, 380);
        }, 260);
      })();
    }
    nextLine();
  }

  if (reduceMotion) renderTerminalStatic();
  else setTimeout(typeTerminal, 400);

  /* ---------- Reveal on scroll ---------- */
  var revealEls = $all('.section__head, .timeline__item, .about, .cert, .service, .stack__group, .contact');
  revealEls.forEach(function (el) { el.classList.add('reveal'); });
  if ('IntersectionObserver' in window && !reduceMotion) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('is-in'); revealObserver.unobserve(entry.target); }
      });
    }, { threshold: .12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- Work cards ---------- */
  var list = $('#work-list');
  var moreBtn = $('#show-more');
  var currentFilter = 'all';
  var expanded = false;

  var linkIcon = '<svg viewBox="0 0 24 24" width="12" height="12" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  list.innerHTML = projects.map(function (p, i) {
    var links = [];
    if (p.repo) links.push('<span>' + linkIcon + 'code</span>');
    if (p.live) links.push('<span>' + linkIcon + 'live</span>');
    return '<li class="card" data-area="' + p.area + '">' +
      '<button class="card__btn" type="button" data-slug="' + p.slug + '" data-index="' + i + '">' +
        '<span class="card__top"><span class="card__area">' + esc(areaNames[p.area] || p.area) + '</span><span class="card__year">' + esc(p.year) + '</span></span>' +
        '<span class="card__title">' + esc(p.title) + '</span>' +
        '<span class="card__summary">' + esc(p.summary) + '</span>' +
        '<span class="card__stack">' + p.stack.slice(0, 5).map(function (s) { return '<span class="chip">' + esc(s) + '</span>'; }).join('') + '</span>' +
        '<span class="card__foot"><span class="card__more">Read case study <span aria-hidden="true">→</span></span>' +
        '<span class="card__links">' + links.join('') + '</span></span>' +
      '</button></li>';
  }).join('');

  function applyFilter(animate) {
    var cards = $all('.card', list);
    var matching = cards.filter(function (c) { return currentFilter === 'all' || c.getAttribute('data-area') === currentFilter; });
    var limit = currentFilter === 'all' && !expanded ? INITIAL : Infinity;
    var delay = 0;
    cards.forEach(function (c) { c.hidden = true; });
    matching.forEach(function (c, i) {
      if (i >= limit) return;
      c.hidden = false;
      if (animate && !reduceMotion) {
        c.classList.remove('is-entering');
        void c.offsetWidth;
        c.style.animationDelay = (delay++ * 40) + 'ms';
        c.classList.add('is-entering');
      }
    });
    var hiddenCount = matching.length - Math.min(matching.length, limit);
    moreBtn.hidden = hiddenCount <= 0;
    moreBtn.textContent = 'Show all ' + matching.length + ' projects';
  }
  applyFilter(false);

  moreBtn.addEventListener('click', function () {
    expanded = true;
    applyFilter(true);
  });

  list.addEventListener('click', function (e) {
    var btn = e.target.closest('.card__btn');
    if (btn) openProject(btn.getAttribute('data-slug'), true, btn);
  });

  var filterBtns = $all('.filter');
  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      currentFilter = btn.getAttribute('data-filter');
      filterBtns.forEach(function (b) {
        var on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      applyFilter(true);
    });
  });

  /* ---------- Stack map ---------- */
  var stackRoot = $('#stack-groups');
  var stackUsed = $('#stack-used');
  function projectsUsing(skill) {
    return projects.filter(function (p) { return p.stack.indexOf(skill) !== -1; });
  }
  stackRoot.innerHTML = (window.SKILLS || []).map(function (g) {
    return '<div class="stack__group"><h3 class="stack__name">// ' + esc(g.group.toLowerCase()) + '</h3><div class="stack__items">' +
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
    stackUsed.innerHTML = '<span class="accent">' + esc(skill) + '</span> used in ' + used.map(function (p) {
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
    if (p.repo) links += '<a class="btn btn--primary btn--sm" href="' + p.repo + '" target="_blank" rel="noopener">View on GitHub ↗</a>';
    if (p.live) links += '<a class="btn btn--ghost btn--sm" href="' + p.live + '" target="_blank" rel="noopener">Open live site ↗</a>';
    if (p.note) links += '<p class="p-note">' + esc(p.note) + '</p>';

    var rows = [
      ['problem', '<p>' + esc(p.problem) + '</p>'],
      ['solution', '<p>' + esc(p.solution) + '</p>']
    ];
    if (p.diagram) rows.push(['architecture', flowHtml(p.diagram)]);
    rows.push(['features', '<ul>' + p.features.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul>']);
    rows.push(['my role', '<p>' + esc(p.role) + '</p>']);
    rows.push(['stack', '<div class="p-stack">' + p.stack.map(function (s) { return '<span class="chip">' + esc(s) + '</span>'; }).join('') + '</div>']);

    panelBody.innerHTML =
      '<p class="p-kind">' + esc(areaNames[p.area] || '') + ' · ' + esc(p.year) + ' · ' + esc(p.kind) + '</p>' +
      '<h2 class="p-title" id="project-title">' + esc(p.title) + '</h2>' +
      '<div><p class="p-lead">' + esc(p.summary) + '</p><div class="p-links">' + links + '</div></div>' +
      media +
      '<div class="p-grid">' + rows.map(function (r) { return '<section class="p-section"><h3>// ' + r[0] + '</h3><div>' + r[1] + '</div></section>'; }).join('') + '</div>';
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
    if (reduceMotion) done(); else setTimeout(done, 400);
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
  $('[data-close]', panel).addEventListener('click', closeProject);
  $('.project__prev', panel).addEventListener('click', function () { stepProject(-1); });
  $('.project__next', panel).addEventListener('click', function () { stepProject(1); });
  panel.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeProject(); return; }
    if (e.key === 'ArrowRight' && e.target.tagName !== 'INPUT') { stepProject(1); return; }
    if (e.key === 'ArrowLeft' && e.target.tagName !== 'INPUT') { stepProject(-1); return; }
    if (e.key !== 'Tab') return;
    var focusables = $all('a[href], button:not([disabled])', panel).filter(function (el) { return el.offsetParent !== null; });
    if (!focusables.length) return;
    var first = focusables[0], last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  routeFromHash();

  /* ---------- Copy email ---------- */
  $all('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var value = btn.getAttribute('data-copy');
      var hint = $('.copy__hint', btn);
      var done = function () {
        btn.classList.add('is-copied');
        hint.textContent = 'Copied';
        setTimeout(function () { btn.classList.remove('is-copied'); hint.textContent = 'Copy'; }, 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(done, function () { window.location.href = 'mailto:' + value; });
      } else {
        window.location.href = 'mailto:' + value;
      }
    });
  });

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
