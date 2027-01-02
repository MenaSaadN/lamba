'use strict';
{
  const $ = s => [...document.querySelectorAll(s)], root = document.documentElement, calm = matchMedia('(prefers-reduced-motion:reduce)').matches, cl = x => x < 0 ? 0 : x > 1 ? 1 : x;
  $('.wa').forEach(a => a.href = 'https://wa.me/201280953305?text=' + encodeURIComponent('أهلًا غطسة، عندي فكرة وعايز أحولها لموقع أو تطبيق.'));
  // the loader: a few lines while the lake gets ready, never longer than it takes
  const say = document.querySelector('#load span'), lines = ['بنملا البحيرة', 'بنصحّي السمكة', 'بننوّر المية', 'بنرتّب المرجان']; let li = 0, born = performance.now();
  const talk = setInterval(() => { say.className = 'up'; setTimeout(() => { say.textContent = lines[++li % lines.length]; say.className = 'dn'; requestAnimationFrame(() => requestAnimationFrame(() => { say.className = ''; })); }, 260); }, 1100);
  const open = () => { const w = Math.max(0, (window.LITE ? 350 : 900) - (performance.now() - born)); setTimeout(() => { clearInterval(talk); root.classList.add('go'); }, w); };
  const still = () => { root.classList.add('flat'); $('.pf').forEach(e => { e.hidden = false; }); open(); };
  // whenever the live fish is ready, early or late, it takes over from the still one
  const live = () => { root.classList.remove('flat'); $('.pf').forEach(e => { e.hidden = true; }); open(); };
  const t1 = document.querySelector('#top .t'), dv = document.querySelector('.dv');
  const move = s => { const o = cl(1 - (s - .02) / .13); t1.style.opacity = o; t1.style.visibility = dv.style.visibility = o ? 'visible' : 'hidden'; dv.style.opacity = o; root.classList.toggle('ab', !!window.LITE && s > 1.55); root.classList.toggle('dk', s > (!root.classList.contains('on') ? .7 : window.LITE ? 1.93 : 2.1)); };
  try { window.__world = World.start(document.getElementById('cv'), { move, ready: live }); } catch (e) { console.warn(e); still(); }
  setTimeout(() => { if (!root.classList.contains('on')) still(); }, 7500);

  // our work: four names, one on stage at a time; scrolling walks through them and tapping a name jumps to it
  const work = document.getElementById('work'), sl = $('.sh'), nm = $('.names li'); let cur = 0;
  const run = () => work.offsetHeight - innerHeight;
  const s2 = document.getElementById('s2'), h2 = s2.querySelector('h2'), end = document.getElementById('end');
  const slide = () => { s2.style.opacity = cl((h2.getBoundingClientRect().top - 26) / 70); root.classList.toggle('rf', end.getBoundingClientRect().top < innerHeight * .25); if (!root.classList.contains('on')) move(scrollY / innerHeight); const p = cl(-work.getBoundingClientRect().top / Math.max(1, run())) * sl.length, i = Math.min(sl.length - 1, Math.floor(p)); nm.forEach((e, k) => e.style.setProperty('--p', cl(p - k).toFixed(3))); if (i === cur) return; cur = i; sl.forEach((e, k) => { e.classList.toggle('on', k === i); e.classList.toggle('was', k < i); }); nm.forEach((e, k) => { e.classList.toggle('on', k === i); e.firstElementChild.setAttribute('aria-expanded', k === i); }); play(true); };
  nm.forEach((e, i) => { e.firstElementChild.onclick = () => scrollTo({ top: work.getBoundingClientRect().top + scrollY + run() * (i + .3) / sl.length, behavior: calm ? 'auto' : 'smooth' }); });
  const seen = new Set(), play = fresh => $('video').forEach(v => { const s = v.closest('.sh'), on = seen.has(v) && !calm && !(window.LITE && v.closest('.sc')) && (!s || s.classList.contains('on')); if (on) { if (v.paused) { if (fresh && s && v.currentTime) v.currentTime = 0; v.play().catch(() => {}); } } else if (!v.paused) v.pause(); });
  const vs = new IntersectionObserver(l => { l.forEach(e => { e.isIntersecting ? seen.add(e.target) : seen.delete(e.target); }); play(); }, { threshold: .15 }); $('video').forEach(v => vs.observe(v));
  addEventListener('scroll', slide, { passive: true }); slide();
  // things rise into place as they arrive, one after the other
  if (!calm) { root.classList.add('mo'); const io = new IntersectionObserver(l => l.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' }); $('.cd,.tl,#launch>*,#jelly>*:not(img),.ct>*,.last>*:not(footer),#s2>*').forEach(e => io.observe(e)); }
}
