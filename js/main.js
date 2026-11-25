/* =========================================================
   main.js — navigation, theme, language, scaling, carousels
   ========================================================= */
(function () {
  'use strict';

  var doc = document.documentElement;
  var stage = document.getElementById('stage');
  var slides = Array.prototype.slice.call(document.querySelectorAll('.slide'));
  var progress = document.getElementById('progress');
  var counterCurrent = document.getElementById('counterCurrent');
  var counterTotal = document.getElementById('counterTotal');
  var themeToggle = document.getElementById('themeToggle');
  var langToggle = document.getElementById('langToggle');
  var langLabel = document.getElementById('langLabel');
  var fsToggle = document.getElementById('fsToggle');
  var prevBtn = document.getElementById('prevBtn');
  var nextBtn = document.getElementById('nextBtn');

  var TOTAL = slides.length;
  var STORAGE = { theme: 'via15.theme', lang: 'via15.lang' };
  var motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  var darkQuery = window.matchMedia('(prefers-color-scheme: dark)');

  var state = {
    index: -1,
    lang: 'en',
    theme: 'light'
  };

  /* ---------- storage (guarded) ---------- */
  function readStore(key) {
    try { return window.localStorage.getItem(key); } catch (err) { return null; }
  }

  function writeStore(key, value) {
    try { window.localStorage.setItem(key, value); } catch (err) { /* blocked */ }
  }

  /* ---------- translation helpers ---------- */
  function lookup(dict, key) {
    return key.split('.').reduce(function (acc, part) {
      return acc && acc[part] !== undefined ? acc[part] : undefined;
    }, dict);
  }

  function t(key, vars) {
    var all = window.TRANSLATIONS || {};
    var value = lookup(all[state.lang] || {}, key);
    if (value === undefined) value = lookup(all.en || {}, key);
    if (typeof value !== 'string') return '';
    if (!vars) return value;
    return value.replace(/\{(\w+)\}/g, function (match, name) {
      return vars[name] !== undefined ? vars[name] : match;
    });
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  /* "*Willy* Rizkiyan" → "<mark>Willy</mark> Rizkiyan" */
  function parseNickname(value) {
    return escapeHtml(value).replace(/\*([^*]+)\*/g, '<mark>$1</mark>');
  }

  function pad(n) {
    return n < 10 ? '0' + n : String(n);
  }

  /* ---------- stage scaling (letterbox 16:9) ---------- */
  function fitStage() {
    var scale = Math.min(window.innerWidth / 1920, window.innerHeight / 1080);
    stage.style.setProperty('--scale', String(scale));
  }

  /* ---------- theme ---------- */
  function applyTheme(theme, persist) {
    state.theme = theme === 'dark' ? 'dark' : 'light';
    doc.setAttribute('data-theme', state.theme);
    if (persist) writeStore(STORAGE.theme, state.theme);
    updateChromeLabels();
  }

  function toggleTheme() {
    applyTheme(state.theme === 'dark' ? 'light' : 'dark', true);
  }

  /* ---------- language ---------- */
  function applyLang(lang, persist) {
    state.lang = lang === 'id' ? 'id' : 'en';
    doc.setAttribute('lang', state.lang);
    if (persist) writeStore(STORAGE.lang, state.lang);

    document.title = t('doc.title');
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', t('doc.desc'));

    Array.prototype.forEach.call(document.querySelectorAll('[data-i18n]'), function (el) {
      var text = t(el.getAttribute('data-i18n'));
      if (el.hasAttribute('data-nickname')) {
        el.innerHTML = parseNickname(text);
      } else {
        el.textContent = text;
      }
    });

    Array.prototype.forEach.call(document.querySelectorAll('[data-i18n-html]'), function (el) {
      el.innerHTML = t(el.getAttribute('data-i18n-html'));
    });

    Array.prototype.forEach.call(document.querySelectorAll('[data-i18n-alt]'), function (el) {
      el.setAttribute('alt', t(el.getAttribute('data-i18n-alt')));
    });

    Array.prototype.forEach.call(document.querySelectorAll('[data-i18n-aria]'), function (el) {
      el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria')));
    });

    updateChromeLabels();
  }

  function toggleLang() {
    applyLang(state.lang === 'en' ? 'id' : 'en', true);
  }

  function updateChromeLabels() {
    var themeKey = state.theme === 'dark' ? 'ui.themeToLight' : 'ui.themeToDark';
    themeToggle.setAttribute('aria-label', t(themeKey));
    themeToggle.title = t(themeKey);

    langToggle.setAttribute('aria-label', t('ui.langSwitch'));
    langToggle.title = t('ui.langSwitch');
    langLabel.textContent = t('ui.langLabel');

    var fsKey = document.fullscreenElement ? 'ui.fsExit' : 'ui.fsEnter';
    fsToggle.setAttribute('aria-label', t(fsKey));
    fsToggle.title = t(fsKey);

    Array.prototype.forEach.call(progress.children, function (btn, i) {
      btn.setAttribute('aria-label', t('ui.goto', { n: i + 1 }));
    });
  }

  /* ---------- fullscreen ---------- */
  function isFullscreen() {
    return !!document.fullscreenElement;
  }

  function toggleFullscreen() {
    if (!document.fullscreenEnabled) return;
    if (isFullscreen()) {
      if (document.exitFullscreen) document.exitFullscreen().catch(function () {});
    } else if (doc.requestFullscreen) {
      doc.requestFullscreen().catch(function () {});
    }
  }

  document.addEventListener('fullscreenchange', function () {
    doc.setAttribute('data-fs', String(isFullscreen()));
    updateChromeLabels();
  });

  /* ---------- progress bar ---------- */
  function buildProgress() {
    progress.innerHTML = '';
    slides.forEach(function (slide, i) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'seg';
      btn.setAttribute('data-goto', String(i + 1));
      btn.appendChild(document.createElement('span'));
      btn.addEventListener('click', function () { goTo(i); });
      progress.appendChild(btn);
    });
    updateChromeLabels();
  }

  function renderProgress() {
    Array.prototype.forEach.call(progress.children, function (btn, i) {
      btn.classList.toggle('is-past', i < state.index);
      btn.classList.toggle('is-current', i === state.index);
      if (i === state.index) {
        btn.setAttribute('aria-current', 'step');
      } else {
        btn.removeAttribute('aria-current');
      }
    });
  }

  /* ---------- slide navigation ---------- */
  function syncHash(index) {
    var hash = '#' + (index + 1);
    if (window.location.hash === hash) return;
    try {
      window.history.replaceState(null, '', hash);
    } catch (err) {
      window.location.hash = hash;
    }
  }

  function goTo(index, options) {
    options = options || {};
    var nextIndex = Math.max(0, Math.min(TOTAL - 1, index));
    var previousIndex = state.index;

    if (nextIndex === previousIndex && !options.force) {
      syncHash(nextIndex);
      return;
    }

    var direction = nextIndex >= previousIndex ? 1 : -1;
    state.index = nextIndex;

    slides.forEach(function (slide, i) {
      if (i === nextIndex) {
        slide.style.setProperty('--enter-x', (options.animate === false ? 0 : direction * 110) + 'px');
        slide.classList.add('is-active');
        slide.removeAttribute('aria-hidden');
        slide.removeAttribute('inert');
      } else {
        slide.classList.remove('is-active');
        slide.setAttribute('aria-hidden', 'true');
        slide.setAttribute('inert', '');
      }
    });

    counterCurrent.textContent = pad(nextIndex + 1);
    renderProgress();
    syncHash(nextIndex);
  }

  function nextSlide() { goTo(state.index + 1); }
  function prevSlide() { goTo(state.index - 1); }

  /* ---------- keyboard ---------- */
  document.addEventListener('keydown', function (event) {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return;

    var key = event.key;
    var target = event.target;
    var onControl = target && target.closest && target.closest('button, a, input, select, textarea');

    if ((key === ' ' || key === 'Spacebar') && onControl) return;

    switch (key) {
      case 'ArrowRight':
      case 'PageDown':
      case ' ':
      case 'Spacebar':
        event.preventDefault();
        nextSlide();
        break;
      case 'ArrowLeft':
      case 'PageUp':
        event.preventDefault();
        prevSlide();
        break;
      case 'Home':
        event.preventDefault();
        goTo(0);
        break;
      case 'End':
        event.preventDefault();
        goTo(TOTAL - 1);
        break;
      case 'f':
      case 'F':
        event.preventDefault();
        toggleFullscreen();
        break;
      case 't':
      case 'T':
        event.preventDefault();
        toggleTheme();
        break;
      case 'l':
      case 'L':
        event.preventDefault();
        toggleLang();
        break;
      default:
        break;
    }
  });

  /* ---------- touch swipe ---------- */
  var touchStart = null;

  stage.addEventListener('touchstart', function (event) {
    if (event.touches.length !== 1) { touchStart = null; return; }
    if (event.target.closest && event.target.closest('[data-carousel]')) { touchStart = null; return; }
    touchStart = {
      x: event.touches[0].clientX,
      y: event.touches[0].clientY,
      time: Date.now()
    };
  }, { passive: true });

  stage.addEventListener('touchend', function (event) {
    if (!touchStart) return;
    var touch = event.changedTouches[0];
    var dx = touch.clientX - touchStart.x;
    var dy = touch.clientY - touchStart.y;
    var elapsed = Date.now() - touchStart.time;
    touchStart = null;

    if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy) * 1.4 || elapsed > 900) return;
    if (dx < 0) nextSlide(); else prevSlide();
  }, { passive: true });

  /* ---------- contribution footages ---------- */
  function initCarousel(root) {
    var images = Array.prototype.slice.call(root.querySelectorAll('.footage-img'));
    var prev = root.querySelector('[data-carousel-prev]');
    var next = root.querySelector('[data-carousel-next]');
    var currentEl = root.querySelector('[data-carousel-current]');
    var totalEl = root.querySelector('[data-carousel-total]');
    var index = 0;

    if (totalEl) totalEl.textContent = String(images.length);

    if (!images.length) {
      if (prev) prev.disabled = true;
      if (next) next.disabled = true;
      return;
    }

    function render() {
      images.forEach(function (img, i) {
        img.classList.toggle('is-active', i === index);
        img.classList.toggle('is-before', i < index);
        img.setAttribute('aria-hidden', i === index ? 'false' : 'true');
      });
      if (currentEl) currentEl.textContent = String(index + 1);
    }

    prev.addEventListener('click', function () {
      index = (index - 1 + images.length) % images.length;
      render();
    });

    next.addEventListener('click', function () {
      index = (index + 1) % images.length;
      render();
    });

    render();
  }

  Array.prototype.forEach.call(document.querySelectorAll('[data-carousel]'), initCarousel);

  /* ---------- team photos with graceful fallback ---------- */
  function initPhoto(img) {
    var initials = img.getAttribute('data-initials') || '';
    var fallbacks = (img.getAttribute('data-fallback') || '')
      .split(',')
      .map(function (part) { return part.trim(); })
      .filter(Boolean);
    var attempt = 0;

    function showPlaceholder() {
      if (img.getAttribute('data-placeholder') === 'true') return;
      img.setAttribute('data-placeholder', 'true');

      var wrap = img.parentElement;
      if (!wrap) return;
      wrap.classList.add('is-placeholder');
      wrap.setAttribute('role', 'img');
      wrap.setAttribute('aria-label', img.getAttribute('alt') || '');

      var span = document.createElement('span');
      span.className = 'person-initials';
      span.setAttribute('aria-hidden', 'true');
      span.textContent = initials;
      wrap.appendChild(span);

      if (img.parentNode) img.parentNode.removeChild(img);
    }

    img.addEventListener('error', function () {
      if (attempt < fallbacks.length) {
        img.src = fallbacks[attempt];
        attempt += 1;
      } else {
        showPlaceholder();
      }
    });

    if (img.complete && img.naturalWidth === 0) {
      if (fallbacks.length) {
        img.src = fallbacks[0];
        attempt = 1;
      } else {
        showPlaceholder();
      }
    }
  }

  Array.prototype.forEach.call(document.querySelectorAll('.person-img'), initPhoto);

  /* ---------- boot ---------- */
  buildProgress();
  fitStage();

  window.addEventListener('resize', fitStage);
  window.addEventListener('orientationchange', fitStage);
  if (window.visualViewport) window.visualViewport.addEventListener('resize', fitStage);

  themeToggle.addEventListener('click', toggleTheme);
  langToggle.addEventListener('click', toggleLang);
  fsToggle.addEventListener('click', toggleFullscreen);
  prevBtn.addEventListener('click', prevSlide);
  nextBtn.addEventListener('click', nextSlide);

  window.addEventListener('hashchange', function () {
    var number = parseInt(String(window.location.hash).replace('#', ''), 10);
    if (!isNaN(number) && number >= 1 && number <= TOTAL) goTo(number - 1);
  });

  var savedTheme = readStore(STORAGE.theme);
  var savedLang = readStore(STORAGE.lang);
  var systemLang = (navigator.language || 'en').toLowerCase();

  applyTheme(savedTheme || (darkQuery.matches ? 'dark' : 'light'), false);
  applyLang(savedLang || (systemLang.indexOf('id') === 0 ? 'id' : 'en'), false);

  var onSystemThemeChange = function (event) {
    if (!readStore(STORAGE.theme)) applyTheme(event.matches ? 'dark' : 'light', false);
  };
  if (darkQuery.addEventListener) darkQuery.addEventListener('change', onSystemThemeChange);
  else if (darkQuery.addListener) darkQuery.addListener(onSystemThemeChange);

  counterTotal.textContent = '/ ' + pad(TOTAL);

  var fromHash = parseInt(String(window.location.hash).replace('#', ''), 10);
  var startIndex = !isNaN(fromHash) && fromHash >= 1 ? Math.min(fromHash, TOTAL) - 1 : 0;
  goTo(startIndex, { force: true, animate: !motionQuery.matches });
})();

