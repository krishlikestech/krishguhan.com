(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // footer year
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // mobile nav
  var toggle = document.getElementById('navToggle');
  var links = document.getElementById('navLinks');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    links.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        links.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // typed role line
  var typed = document.getElementById('typed');
  if (typed && !reduce) {
    var phrases;
    try { phrases = JSON.parse(typed.getAttribute('data-phrases')); } catch (e) { phrases = null; }
    if (phrases && phrases.length) {
      var p = 0, c = phrases[0].length, del = true;
      (function tick() {
        var word = phrases[p];
        if (del) { c--; } else { c++; }
        typed.textContent = word.slice(0, c);
        var wait = del ? 35 : 70;
        if (!del && c === word.length) { del = true; wait = 1600; }
        else if (del && c === 0) { del = false; p = (p + 1) % phrases.length; wait = 350; }
        setTimeout(tick, wait);
      })();
    }
  }

  // scroll reveal + stat counters
  var targets = document.querySelectorAll('.reveal');
  function countUp(el) {
    var end = parseInt(el.getAttribute('data-count'), 10);
    if (isNaN(end) || reduce) { if (!isNaN(end)) el.textContent = end; return; }
    var n = 0, step = Math.max(1, Math.ceil(end / 20));
    var t = setInterval(function () {
      n = Math.min(end, n + step);
      el.textContent = n;
      if (n >= end) clearInterval(t);
    }, 60);
  }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('in');
        en.target.querySelectorAll('[data-count]').forEach(countUp);
        io.unobserve(en.target);
      });
    }, { threshold: 0.12 });
    targets.forEach(function (t) { io.observe(t); });
  } else {
    targets.forEach(function (t) { t.classList.add('in'); t.querySelectorAll('[data-count]').forEach(countUp); });
  }

  // cursor-follow glow on cards
  document.querySelectorAll('.card').forEach(function (card) {
    card.addEventListener('pointermove', function (e) {
      var r = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      card.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });
})();
