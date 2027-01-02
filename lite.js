// The phone version: no live 3D. The same dive, fish and jellyfish were drawn beforehand, so the phone only shows pictures.
'use strict';
window.World = {
  start(cv, o) {
    const root = document.documentElement, img = document.querySelector('#world img'), cl = x => x < 0 ? 0 : x > 1 ? 1 : x, calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
    const S = [.0,.03,.06,.09,.12,.15,.18,.21,.24,.27,.3,.3155,.331,.3465,.362,.3775,.393,.4085,.424,.4395,.455,.455,.4665,.478,.4895,.501,.5125,.524,.5355,.547,.5585,.57,.5815,.593,.6045,.616,.6275,.639,.6505,.662,.6735,.685,.6965,.708,.7195,.731,.7425,.754,.7655,.777,.7885,.8,.8,.818,.836,.854,.872,.89,.908,.926,.944,.962,.98,.998,1.016,1.034,1.052,1.07,1.088,1.106,1.124,1.142,1.16,1.178,1.196,1.214,1.22,1.254,1.288,1.322,1.356,1.39,1.424,1.458,1.492,1.526,1.56,1.56,1.62,1.68,1.74,1.8,1.86,1.92,1.95];
    // a pack is a short table, then the pictures in the order they are wanted; each one is usable as soon as it arrives
    const pack = async (u, got) => {
      const r = await fetch(u); if (!r.ok) throw new Error(u); let b = new Uint8Array(0), T = null, i = 0, at = 0; const rd = r.body && r.body.getReader ? r.body.getReader() : null;
      const eat = () => { if (!T && b.length >= 2) { const v = new DataView(b.buffer, b.byteOffset), n = v.getUint16(0, true); if (b.length >= 2 + n * 6) { T = []; for (let k = 0; k < n; k++) T.push([v.getUint16(2 + k * 6, true), v.getUint32(4 + k * 6, true)]); at = 2 + n * 6; } } while (T && i < T.length && b.length >= at + T[i][1]) { got(T[i][0], new Blob([b.slice(at, at + T[i][1])], { type: 'image/webp' }), T.length); at += T[i][1]; i++; } };
      if (!rd) { b = new Uint8Array(await r.arrayBuffer()); eat(); return; }
      const size = +r.headers.get('content-length') || 0; let n = 0, big = new Uint8Array(Math.max(size, 1 << 20)); for (;;) { const { done, value } = await rd.read(); if (done) break; if (n + value.length > big.length) { const x = new Uint8Array((n + value.length) * 2); x.set(big.subarray(0, n)); big = x; } big.set(value, n); n += value.length; b = big.subarray(0, n); eat(); }
    };
    const pic = b => window.createImageBitmap ? createImageBitmap(b).catch(() => old(b)) : old(b), old = b => new Promise((ok, no) => { const i = new Image(), u = URL.createObjectURL(b); i.onload = () => { URL.revokeObjectURL(u); ok(i); }; i.onerror = no; i.src = u; });

    /* the dive: only the pictures around the current one are kept unpacked, plus every eighth, so memory stays small */
    const D = [], L = new Map(), busy = new Set(), g = cv.getContext('2d', { alpha: false }); cv.width = 640; cv.height = 1386; let shown = -1, want = 0, tall = true;
    const keep = i => i % 8 === 0 || i === S.length - 1 || Math.abs(i - want) <= 6;
    const feed = () => { if (!tall) return; for (const [i, b] of L) if (!keep(i)) { b.close && b.close(); L.delete(i); } for (let d = 0; d <= 6 && busy.size < 3; d++) for (const i of d ? [want + d, want - d] : [want]) load(i); for (let i = 0; i < S.length && busy.size < 2; i += 8) load(i); };
    const load = i => { if (i < 0 || i >= S.length || !D[i] || L.has(i) || busy.has(i) || busy.size > 3) return; busy.add(i); pic(D[i]).then(b => { busy.delete(i); if (keep(i)) L.set(i, b); else b.close && b.close(); feed(); wake(); }, () => busy.delete(i)); };
    const paint = () => { let best = -1; for (const i of L.keys()) if (best < 0 || Math.abs(i - want) < Math.abs(best - want)) best = i; if (best >= 0 && best !== shown) { g.drawImage(L.get(best), 0, 0); shown = best; } return best >= 0; };

    /* creatures that swim in place: a few pictures in a loop */
    const A = { fish: { u: 'koi.bin', w: 560, h: 280, n: 28, f: [], fps: 16 }, jelly: { u: 'jelly.bin', w: 300, h: 613, n: 18, f: [], fps: 8 } }, sp = [];
    const ask = a => a.p || (a.p = pack(a.u, (i, b) => pic(b).then(x => { a.f[i] = x; wake(); })).catch(() => { a.p = null; }));
    const add = (k, css, into, first) => { const c = document.createElement('canvas'), a = A[k]; c.className = 'spr'; c.setAttribute('aria-hidden', 'true'); c.width = a.w; c.height = a.h; c.style.cssText = css; first ? into.prepend(c) : into.append(c); const e = { a, c, x: c.getContext('2d'), on: false, k: -1, off: sp.length * 5 }; sp.push(e); io.observe(c); return e; };
    const io = new IntersectionObserver(l => { l.forEach(v => { const e = sp.find(q => q.c === v.target); e.on = v.isIntersecting; if (e.on) ask(e.a); }); wake(); }, { rootMargin: '40% 0px' });
    const hero = add('fish', 'position:absolute;visibility:hidden', document.getElementById('world'));
    add('fish', 'position:absolute;width:64vw;left:3vw;bottom:13vh;transform:scaleX(-1) rotate(9deg)', document.getElementById('launch'), true);
    add('jelly', 'position:absolute;width:46vw;left:27vw;top:max(46vh,350px)', document.getElementById('jelly'), true);
    const reef = document.querySelector('.reef .in'); if (reef) { add('jelly', 'position:absolute;width:17vw;left:3vw;top:25vh', reef); add('jelly', 'position:absolute;width:12vw;right:5vw;top:13vh', reef); add('fish', 'position:absolute;width:62vw;left:18vw;top:15vh', reef); }

    const place = () => { const W = img.parentNode.parentNode.clientWidth, H = img.parentNode.parentNode.clientHeight; VH = H; tall = W / H < .92; const fw = Math.max(W, H * 1080 / 2340), fh = fw * 2340 / 1080, w = fw * .638, h = w / 2; hero.c.style.width = w + 'px'; hero.c.style.left = (W - fw) / 2 + fw * .494 - w / 2 + 'px'; hero.c.style.top = (H - fh) / 2 + fh * .54 - fw * .0036 - h / 2 + 'px'; if (!tall) { const q = W * .32; hero.c.style.cssText += `;width:${q}px;left:${W * .40 - q / 2}px;top:${H * .40 - q / 4}px;visibility:visible`; } else if (!hero.ok) hero.c.style.visibility = 'hidden'; wake(); };
    let VH = 1, raf = 0, sy = scrollY, last = 0, dv = -1; const swap = () => { if (hero.ok || hero.k < 0 || !tall) return; hero.ok = 1; const i = new Image(); i.src = 'lake-m.webp'; (i.decode ? i.decode() : Promise.resolve()).then(() => { img.src = i.src; hero.c.style.visibility = 'visible'; }, () => { hero.ok = 0; }); };
    const draw = now => {
      raf = 0; if (document.hidden) return; const d = scrollY - sy; sy = calm || Math.abs(d) < .6 || Math.abs(d) > VH * 3 ? scrollY : sy + d * .38; const s = sy / VH; o.move && o.move(s, 0);
      if (tall && s < 2.3) { let i = 0; while (i < S.length - 1 && S[i + 1] <= s) i++; if (i !== want) { want = i; feed(); } const ok = s > .012 && paint(), v = ok ? 1 - cl((s - 1.84) / .1) : 0; if (v !== dv) { dv = v; cv.style.opacity = v; cv.style.visibility = v ? 'visible' : 'hidden'; } } else if (dv !== 0) { dv = 0; cv.style.opacity = 0; cv.style.visibility = 'hidden'; }
      let live = sy !== scrollY; for (const e of sp) { const show = e.on && (e !== hero || (tall ? s < .02 : s < 1.6)); if (!show) continue; if (!calm || e.k < 0) { const k = (Math.floor(now / 1000 * e.a.fps) + e.off) % e.a.n; if (k !== e.k && e.a.f[k]) { e.x.clearRect(0, 0, e.a.w, e.a.h); e.x.drawImage(e.a.f[k], 0, 0); e.k = k; if (e === hero) swap(); } live = live || !calm; } }
      if (live) wake();
    };
    const wake = () => { if (!raf) raf = requestAnimationFrame(draw); };
    addEventListener('scroll', wake, { passive: true }); addEventListener('resize', place); document.addEventListener('visibilitychange', wake); place();
    // moving strips rest while they are off the screen
    const rest = new IntersectionObserver(l => l.forEach(v => v.target.classList.toggle('rest', !v.isIntersecting)), { rootMargin: '10% 0px' }); document.querySelectorAll('#stack,#tags,#steps').forEach(e => rest.observe(e));
    const go = () => { if (root.classList.contains('on')) return; root.classList.add('on'); o.ready && o.ready(); ask(A.fish); if (tall) pack('dive.bin', (i, b) => { D[i] = b; feed(); }).catch(() => {}); };
    if (img.complete && img.naturalWidth) go(); else { img.onload = go; img.onerror = go; setTimeout(go, 2500); }
    return { _s: () => ({ sy: Math.round(sy), want, shown, kept: L.size, have: D.filter(Boolean).length, fish: A.fish.f.filter(Boolean).length }) };
  }
};
