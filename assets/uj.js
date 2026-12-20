/* VERDIKT Check – the site's pages (index, funkciok, butik, eszkozok, pro, gyik): language switch, tabs, sign-up form,
   scroll scenes, counters, the category disc, reveals. No libraries, no trackers.
   With "reduce motion" nothing animates: the pages are laid out as plain sections. */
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
    res3_t: 'If unsure, it says which photos it needs', res3: 'In the full result it says exactly what to shoot. Add them, and it looks at all the photos again once, free.',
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
    q2: 'How much does it cost?', a2: 'One check per phone is free, with the verdict and its certainty. With PRO you always get the full result, for up to 60 checks a day, and it opens the video check, the Link check and the Toolbox, among others. You can try PRO free for 3 days; without a subscription you can unlock a single check with a credit. Google Play shows the prices before you buy. All the details are on the <a href="pro.html">PRO page</a>.',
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
    // header, tabs, page heads
    logo_l: 'VERDIKT Check – Home', nav_l: 'Pages', tab_home: 'Home', tab_feat: 'Features', tab_btq: 'Boutique', tab_tools: 'Tools', tab_faq: 'FAQ',
    status: 'Closed test', jump_l: 'On this page',
    fp_eye: 'Features', fp_t: 'Photo, video, link. One verdict.', fp_lead: 'How a check works, the video check and the Link check – and what the result looks like.',
    bp_eye: 'Your own boutique', bp_t: 'Your wardrobe, with a shop window.', bp_lead: 'Your public wardrobe appears on your profile as your own boutique – and you fit it out.',
    ep_eye: 'Tools', ep_t: 'It doesn’t stop at the check.', ep_lead: 'Six PRO tools from buying to insurance, and a cleaning helper that goes step by step.',
    pp_lead: 'One check per phone is free. PRO opens everything – try it free for 3 days.',
    gp_lead: 'Can’t find the answer? Write to us: <a data-site="email" href="mailto:support@verdiktcheck.com">support@verdiktcheck.com</a>',
    // home: the disc and the cards
    spin_eye: 'Photo helper', spin_t: 'What should you shoot?', spin_lead: 'For each category, the app shows which photos it needs. 8 categories – give it a spin and see.',
    spin_cap: 'Drag or spin the disc', dk_l: 'Category disc: turn it with the left and right arrow keys.', dk_prev: 'Previous category', dk_next: 'Next category',
    dk_cat: 'Category', dk_shoot: 'Shoot these:', dk_all: 'All 8 categories as a list',
    // home: the 4 verdicts on a slider (names and one-line meanings are the app's own)
    vs_eye: 'The 4 verdicts', vs_t: 'What does the verdict mean?', vs_lead: 'Drag the slider: what the app says about each of the four verdicts, and what the full result adds.',
    vs_cap: 'Drag the slider', vs_l: 'Verdict', vs_k: 'Verdict', vs_full: 'In the full result',
    vs0: 'Authentic', vs0_q: '“The visible details match the genuine product.”', vs0_a: 'The reasons why it looks genuine.', vs0_b: 'A check certificate with a code for selling it – also an AI estimate.',
    vs1: 'High-quality replica', vs1_q: '“A well-made copy – not the genuine product.”', vs1_a: 'The telltale signs in your photos: decisive, strong or minor.',
    vs2: 'Low-quality replica', vs2_q: '“An easy-to-spot copy.”', vs2_a: 'Sign by sign: what this item shows and what a genuine one looks like.',
    vs_rf: 'Refund helper: it writes the complaint to Vinted, PayPal or your bank.',
    vs3: 'Inconclusive', vs3_q: '“The photos aren’t enough for a reliable call.”', vs3_a: 'It says which photos it still needs.', vs3_b: 'Add them, and it looks at all the photos again once, free.',
    vs_note: 'The verdict and the confidence show in the free check too. The result is always an AI estimate, not an official authentication.', vs_more: 'See it in the app →',
    c_shoes: 'Shoes', c_hoodie: 'Hoodie', c_tshirt: 'T-shirt', c_jacket: 'Jacket', c_bag: 'Bag', c_cap: 'Cap', c_belt: 'Belt', c_other: 'Other',
    s_side: 'Side view', s_sole: 'Sole', s_insole: 'Inside label', s_logo: 'Logo', s_stitch: 'Stitching', s_box: 'Box label', s_front: 'Front', s_neck: 'Neck label',
    s_care: 'Care label', s_zip: 'Zip & hardware', s_inside: 'Inside label / code', s_hardware: 'Hardware', s_dust: 'Dust bag / box', s_back: 'Back',
    more_eye: 'Explore', more_t: 'More than a verdict.',
    go1_t: 'Video check', go1: 'Walk around the piece: the AI also looks at the 6 sharpest moments of the video.',
    go2_t: 'Link check', go2: 'Paste the listing’s link; the rest it reviews from your screenshots.',
    go3_t: 'Your own boutique', go3: 'Your public wardrobe with a shop window, fitted out in 12 styles.',
    go4_t: 'PRO', go4: 'What’s free and what PRO adds – in one table.',
    // video check
    video_eye: 'Video check', video_t: 'Walk around it. More angles, a sharper verdict.',
    vid1_t: 'Walk around the piece', vid1: 'Next to the photos you can add a video: walk slowly around the piece in 10–20 seconds – every side, the sole, the label, the logo. Record it in the app or pick one from your gallery (3 seconds to 3 minutes).',
    vid2_t: 'The 6 sharpest moments', vid2: 'From the whole video the app picks the 6 sharpest moments and skips dark or blurred parts. The video itself is not uploaded – only these frames.',
    vid3_t: 'More angles, a more accurate verdict', vid3: 'The AI looks at these frames as well as the photos, so it sees the piece from more angles and the verdict is more accurate. The result shows it too: “Video: 6 frames”.',
    // own boutique
    btq_t: 'The boutique in short', bs1: 'styles', bs2: 'tabs to fit it out', bs3: 'podiums in the window', bs_styles: 'The 12 styles',
    th1: 'Sneaker lab', th2: 'Street', th3: 'Vintage', th4: 'Gallery', th5: 'Tokyo', th6: 'Miami', th7: 'Garage', th8: 'Arcade', th9: 'Luxury', th10: 'Vault', th11: 'Holo', th12: 'Space',
    bs_pro: 'The boutique is free, but some items are PRO: for example the Luxury, Vault, Holo and Space styles, the LED lights, and the gold and glass podiums.',
    bf_t: 'A window outside, podiums inside.',
    bf1_t: 'The shop window', bf1: 'It has a sign and an awning. In the window, 3 podiums hold your pinned or most valuable pieces; the rest go on the shelf. An OPEN sign hangs outside and Verdi stands in the door. If only you can see the wardrobe, the sign says CLOSED.',
    bf2_t: 'Step inside', bf2: 'Inside, the featured pieces stand on the podiums, with a shoe wall, a rail and a shelf. Tap a piece to see it up close, with the AI estimate and a note that it is not an official authentication. Visitors can give it a Verdi-like, save it to their wishlist or start their own check.',
    bf3_t: 'You fit it out', bf3: 'Fitting it out has 11 tabs:',
    bt1: 'Photos', bt2: 'Style', bt3: 'Wall', bt4: 'LED', bt5: 'Light', bt6: 'Podium', bt7: 'Awning', bt8: 'Sign', bt9: 'Letters', bt10: 'Verdi', bt11: 'Window',
    bf4: 'The leaderboard only shows the brand, the model and the estimated value – never a photo.',
    // free or PRO
    g1: 'Checks', g2: 'Buying and selling', g3: 'Wardrobe and tools', g4: 'Profile and style',
    p1: 'AI check from photos', p1f: '1 / phone', p1p: 'Up to 60 a day, always with the full result',
    p2: 'Verdict and certainty', p3: 'Reasons sign by sign', p3f: 'Summary only', p4: 'Video check', p5: 'Link check (Vinted, Instagram, Facebook…)',
    p6: 'Price verdict', p7: 'Suggested resale price and listing writer', p8: 'Genuine for less', p8s: 'Shows where you can get the original for less.',
    p9: 'Price drop alerts', p10: 'Check certificate for selling, with a code',
    p10s: 'Can be checked on the <a href="verify.html">certificate check page</a>. It is an AI estimate too, not an official authentication.',
    p11: 'Wardrobe value and monthly report', p12: 'The 6 Toolbox tools and the cleaning helper',
    p12s: 'Refund helper, Quick pickup, Reseller mode, Release calendar, Care, Insurance report',
    p13: 'Your own boutique', p13f: 'Yes, with the basic styles', p13p: 'Yes, with PRO styles, LED lights, gold and glass podiums',
    p14: 'App icons', p14f: '20 icons: 2 right away, 18 unlock with daily use', p14p: 'Plus 4 PRO-only icons: Gold, Volt, Sunset, Bling',
    p15: 'Video cover and video profile picture', p15f: 'After 500 and 1,000 Verdi-likes', p15p: 'Right away',
    p16: 'PRO badge on your profile picture and boutique',
    q8: 'What is the video check?', a8: 'A PRO feature: next to the photos you can add a short video in which you walk slowly around the piece in 10–20 seconds. From the whole video the app picks the 6 sharpest moments, and the AI looks at them as well as the photos, so it sees the piece from more angles. The video itself is not uploaded – only the chosen frames go to the analysis.',
    q9: 'What is the own boutique?', a9: 'Your public wardrobe appears on your profile as your own boutique: with a shop window, 3 podiums and a shelf, and you can fit it out in 12 styles. Visitors can step inside, see the pieces up close with the AI estimate, give a Verdi-like or save them to their wishlist. The boutique is free; some styles and items are PRO. The leaderboard never shows a photo.',
    // page titles and descriptions
    _title_funkciok: 'Features – VERDIKT Check', _desc_funkciok: 'How a check from photos works, the video check, the Link check – and what the result looks like, with its reasons. An AI estimate, not an official authentication.',
    _title_butik: 'Your own boutique – VERDIKT Check', _desc_butik: 'Your public wardrobe appears on your profile as your own boutique: a shop window, 3 podiums, 12 styles and 11 tabs to fit it out.',
    _title_eszkozok: 'Tools – VERDIKT Check', _desc_eszkozok: 'Six PRO tools – Refund helper, Quick pickup, Reseller mode, Release calendar, Care, Insurance report – and a step-by-step cleaning helper.',
    _title_pro: 'Free or PRO – VERDIKT Check', _desc_pro: 'What you get free and what PRO adds: the full result, video check, Link check, resale price, tools, your own boutique. Try PRO free for 3 days.',
    _title_gyik: 'FAQ – VERDIKT Check', _desc_gyik: 'Frequently asked questions about VERDIKT Check: how sure it is, what it costs, what it can check, how the Link check, the video check and the own boutique work.',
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
  var PAGE = doc.getAttribute('data-page') || 'home';

  /* sign-up mode (config.js), the same switches as on the old homepage:
     signup 'notify' = the "tell me when it's out" form too; testers: false = tester sign-up not open yet; 'closed' = only "coming soon" */
  var CFG = window.SITE || {}, MODE = CFG.signup || 'tester', CLOSED = MODE === 'closed', NOTIFY = MODE === 'notify';
  var TCLOSED = CLOSED || (NOTIFY && CFG.testers === false);
  if (TCLOSED) {
    HU.status = 'Hamarosan'; EN.status = 'Coming soon';
    HU.t_eye = 'Zárt teszt · hamarosan'; EN.t_eye = 'Closed test · coming soon';
    HU.t_t = 'Tesztelés hamarosan.'; EN.t_t = 'Testing soon.';
    HU.t_lead = 'A VERDIKT Check zárt tesztje nemsokára indul a Google Play-en, Androidra. A tesztelő-jelentkezés most még zárva van.';
    EN.t_lead = 'The closed test of VERDIKT Check starts soon on Google Play, for Android. Tester sign-ups aren’t open yet.';
  }
  if (NOTIFY && TCLOSED) {
    HU.cta_tester = 'Értesíts az indulásról'; EN.cta_tester = 'Notify me at launch';
    HU.a6 = 'Androidon. Hamarosan a Google Play-en – kérj értesítést, és szólunk, amint letölthető.';
    EN.a6 = 'Android. Coming soon to Google Play – get notified and we’ll tell you when it’s out.';
    $$('a[href$="#teszt"]').forEach(function (a) { a.setAttribute('href', a.getAttribute('href').replace(/#teszt$/, '#hsu')); });
  }
  if (CLOSED) {
    HU.cta_tester = 'Tesztelés hamarosan'; EN.cta_tester = 'Testing soon';
    HU.t_t = 'Hamarosan indulunk.'; EN.t_t = 'Coming soon.';
    HU.t_lead = 'A VERDIKT Check zárt tesztje nemsokára indul a Google Play-en, Androidra. A jelentkezés most még zárva van. Kövess minket TikTokon és Instagramon – ott szólunk elsőként, amikor jelentkezni lehet.';
    EN.t_lead = 'The closed test of VERDIKT Check starts soon on Google Play, for Android. Sign-ups aren’t open yet. Follow us on TikTok and Instagram – that’s where we’ll announce it first when sign-ups open.';
    HU.a6 = 'Androidon. Hamarosan a Google Play-en – kövess minket TikTokon vagy Instagramon, ott szólunk elsőként, amikor jelentkezni lehet.';
    EN.a6 = 'Android. Coming soon to Google Play – follow us on TikTok or Instagram, that’s where we’ll announce it first when sign-ups open.';
  }
  // each page has its own title and description
  if (EN['_title_' + PAGE]) { EN._title = EN['_title_' + PAGE]; EN._desc = EN['_desc_' + PAGE]; }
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
    // phone screens in the page's language; 1080 px wide copies only where the screen needs them, never in the light mode
    var small = doc.classList.contains('lite0');
    $$('[data-img]').forEach(function (im) {
      var b = 'img/uj/' + im.getAttribute('data-img') + '-' + cur, s = b + '.webp', ss = b + '.webp 600w, ' + b + '-1080.webp 1080w';
      if (small) { if (im.hasAttribute('srcset')) im.removeAttribute('srcset'); }
      else if (im.getAttribute('srcset') !== ss) im.setAttribute('srcset', ss);
      if (im.getAttribute('src') !== s) im.setAttribute('src', s);
    });
    if (window.__vkSplit) window.__vkSplit();
    document.title = D._title;
    if (md) md.setAttribute('content', D._desc);
    $$('.lang button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === cur)); });
    $$('[data-site="email"]').forEach(function (a) { var e = CFG.email || 'support@verdiktcheck.com'; a.textContent = e; a.setAttribute('href', 'mailto:' + e); });
    // the choice is kept in the browser; where it can't be (some private windows) the links between the pages carry it
    if (!storeOK) $$('a[href]').forEach(function (a) {
      var h = a.getAttribute('href'), m = h.match(/^(\.\/|[a-z-]+\.html)(\?lang=(hu|en))?(#.*)?$/);
      if (m && /^(\.\/|index|funkciok|butik|eszkozok|pro|gyik)/.test(m[1])) a.setAttribute('href', m[1] + '?lang=' + cur + (m[4] || ''));
    });
    if (window.__vkDisc) window.__vkDisc();
  }
  var storeOK = (function () { try { localStorage.setItem('vk-t', '1'); localStorage.removeItem('vk-t'); return true; } catch (e) { return false; } })();
  var q = (location.search.match(/[?&]lang=(hu|en)\b/) || [])[1];
  if (q) store.set('vk-lang', q); // a link that names the language keeps it for the other pages too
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

  // phones: the tab row scrolls sideways; the open page's tab is brought into view
  var tabs = document.querySelector('.tabs'), act = tabs && tabs.querySelector('[aria-current="page"]');
  if (tabs && act && tabs.scrollWidth > tabs.clientWidth) tabs.scrollLeft = Math.max(0, act.offsetLeft - (tabs.clientWidth - act.offsetWidth) / 2);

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
    sc._pt = $$('.hero-copy, .hero-bg, .hero-glow, .hero-ph, .hero-ph .phone, .hint, .steps .phone', sc);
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

  // the screens of a phone take turns while it is on screen (the cleaning guide, the boutique)
  var cyc = $$('.cycle'), cycT = null;
  function cycle() {
    var any = cyc.some(function (c) { return c._vis; });
    if (!any || calm()) { clearInterval(cycT); cycT = null; return; }
    if (cycT) return;
    cycT = setInterval(function () {
      cyc.forEach(function (c) { if (!c._vis) return; var ims = $$('img', c), i = ims.findIndex(function (x) { return x.classList.contains('on'); }); ims.forEach(function (x, k) { x.classList.toggle('on', k === (i + 1) % ims.length); }); });
    }, 2600);
  }

  /* ---------- spin the disc: the 8 categories on a round podium; the one in front says what to photograph ----------
     Items sit on an ellipse; only their transform and opacity change. Drag sideways (or use the buttons / arrow keys)
     to turn it; on a touch screen an up-and-down swipe still scrolls the page (touch-action: pan-y). Until someone
     touches it, it turns by itself, one category at a time, while it is on screen. */
  function zoomOf() { var z = parseFloat(getComputedStyle(document.documentElement).zoom); return z > 0 ? z : 1; }
  function Disc(root) {
    var stage = root.querySelector('.dk-stage'), top = root.querySelector('.dk-top'), its = $$('.dk-it', root);
    var info = root.querySelector('.dk-info'), nEl = root.querySelector('.dk-n'), nameEl = root.querySelector('.dk-name'), list = root.querySelector('.dk-list');
    var host = root.closest('section') || root.parentNode, dots = $$('.dk-dots i', root), cats = $$('.dk-grid > li', host), all = host.querySelector('.dk-all');
    var N = its.length, STEP = 360 / N, th = 0, target = 0, raf = 0, last = 0, front = -1, W = 0, H = 0, Wv = 0;
    var anim = true, autoOn = true, vis = false, autoT = 0, slow = false, drag = null;
    function size() { W = stage.clientWidth; H = stage.clientHeight; Wv = stage.getBoundingClientRect().width || W; }
    function place() {
      if (!W) size();
      var Rx = W * 0.41, Ry = W * 0.41 * 0.34, cx = W / 2, cy = H * 0.56, S = W * 0.21;
      for (var i = 0; i < N; i++) {
        var a = (th + i * STEP) * Math.PI / 180, c = Math.cos(a), d = (1 + c) / 2;
        var sc = 0.55 + 0.45 * d, x = cx + Rx * Math.sin(a) - S / 2, y = cy + Ry * c - S;
        var el = its[i], z = Math.round(d * 40);
        el.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) scale(' + sc.toFixed(3) + ')';
        el.style.opacity = (0.32 + 0.68 * d).toFixed(3);
        if (el._z !== z) { el._z = z; el.style.zIndex = String(z); }
      }
      top.style.transform = 'scaleY(.34) rotate(' + (-th).toFixed(2) + 'deg)';
      var f = ((Math.round(-th / STEP) % N) + N) % N;
      if (f !== front) setFront(f);
    }
    function setFront(f) {
      front = f;
      its.forEach(function (el, k) { el.classList.toggle('on', k === f); });
      dots.forEach(function (el, k) { el.classList.toggle('on', k === f); });
      render();
      if (anim) { info.classList.remove('sw'); void info.offsetWidth; info.classList.add('sw'); }
    }
    function render() {
      var c = cats[front < 0 ? 0 : front]; if (!c) return;
      nEl.textContent = String((front < 0 ? 0 : front) + 1);
      nameEl.textContent = c.querySelector('b').textContent;
      list.innerHTML = '';
      $$('ol li', c).forEach(function (li) { var x = document.createElement('li'); x.textContent = li.textContent; list.appendChild(x); });
    }
    function loop(t) {
      raf = 0;
      var dt = last ? Math.min(64, t - last) : 16; last = t;
      if (!drag) {
        var diff = target - th;
        if (Math.abs(diff) < 0.05) { th = target; place(); last = 0; return; }
        th += diff * (1 - Math.exp(-dt / (slow ? 260 : 120)));
      }
      place();
      raf = requestAnimationFrame(loop);
    }
    function kick() { if (!anim) { th = target; place(); return; } if (!raf) { last = 0; raf = requestAnimationFrame(loop); } }
    function go(n, byHand) {
      if (byHand) touched();
      slow = !byHand;
      target = Math.round(target / STEP) * STEP - n * STEP;
      kick();
    }
    function bring(k) { // the shortest way round to category k
      var cur = ((Math.round(-target / STEP) % N) + N) % N, d = ((k - cur) % N + N) % N;
      if (d > N / 2) d -= N;
      go(d, true);
    }
    function touched() {
      autoOn = false; clearTimeout(autoT);
      info.setAttribute('aria-live', 'polite');
    }
    function auto() {
      clearTimeout(autoT);
      if (!autoOn || !anim || !vis || document.hidden) return;
      autoT = setTimeout(function () { if (autoOn && vis && !document.hidden) { go(1, false); auto(); } }, 3400);
    }
    root.querySelectorAll('.dk-btn').forEach(function (b) { b.addEventListener('click', function () { go(+b.getAttribute('data-d'), true); }); });
    stage.addEventListener('keydown', function (e) {
      var k = e.key;
      if (k === 'ArrowRight' || k === 'ArrowDown') { go(1, true); e.preventDefault(); }
      else if (k === 'ArrowLeft' || k === 'ArrowUp') { go(-1, true); e.preventDefault(); }
      else if (k === 'Home') { bring(0); e.preventDefault(); }
      else if (k === 'End') { bring(N - 1); e.preventDefault(); }
    });
    // drag: sideways turns the disc; an up-and-down move is left to the page (the browser then cancels the pointer)
    stage.addEventListener('pointerdown', function (e) {
      if (e.button > 0) return;
      drag = null;
      stage._p = { id: e.pointerId, x: e.clientX, y: e.clientY, th: th, on: false, t: e.timeStamp, lx: e.clientX, v: 0, it: e.target.closest ? e.target.closest('.dk-it') : null };
    });
    stage.addEventListener('pointermove', function (e) {
      var p = stage._p; if (!p || p.id !== e.pointerId) return;
      var dx = e.clientX - p.x, dy = e.clientY - p.y;
      if (!p.on) {
        if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) {
          p.on = true; drag = p; touched(); root.classList.add('drag');
          try { stage.setPointerCapture(e.pointerId); } catch (x) { /* older browsers */ }
        } else if (Math.abs(dy) > 12) { stage._p = null; return; } else return;
      }
      var dt = Math.max(1, e.timeStamp - p.t);
      p.v = 0.7 * p.v + 0.3 * ((e.clientX - p.lx) / dt); p.lx = e.clientX; p.t = e.timeStamp;
      th = p.th + dx / (Wv || 300) * 150; target = th;
      if (!raf) { if (anim) { last = 0; raf = requestAnimationFrame(loop); } else place(); }
      e.preventDefault();
    });
    function end(e) {
      var p = stage._p; if (!p || p.id !== e.pointerId) return;
      stage._p = null; root.classList.remove('drag');
      if (p.on) {
        drag = null; slow = false;
        var proj = th + (anim ? p.v * 110 / (Wv || 300) * 150 : 0);
        target = Math.round(proj / STEP) * STEP;
        kick();
      } else if (e.type === 'pointerup' && p.it) { // a tap on a category brings it to the front
        bring(+p.it.getAttribute('data-k'));
      }
    }
    stage.addEventListener('pointerup', end);
    stage.addEventListener('pointercancel', end);
    stage.addEventListener('lostpointercapture', function () { if (drag) { drag = null; root.classList.remove('drag'); target = Math.round(th / STEP) * STEP; kick(); } });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { vis = es[0].isIntersecting; auto(); }, { threshold: 0.35 }).observe(stage);
    document.addEventListener('visibilitychange', auto);

    /* wide screens: the disc and its list stay in the middle of the screen for a short stretch (1.2 screens),
       and scrolling turns it through the 8 categories. Not on phones, in the light mode or with reduced motion. */
    var pinEl = root.parentNode.classList.contains('dk-pin') ? root.parentNode : null, pin = null, pinIdx = -1, pinTick = false;
    function pinSetup() {
      if (!pinEl) return;
      pinEl.classList.remove('on'); pinEl.style.height = ''; pin = null; pinIdx = -1;
      // sizes on the screen; on big screens the page may be zoomed (html.bigz), so CSS lengths are those divided by z
      var d = document.documentElement, vh = window.innerHeight, hb = document.querySelector('.hdr'), z = zoomOf();
      var hdr = hb ? Math.max(0, hb.getBoundingClientRect().bottom) : 0, h = root.getBoundingClientRect().height, room = vh - hdr;
      if (!anim || window.innerWidth < 900 || d.classList.contains('lite0') || h + 32 > room) return;
      var run = Math.round(vh * 1.2), top = Math.round(hdr + (room - h) / 2);
      pinEl.style.setProperty('--dk-top', (top / z).toFixed(2) + 'px');
      pinEl.style.height = ((h + run) / z).toFixed(2) + 'px';
      pinEl.classList.add('on');
      pin = { top: top, run: run };
      pinScroll();
    }
    function pinScroll() {
      pinTick = false;
      if (!pin) return;
      var q = (pin.top - pinEl.getBoundingClientRect().top) / pin.run, i = Math.round(Math.min(1, Math.max(0, q)) * (N - 1));
      if (i === pinIdx) return;
      var first = pinIdx < 0; pinIdx = i;
      if (first && q <= 0) return; // opened above the disc: it may keep turning by itself until the visitor scrolls to it
      autoOn = false; clearTimeout(autoT); slow = false;
      var b = -i * STEP; b += Math.round((th - b) / 360) * 360; target = b; // the nearest way round
      kick();
    }
    if (pinEl) window.addEventListener('scroll', function () { if (pin && !pinTick) { pinTick = true; requestAnimationFrame(pinScroll); } }, { passive: true });
    var pinT = 0;
    function pinLater() { clearTimeout(pinT); pinT = setTimeout(pinSetup, 120); }
    window.addEventListener('resize', function () { size(); place(); pinLater(); });
    window.addEventListener('load', pinLater);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(pinLater);
    size(); place(); pinSetup();
    return {
      motion: function (on) { anim = on; if (all) all.open = !on; if (!on) { clearTimeout(autoT); th = target = Math.round(target / STEP) * STEP; place(); } else auto(); pinSetup(); },
      lang: function () { render(); pinLater(); }
    };
  }
  /* the 4 verdicts on a slider: dragging moves freely, letting go settles on the nearest verdict */
  function Verdicts(root) {
    var inp = root.querySelector('.vs-in'), cards = $$('.vs-card', root), stops = $$('.vs-stops button', root), glows = $$('.vs-glow i', root), cur = -1;
    function show(i) {
      if (i === cur) return;
      cur = i;
      cards.forEach(function (c, k) { var on = k === i; c.classList.toggle('on', on); if (on) c.removeAttribute('aria-hidden'); else c.setAttribute('aria-hidden', 'true'); if ('inert' in c) c.inert = !on; });
      stops.forEach(function (b, k) { b.classList.toggle('on', k === i); b.setAttribute('aria-pressed', k === i ? 'true' : 'false'); });
      glows.forEach(function (g, k) { g.classList.toggle('on', k === i); });
      root.style.setProperty('--c', cards[i].style.getPropertyValue('--g'));
      inp.setAttribute('aria-valuetext', cards[i].querySelector('.vs-n').textContent + ' (' + (i + 1) + ' / 4)');
    }
    function at() { return Math.max(0, Math.min(3, Math.round(+inp.value / 100))); }
    function snap() { var i = at(); inp.value = String(i * 100); show(i); }
    // a finger that lands on the bar and then scrolls the page must not change the verdict: the browser cancels
    // the pointer when it takes the move for a scroll, and the verdict from before the touch comes back
    var before = null;
    inp.addEventListener('pointerdown', function () { before = cur; });
    inp.addEventListener('pointercancel', function () { if (before !== null) { inp.value = String(before * 100); show(before); before = null; } });
    inp.addEventListener('input', function () { show(at()); });
    inp.addEventListener('change', function () { if (before === null || inp.matches(':active')) snap(); });
    inp.addEventListener('pointerup', function () { before = null; snap(); });
    inp.addEventListener('blur', snap);
    inp.addEventListener('keydown', function (e) {
      var i = at(), k = e.key, n = null;
      if (k === 'ArrowRight' || k === 'ArrowUp' || k === 'PageUp') n = Math.min(3, i + 1);
      else if (k === 'ArrowLeft' || k === 'ArrowDown' || k === 'PageDown') n = Math.max(0, i - 1);
      else if (k === 'Home') n = 0; else if (k === 'End') n = 3;
      if (n !== null) { e.preventDefault(); inp.value = String(n * 100); show(n); }
    });
    stops.forEach(function (b, k) { b.addEventListener('click', function () { inp.value = String(k * 100); show(k); }); });
    show(at());
    return { lang: function () { var i = cur; cur = -1; show(i < 0 ? 0 : i); } };
  }
  var discEl = document.querySelector('[data-disc]'), disc = discEl ? Disc(discEl) : null;
  var vsEl = document.querySelector('[data-vs]'), vsl = vsEl ? Verdicts(vsEl) : null;
  window.__vkDisc = function () { if (disc) disc.lang(); if (vsl) vsl.lang(); };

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
      if (!cvio) { cvio = new IntersectionObserver(function (es) { es.forEach(function (e) { e.target._vis = e.isIntersecting; }); cycle(); }); cyc.forEach(function (c) { cvio.observe(c); }); }
      $$('[data-reveal]:not(.in)').forEach(function (el) { rio.observe(el); });
    } else {
      $$('.rv, [data-words], [data-reveal]').forEach(function (el) { el.classList.add('in'); });
    }
    if (disc) disc.motion(true);
  }
  function disable() {
    doc.classList.add('rm');
    if (io) scenes.forEach(function (s) { io.unobserve(s); s.classList.remove('live'); });
    live = [];
    window.removeEventListener('scroll', onScroll);
    if (ro) ro.disconnect();
    mon.on = false;
    scenes.forEach(function (s) { s._pt.forEach(function (el) { el.style.removeProperty('--p'); }); s._p = null; s._step = null; });
    $$('.rv, [data-words], [data-reveal]').forEach(function (el) { el.classList.add('in'); });
    counters.forEach(function (el) { el._done = true; el.classList.add('go'); });
    clearInterval(cycT); cycT = null;
    if (disc) disc.motion(false);
  }
  if (calm()) disable(); else enable();
  if (mq) {
    var flip = function () { if (calm()) disable(); else enable(); };
    if (mq.addEventListener) mq.addEventListener('change', flip); else if (mq.addListener) mq.addListener(flip);
  }
})();
