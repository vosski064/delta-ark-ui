/* DELTA // Ark-Zero — showcase interactions.
   No dependencies, no network calls. Everything here is presentation only. */
(function () {
  'use strict';

  var root = document.documentElement;
  var STORAGE_KEY = 'delta-ark-showcase-theme';

  /* ---------- theme toggle (obsidian / titanium) ---------- */
  var themeToggle = document.getElementById('themeToggle');
  var themeToggleLabel = document.getElementById('themeToggleLabel');

  function applyTheme(theme, remember) {
    root.setAttribute('data-theme', theme === 'light' ? 'light' : 'dark');
    if (themeToggle) {
      themeToggleLabel.textContent = theme === 'light' ? 'OBSIDIAN' : 'TITANIUM';
      themeToggle.setAttribute('aria-label', theme === 'light'
        ? 'Switch to the obsidian dark theme'
        : 'Switch to the titanium light theme');
    }
    if (remember) {
      try { localStorage.setItem(STORAGE_KEY, theme); } catch (e) { /* storage unavailable: ignore */ }
    }
  }

  try {
    if (localStorage.getItem(STORAGE_KEY) === 'light') applyTheme('light', false);
  } catch (e) { /* storage unavailable: ignore */ }

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      applyTheme(next, true);
    });
  }

  /* ---------- mobile navigation ---------- */
  var header = document.getElementById('siteHeader');
  var nav = document.getElementById('siteNav');
  var menuToggle = document.getElementById('menuToggle');

  function closeNav() {
    if (!nav || !menuToggle) return;
    nav.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }

  if (nav && menuToggle) {
    menuToggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (event) {
      if (event.target && event.target.closest && event.target.closest('a')) closeNav();
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') closeNav();
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 1040) closeNav();
    }, { passive: true });
  }

  /* ---------- telemetry HUD: fold / unfold ---------- */
  var hudFrame = document.getElementById('hudFrame');
  var hudToggle = document.getElementById('hudToggle');

  if (hudFrame && hudToggle) {
    hudToggle.addEventListener('click', function () {
      var open = hudFrame.classList.toggle('is-open');
      hudToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  /* telemetry bars: fixed pseudo-random pattern so the layout is repeatable */
  var hudWave = document.getElementById('hudWave');
  if (hudWave) {
    var heights = [22, 34, 26, 42, 58, 37, 44, 66, 52, 72, 48, 60, 40, 54, 83, 62, 45, 70, 50, 36, 57, 64, 41, 52, 76, 49, 33, 46, 61, 44, 30, 52, 38, 26, 18, 12];
    for (var i = 0; i < heights.length; i++) {
      var bar = document.createElement('i');
      bar.style.setProperty('--h', heights[i] + '%');
      bar.style.setProperty('--d', ((i % 7) * 0.13).toFixed(2) + 's');
      hudWave.appendChild(bar);
    }
  }

  /* ---------- glyph rain: two streams of cold steel + crimson ---------- */
  var canvas = document.getElementById('glyph-rain');
  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  if (canvas && canvas.getContext && !reducedMotion.matches) {
    var ctx = canvas.getContext('2d');
    var glyphs = '01ΔΛλ/\\[]{}<>=+*:;ARKZERO';
    var columns = [];
    var width = 0;
    var height = 0;
    var pixelRatio = 1;
    var rafId = 0;
    var lastTime = 0;
    var resizeTimer = 0;

    function makeColumn(i) {
      var crimson = i % 5 === 0 || Math.random() < 0.16;
      return {
        x: i * 28 + 7,
        y: Math.random() * height,
        speed: 24 + Math.random() * 58,
        length: 6 + Math.floor(Math.random() * 12),
        size: 10 + Math.floor(Math.random() * 4),
        alpha: 0.24 + Math.random() * 0.4,
        crimson: crimson,
        seed: Math.random() * 100
      };
    }

    function buildColumns() {
      var count = Math.ceil(width / 28) + 1;
      columns = new Array(count);
      for (var c = 0; c < count; c++) columns[c] = makeColumn(c);
    }

    function measure() {
      pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * pixelRatio);
      canvas.height = Math.floor(height * pixelRatio);
      ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      buildColumns();
      draw(performance.now());
    }

    function glyphAt(column, row, time) {
      var index = Math.floor(Math.abs(Math.sin(column.seed + row * 2.13 + Math.floor(time / 170) * 0.37)) * glyphs.length) % glyphs.length;
      return glyphs.charAt(index);
    }

    function draw(now) {
      var light = root.getAttribute('data-theme') === 'light';
      var delta = Math.min(70, Math.max(16, now - lastTime));
      lastTime = now;
      ctx.clearRect(0, 0, width, height);
      ctx.textBaseline = 'top';

      for (var c = 0; c < columns.length; c++) {
        var col = columns[c];
        col.y += col.speed * delta / 1000;

        if (col.y - col.length * (col.size + 4) > height + 40) {
          col.y = -Math.random() * 200 - 40;
          col.speed = 24 + Math.random() * 58;
          col.length = 6 + Math.floor(Math.random() * 12);
          col.alpha = 0.24 + Math.random() * 0.4;
          col.crimson = Math.random() < 0.17 || c % 5 === 0;
        }

        ctx.font = col.size + 'px "Cascadia Mono", Consolas, ui-monospace, monospace';

        for (var k = 0; k < col.length; k++) {
          var y = col.y - k * (col.size + 4);
          if (y < -22 || y > height + 10) continue;
          var fade = 1 - k / col.length;
          var alpha = col.alpha * Math.pow(fade, 1.15) * (light ? 0.55 : 0.85);
          if (k === 0) {
            ctx.fillStyle = col.crimson
              ? (light ? 'rgba(201, 10, 40, ' + Math.min(1, alpha * 1.4) + ')' : 'rgba(255, 92, 117, ' + Math.min(1, alpha * 1.5) + ')')
              : (light ? 'rgba(52, 60, 77, ' + Math.min(1, alpha * 1.5) + ')' : 'rgba(237, 242, 248, ' + Math.min(1, alpha * 1.6) + ')');
          } else if (col.crimson) {
            ctx.fillStyle = light
              ? 'rgba(201, 10, 40, ' + alpha + ')'
              : 'rgba(255, 40, 70, ' + alpha + ')';
          } else {
            ctx.fillStyle = light
              ? 'rgba(52, 60, 77, ' + alpha + ')'
              : 'rgba(176, 196, 224, ' + alpha + ')';
          }
          ctx.fillText(glyphAt(col, k, now), col.x, y);
        }
      }
    }

    function frame(now) {
      rafId = requestAnimationFrame(frame);
      if (now - lastTime < 50) return;
      draw(now);
    }

    function start() {
      if (rafId || document.hidden) return;
      lastTime = performance.now();
      rafId = requestAnimationFrame(frame);
    }

    function stop() {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = 0;
    }

    window.addEventListener('resize', function () {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(measure, 140);
    }, { passive: true });

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stop();
      else start();
    });

    if (reducedMotion.addEventListener) {
      reducedMotion.addEventListener('change', function (event) {
        if (event.matches) { stop(); ctx.clearRect(0, 0, width, height); }
        else start();
      });
    }

    measure();
    start();
  }

  /* ---------- tiny finishing touch: current section in the nav ---------- */
  if ('IntersectionObserver' in window && nav) {
    var links = Array.prototype.slice.call(nav.querySelectorAll('a[href^="#"]'));
    var byId = {};
    links.forEach(function (link) { byId[link.getAttribute('href').slice(1)] = link; });
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (link) { link.removeAttribute('aria-current'); });
        var current = byId[entry.target.id];
        if (current) current.setAttribute('aria-current', 'true');
      });
    }, { rootMargin: '-43% 0px -53% 0px', threshold: 0 });
    Object.keys(byId).forEach(function (id) {
      var section = document.getElementById(id);
      if (section) observer.observe(section);
    });
  }
})();
