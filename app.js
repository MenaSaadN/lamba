'use strict';
const META = {"hero-l":[32554,32606,32460,32822,32206,32228,32504,32546,32674,32458,32414,33524,33524,32414,32458,32674,32546,32504,32228,32206,32822,32460,32606,32554,33122,32658,32384,32346,32894,32740,32436,32840,32524,32598,32658,32312,31882,31958,32312,32156,32052,32014,32514,33278,33916,34598,34884,36442,36420,37048,37664,38466,39310,39914,40422,39938,40934,41338,41310,42236,43238,43088,43672,42184],"hero-t":[17302,17264,17610,17662,17674,17548,17706,17586,17758,17854,17836,17724,17724,17836,17854,17758,17586,17706,17548,17674,17662,17610,17264,17302,17520,17862,17732,17908,17872,18178,17944,18104,18766,19128,19324,19594,19304,19904,19730,20034,20342,20812,21384,20932,21170,21832,21726,22126,23134,23142,23362,23776,24310,24336,24900,24482,24740,25220,25510,25770,26258,26174,25778,26076],"ak-l":[29600,29246,29718,29202,29306,28984,28826,29256,28944,29060,28696,28122,28252,27894,27844,28296,27646,27548,27550,27954,28106,27322,26826,27438,26142,25902,26102,26670,26530,25878,25330,25888,26396,25996,26058,25572,25786,25146,24846,25586,24178,23866,23446,22928,23272,22802,22358,22632,22556,22642,22384,22402,22594,22500,22178,22010,22358,22336,22144,21636,21704,21888,21844,21896,21762,21748,21548,21814,21694,21576,21636,21780],"ak-t":[10858,10882,10964,10848,10872,10944,10884,10832,10880,10914,10942,10848,10910,11026,10940,10990,11022,11092,10960,11142,11124,10894,11484,11828,11286,10800,10574,10782,10818,10826,10156,9776,10334,10636,10568,10982,10616,10378,10428,10224,9652,9448,9448,9450,9494,9514,9748,10226,10230,10382,10104,10230,10502,10436,10090,10158,10382,10578,10608,10384,10522,10532,10380,10520,10366,10436,10422,10378,10408,10428,10446,10478],"bar-l":[32616,31854,32326,32026,32332,31996,31888,32444,32028,31634,31812,32564,31968,31732,32346,31728,31910,31352,31384,31146,31314,30876,31366,31094,31522,31108,30798,30804,30748,30686,30746,31050,31938,32202,33054,34046,33994,34610,34668,33486,32126,32316,31852,31968,32200,32648,32758,34248,33510,33334,33122,32822,33120,33704,35104,32990,32716,32746,32800,32618,32242,32600,32802,32366,32434,32420,32716,32696,32860,32724,32570,32278],"bar-t":[22002,21816,21746,21664,21806,21848,21922,21764,21884,21828,21882,21950,21914,21862,21776,21900,21718,21626,21470,21774,21748,21484,21980,22024,22334,22284,22710,22952,22752,23006,23362,23890,24192,24810,25742,26066,26362,26744,27182,26824,26618,26210,25646,25976,25696,26314,26578,26758,27054,26906,26742,26818,26880,29304,27158,27036,27288,27018,27046,26838,27010,26916,27122,27238,27164,27258,26922,27126,27164,26974,27220,27290],"dyn-l":[21426,21944,22020,21680,21294,21136,21284,21024,20970,21030,20956,21028,20712,21172,20740,20822,20730,20656,20214,20618,20366,20272,20616,20452,20030,19866,20386,20568,20930,20794,20504,20910,21040,20764,21250,21972,22874,23416,23924,25128,25584,25550,26746,27672,27844,28076,28464,28640,30044,30446,30400,30504,29658,29700,29900,29810,29450,29568,29498,29400,29292,29712,29846,29538,29932,30170,30392,30766,29810,29544,29426,29440],"dyn-t":[10370,10340,10870,10080,9978,9864,9990,9796,9790,9824,9854,9866,9874,9698,9510,9710,9590,9568,9522,9504,9484,9614,9468,9856,9668,9808,9904,10280,10440,10338,10388,10270,10582,10222,10468,10926,12024,12882,13454,14594,15500,16166,17110,18076,18274,19070,19480,19332,20012,20596,20516,20142,20024,19938,20262,20280,20316,20510,20336,20306,20662,20660,20784,21140,21276,21034,21060,21332,20956,20784,20850,20774],"man-l":[11662,11690,11550,11644,11658,11806,11790,11770,11868,11634,11706,11520,11688,11572,11876,11884,11956,13244,14320,15122,15622,16196,15714,15960,16578,16816,17300,18450,18450,18480,18538,19224,19764,19810,20806,21880,22452,22652,22890,23362,23282,23388,23418,22738,21902,22058,23006,23468,23656,24048,24176,24398,25346,24408,24254,25112,24580,25166,24884,25106,24938,25346,25304,25292,25230,25428,25432,25538,25184,25090,25180,25012],"man-t":[7520,7522,7514,7450,7500,7366,7434,7400,7492,7350,7730,7442,7654,7382,7472,7564,7796,8552,9600,11418,11816,12078,11922,11890,12304,12644,12398,12286,12598,12524,13510,13666,13118,13612,14120,14602,15272,15422,15526,15540,15756,15698,15768,15554,15000,15368,15444,15722,15508,15768,15850,16466,16712,16898,16986,17050,16598,16606,16654,16642,16838,16968,16842,17068,16684,16896,16874,16930,16790,16708,16734,16830]}, V = '?v=20';
const $ = i => document.getElementById(i), WA = 'https://wa.me/201280953305?text=', live = document.documentElement.classList.contains('live');
document.querySelectorAll('.wa').forEach(a => a.href = WA + encodeURIComponent('أهلًا لمبة، عندي فكرة وعايز أحولها لموقع أو تطبيق.'));
const link = () => { const k = document.querySelector('[name=k]:checked').value, d = $('d').value.trim(), n = $('n').value.trim(); $('go').href = WA + encodeURIComponent(`أهلًا لمبة${n ? '، أنا ' + n : ''}.\nعايز: ${k}` + (d ? `\nالفكرة: ${d}` : '')); };
$('f').addEventListener('input', link); $('f').addEventListener('submit', e => e.preventDefault()); link();
{ // the app gallery: plain HTML, so it works even without WebGL
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, rails = [...document.querySelectorAll('.rail')], tabs = [...document.querySelectorAll('[data-tab]')], box = document.getElementById('box'), slot = document.getElementById('slot'), say = document.getElementById('say');
  let cur = rails[0], at = 0, shown = false; const items = () => [...cur.querySelectorAll('.ph')];
  const reels = () => rails.forEach(r => { const v = r.querySelector('video'), go = shown && r === cur && !box.open && !calm; go ? v.play().catch(() => {}) : v.pause(); });
  const pick = k => { rails.forEach(r => r.hidden = r.dataset.app !== k); tabs.forEach(b => b.setAttribute('aria-pressed', b.dataset.tab === k)); cur = rails.find(r => !r.hidden); cur.scrollLeft = 0; reels(); };
  tabs.forEach(b => b.onclick = () => pick(b.dataset.tab)); document.querySelectorAll('[data-go]').forEach(a => a.addEventListener('click', () => pick(a.dataset.go)));
  document.querySelectorAll('[data-step]').forEach(b => b.onclick = () => cur.scrollBy({ left: -b.dataset.step * items()[0].offsetWidth * 2.2, behavior: 'smooth' }));
  new IntersectionObserver(e => { shown = e[0].isIntersecting; reels(); }, { threshold: .35 }).observe(document.getElementById('gal'));
  const near = new IntersectionObserver(e => { if (e[0].isIntersecting) { near.disconnect(); rails.forEach(r => { const v = r.querySelector('video'); v.poster = v.dataset.poster; }); } }, { rootMargin: '150%' }); near.observe(document.getElementById('gal'));
  const show = i => { const l = items(); at = (i + l.length) % l.length; const b = l[at], v = b.querySelector('video'); let e; if (v) { e = document.createElement('video'); e.src = v.getAttribute('src'); e.poster = v.poster; e.controls = e.loop = e.muted = e.playsInline = true; e.autoplay = !calm; } else { e = new Image(); e.src = b.querySelector('img').src; e.alt = b.querySelector('img').alt; } slot.replaceChildren(e); say.textContent = b.parentElement.querySelector('figcaption').textContent; };
  rails.forEach(r => r.addEventListener('click', e => { const b = e.target.closest('.ph'); if (!b) return; show(items().indexOf(b)); box.showModal(); reels(); }));
  box.addEventListener('close', () => { slot.replaceChildren(); reels(); }); box.addEventListener('click', e => { if (e.target === box) box.close(); });
  document.querySelectorAll('[data-turn]').forEach(b => b.onclick = () => show(at + +b.dataset.turn)); document.getElementById('shut').onclick = () => box.close();
  box.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') show(at + 1); if (e.key === 'ArrowRight') show(at - 1); });
  let x0 = null; slot.addEventListener('touchstart', e => x0 = e.touches[0].clientX, { passive: true }); slot.addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 50) show(at + (d > 0 ? 1 : -1)); }, { passive: true });
}

if (live) {
  // split the lines into words so each one can arrive on its own (whole words keep Arabic letters joined)
  document.querySelectorAll('.bt.say,.bt h2,.bt b').forEach(e => { e.innerHTML = e.textContent.split(' ').map((w, i) => `<span class="w" style="--i:${i}">${w}</span>`).join(' '); });
  const cv = $('cv'), g = cv.getContext('2d', { alpha: true }), secs = [...document.querySelectorAll('section')], day = $('day'), sun = $('sun'), stops = [...day.querySelectorAll('a')], htx = document.querySelector('#top .tx');
  const lerp = (a, b, k) => a + (b - a) * k, cl = x => x < 0 ? 0 : x > 1 ? 1 : x, ss = (a, b, x) => { const t = cl((x - a) / (b - a)); return t * t * (3 - 2 * t); };
  let tall, W, H, films = {}, S = [], sy = scrollY, px = 0, py = 0, mx = 0, my = 0, raf = 0, last = 0, dir = 1, tone = 'i';

  // one file per film: every frame is a small webp, cut out and decoded only around the current moment
  class Film {
    constructor(id) { const k = id + (tall ? '-t' : '-l'); this.k = k; this.id = id; this.m = META[k] || []; this.n = this.m.length; this.bm = new Map(); this.busy = 0; this.at = 0; this.a = 0; }
    still() { if (this.im) return; this.im = new Image(); this.im.decoding = 'async'; this.im.src = this.k + '.webp'; this.im.decode().then(() => { this.ok = 1; wake(); }).catch(() => {}); }
    load() { if (this.p || !this.n) return this.p; return this.p = fetch(this.k + '.bin' + V).then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(b => { let o = 0; this.f = this.m.map(s => { const x = new Blob([new Uint8Array(b, o, s)], { type: 'image/webp' }); o += s; return x; }); wake(); }).catch(() => { this.p = null; }); }
    want(i, r) { if (!this.f) return; for (let d = 0; d <= r && this.busy < 5; d++) for (const j of d ? [i + d * dir, i - d * dir] : [i]) { if (j < 0 || j >= this.n || this.bm.has(j) || this.busy >= 5 || (j - i) * dir < -r / 2) continue; this.bm.set(j, null); this.busy++; createImageBitmap(this.f[j]).then(b => { this.busy--; this.bm.set(j, b); wake(); }, () => { this.busy--; this.bm.delete(j); }); }
      for (const [j, b] of this.bm) if (b && Math.abs(j - i) > r + 8) { b.close(); this.bm.delete(j); } }
    get(i) { let best, bd = 99; for (const [j, b] of this.bm) if (b && Math.abs(j - i) < bd) { bd = Math.abs(j - i); best = b; } return best; }
    free() { for (const [j, b] of this.bm) if (b) { b.close(); this.bm.delete(j); } }
  }
  const FX = { hero: .5, ak: .36, bar: .36, dyn: .36, man: .34, night: .5, dawn: .4 };
  const put = (im, fx, z, a, dy = 0) => { if (!im || a <= 0) return; const iw = im.naturalWidth || im.width, ih = im.naturalHeight || im.height, k = Math.max(W / iw, H / ih) * z * 1.03, w = iw * k, h = ih * k; g.globalAlpha = a; g.drawImage(im, (W - w) * (tall ? .5 : fx) + mx * W * .012, (H - h) * .5 + (my * .010 + dy) * H, w, h); };

  const size = () => {
    const t = innerWidth / innerHeight <= .9, d = Math.min(devicePixelRatio || 1, 2, 1920 / Math.max(innerWidth, 1)); const r = $('stage').getBoundingClientRect();
    if (t !== tall) { tall = t; Object.values(films).forEach(f => f.free()); films = {}; for (const id of ['hero', 'ak', 'bar', 'dyn', 'man', 'night', 'dawn']) films[id] = new Film(id); }
    const w = Math.round(r.width * d), h = Math.round(r.height * d); if (w !== W || h !== H) { W = cv.width = w; H = cv.height = h; }
    S = secs.map(e => { const b = e.getBoundingClientRect(); return { e, id: e.id, f: e.dataset.film, t: b.top + scrollY, h: b.height, bt: [...e.querySelectorAll('.bt')] }; }); wake();
  };
  // where in each story the three lines appear
  const cut = [.30, .60], hcut = [.24, .5, .75];

  const paint = (s, p, a, z, time, on) => {
    const F = films[s.f], fx = FX[s.f]; F.still();
    if (s.id === 'top') { F.load(); if (F.f) { if (p < .015) { const u = (time / 1000 * 8) % 23, i = Math.floor(u); F.want(i, 23); F.idle = 1; const A = F.bm.get(i), B = F.bm.get((i + 1) % 23); if (A && B) { put(A, fx, z, a); put(B, fx, z, a * (u - i)); return 1; } } else { const i = 23 + Math.round(p * (F.n - 24)); F.want(i, 12); const b = F.get(i); if (b) { put(b, fx, z, a); return; } } } put(F.ok && F.im, fx, z, a); return; }
    if (s.f === 'night' || s.f === 'dawn') { put(F.ok && F.im, fx, z * (1 + (s.id === 'how' ? .10 * p : 0)), a, 0); if (s.id === 'how') { const D = films.dawn; D.still(); put(D.ok && D.im, FX.dawn, 1.10 - .10 * p, a * ss(.38, .66, p)); } return; }
    F.load(); const i = Math.round(p * (F.n - 1)), end = p > .985; F.want(i, 14); const b = F.get(i);
    if (b) put(b, fx, z, a); else if (F.ok) put(F.im, fx, z, a);
    F.a = lerp(F.a, end && F.ok && on ? 1 : 0, .12); if (F.a > .01 && F.ok) { put(F.im, fx, z, a * F.a); if (F.a < .99) return 1; }
  };

  function tick(now) {
    raf = 0; const dt = Math.min(.05, Math.max(0, (now - last) / 1000)); last = now; const vh = innerHeight, y0 = sy, tg = scrollY;
    sy = Math.abs(tg - sy) > vh * 3 ? tg : lerp(sy, tg, 1 - Math.exp(-dt * 11)); if (Math.abs(tg - sy) < .4) sy = tg; if (sy !== y0) dir = sy > y0 ? 1 : -1;
    mx = lerp(mx, px, 1 - Math.exp(-dt * 5)); my = lerp(my, py, 1 - Math.exp(-dt * 5));
    let c = 0; for (let i = 0; i < S.length; i++) if (sy >= S[i].t - 1) c = i;
    const A = S[c], B = S[c + 1], pr = s => cl((sy - s.t) / Math.max(1, s.h - vh)), mix = B ? cl((sy - (B.t - vh)) / vh) : 0;
    g.globalAlpha = 1; let go = 0; const pa = pr(A);
    if (A.id !== 'top' || films.hero.f) g.clearRect(0, 0, W, H);
    if (mix < 1) go |= paint(A, pa, 1, 1 + .22 * mix * mix, now, 1);
    if (mix > 0) go |= paint(B, 0, A.f === B.f && A.id !== 'how' ? 1 : ss(.12, .85, mix), 1.12 - .12 * ss(0, 1, mix), now, 0);
    if (A.id === 'top') { const u = pa; htx.style.opacity = 1 - ss(.12, .42, u); htx.style.transform = `translateY(${-u * 26}vh)`; }
    // text
    const real = scrollY; let cur = 0; for (let i = 0; i < S.length; i++) if (real >= S[i].t - vh * .45) cur = i;
    const T = S[cur], q = cl((real - T.t) / Math.max(1, T.h - vh)); let tn = T.f === 'night' ? 'c' : 'i';
    for (const s of S) if (s.bt.length) { let k = -1; if (s === T) { const cc = s.id === 'how' ? hcut : cut; k = cc.filter(x => q >= x).length; if (real < s.t - vh * .28 || real > s.t + s.h - vh * .62) k = -1; tn = s.bt[Math.max(0, k)].dataset.tone; } if (k !== s.k) { s.bt.forEach((b, i) => b.classList.toggle('on', i === k)); s.k = k; } }
    if (T.id === 'gal') tn = 'c'; if (T.id === 'idea') tn = 'i'; if (tn !== tone) document.body.dataset.tone = tone = tn;
    // the day: the sun travels over the four stories
    const st = S.filter(s => s.e.classList.contains('st')), si = st.indexOf(T); day.classList.toggle('on', si >= 0 && real > st[0].t - vh * .2 && real < st[3].t + st[3].h - vh * .7);
    if (si >= 0) { const u = cl((si + q) / 4), x = lerp(392, 8, u), y = (1 - u) * (1 - u) * 40 + 2 * u * (1 - u) * -22 + u * u * 40; sun.setAttribute('cx', x); sun.setAttribute('cy', y); if (day.s !== si) { day.s = si; stops.forEach((a, i) => { a.classList.toggle('on', i === si); i === si ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); }); } }
    // fetch the next story while this one is being read, and let go of far ones
    if (films.hero.f || c) S.forEach((s, i) => { const F = films[s.f]; if (Math.abs(i - c) <= 1 || (i === c + 2 && pa > .4)) { F.still(); if (i >= c || i === c - 1) F.load(); } else if (F.bm.size && !S.some((o, j) => o.f === s.f && Math.abs(j - c) <= 1)) F.free(); });
    if (B && films[B.f].f && mix === 0 && pa > .6) films[B.f].want(0, 6);
    if (go || sy !== tg || Math.abs(px - mx) + Math.abs(py - my) > .002) wake();
  }
  function wake() { if (!raf && !document.hidden) raf = requestAnimationFrame(tick); }
  addEventListener('scroll', wake, { passive: true }); addEventListener('resize', size); document.addEventListener('visibilitychange', wake); addEventListener('load', size); document.fonts.ready.then(size);
  if (matchMedia('(hover:hover)').matches) addEventListener('pointermove', e => { px = .5 - e.clientX / innerWidth; py = .5 - e.clientY / innerHeight; wake(); }, { passive: true });
  size();
}
