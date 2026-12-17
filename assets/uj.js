/* VERDIKT Check – homepage (index.html): language switch, sign-up form, scroll scenes, counters, reveals.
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
    r1: 'AI check from photos', r1f: '1 / phone', r1p: 'Full result',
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
    h_link: 'Get notified at launch', h_t: 'Get notified – we’ll tell you when it’s out.', h_ph: 'Your email', h_btn: 'Notify me',
    h_done: 'You’re on the list! We’ll tell you when it’s out.', b_label: 'Email address',
    b_ok: 'I’m 16 or older and I accept the <a href="privacy.html#en" target="_blank" rel="noopener">privacy policy</a>.',
    e_email: 'That doesn’t look like a valid email address.', e_ok: 'Please confirm you’re 16+ and accept the privacy policy.',
    e_rate: 'Too many sign-ups from here. Please try again tomorrow.', e_net: 'Couldn’t send it right now. Please try again a bit later.', sending: 'Sending…',
    _title: 'VERDIKT Check – Authentic? Replica? Let’s find out.',
    _desc: 'Snap the branded sneakers, clothing or bag, and the AI estimates in about a minute whether it’s authentic – with its reasons. An AI estimate, not an official authentication.'
  };
  var HU = {};
  $$('[data-i]').forEach(function (el) { HU[el.getAttribute('data-i')] = el.textContent; });
  $$('[data-i-html]').forEach(function (el) { HU[el.getAttribute('data-i-html')] = el.innerHTML; });
  $$('[data-ia]').forEach(function (el) { HU[el.getAttribute('data-ia')] = el.getAttribute('aria-label'); });
  $$('[data-iph]').forEach(function (el) { HU[el.getAttribute('data-iph')] = el.getAttribute('placeholder'); });
  HU.vlist = 'Ítéletek';
  HU.e_email = 'Ez nem tűnik érvényes e-mail-címnek.';
  HU.e_ok = 'Pipáld be, hogy elmúltál 16 éves, és elfogadod a tájékoztatót.';
  HU.e_rate = 'Túl sok jelentkezés érkezett innen. Próbáld újra holnap.';
  HU.e_net = 'Most nem sikerült elküldeni. Próbáld újra kicsit később.';
  HU.sending = 'Küldés…';

  /* sign-up mode (config.js), the same switches as on the old homepage:
     signup 'notify' = the "tell me when it's out" form too; testers: false = tester sign-up not open yet; 'closed' = only "coming soon" */
  var CFG = window.SITE || {}, MODE = CFG.signup || 'tester', CLOSED = MODE === 'closed', NOTIFY = MODE === 'notify';
  var TCLOSED = CLOSED || (NOTIFY && CFG.testers === false);
  if (TCLOSED) {
    HU.t_eye = 'Zárt teszt · hamarosan'; EN.t_eye = 'Closed test · coming soon';
    HU.t_t = 'Tesztelés hamarosan.'; EN.t_t = 'Testing soon.';
    HU.t_lead = 'A VERDIKT Check zárt tesztje nemsokára indul a Google Play-en, Androidra. A tesztelő-jelentkezés most még zárva van.';
    EN.t_lead = 'The closed test of VERDIKT Check starts soon on Google Play, for Android. Tester sign-ups aren’t open yet.';
  }
  if (NOTIFY && TCLOSED) {
    HU.cta_tester = 'Értesíts az indulásról'; EN.cta_tester = 'Notify me at launch';
    HU.a6 = 'Androidon. Hamarosan a Google Play-en – kérj értesítést, és szólunk, amint letölthető.';
    EN.a6 = 'Android. Coming soon to Google Play – get notified and we’ll tell you when it’s out.';
    $$('a[href="#teszt"]').forEach(function (a) { a.setAttribute('href', '#hsu'); });
  }
  if (CLOSED) {
    HU.cta_tester = 'Tesztelés hamarosan'; EN.cta_tester = 'Testing soon';
    HU.t_t = 'Hamarosan indulunk.'; EN.t_t = 'Coming soon.';
    HU.t_lead = 'A VERDIKT Check zárt tesztje nemsokára indul a Google Play-en, Androidra. A jelentkezés most még zárva van. Kövess minket TikTokon és Instagramon – ott szólunk elsőként, amikor jelentkezni lehet.';
    EN.t_lead = 'The closed test of VERDIKT Check starts soon on Google Play, for Android. Sign-ups aren’t open yet. Follow us on TikTok and Instagram – that’s where we’ll announce it first when sign-ups open.';
    HU.a6 = 'Androidon. Hamarosan a Google Play-en – kövess minket TikTokon vagy Instagramon, ott szólunk elsőként, amikor jelentkezni lehet.';
    EN.a6 = 'Android. Coming soon to Google Play – follow us on TikTok or Instagram, that’s where we’ll announce it first when sign-ups open.';
  }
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
    $$('[data-iph]').forEach(function (el) { var v = D[el.getAttribute('data-iph')]; if (v != null) el.setAttribute('placeholder', v); });
    $$('.vchips').forEach(function (el) { el.setAttribute('aria-label', D.vlist); });
    $$('[data-img]').forEach(function (im) { var s = 'img/uj/' + im.getAttribute('data-img') + '-' + cur + '.webp'; if (im.getAttribute('src') !== s) im.setAttribute('src', s); });
    if (window.__vkSplit) window.__vkSplit();
    document.title = D._title;
    if (md) md.setAttribute('content', D._desc);
    $$('.lang button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === cur)); });
  }
  var q = (location.search.match(/[?&]lang=(hu|en)\b/) || [])[1];
  var start = q || store.get('vk-lang') || ((navigator.language || 'hu').toLowerCase().indexOf('hu') === 0 ? 'hu' : 'en');
  applyLang(start);
  $$('.lang button').forEach(function (b) { b.addEventListener('click', function () { var l = b.getAttribute('data-lang'); store.set('vk-lang', l); applyLang(l); }); });
  /* "tell me when it's out": the same request as the old homepage sent (e-mail, consent, hidden robot field) */
  var form = document.getElementById('hsu');
  if (form && NOTIFY) {
    var api = ((CFG.supabaseUrl && !/IDE_IRD/.test(CFG.supabaseUrl)) ? CFG.supabaseUrl : 'https://vtiuuginymzhxndrmjxs.supabase.co').replace(/\/+$/, '') + '/functions/v1/api';
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var D = cur === 'en' ? EN : HU, msg = document.getElementById('hsu-msg'), btn = document.getElementById('hsu-btn'), input = document.getElementById('hsu-email');
      var email = input.value.trim(), ok = document.getElementById('hsu-ok').checked;
      var err = function (k) { msg.textContent = D[k]; msg.className = 'msg err'; };
      if (!/^[^\s@]{1,64}@[^\s@]+\.[a-z]{2,24}$/i.test(email) || email.length > 254) { err('e_email'); input.focus(); return; }
      if (!ok) { err('e_ok'); return; }
      btn.disabled = true; msg.className = 'msg'; msg.textContent = D.sending;
      fetch(api, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'tester_signup', email: email, consent: true, lang: cur, hp: form.company.value, test: false }) })
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { status: r.status, body: j }; }); })
        .then(function (r) {
          btn.disabled = false;
          if (r.status === 200 && r.body && r.body.ok) { msg.textContent = ''; form.classList.add('sent'); document.getElementById('hsu-done').hidden = false; return; }
          var c = r.body && r.body.error && r.body.error.code;
          err(c === 'bad_email' ? 'e_email' : c === 'consent' ? 'e_ok' : c === 'rate_limited' ? 'e_rate' : 'e_net');
        })
        .catch(function () { btn.disabled = false; err('e_net'); });
    });
  }
  var y = document.getElementById('year'); if (y) y.textContent = String(new Date().getFullYear());

  /* ---------- motion ---------- */
  var mq = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : null;
  var calm = function () { return !!(mq && mq.matches); };
  var lite = function () { return doc.classList.contains('lite'); };
  // what the page decided, readable in the browser console (no data leaves the phone)
  var fx = window.__vkfx = { mode: lite() ? 'lite' : 'full', why: lite() ? 'device' : '', windows: [] };
  var scenes = $$('[data-scene]');

  function inList(el, i) { var s = el.getAttribute('data-s'); return s != null && s.split(',').indexOf(String(i)) >= 0; }
  function maxOf(el) { return Math.max.apply(null, (el.getAttribute('data-s') || '-1').split(',').map(Number)); }
  // the screen (and light) each step scene shows when nothing may move
  scenes.forEach(function (sc) {
    sc._n = +sc.getAttribute('data-steps') || 0;
    sc._at = $$('[data-at]', sc); sc._at.forEach(function (el) { el._at = parseFloat(el.getAttribute('data-at')); });
    sc._pt = $$('.hero-copy, .hero-bg, .hero-glow, .hero-ph, .hero-ph .phone, .hint, .steps .phone, .fin-glow, .f2, .fin-line, .fin-cta', sc);
    var k = sc.getAttribute('data-rm');
    if (k != null) $$('.screen img[data-s], .glow[data-s]', sc).forEach(function (el) { if (inList(el, k)) el.classList.add('rmon'); });
  });
  function setStep(sc, i) {
    if (sc._step === i) return;
    sc._step = i;
    $$('[data-s]', sc).forEach(function (el) {
      var on = inList(el, i);
      el.classList.toggle('on', on);
      if (el.parentNode && el.parentNode.classList && el.parentNode.classList.contains('bars')) el.classList.toggle('done', !on && maxOf(el) < i);
    });
  }

  /* big sentences, word by word: each word gets a crisp copy and a still, pre-blurred copy (hidden from screen readers) */
  var wordEls = $$('[data-words]'), splitOn = false;
  function unsplit(el) {
    $$('.w', el).forEach(function (w) { var c = w.querySelector('.wc'); w.parentNode.replaceChild(document.createTextNode(c ? c.textContent : ''), w); });
    el.normalize();
  }
  function split(el) {
    unsplit(el);
    var tw = document.createTreeWalker(el, 4, null), nodes = [], t, i = 0;
    while ((t = tw.nextNode())) if (!(t.parentNode.closest && t.parentNode.closest('.sr'))) nodes.push(t);
    nodes.forEach(function (node) {
      var f = document.createDocumentFragment();
      node.nodeValue.split(/(\s+)/).forEach(function (part) {
        if (!part) return;
        if (/^\s+$/.test(part)) { f.appendChild(document.createTextNode(part)); return; }
        var w = document.createElement('span'), c = document.createElement('span'), g = document.createElement('span');
        w.className = 'w'; w.style.setProperty('--i', String(Math.min(i++, 14)));
        c.className = 'wc'; c.textContent = part;
        g.className = 'wg'; g.setAttribute('aria-hidden', 'true'); g.textContent = part;
        w.appendChild(c); w.appendChild(g); f.appendChild(w);
      });
      node.parentNode.replaceChild(f, node);
    });
  }
  window.__vkSplit = function () { if (splitOn) wordEls.forEach(split); };

  /* scroll progress of the pinned scenes: positions are measured once (and again on resize), then only scrollY is read */
  var live = [], ticking = false, geo = false;
  function measure() {
    var y = window.pageYOffset;
    scenes.forEach(function (sc) { var r = sc.getBoundingClientRect(); sc._top = r.top + y; sc._h = r.height; });
    geo = true;
  }
  function frame() {
    ticking = false;
    if (!geo) measure();
    var vh = window.innerHeight, y = window.pageYOffset;
    for (var k = 0; k < live.length; k++) {
      var sc = live[k], span = sc._h - vh;
      var q = span > 0 ? (y - sc._top) / span : 0;
      var p = Math.round(Math.min(1, Math.max(0, q)) * 10000) / 10000;
      // the step scenes' phones only turn in the full mode; the light mode needs just the step number there
      if (sc._p !== p && !(sc._n && lite())) { sc._p = p; for (var m = 0; m < sc._pt.length; m++) sc._pt[m].style.setProperty('--p', String(p)); }
      if (sc._n) setStep(sc, Math.min(sc._n - 1, Math.floor(p * sc._n * 0.999)));
      for (var j = 0; j < sc._at.length; j++) { var el = sc._at[j], on = q >= el._at; if (on !== el._on) { el._on = on; el.classList.toggle('in', on); } }
    }
  }
  function onScroll() { monKick(); if (!ticking) { ticking = true; requestAnimationFrame(frame); } }
  function remeasure() { geo = false; onScroll(); }

  /* frame-rate check: while the visitor scrolls, watch how fast frames come. If they come slowly twice,
     switch to the light mode for the rest of the visit. Nothing is stored or sent anywhere. */
  var mon = { on: !lite() && !/[?&]fx=full/.test(location.search), last: 0, d: [], bad: 0, raf: 0, seen: 0 };
  function monLoop(t) {
    mon.raf = 0;
    if (!mon.on) return;
    if (mon.last) { var dt = t - mon.last; if (dt < 1000) mon.d.push(dt); }
    mon.last = t;
    if (mon.d.length >= 45) {
      var d = mon.d; mon.d = [];
      var avg = d.reduce(function (a, b) { return a + b; }, 0) / d.length;
      var slow = d.filter(function (x) { return x > 40; }).length / d.length;
      var bad = avg > 22 || slow > 0.1; // under ~45 fps on average, or 1 frame in 10 visibly late
      fx.windows.push({ fps: Math.round(1000 / avg), slowPct: Math.round(slow * 100), bad: bad });
      if (bad && ++mon.bad >= 2) { doc.classList.add('lite'); fx.mode = 'lite'; fx.why = 'slow frames'; }
      if (mon.bad >= 2 || fx.windows.length >= 8) { mon.on = false; return; }
    }
    if (performance.now() - mon.seen < 160) mon.raf = requestAnimationFrame(monLoop); else mon.last = 0;
  }
  function monKick() { if (!mon.on) return; mon.seen = performance.now(); if (!mon.raf) mon.raf = requestAnimationFrame(monLoop); }

  var io = null;
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var i = live.indexOf(e.target);
        if (e.isIntersecting && i < 0) live.push(e.target);
        if (!e.isIntersecting && i >= 0) live.splice(i, 1);
        e.target.classList.toggle('live', e.isIntersecting);
      });
      onScroll();
    }, { rootMargin: '10% 0px 10% 0px' });
  }

  /* counters: 0 → the true number from the app, once. Built as rolling digit strips, so counting up only moves
     them (no text is redrawn while it rolls). Screen readers get the plain number. */
  function odometer(el) {
    if (el._odo) return;
    var to = el.getAttribute('data-to'), cols = to.length, html = '<span class="sr">' + to + '</span>';
    for (var c = 0; c < cols; c++) {
      var d = +to[c], steps = Math.floor(+to / Math.pow(10, cols - 1 - c));
      if (steps > 29) steps = 20 + d; // the right-hand digits spin a couple of turns, then land on the true digit
      var lines = [];
      for (var k = 0; k <= steps; k++) lines.push(k === 0 && c < cols - 1 ? '\u00a0' : String(k % 10));
      var pos = cols > 1 ? (c / (cols - 1)) * 100 : 0;
      html += '<span class="dg" aria-hidden="true"><span class="st" style="--k:' + steps + ';background-position:' + pos + '% 0"><i>' + lines.join('</i><i>') + '</i></span></span>';
    }
    el.style.setProperty('--cols', String(cols));
    el.innerHTML = html;
    el.classList.add('odo');
    el._odo = true;
  }
  function countUp(el) { el.classList.add('go'); }
  var counters = $$('.count');
  var cio = null, rio = null, cvio = null;

  // the cleaning guide's two screens take turns while on screen
  var cyc = $$('.cycle'), cycT = null;
  function cycle(on) {
    clearInterval(cycT); cycT = null;
    if (!on || calm()) return;
    cycT = setInterval(function () {
      cyc.forEach(function (c) { var ims = $$('img', c), i = ims.findIndex(function (x) { return x.classList.contains('on'); }); ims.forEach(function (x, k) { x.classList.toggle('on', k === (i + 1) % ims.length); }); });
    }, 2600);
  }

  var ro = window.ResizeObserver ? new ResizeObserver(function () { remeasure(); }) : null;
  function enable() {
    doc.classList.remove('rm');
    if (!lite() && !splitOn) { splitOn = true; window.__vkSplit(); }
    if (io) scenes.forEach(function (s) { io.observe(s); }); else live = scenes.slice();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', remeasure);
    window.addEventListener('load', remeasure);
    if (ro) ro.observe(document.body);
    remeasure();
    if ('IntersectionObserver' in window) {
      if (!rio) rio = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); rio.unobserve(e.target); } }); }, { rootMargin: '0px 0px -10% 0px', threshold: 0.12 });
      $$('.rv:not(.in)').forEach(function (el) { rio.observe(el); });
      wordEls.forEach(function (el) { if (!el.hasAttribute('data-at') && !el.classList.contains('in')) rio.observe(el); });
      if (!cio) cio = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting && !e.target._done) { e.target._done = true; countUp(e.target); cio.unobserve(e.target); } }); }, { threshold: 0.6 });
      counters.forEach(function (el) { if (!el._done) { odometer(el); cio.observe(el); } });
      if (!cvio) { cvio = new IntersectionObserver(function (es) { es.forEach(function (e) { cycle(e.isIntersecting); }); }); cyc.forEach(function (c) { cvio.observe(c); }); }
    } else {
      $$('.rv, [data-words]').forEach(function (el) { el.classList.add('in'); });
    }
  }
  function disable() {
    doc.classList.add('rm');
    if (io) scenes.forEach(function (s) { io.unobserve(s); s.classList.remove('live'); });
    live = [];
    window.removeEventListener('scroll', onScroll);
    if (ro) ro.disconnect();
    mon.on = false;
    scenes.forEach(function (s) { s._pt.forEach(function (el) { el.style.removeProperty('--p'); }); s._p = null; s._step = null; });
    $$('.rv, [data-words]').forEach(function (el) { el.classList.add('in'); });
    counters.forEach(function (el) { el._done = true; el.classList.add('go'); });
    cycle(false);
  }
  if (calm()) disable(); else enable();
  if (mq) {
    var flip = function () { if (calm()) disable(); else enable(); };
    if (mq.addEventListener) mq.addEventListener('change', flip); else if (mq.addListener) mq.addListener(flip);
  }
})();
