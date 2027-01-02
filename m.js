// The phone page. The films are ordinary videos, so the phone's own video chip plays them; this only says which one, and when.
'use strict';
{
  const $ = s => [...document.querySelectorAll(s)], id = i => document.getElementById(i), st = id('m-top'), H = id('vh'), D = id('vd'), U = id('vu'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  $('.wa').forEach(a => a.href = 'https://wa.me/201280953305?text=' + encodeURIComponent('أهلًا غطسة، عندي فكرة وعايز أحولها لموقع أو تطبيق.'));
  const src = v => { if (!v.src && v.dataset.src) { if (v.dataset.poster) v.poster = v.dataset.poster; v.preload = 'auto'; v.src = v.dataset.src; } }, go = v => { src(v); v.muted = true; const p = v.play(); if (p) p.catch(() => {}); };
  const i0 = document.querySelector('.v0'); i0.src = i0.dataset.src; const i1 = document.querySelector('.v1');
  // the lake loop, then the dive once, then the loop under the water
  let at = 'lake', seen = true; const only = v => [H, D, U].forEach(e => { e.classList.toggle('on', e === v || e === D && v === U); });
  const roll = v => { const f = () => only(v); if (v.requestVideoFrameCallback) v.requestVideoFrameCallback(f); else v.addEventListener('timeupdate', f, { once: true }); go(v); };
  const dive = () => { if (at !== 'lake') return; at = 'dive'; st.classList.add('under'); D.currentTime = 0; roll(D); setTimeout(() => { if (at === 'dive' && D.currentTime < .05) { i1.src = i1.dataset.src; i1.classList.add('on'); only(null); } }, 1400); };
  const lake = () => { if (at === 'lake') return; at = 'lake'; st.classList.remove('under'); i1.classList.remove('on'); D.pause(); U.pause(); roll(H); };
  D.addEventListener('playing', () => { if (at === 'dive') only(D); });
  D.addEventListener('ended', () => { if (at === 'dive') { at = 'deep'; U.currentTime = 0; roll(U); H.pause(); } });
  const look = () => { const y = scrollY; if (y > 14) dive(); else if (y < 3) lake(); };
  if (!calm) { roll(H); const more = () => { src(D); src(U); }; H.addEventListener('canplaythrough', more, { once: true }); setTimeout(more, 2500); addEventListener('scroll', look, { passive: true }); look(); } else addEventListener('scroll', () => st.classList.toggle('under', scrollY > innerHeight * .4), { passive: true });
  const now = () => at === 'lake' ? H : at === 'dive' ? D : U;
  new IntersectionObserver(l => { seen = l[0].isIntersecting; if (calm) return; if (!seen) [H, D, U].forEach(v => v.pause()); else if (!(now() === D && D.ended)) go(now()); }).observe(st);
  // some phones hold videos back until the first touch
  const wakeUp = () => { if (!calm && seen && now().paused && !now().ended) go(now()); }; addEventListener('touchend', wakeUp, { passive: true }); document.addEventListener('visibilitychange', () => { if (!document.hidden) wakeUp(); });
  // our work: the card in view plays, the others rest
  const car = document.querySelector('.car'), cs = $('.c'), dt = $('.dots i');
  const near = new IntersectionObserver(l => l.forEach(e => { if (e.isIntersecting) { const v = e.target; if (v.dataset.poster) v.poster = v.dataset.poster; near.unobserve(v); } }), { rootMargin: '900px' }); $('.m video[data-poster]').forEach(v => near.observe(v));
  const io = new IntersectionObserver(l => l.forEach(e => { const v = e.target.querySelector('video'); if (e.isIntersecting) { if (!calm) go(v); } else v.pause(); }), { threshold: .62 }); cs.forEach(c => io.observe(c));
  let tk = 0; car.addEventListener('scroll', () => { if (!tk) tk = requestAnimationFrame(() => { tk = 0; const i = Math.round(Math.abs(car.scrollLeft) / (cs[0].offsetWidth + 14)); dt.forEach((d, k) => d.classList.toggle('on', k === i)); }); }, { passive: true });
  const R = id('vr'); new IntersectionObserver(l => { l[0].isIntersecting ? calm || go(R) : R.pause(); }, { rootMargin: '30% 0px' }).observe(R);
  window.__m = () => ({ at, h: [H.currentTime, H.paused], d: [D.currentTime, D.paused], u: [U.currentTime, U.paused] });
}
