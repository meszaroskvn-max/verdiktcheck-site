/* VERDIKT Check – new homepage (uj.html): language switch, scroll scenes, counters, reveals.
   No libraries, no trackers. With "reduce motion" nothing animates: the page is laid out as plain sections. */
(function () {
  'use strict';
  var doc = document.documentElement;
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var store = { get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } } };

  /* ---------- texts (Hungarian is in the page itself; English here) ---------- */
  var EN = {
    skip: 'Skip to content', cta_tester: 'Become a tester', soon: 'Coming soon', scroll: 'Scroll',
    hero_eye: 'AI estimate from photos', hero_1: 'Authentic?', hero_2: 'Replica?',
    hero_lead: 'Snap the branded sneakers, clothing or bag, and the AI estimates in about a minute whether it’s authentic – with its reasons.',
    disc_short: 'The result is an AI estimate, not an official authentication.',
    what_eye: 'What is it?', what_1: 'Spotted branded sneakers on Vinted?', what_2: 'A jacket in an Insta listing?', what_3: 'Before you pay, get the VERDIKT.',
    who_t: 'Who is it for?',
    who1_t: 'Buying second-hand', who1: 'Before you pay, see what the AI says about the labels, the stitching and the logo.',
    who2_t: 'Selling', who2: 'An estimated value, a suggested asking price and a listing writer in one place.',
    who3_t: 'Collecting', who3: 'Your wardrobe with values, care guides and a release calendar.',
    nums_eye: 'In numbers', nums_t: 'What the app covers today.',
    n1: 'brands in the brand picker', n1s: 'and you can type any other brand',
    n2: 'product categories', n2s: 'sneakers, hoodies, T-shirts, jackets, bags, caps, belts and other',
    n3: 'kinds of verdict', n3s: 'authentic, high-quality replica, low-quality replica, inconclusive',
    n4: 'languages', n4s: 'Hungarian and English are hand-written, the other 22 are translated by AI',
    how_eye: 'How it works', how_t: 'Three steps. About a minute.',
    how1_t: 'Snap it', how1: '2–8 photos. The photo helper shows what to shoot: side view, sole, label, logo, stitching.',
    how2_t: 'The AI looks it over', how2: 'It recognises the item and checks the labels, stitching, logo and hardware detail by detail.',
    how3_t: 'Get the verdict', how3: 'A verdict with its certainty and reasons – and if it can’t decide, it says so.',
    link_eye: 'Link check', link_t: 'Seen a listing? Check it before you pay.',
    link1_t: 'Paste the link', link1: 'The app recognises the site and reads the title, the price and the main photo from the link.',
    link2_t: 'Screenshots for the rest', link2: 'Item photos, description, the seller’s profile and reviews: it shows what to capture and ticks off what it already has.',
    link3_t: 'A verdict on the item and the seller', link3: 'Plus questions worth asking the seller before you buy.',
    link_note: 'Recognises 15 marketplaces and social sites.',
    res_eye: 'The result', res_t: 'Not just a verdict. The reasons too.',
    v1: 'Authentic', v2: 'High-quality replica', v3: 'Low-quality replica', v4: 'Inconclusive', vlist: 'Verdicts',
    res1_t: 'Verdict and certainty', res1: 'Four kinds of verdict, with how sure the AI is.',
    res2_t: 'If it’s a replica, it says why', res2: 'Sign by sign: which photo, what it sees on this item and what a genuine one looks like.',
    res3_t: 'If unsure, it says which photos it needs', res3: 'It describes exactly what to shoot. Add them, and it looks at all the photos again once, free.',
    sample: 'Sample result',
    disc: 'The verdict is an AI estimate based on photos, not an official authentication. The app does not certify that an item is genuine.',
    tools_eye: 'Toolbox', tools_t: 'Six tools. For every situation.', tools_lead: 'Swipe the cards sideways.',
    tb1t: 'Refund helper', tb1: 'Got a replica? In 4 steps it writes your complaint to Vinted, PayPal or your bank, with the check report attached as a PDF.',
    tb2t: 'Quick pickup', tb2: 'Meeting in person: a 30-second checklist and a quick photo check, before you pay.',
    tb3t: 'Release calendar', tb3: 'Upcoming sneaker and streetwear drops with pictures, retail price and estimated resale price – filtered to your favourite brands.',
    tb4t: 'Reseller mode', tb4: 'Purchase price, selling price, fees and profit per item, with a stock list – if you flip, you always see what it made.',
    tb5t: 'Care', tb5: 'A cleaning and storage guide for every piece, with reminders – a well-kept piece keeps its value too.',
    tb6t: 'Insurance report', tb6: 'Your wardrobe in a single PDF, with values and photos – for home insurance or a claim.',
    clean_eye: 'Cleaning helper', clean_t: 'Cleaning, step by step.', clean_lead: 'By material, with small animations and a timer. Part of the Care tool.',
    cs1: 'guides', cs2: 'steps', cs3: 'minutes',
    cg1: 'Leather sneakers', cg2: 'Suede / nubuck', cg3: 'Canvas / mesh sneakers', cg4: 'Soles & midsoles', cg5: 'Odour', cg6: 'Cotton hoodie / T-shirt',
    cg7: 'Wool / knitwear', cg8: 'Down jacket', cg9: 'Technical jacket', cg10: 'Leather bag / belt', cg11: 'Baseball cap', cg12: 'Storage',
    clean_fine: 'General guidance – always check the item’s care label and the maker’s advice.',
    plans_eye: 'Free or PRO', plans_t: 'Start free. Upgrade when you need it.', col_free: 'Free',
    r1: 'AI check from photos', r1f: '1 per phone', r1p: 'The full result for every check',
    r2: 'Verdict and certainty', r3: 'Reasons sign by sign', r3f: 'Summary only', r4: 'Price verdict and resale price',
    r5: 'Link check', r6: 'Video check', r7: 'The 6 tools and the cleaning helper',
    plans_note: 'You can try PRO free for 3 days. Without a subscription you can unlock a single check with a credit (1 credit = 1 full check). Google Play shows the prices before you buy.',
    yes: 'yes', no: 'no',
    t_eye: 'Closed test · Android', t_t: 'Be the first to try it.',
    t_lead: 'VERDIKT Check is in closed testing on Google Play. Apply as a tester and we’ll send you the invite.',
    b_r1: 'Android phone', b_r2: 'Google account (Gmail)', b_r3: '14 days of testing', b_r4: '1 month of PRO, free',
    t_btn: 'Apply as a tester', t_fine: 'A short form – about a minute.',
    faq_eye: 'FAQ', faq_t: 'Questions? Here are the answers.',
    q1: 'Does it tell me for sure that it’s genuine?', a1: 'No. The result is an AI estimate based on photos, not an official authentication. It tells you how sure it is, and if the photos aren’t enough, it gives an “inconclusive” verdict and describes which photos it still needs.',
    q2: 'How much does it cost?', a2: 'One check per phone is free, with the verdict. The full result needs PRO or a credit; you can try PRO free for 3 days. Google Play shows the prices before you buy.',
    q3: 'What can it check?', a3: 'Branded sneakers, hoodies, T-shirts, jackets, bags, caps, belts and other items. The brand picker lists 510 brands, but you can type any brand.',
    q4: 'How does the Link check work?', a4: 'Paste the listing’s link: the app reads the title, the price and the main photo from it. The rest – the item photos, the description, the seller’s profile and reviews – it reviews from your screenshots.',
    q5: 'What happens to my photos?', a5: 'For the analysis they are sent over a secure connection to our AI provider (Anthropic). Details in the <a href="privacy.html">privacy policy</a>.',
    q6: 'Which phones does it work on?', a6: 'Android. It is in closed testing on Google Play now – apply as a tester to try it among the first.',
    q7: 'Which languages is it in?', a7: '24 languages. Hungarian and English are hand-written; for the other 22 the app translates with AI the first time you pick one.',
    fin_1: 'Before you pay,', foot_tag: 'Authentic or replica? Let’s find out.',
    l_terms: 'Terms of use', l_privacy: 'Privacy', l_delete: 'Delete account', l_child: 'Child safety', l_verify: 'Verify a certificate', l_imp: 'Legal notice',
    indep: 'An independent service, not affiliated with any brand.', foot_disc: 'The result is an AI estimate, not an official authentication.',
    legal: 'Legal information',
    _title: 'VERDIKT Check – Authentic? Replica? Let’s find out.',
    _desc: 'Snap the branded sneakers, clothing or bag, and the AI estimates in about a minute whether it’s authentic – with its reasons. An AI estimate, not an official authentication.'
  };
  var HU = {};
  $$('[data-i]').forEach(function (el) { HU[el.getAttribute('data-i')] = el.textContent; });
  $$('[data-i-html]').forEach(function (el) { HU[el.getAttribute('data-i-html')] = el.innerHTML; });
  $$('[data-ia]').forEach(function (el) { HU[el.getAttribute('data-ia')] = el.getAttribute('aria-label'); });
  HU.vlist = 'Ítéletek';
  HU._title = document.title;
  var md = document.querySelector('meta[name="description"]');
  HU._desc = md ? md.getAttribute('content') : '';

  var cur = 'hu';
  function applyLang(l) {
    cur = l === 'en' ? 'en' : 'hu';
    var D = cur === 'en' ? EN : HU;
    doc.lang = cur;
    $$('[data-i]').forEach(function (el) { var v = D[el.getAttribute('data-i')]; if (v != null) el.textContent = v; });
    $$('[data-i-html]').forEach(function (el) { var v = D[el.getAttribute('data-i-html')]; if (v != null) el.innerHTML = v; });
    $$('[data-ia]').forEach(function (el) { var v = D[el.getAttribute('data-ia')]; if (v != null) el.setAttribute('aria-label', v); });
    $$('.vchips').forEach(function (el) { el.setAttribute('aria-label', D.vlist); });
    $$('[data-img]').forEach(function (im) { var s = 'img/uj/' + im.getAttribute('data-img') + '-' + cur + '.webp'; if (im.getAttribute('src') !== s) im.setAttribute('src', s); });
    document.title = D._title;
    if (md) md.setAttribute('content', D._desc);
    $$('.lang button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === cur)); });
  }
  var q = (location.search.match(/[?&]lang=(hu|en)\b/) || [])[1];
  var start = q || store.get('vk-lang') || ((navigator.language || 'hu').toLowerCase().indexOf('hu') === 0 ? 'hu' : 'en');
  if (start !== 'hu') applyLang(start);
  $$('.lang button').forEach(function (b) { b.addEventListener('click', function () { var l = b.getAttribute('data-lang'); store.set('vk-lang', l); applyLang(l); }); });
  var y = document.getElementById('year'); if (y) y.textContent = String(new Date().getFullYear());

  /* ---------- motion ---------- */
  var mq = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : null;
  var calm = function () { return !!(mq && mq.matches); };
  var scenes = $$('[data-scene]');
  // the screen each step scene shows when nothing may move
  scenes.forEach(function (sc) { var k = sc.getAttribute('data-rm'); if (k != null) $$('.screen img[data-s="' + k + '"]', sc).forEach(function (im) { im.classList.add('rmon'); }); });

  function inList(el, i) { var s = el.getAttribute('data-s'); return s != null && s.split(',').indexOf(String(i)) >= 0; }
  function maxOf(el) { return Math.max.apply(null, (el.getAttribute('data-s') || '-1').split(',').map(Number)); }
  function setStep(sc, i) {
    if (sc._step === i) return;
    sc._step = i;
    $$('[data-s]', sc).forEach(function (el) {
      var on = inList(el, i);
      el.classList.toggle('on', on);
      if (el.parentNode && el.parentNode.classList && el.parentNode.classList.contains('bars')) el.classList.toggle('done', !on && maxOf(el) < i);
    });
  }

  var live = [];
  var ticking = false;
  function frame() {
    ticking = false;
    var vh = window.innerHeight;
    for (var k = 0; k < live.length; k++) {
      var sc = live[k], r = sc.getBoundingClientRect();
      var span = r.height - vh;
      var p = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 0;
      if (Math.abs((sc._p || 0) - p) > 0.0005 || sc._p == null) { sc._p = p; sc.style.setProperty('--p', p.toFixed(4)); }
      var n = +sc.getAttribute('data-steps');
      if (n) setStep(sc, Math.min(n - 1, Math.floor(p * n * 0.999)));
    }
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }

  var io = null;
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var i = live.indexOf(e.target);
        if (e.isIntersecting && i < 0) live.push(e.target);
        if (!e.isIntersecting && i >= 0) live.splice(i, 1);
      });
      onScroll();
    }, { rootMargin: '10% 0px 10% 0px' });
  }

  // counters: 0 → the true number from the app, once
  function countUp(el) {
    var to = +el.getAttribute('data-to');
    if (calm() || !to) { el.textContent = String(to); return; }
    var t0 = 0, dur = 1500 + Math.min(900, to * 2);
    el.textContent = '0';
    var step = function (t) {
      if (!t0) t0 = t;
      var x = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - x, 3);
      el.textContent = String(Math.round(to * e));
      if (x < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  var counters = $$('.count');
  var cio = null, rio = null;

  // the cleaning guide's two screens take turns while on screen
  var cyc = $$('.cycle'), cycT = null, cycVis = false;
  function cycle(on) {
    clearInterval(cycT); cycT = null;
    if (!on || calm()) return;
    cycT = setInterval(function () {
      cyc.forEach(function (c) { var ims = $$('img', c), i = ims.findIndex(function (x) { return x.classList.contains('on'); }); ims.forEach(function (x, k) { x.classList.toggle('on', k === (i + 1) % ims.length); }); });
    }, 2600);
  }

  function enable() {
    doc.classList.remove('rm');
    if (io) scenes.forEach(function (s) { io.observe(s); }); else live = scenes.slice();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();
    if ('IntersectionObserver' in window) {
      if (!rio) rio = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); rio.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
      $$('.rv:not(.in)').forEach(function (el) { rio.observe(el); });
      if (!cio) cio = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting && !e.target._done) { e.target._done = true; countUp(e.target); cio.unobserve(e.target); } }); }, { threshold: 0.6 });
      counters.forEach(function (el) { if (!el._done) { el.textContent = '0'; cio.observe(el); } });
      var cvio = new IntersectionObserver(function (es) { es.forEach(function (e) { cycVis = e.isIntersecting; cycle(cycVis); }); });
      cyc.forEach(function (c) { cvio.observe(c); });
    } else {
      $$('.rv').forEach(function (el) { el.classList.add('in'); });
    }
  }
  function disable() {
    doc.classList.add('rm');
    if (io) scenes.forEach(function (s) { io.unobserve(s); });
    live = [];
    window.removeEventListener('scroll', onScroll);
    scenes.forEach(function (s) { s.style.removeProperty('--p'); s._p = null; s._step = null; });
    $$('.rv').forEach(function (el) { el.classList.add('in'); });
    counters.forEach(function (el) { el._done = true; el.textContent = el.getAttribute('data-to'); });
    cycle(false);
  }
  if (calm()) disable(); else enable();
  if (mq) {
    var flip = function () { if (calm()) disable(); else enable(); };
    if (mq.addEventListener) mq.addEventListener('change', flip); else if (mq.addListener) mq.addListener(flip);
  }
})();
