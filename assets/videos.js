/* VERDIKT Check – website: "Nézd meg élőben". The videos play while in view, one at a time (when one ends, the next one
   on screen starts); a badge pops up when the verdict appears in the video; full screen on request. Texts follow the
   HU / EN switch of site.js (the lang attribute of the page). Loaded after site.js; it only touches #elo. */
(function () {
  'use strict';
  var root = document.getElementById('elo');
  if (!root) return;
  var $$ = function (s) { return Array.prototype.slice.call(root.querySelectorAll(s)); };
  var reduce = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  var saveData = !!(navigator.connection && navigator.connection.saveData);

  /* ---------- texts: Hungarian in the page, English here ---------- */
  var EN = {
    k: 'Real footage', t: 'Don’t take our word for it. <span class="grad">Watch it live.</span>',
    lead: 'Real items, real checks – from the app, and filmed with a phone at a desk.',
    live: 'Real footage', app: 'From the app',
    v1_t: 'A sneaker check, start to finish', v1: 'Photos → analysis → verdict: AUTHENTIC, 72% – medium confidence, with the reasons.',
    v2_hit: 'AUTHENTIC', v2_t: 'Sneakers straight from the box', v2: 'Photos, analysis, verdict on a real pair – ending in AUTHENTIC, with a digital certificate.',
    v3_hit: 'AUTHENTIC · 68%', v3_t: 'T-shirt: real or fake?', v3: 'According to the AI the key traits match the brand’s style: AUTHENTIC, 68% – medium confidence.',
    v1_hit: 'AUTHENTIC · 72%', note: 'Recordings of real checks; the app recording is sped up. The result is an AI estimate, not an official authentication.',
    play: 'Play', fs: 'Full screen',
    a1: 'Screen recording from the app: checking a sneaker', a2: 'Real footage: checking a pair of sneakers with the app', a3: 'Real footage: checking a T-shirt with the app'
  };
  var ORIG = new Map();
  $$('[data-rv]').forEach(function (el) { ORIG.set(el, { t: el.textContent }); });
  $$('[data-rv-html]').forEach(function (el) { ORIG.set(el, { h: el.innerHTML }); });
  $$('[data-rv-aria]').forEach(function (el) { var o = ORIG.get(el) || {}; o.a = el.getAttribute('aria-label'); ORIG.set(el, o); });
  function texts() {
    var en = document.documentElement.lang === 'en';
    $$('[data-rv]').forEach(function (el) { var v = en ? EN[el.getAttribute('data-rv')] : (ORIG.get(el) || {}).t; if (typeof v === 'string') el.textContent = v; });
    $$('[data-rv-html]').forEach(function (el) { var v = en ? EN[el.getAttribute('data-rv-html')] : (ORIG.get(el) || {}).h; if (typeof v === 'string') el.innerHTML = v; });
    $$('[data-rv-aria]').forEach(function (el) { var v = en ? EN[el.getAttribute('data-rv-aria')] : (ORIG.get(el) || {}).a; if (v) el.setAttribute('aria-label', v); });
  }
  new MutationObserver(texts).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  texts();

  /* ---------- players ---------- */
  var CL = $$('.rvid').map(function (fig) {
    return { fig: fig, v: fig.querySelector('video'), hit: parseFloat(fig.getAttribute('data-hit')) || 0, hold: parseFloat(fig.getAttribute('data-hold')) || 7,
      badge: fig.querySelector('.rvid-hit'), bar: fig.querySelector('.rvid-bar i'), vis: false, user: reduce || saveData };
  });
  var cur = null;
  function paused(c, p) { c.fig.classList.toggle('paused', p); }
  function play(c, restart) {
    if (restart) { try { c.v.currentTime = 0; } catch (e) { /* not seekable yet */ } }
    cur = c;
    CL.forEach(function (o) { if (o !== c && !o.v.paused && document.fullscreenElement !== o.v) o.v.pause(); });
    var p = c.v.play(); if (p && p.catch) p.then(function () { paused(c, false); }).catch(function () { paused(c, true); });
  }
  function pick(after) {
    var list = CL.filter(function (c) { return c.vis && !c.user; });
    if (!list.length) return null;
    if (after) { var k = list.indexOf(after); return list[(k + 1) % list.length]; }
    return list[0];
  }
  function update() {
    if (cur && cur.vis && !cur.user) { if (cur.v.paused && !cur.v.ended) play(cur); return; }
    var n = pick(null);
    if (n) play(n); else { cur = null; CL.forEach(function (o) { if (!o.v.paused && document.fullscreenElement !== o.v) o.v.pause(); }); }
  }
  CL.forEach(function (c) {
    c.v.removeAttribute('loop');
    if (c.user) paused(c, true);
    c.v.addEventListener('timeupdate', function () {
      var t = c.v.currentTime || 0, d = c.v.duration || 1;
      if (c.badge) c.badge.classList.toggle('on', t >= c.hit && t < c.hit + c.hold);
      if (c.bar) c.bar.style.width = Math.min(100, t / d * 100).toFixed(1) + '%';
    });
    c.v.addEventListener('playing', function () { paused(c, false); });
    c.v.addEventListener('pause', function () { if (!c.v.ended) paused(c, true); });
    // when one ends, the next video on screen starts (or the same one again)
    c.v.addEventListener('ended', function () { var n = pick(c) || (c.vis && !c.user ? c : null); if (n) play(n, true); else paused(c, true); });
    c.fig.querySelector('.rvid-play').addEventListener('click', function () { c.user = false; play(c, c.v.ended); });
    c.v.addEventListener('click', function () { if (c.v.paused) { c.user = false; play(c, c.v.ended); } else { c.user = true; c.v.pause(); if (cur === c) cur = null; } });
    var fs = c.fig.querySelector('.rvid-fs');
    if (fs) fs.addEventListener('click', function () {
      c.user = false; play(c);
      try {
        if (c.v.requestFullscreen) c.v.requestFullscreen().then(function () { if (c.fig.classList.contains('rvid-wide') && screen.orientation && screen.orientation.lock) screen.orientation.lock('landscape').catch(function () {}); }).catch(function () {});
        else if (c.v.webkitEnterFullscreen) c.v.webkitEnterFullscreen();
      } catch (e) { /* stays inline */ }
    });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        c.vis = es[0].intersectionRatio >= 0.6;
        if (!c.vis && !c.v.paused && document.fullscreenElement !== c.v) c.v.pause();
        update();
      }, { threshold: [0, 0.6] }).observe(c.fig.querySelector('.rvid-box'));
    }
  });
  document.addEventListener('fullscreenchange', function () { CL.forEach(function (c) { c.v.controls = document.fullscreenElement === c.v; }); });
  document.addEventListener('visibilitychange', function () { if (document.hidden) CL.forEach(function (c) { if (!c.v.paused) c.v.pause(); }); else update(); });
})();
