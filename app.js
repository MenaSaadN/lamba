// Lamba: a tiny hand-written WebGL2 scene. No libraries, so it loads fast.
(() => {
const $ = i => document.getElementById(i), root = document.documentElement;
const WA = 'https://wa.me/201280953305?text=';

/* ---------- page behaviour that must work with or without 3D ---------- */
document.querySelectorAll('.wa').forEach(a => a.href = WA + encodeURIComponent('أهلًا لمبة، عندي فكرة وعايز أحولها لموقع أو تطبيق.'));
const link = () => {
  const k = document.querySelector('[name=k]:checked').value, d = $('d').value.trim(), n = $('n').value.trim();
  $('go').href = WA + encodeURIComponent(`أهلًا لمبة${n ? '، أنا ' + n : ''}.\nعايز: ${k}` + (d ? `\nالفكرة: ${d}` : ''));
};
$('f').addEventListener('input', link); $('f').addEventListener('submit', e => e.preventDefault()); link();

const cv = $('gl');
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const gl = !still && cv.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'high-performance' });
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
if (!gl) { root.classList.add('flat'); return; }

/* ---------- maths ---------- */
const PI = Math.PI, cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), lp = (a, b, k) => a + (b - a) * k;
const ss = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
const back = x => x >= 1 ? 1 : 1 + 2.7 * (x - 1) ** 3 + 1.7 * (x - 1) ** 2;
const rnd = i => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const lin = h => [1, 3, 5].map(i => (parseInt(h.slice(i, i + 2), 16) / 255) ** 2.2);
const mul = (a, b) => { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3]; return o; };
// position, rotation (Y then X then Z), scale
const M = (x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) => {
  const a = Math.cos(rx), b = Math.sin(rx), c = Math.cos(ry), d = Math.sin(ry), e = Math.cos(rz), f = Math.sin(rz);
  return new Float32Array([(c * e + d * b * f) * sx, a * f * sx, (-d * e + c * b * f) * sx, 0, (-c * f + d * b * e) * sy, a * e * sy, (d * f + c * b * e) * sy, 0, d * a * sz, -b * sz, c * a * sz, 0, x, y, z, 1]);
};

/* ---------- geometry ---------- */
const mesh = (p, n, i, c) => {
  const v = gl.createVertexArray(); gl.bindVertexArray(v);
  [p, n, c].forEach((d, k) => { if (!d) return; gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(d), gl.STATIC_DRAW); gl.enableVertexAttribArray(k); gl.vertexAttribPointer(k, 3, gl.FLOAT, false, 0, 0); });
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(i), gl.STATIC_DRAW);
  gl.bindVertexArray(null); return { v, n: i.length };
};
const box = () => {
  const p = [], n = [], i = [];
  for (let a = 0; a < 3; a++) for (const s of [-1, 1]) {
    const k = p.length / 3, u = (a + 1) % 3, w = (a + 2) % 3;
    for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const q = [0, 0, 0], m = [0, 0, 0]; q[a] = s / 2; q[u] = x / 2; q[w] = y / 2; m[a] = s; p.push(...q); n.push(...m); }
    i.push(...(s > 0 ? [k, k + 1, k + 2, k, k + 2, k + 3] : [k, k + 2, k + 1, k, k + 3, k + 2]));
  }
  return mesh(p, n, i);
};
// spin a profile [radius, y, optional colour] around Y
const lathe = (pts, seg = 40) => {
  const p = [], n = [], i = [], c = [], L = pts.length;
  pts.forEach((q, a) => {
    const u = pts[Math.max(0, a - 1)], w = pts[Math.min(L - 1, a + 1)], dx = w[0] - u[0], dy = w[1] - u[1], l = Math.hypot(dx, dy) || 1;
    for (let s = 0; s <= seg; s++) { const t = s / seg * 2 * PI, C = Math.cos(t), S = Math.sin(t); p.push(q[0] * C, q[1], q[0] * S); n.push(dy / l * C, -dx / l, dy / l * S); c.push(...(q[2] || [1, 1, 1])); }
  });
  for (let a = 0; a < L - 1; a++) for (let s = 0; s < seg; s++) { const k = a * (seg + 1) + s, m = k + seg + 1; i.push(k, m, k + 1, k + 1, m, m + 1); }
  return mesh(p, n, i, c);
};
// rounded slab with a soft bevel: phones, browser windows, stairs
const slab = (w, h, r, d, bv = .03) => {
  const o = [], N = 7, p = [], n = [], i = [];
  [[1, 1], [-1, 1], [-1, -1], [1, -1]].forEach(([x, y], k) => { for (let a = 0; a <= N; a++) { const t = (k + a / N) * PI / 2; o.push([x * (w / 2 - r) + Math.cos(t) * r, y * (h / 2 - r) + Math.sin(t) * r, Math.cos(t), Math.sin(t)]); } });
  const L = o.length, z = d / 2;
  [[bv, z, 0, 1], [bv * .3, z - bv * .3, .7, .7], [0, z - bv, 1, 0], [0, bv - z, 1, 0], [bv * .3, bv * .3 - z, .7, -.7], [bv, -z, 0, -1]].forEach(([ins, zz, no, nz]) => o.forEach(q => { p.push(q[0] - q[2] * ins, q[1] - q[3] * ins, zz); n.push(q[2] * no, q[3] * no, nz); }));
  for (let a = 0; a < 5; a++) for (let s = 0; s < L; s++) { const k = a * L + s, k2 = a * L + (s + 1) % L; i.push(k, k + L, k2, k2, k + L, k2 + L); }
  for (let s = 1; s < L - 1; s++) i.push(0, s, s + 1, 5 * L, 5 * L + s + 1, 5 * L + s);
  return mesh(p, n, i);
};
const quad = mesh([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1], [0, 1, 2, 0, 2, 3]);
const smooth = (pts, k = 5) => { const o = []; for (let i = 0; i < pts.length - 1; i++) { const a = pts[Math.max(0, i - 1)], b = pts[i], c = pts[i + 1], d = pts[Math.min(pts.length - 1, i + 2)]; for (let s = 0; s < k; s++) { const t = s / k; o.push([0, 1].map(j => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t ** 3))); } } o.push(pts.at(-1)); return o; };
const ball = (r = 1, n = 18) => Array.from({ length: n + 1 }, (_, i) => [Math.sin(i / n * PI) * r, -Math.cos(i / n * PI) * r]);
const G = {
  box: box(),
  phone: slab(1.44, 3.05, .21, .12), web: slab(2.98, 2.42, .1, .1), plinth: slab(1.16, 1, .02, 1.3, .012),
};

/* ---------- shaders ---------- */
const prog = (vs, fs) => {
  const p = gl.createProgram();
  [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, 'precision highp float;out vec4 o;' + fs]].forEach(([t, s]) => { const h = gl.createShader(t); gl.shaderSource(h, '#version 300 es\n' + s); gl.compileShader(h); gl.attachShader(p, h); });
  gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) root.classList.add('flat'); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p));
  const u = {}; for (let i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < n; i++) { const a = gl.getActiveUniform(p, i).name; u[a] = gl.getUniformLocation(p, a); }
  return { p, u };
};
const TONE = `vec3 tone(vec3 c){float p=max(c.r,max(c.g,c.b));if(p>.76){float n=1.-.0576/(p-.52);c*=n/p;c=mix(c,vec3(n),1.-1./(.15*(p-n)+1.));}return pow(max(c,0.),vec3(.4545));}`;
const VS = `layout(location=0)in vec3 P;layout(location=1)in vec3 N;layout(location=2)in vec3 C;uniform mat4 m,v;out vec3 w,n,c,q;void main(){vec4 a=m*vec4(P,1.);w=a.xyz;mat3 k=mat3(m);n=mat3(cross(k[1],k[2]),cross(k[2],k[0]),cross(k[0],k[1]))*N;c=C;q=P*vec3(length(k[0]),length(k[1]),length(k[2]));gl_Position=v*a;}`;
// ref: 1 while drawing the mirror image in the polished floor
const FLOOR = `uniform float fl,ref;float mir(float y){if(y<fl)discard;return ref>.1?.30*ref*exp(-(y-fl)*.85):1.;}`;
const std = prog(VS, TONE + FLOOR + `in vec3 w,n,c,q;uniform vec3 col,eye,lp;uniform float rough,metal,key,li,kind,seed;
vec3 env(vec3 d,float r){vec3 e=mix(vec3(.004),vec3(.030,.031,.036),smoothstep(-.6,.9,d.y));float s=mix(.012,.5,r);
 e+=key*vec3(.92,.96,1.)*smoothstep(.14+s,.10,abs(d.x+.62))*smoothstep(-.35,.1,d.y)*smoothstep(.95,.6,d.y)*mix(1.5,.16,r);
 e+=key*vec3(1.,.93,.84)*smoothstep(.07+s,.04,abs(d.x-.8))*smoothstep(-.5,0.,d.y)*smoothstep(.9,.5,d.y)*mix(1.1,.12,r);
 e+=key*vec3(.9,.95,1.)*smoothstep(.72-s,.9,d.y)*mix(.5,.12,r);return e;}
void main(){float f=mir(w.y);vec3 N=normalize(n),V=normalize(eye-w);if(kind<2.5&&dot(N,V)<0.)N=-N;float nv=abs(dot(N,V));vec3 b=col*c;
 if(kind>4.5){o=vec4(tone(b*key)*f,1.);return;}
 if(kind>.5&&kind<1.5){float g=sin(q.y*95.+sin(q.x*1.7+seed*7.)*3.5+seed*20.)*.5+.5,h=sin(q.y*31.+sin(q.x*.9+seed*3.)*4.+seed*40.)*.5+.5;b*=mix(.45,1.15,g*.35+h*.65)*(.75+.5*fract(seed*3.7));}
 vec3 l=lp-w;float r2=dot(l,l);vec3 Lw=vec3(1.,.60,.27);float nl=max(dot(N,l)/sqrt(r2),0.);
 vec3 d=b*vec3(.028,.029,.034)*(N.y*.5+.8)+b*key*vec3(.9,.95,1.)*max(dot(N,normalize(vec3(-.6,.7,.4))),0.)*.10+b*li*Lw*nl/(.3+r2)*2.4;
 vec3 F=mix(vec3(.04),b,metal);F+=(max(vec3(1.-rough),F)-F)*pow(1.-nv,5.);
 vec3 H=normalize(normalize(l)+V);float sp=pow(max(dot(N,H),0.),mix(260.,14.,rough))*mix(5.,.35,rough);
 float sh=1.;if(kind>.5&&kind<1.5){float g=sin(q.y*95.+sin(q.x*1.7+seed*7.)*3.5+seed*20.)*.5+.5;sh=.10+.16*g;d+=b*key*vec3(1.,.90,.80)*(max(dot(N,normalize(vec3(-.35,.45,.8))),0.)*.34+max(dot(N,normalize(vec3(.9,.25,.2))),0.)*.20)*smoothstep(-2.6,1.6,w.y+w.x*-.25);}
 vec3 a=d*(1.-metal)+env(reflect(-V,N),rough)*F*sh+Lw*li*sp*F/(.3+r2)*3.;
 if(kind>1.5){float e=pow(1.-nv,2.6);a=env(reflect(-V,N),.03)*(.10+1.1*e)+vec3(1.,.50,.16)*li*(.018+.30*e*e);o=vec4(tone(a)*f,(.05+.34*e)*f);return;}
 o=vec4(tone(a)*f,1.);}`);
const scr = prog(`layout(location=0)in vec3 P;uniform mat4 m,v;out vec2 u;out float y;void main(){u=P.xy*.5+.5;vec4 a=m*vec4(P,1.);y=a.y;gl_Position=v*a;}`,
  FLOOR + `in vec2 u;in float y;uniform sampler2D a,b;uniform vec2 s;uniform float r,k,on,sh;void main(){float f=mir(y);vec2 d=abs((u-.5)*s)-s*.5+r;float e=length(max(d,0.))-r;float w=fwidth(e);float al=1.-smoothstep(-w,w,e);if(al<.01)discard;vec2 t=vec2(u.x,1.-u.y);vec3 c=mix(texture(a,t).rgb,texture(b,t).rgb,k);c=c*on*.94+vec3(.012);float g=.5-abs(u.x*.8+u.y*.5-sh);c+=.055*smoothstep(0.,.3,g)*smoothstep(.2,.5,g);o=vec4(c*f,al);}`);
const bg = prog(`layout(location=0)in vec3 P;void main(){gl_Position=vec4(P.xy,.9999,1.);}`,
  `uniform vec2 C;uniform float S,F,li,ray,rot,day;float n(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec2 g=gl_FragCoord.xy;float hz=smoothstep(-.012*S,.012*S,g.y-F);vec2 m=vec2(g.x,F+abs(g.y-F));vec2 p=(m-C)/S;float d=length(p);
 vec3 c=vec3(.0265,.0265,.030)+vec3(.018,.018,.022)*smoothstep(1.3,0.,length((m-vec2(C.x,F))/S*vec2(.6,1.)));
 vec3 L=vec3(1.,.63,.33);float w=exp(-d*3.1)*.62+exp(-d*8.)*.5;
 float a=atan(p.y,p.x)+rot,r=pow(.5+.5*sin(a*7.+1.3*sin(a*3.+.7)),5.)+.6*pow(.5+.5*sin(a*11.+2.1),7.);
 w=mix(w,w*.22+r*exp(-d*2.2)*.34,ray);c+=L*w*li;c+=vec3(1.,.72,.45)*day*(.10+.34*exp(-d*1.6));
 vec3 fcol=mix(vec3(.020),c*.42,exp(-abs(g.y-F)/S*2.6));c=mix(fcol,c,hz);c+=(n(g)-.5)/170.;o=vec4(c,1.);}`);
/* ---------- textures, fetched only when their section is near ---------- */
const TX = {}, blank = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, blank); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([20, 28, 70, 255]));
const upload = src => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, src); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); if (aniso) gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, 8); return t; };
const aniso = gl.getExtension('EXT_texture_filter_anisotropic');
const tex = n => { if (!TX[n]) { TX[n] = { t: blank, at: 0 }; const i = new Image(); i.src = n; i.decode().then(() => { TX[n].t = upload(i); TX[n].at = performance.now(); }).catch(() => {}); } return TX[n]; };
document.fonts.load('600 200px Alx', 'لمبة').then(() => { SH.word = letters(); }).catch(() => {});

/* ---------- the box ---------- */
const slats = [], Cq = 2.1, hh = Cq / 2, slat = (w, h, x, y, z, rx = 0, ry = 0, rz = 0) => { const p = [x, y - hh, z], l = Math.hypot(p[0], p[1] + .2, p[2]) || 1, i = slats.length; slats.push({ w, h, p, r: [rx, ry, rz], d: [p[0] / l, (p[1] + .2) / l, p[2] / l], s: 6 + 4 * rnd(i), i }); };
for (let i = 0; i < 4; i++) { const y = .27 + i * .52; slat(Cq, .36, 0, y, -hh); slat(Cq, .36, -hh, y, 0, 0, PI / 2); slat(Cq, .36, hh, y, 0, 0, PI / 2); }
slat(Cq + .1, .26, 0, .15, hh + .03); slat(Cq + .1, .26, 0, Cq - .12, hh + .03);
[-.95, -.4, .4, .95].forEach(x => slat(Cq, .13, x, hh, hh - .04, 0, 0, PI / 2));
for (let i = 0; i < 4; i++) { slat(Cq + .08, .42, 0, Cq + .02, -.78 + i * .52, PI / 2); if (i < 4) slat(Cq, .42, 0, .02, -.78 + i * .52, PI / 2); }

/* ---------- the four pieces of work ---------- */
const projects = [
  { id: 'p1', side: -1, film: 'v-akkaz.mp4', phones: ['s-ak1.webp', 's-ak3.webp'] },
  { id: 'p2', side: 1, film: 'v-manara.mp4', phones: ['s-m0.webp', 's-m23.webp'] },
  { id: 'p3', side: -1, web: ['s-bar2.webp'] },
  { id: 'p4', side: 1, web: ['s-dy0.webp', 's-dy1.webp'] },
];
// the front phone plays the real app: a muted film uploaded as its screen, only while it is on stage
const thrifty = navigator.connection && navigator.connection.saveData;
const film = (p, want) => {
  if (thrifty || !p.film) return null; let f = p.f;
  if (!f) { if (!want) return null; const v = document.createElement('video'); v.muted = v.loop = v.playsInline = true; v.preload = 'auto'; v.src = p.film; f = p.f = { v, on: false, seen: -1 }; }
  if (want !== f.on) { f.on = want; want ? f.v.play().catch(() => {}) : f.v.pause(); }
  if (want && f.v.readyState > 1 && f.v.currentTime !== f.seen) {
    f.seen = f.v.currentTime; const k = 'film-' + p.id;
    if (!TX[k]) TX[k] = { t: upload(f.v), at: 1 }; else { gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, TX[k].t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, f.v); gl.generateMipmap(gl.TEXTURE_2D); }
  }
  return TX['film-' + p.id] ? 'film-' + p.id : null;
};

/* ---------- layout ---------- */
let vw, vh, wide, W3, H3 = 6.43, keys = [], S = {}, dpr = Math.min(devicePixelRatio || 1, 1.75);
const CZ = 12, FL = 1 / Math.tan(PI / 12), PRJ = new Float32Array(16);
const measure = () => {
  vw = innerWidth; vh = cv.clientHeight || innerHeight; wide = vw / vh > 1; cv.width = Math.round(vw * dpr); cv.height = Math.round(vh * dpr); W3 = H3 * vw / vh;
  PRJ.fill(0); PRJ[0] = FL * vh / vw; PRJ[5] = FL; PRJ[10] = -(40 + 1) / 39; PRJ[11] = -1; PRJ[14] = -80 / 39;
  for (const i of ['top', 'out', 'p1', 'p2', 'gal', 'p3', 'p4', 'how', 'idea']) { const e = $(i), r = e.getBoundingClientRect(); S[i] = { t: r.top + scrollY, h: r.height }; S[i].k = S[i].t + (r.height - vh) / 2; }
  projects.forEach(p => { const pin = $(p.id).firstElementChild.getBoundingClientRect(), b = document.querySelector(`#${p.id} .bts`).getBoundingClientRect(); S[p.id].fl = wide ? -2.05 : (.5 - (b.top - pin.top) / vh) * H3 + .16; }); // on a phone the scene stands just above its own text
};
addEventListener('resize', measure); new ResizeObserver(measure).observe(document.body);

const fades = [['top', '#top .tx'], ['out', '#out .pin'], ['gal', '#gal .pin'], ['how', '#how .pin']].map(([id, q]) => ({ id, el: document.querySelector(q), o: 1 }));

/* ---------- input ---------- */
let mx = 0, my = 0, ex = 0, ey = 0, drag = 0, spin = 0, spinV = 0, open = 0, wantOpen = false, seen = false, last = performance.now(), busy = last;
addEventListener('pointermove', e => { mx = e.clientX / vw * 2 - 1; my = 1 - e.clientY / vh * 2; seen = e.pointerType === 'mouse'; busy = performance.now(); if (drag) { spinV = (e.clientX - drag) * .012; spin += spinV; moved += Math.abs(e.clientX - drag); drag = e.clientX; } }, { passive: true });
let moved = 0, stir = -1e4; addEventListener('pointermove', () => stir = performance.now(), { passive: true });
$('top').addEventListener('pointerdown', e => { if (e.target.closest('a,button')) return; drag = e.clientX || 1; moved = 0; });
addEventListener('pointerup', () => { drag = 0; }); addEventListener('pointercancel', () => { drag = 0; });
const toggle = () => { wantOpen = !wantOpen; $('open').textContent = wantOpen ? 'رجّعها الصندوق' : 'افتح الصندوق'; };
$('open').addEventListener('click', toggle); $('top').addEventListener('click', e => { if (!e.target.closest('a,button') && moved < 6) toggle(); });
addEventListener('scroll', () => busy = performance.now(), { passive: true });
let typed = 0; const ty = () => { typed = cl($('d').value.trim().length / 45); busy = performance.now(); }; $('d').addEventListener('input', ty); ty();

/* ---------- drawing ---------- */
let VP, cur, L = { p: [0, 0, 0], i: 0 }, FLy = -2, ref = 0, keyL = 1;
const use = p => { if (cur !== p) { cur = p; gl.useProgram(p.p); if (p.u.v) gl.uniformMatrix4fv(p.u.v, false, VP); if (p.u.fl) { gl.uniform1f(p.u.fl, FLy); gl.uniform1f(p.u.ref, ref); } if (p === std) { gl.uniform3f(p.u.eye, 0, 0, CZ); gl.uniform3fv(p.u.lp, L.p); gl.uniform1f(p.u.li, L.i); gl.uniform1f(p.u.key, keyL); } } return p.u; };
const go = g => { gl.bindVertexArray(g.v); gl.drawElements(gl.TRIANGLES, g.n, gl.UNSIGNED_SHORT, 0); };
const put = (g, m, col, rough = .4, metal = 0, kind = 0, seed = 0) => { const u = use(std); gl.uniformMatrix4fv(u.m, false, m); gl.uniform3fv(u.col, col); gl.uniform1f(u.rough, rough); gl.uniform1f(u.metal, metal); gl.uniform1f(u.kind, kind); gl.uniform1f(u.seed, seed); gl.vertexAttrib3f(2, 1, 1, 1); go(g); };
const solid = () => { if (ref) { gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); } else gl.disable(gl.BLEND); };
const WOOD = lin('#8a5836'), BODY = lin('#3a3b40'), STONE = lin('#2b2b2f');
const screen = (m, w, h, r, a, b, k, on, now) => { const A = tex(a), B = b ? tex(b) : A, u = use(scr); gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, ref ? gl.ONE : gl.ONE_MINUS_SRC_ALPHA); gl.uniformMatrix4fv(u.m, false, mul(m, M(0, 0, .064, 0, 0, 0, w / 2, h / 2, 1))); gl.uniform2f(u.s, w, h); gl.uniform1f(u.r, r); gl.uniform1i(u.a, 0); gl.uniform1i(u.b, 1); gl.uniform1f(u.k, B.at ? k : 0); gl.uniform1f(u.on, A.at ? on * cl((now - A.at) / 500) : 0); gl.uniform1f(u.sh, .7 + ex * .5); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, B.t); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, A.t); go(quad); solid(); };

/* ---------- light: thousands of points that take the shape of each scene ---------- */
const small = Math.min(innerWidth, innerHeight) < 600, NP = small ? 9000 : 16000;
let sd = 7; const rr = () => { sd = (sd * 16807) % 2147483647; return sd / 2147483647; }, nn = () => (rr() + rr() + rr()) / 1.5 - 1;
const IV = [1, .93, .82], GO = [1, .66, .28], EM = [1, .20, .10], CO = [.55, .75, 1];
// every sampler returns [position, colour, size, mode, target]; modes: 0 still, 1 stream, 2 hopping, 3 falling card, 4 beam, 5 heartbeat, 6 orbit, 7 drifting away, 8 dust
const cap = (a, b, r0, r1) => { const u = rr(), g = rr() * 2 * PI, r = r0 + (r1 - r0) * u, d = b.map((v, i) => v - a[i]), l = Math.hypot(...d) || 1, q = d.map(v => v / l), h = Math.abs(q[1]) > .9 ? [1, 0, 0] : [0, 1, 0]; let e = [q[1] * h[2] - q[2] * h[1], q[2] * h[0] - q[0] * h[2], q[0] * h[1] - q[1] * h[0]]; const m = Math.hypot(...e); e = e.map(v => v / m); const f = [q[1] * e[2] - q[2] * e[1], q[2] * e[0] - q[0] * e[2], q[0] * e[1] - q[1] * e[0]]; return a.map((v, i) => v + d[i] * u + (e[i] * Math.cos(g) + f[i] * Math.sin(g)) * r); };
const orb = (c, r, sy = 1) => { const z = rr() * 2 - 1, g = rr() * 2 * PI, s = Math.sqrt(1 - z * z); return [c[0] + Math.cos(g) * s * r, c[1] + z * r * sy, c[2] + Math.sin(g) * s * r]; };
const disc = (c, r0, r1, h = 0) => { const g = rr() * 2 * PI, r = Math.sqrt(r0 * r0 + rr() * (r1 * r1 - r0 * r0)); return [c[0] + Math.cos(g) * r, c[1] + (rr() - .5) * h, c[2] + Math.sin(g) * r]; };
const rect = (w, h, r = .05) => { const u = rr() * (w + h) * 2; let x, y; if (u < w) { x = u - w / 2; y = h / 2; } else if (u < w + h) { x = w / 2; y = h / 2 - (u - w); } else if (u < 2 * w + h) { x = w / 2 - (u - w - h); y = -h / 2; } else { x = -w / 2; y = -h / 2 + (u - 2 * w - h); } return [x + nn() * .008, y + nn() * .008, 0]; };
const pick = (...o) => { let u = rr() * o.reduce((s, x) => s + x[0], 0); for (const x of o) if ((u -= x[0]) <= 0) return x[1](); return o[0][1](); };
// a person: height h, d = facing (1 right, -1 left), pose of the hands, clothes
const man = (x, z, h, d, o = {}) => { // turned part of the way to the viewer, so shoulders and arms read
  const g = figure(x, z, h, d, o), a = (o.y === undefined ? .55 : o.y) * PI / 2, c = Math.cos(a), n = Math.sin(a);
  return () => { const p = g(), f = (p[0] - x) * d, w = p[2] - z; return [x + d * f * c - w * n * d, p[1], z + f * n + w * c]; };
};
const figure = (x, z, h, d, o) => () => {
  const at = (a, b, c = 0) => [x + a * h * d, b * h, z + c * h], lean = o.lean || 0, L = (a, b, c) => at(a + lean * b, b, c), hd = o.head || .068, H1 = o.h1 || [.12, .42, .1], H2 = o.h2 || [.02, .40, -.17];
  const E = (s, k) => [(s[0] + k[0]) / 2 - .03, (s[1] + k[1]) / 2 - .05, (s[2] + k[2]) / 2 * 1.25], s1 = [0, .775, .145], s2 = [0, .775, -.145], e1 = E(s1, H1), e2 = E(s2, H2);
  return pick([1.8, () => orb(L(.012, .905), hd * h, 1.2)], [.3, () => cap(L(0, .79), L(.01, .83), .035 * h, .032 * h)],
    [3.4, () => { const p = cap(L(0, .47), L(0, .785), .10 * h, .145 * h); p[0] = x + lean * .6 * h * d + (p[0] - x - lean * .6 * h * d) * .72; return p; }], [.7, () => { const p = orb(L(0, .775), .15 * h, .34); return p; }],
    [1.5, () => cap(at(o.step || .03, .0, .055), L(0, .5, .055), .036 * h, .062 * h)], [1.5, () => cap(at(-(o.step || .03), .0, -.055), L(0, .5, -.055), .036 * h, .062 * h)], [.35, () => cap(at(.03 + (o.step || .03), .015, .055), at(.1 + (o.step || .03), .012, .055), .03 * h, .022 * h)], [.35, () => cap(at(.03 - (o.step || .03), .015, -.055), at(.1 - (o.step || .03), .012, -.055), .03 * h, .022 * h)],
    [.7, () => cap(L(...s1), L(...e1), .036 * h, .03 * h)], [.7, () => cap(L(...e1), L(...H1), .03 * h, .022 * h)], [.7, () => cap(L(...s2), L(...e2), .036 * h, .03 * h)], [.7, () => cap(L(...e2), L(...H2), .03 * h, .022 * h)],
    ...(o.coat ? [[2.4, () => cap(L(0, .27), L(0, .56), .135 * h, .118 * h)]] : []));
};
const doctor = (x, d, o = {}) => () => pick([15, () => [man(x, 0, 1.75, d, { coat: 1, ...o })(), IV, 1]], [1.1, () => { const u = rr() * PI * 1.0, r = .17; return [[x + d * (.215 + .02 * Math.sin(u)), 1.31 - Math.sin(u) * .27, Math.cos(u) * r * .8], GO, 1.3]; }], [.5, () => [orb([x + d * .235, 1.02, .0], .035), GO, 1.4]]);
const patient = (x, d, o = {}) => () => pick([14, () => [man(x, 0, 1.62, d, { lean: .07, step: .08, h1: [.2, .47, .13], ...o })(), IV, 1]], [1.6, () => [cap([x + d * .47, 0, .24], [x + d * .28, 1.13, .22], .014, .014), GO, 1.2]], [.5, () => [cap([x + d * .18, 1.14, .2], [x + d * .38, 1.12, .24], .022, .022), GO, 1.2]], [.35, () => [cap([x + d * .3, .74, .22], [x + d * .42, .73, .23], .016, .016), GO, 1.2]]);
const book = open => () => {
  const s = rr() < .5 ? -1 : 1, u = rr(), v = rr(); const bend = a => .55 * Math.sin(Math.min(1, a * 1.25) * PI * .62) * open + .05;
  return pick([3, () => { const z = Math.round(v * 11) / 11, a = .1 + u * .78; return [[s * a * 1.55, 1.0 + bend(a) * .55 + (z - .5) * .95, (.5 - z) * .7 + .1], IV, .85]; }], [2, () => { const e = rr() < .5 ? 0 : 1; return [[s * u * 1.55, 1.0 + bend(u) * .55 + (e - .5) * 1.12, (.5 - e) * .8 + .1], GO, 1.1]; }], [1.2, () => [[s * 1.55, 1.0 + bend(1) * .55 + (v - .5) * 1.12, (.5 - v) * .8 + .1], GO, 1.1]], [.6, () => [[0, 1.0 + (v - .5) * 1.12, (.5 - v) * .8 + .1], GO, 1.1]]);
};
const ray = (from, to, col, size = 1.15) => () => [from.map(v => v + nn() * .03), col, size, 1, to.map(v => v + nn() * .05)];
const heart = () => { let g = rr() * 2 * PI; while (rr() > Math.abs(Math.sin(g)) + .06) g = rr() * 2 * PI; const r = rr() < .34 ? 1 : Math.sqrt(rr()), n = Math.sin(g), X = n * n * n, Y = (13 * Math.cos(g) - 5 * Math.cos(2 * g) - 2 * Math.cos(3 * g) - Math.cos(4 * g)) / 16; return [X * r * 1.12, Y * r * 1.12 + .08, (rr() < .5 ? -1 : 1) * .46 * Math.sqrt(1 - r * r * .999)]; };
const kids = [[-2.1, .7], [-1.25, .75], [-.4, .7], [.45, .75], [1.3, .7], [2.1, .75], [-1.7, -.55], [-.85, -.5], [0, -.55], [.85, -.5], [1.7, -.55]];
const kid = (i, o) => { const [x, z] = kids[i], h = 1.02 + .16 * rnd(i + 3); return man(x, z, h, rnd(i) > .5 ? 1 : -1, { head: .098, h1: [.06, .43, .2], h2: [.03, .42, -.2], y: .85 + .3 * rnd(i + 8) - .15, ...o }); };
const type = (txt, font, scale, cy, z = .16) => { // points sampled from real letters
  const c = document.createElement('canvas'); c.width = 520; c.height = 300; const g = c.getContext('2d', { willReadFrequently: true }); g.font = font; g.textAlign = 'center'; g.direction = 'rtl'; g.fillStyle = '#fff'; const b = g.measureText(txt); g.fillText(txt, 260, 150 + (b.actualBoundingBoxAscent - b.actualBoundingBoxDescent) / 2);
  const d = g.getImageData(0, 0, 520, 300).data, o = [], e = []; for (let y = 1; y < 299; y++) for (let x = 1; x < 519; x++) { const k = (y * 520 + x) * 4 + 3; if (d[k] > 128) (d[k - 4] < 128 || d[k + 4] < 128 || d[k - 2080] < 128 || d[k + 2080] < 128 ? e : o).push([x, y]); }
  return () => { const edge = rr() < .5 && e.length, l = edge ? e : o; if (!l.length) return [orb([0, 2, 0], 1), GO, 1]; const [x, y] = l[Math.floor(rr() * l.length)]; return [[(x + rr() - 260) / scale, cy - (y + rr() - 150) / scale, nn() * z], edge ? GO : IV, edge ? 1.15 : .8]; };
};
let brace = null; const letters = () => type('لمبة', '600 200px Alx', 88, 1.9), code = () => { brace = brace || type('{ }', '600 210px ui-monospace, Menlo, Consolas, "DejaVu Sans Mono", monospace', 175, 3.0, .05); const v = brace(); v[1] = GO; v[2] = 1.1; return v; };
const BP = smooth([[.26, -.45], [.265, -.38], [.295, -.28], [.36, -.16], [.44, -.02], [.5, .13], [.525, .28], [.51, .42], [.46, .55], [.37, .66], [.25, .735], [.12, .772], [0, .78]], 5);
const bulb = () => { const sc = 1.9, y0 = 1.75, turn = (r, y) => { const g = rr() * 2 * PI; return [Math.cos(g) * r * sc, y0 + y * sc, Math.sin(g) * r * sc]; }; return pick([6, () => { const [r, y] = BP[Math.floor(rr() * (BP.length - 1))]; return [turn(r, y + rr() * .05), IV, .9, 6, null]; }], [2.6, () => [turn(.265 + .02 * Math.cos(rr() * 9), -.47 - Math.round(rr() * 4) * .062), GO, 1, 6]], [2.4, () => { const u = rr(), g = u * 7 * 2 * PI * .143, z = Math.abs((u * 7 % 1) * 2 - 1); return [[Math.cos(g) * (.08 + .09 * z) * sc, y0 + (-.05 + z * .48) * sc, Math.sin(g) * (.08 + .09 * z) * sc], GO, 1.9, 6]; }], [.5, () => [turn(.03, -.4 + rr() * .3), IV, 1, 6]]); };
const SH = {
  bulb, word: null,
  tools: () => pick([5, () => { const p = rect(3.3, 2.3), t = rr(); return [t < .7 ? [p[0] - .55, p[1] + 1.75, -.3] : [rr() * 3.3 - 2.2, 2.62, -.3], IV, 1.05]; }], [3, () => { const r = Math.floor(rr() * 5); return [[rr() * [2.6, 1.9, 2.3, 1.4, 2.1][r] - 2.0, 2.3 - r * .3, -.3], CO, .8]; }], [3.6, () => { const p = rect(1.18, 2.42); return [[p[0] + 1.75, p[1] + 1.23, .55], GO, 1.15]; }], [2.4, () => { const r = Math.floor(rr() * 4); return [[rr() * .86 + 1.32, 2.0 - r * .47 + rr() * .24, .55], r % 2 ? IV : GO, .85]; }], [1, () => [orb([1.75, .22, .55], .07), GO, 1.2]]),
  // عكاز: a toll gate stands between the patient and the doctor and keeps what passes
  ak1: () => pick([2.6, patient(-2.15, 1)], [2.6, doctor(2.15, -1)],
    [3.2, () => { const f = rr(), u = rr() - .5, v = rr() - .5, y = .95 + v * 1.7; return [f < .42 ? [u * 1.05, y, .42] : f < .6 ? [u * 1.05, y, -.42] : [f < .8 ? -.525 : .525, y, u * .84], IV, .9]; }], [1.3, () => { const p = rect(1.45, .26); return [[p[0], 1.93 + p[1] * rr(), (rr() - .5) * 1.1], EM, 1.2]; }], [.8, () => { const p = rect(.66, .5); return [[p[0], 1.38 + p[1], .44], GO, 1.05]; }],
    [2.2, () => { const s = rr() < .5 ? -1 : 1, u = rr(), k = Math.floor(u * 6); return [cap([s * (.55 + u * 1.05), .98, .3], [s * (.56 + u * 1.05), .98, .3], .055, .055), k % 2 ? IV : EM, 1.25]; }],
    [1.1, ray([-1.75, .95, .1], [0, 1.38, .45], GO, 1.6)], [.25, ray([.2, 1.38, .45], [1.8, 1.0, .1], GO, 1.3)]),
  // and then nobody does
  ak2: () => pick([3, patient(-1.25, 1, { h1: [.36, .6, .05] })], [3, doctor(1.25, -1, { h1: [.36, .6, .05] })], [.6, ray([-.7, .97, .05], [.7, 1.02, .05], GO, 1.7)], [.6, ray([.7, 1.02, -.05], [-.7, .97, -.05], IV, 1.4)], [1.3, () => { const u = rr(); return [[Math.cos(u * PI) * 1.5, 1.72 + Math.sin(u * PI) * .95, nn() * .03], GO, 1.35]; }], [.9, () => { const g = rr() * 2 * PI, r = .5 + rr() * 2.2; return [[Math.cos(g) * r, .02, Math.sin(g) * r * .6], GO, .8]; }]),
  // منارة: one child is missing and nobody notices
  mn1: () => pick(...kids.map((_, i) => i === 8 ? [1.5, () => [kid(8)(), EM, 1.3, 7]] : [1, () => [kid(i)(), IV, .95, 2, [i * 1.7, .035, 1.6]]])),
  // the lighthouse finds them
  mn2: () => pick([3.6, () => { const u = rr(), y = u * 2.35, r = .52 - u * .24; const g = rr() * 2 * PI, st = Math.floor(u * 6) % 2; return [[Math.cos(g) * r, y, Math.sin(g) * r - .6], st ? GO : IV, st ? 1.05 : .85]; }], [.7, () => [disc([0, 2.38, -.6], .3, .42, .05), IV, 1.1]], [.6, () => { const g = rr() * 2 * PI; return [[Math.cos(g) * .22, 2.4 + rr() * .4, Math.sin(g) * .22 - .6], IV, .9]; }], [.7, () => [orb([0, 2.6, -.6], .13), GO, 2.4]], [.5, () => { const u = rr(), g = rr() * 2 * PI; return [[Math.cos(g) * .3 * (1 - u), 2.82 + u * .3, Math.sin(g) * .3 * (1 - u) - .6], GO, 1]; }],
    [3.6, () => { const r = .15 + rr() * 3.3; return [[r, nn() * .11, nn()], GO, 1.25, 4, [0, 2.6, -.6]]; }], ...kids.slice(0, 6).map((_, i) => [.62, () => [kid(i, { h1: [.1, 1.0, .12] })(), i === 2 ? GO : IV, i === 2 ? 1.4 : .9, 2, [i * 1.1, .08, 3]]])),
  // البرمجة: a wall of coins between the student and the book
  br1: () => pick([2.2, () => [man(-2.15, 0, 1.5, 1, { h1: [.3, .56, .08] })(), IV, 1]], [6, () => { const i = Math.floor(rr() * 5), n = [15, 24, 19, 28, 17][i], k = Math.floor(rr() * n); return [disc([-.95 + i * .52 + .03 * rnd(k + i * 40), .05 + k * .088, .1 * Math.sin(i * 2)], rr() < .6 ? .19 : 0, .225, .012), i % 2 ? EM : GO, .95]; }], [2.4, () => { const p = book(.1)(); return [[p[0][0] * .55 + 2.2, p[0][1] * .8, p[0][2] - .3], CO, .7]; }]),
  // the wall falls, the pages fly to everyone
  br2: () => { const T = [-2.3, -1.4, 1.4, 2.3]; return pick([4.4, () => { const p = book(1)(); return [[p[0][0], p[0][1] + .62, p[0][2] - .3], p[1], p[2] * 1.1]; }], ...T.map((x, i) => [1, () => [man(x, .5, 1.12, x < 0 ? 1 : -1, { h1: [.12, .95, .14], h2: [.1, .93, -.15], head: .092, y: .8 })(), IV, .95, 2, [i * 1.6, .07, 3.4]]]), ...T.map(x => [.62, ray([x * .12, 1.75, -.2], [x, 1.25, .5], GO, 1.6)]), [1.3, code]); },
  // دينامو: posts that fall and are forgotten
  dy1: () => { const i = Math.floor(rr() * 13), u = rr(); let p; if (u < .45) p = rect(.86, 1.0); else if (u < .62) p = [rr() * .7 - .35, .02 + rr() * .34, 0]; else if (u < .72) p = [-.3 + nn() * .06, .4 + nn() * .06, 0]; else p = [rr() * [.7, .55, .62][i % 3] - .35, -.12 - Math.floor(rr() * 3) * .13, 0]; return [p, i % 4 === 0 ? CO : u < .45 ? IV : GO, .95, 3, [(rnd(i + 5) - .5) * 5, i / 13 + rnd(i) * .03, (rnd(i + 9) - .5) * 1.6]]; },
  // all in one heart
  dy2: () => pick([7, () => { const h = heart(); return [[h[0] * 1.02, h[1] * 1.02 + 2.05, h[2] * 1.02], rr() < .8 ? EM.map((c, i) => c * .7 + GO[i] * .3) : GO, 1.05, 5, [0, 2.0, 0]]; }], [1.1, () => { const g = Math.round(rr() * 22) / 22 * 2 * PI, a = [Math.cos(g), Math.sin(g)]; return [[a[0] * 1.2, 2.05 + a[1] * 1.15, 0], GO, 1.2, 1, [a[0] * 2.3, 2.0 + a[1] * 1.7, 0]]; }], ...[-2.3, -1.55, -.75, .75, 1.55, 2.3].map((x, i) => [.72, () => [man(x, .75, 1.0 + .1 * rnd(i), x < 0 ? 1 : -1, { h1: [.1, 1.02, .16], h2: [.08, 1.0, -.16], head: .092, y: .8 })(), IV, .95, 2, [i * 1.3, .12, 4]]])),
  halo: () => { const r = 1.7 + rr() * rr() * 1.6; return [[r, .1 + rr() * 3.3, rr() * 2 * PI], rr() < .6 ? GO : IV, .8 + rr() * .7, 9, [0, 0, 0]]; },
  dust: () => [[(rr() - .5) * 11, rr() * 6 - .6, (rr() - .5) * 5], rr() < .5 ? GO : IV, .55 + rr() * rr() * 1.6, 8],
  man: () => [man(0, 0, 1.7, -1, { step: .1, h1: [.2, .5, .1], h2: [-.12, .45, -.13] })(), rr() < .12 ? GO : IV, 1.35],
};
const cloud = {}, SB = gl.createBuffer(); { const s = new Float32Array(NP * 4).map(() => rr()); gl.bindBuffer(gl.ARRAY_BUFFER, SB); gl.bufferData(gl.ARRAY_BUFFER, s, gl.STATIC_DRAW); }
const grow = n => {
  if (cloud[n]) return cloud[n]; if (!SH[n]) return null; const f = SH[n], a = new Float32Array(NP * 11);
  for (let i = 0; i < NP; i++) { const [p, c, s = 1, m = 0, q] = f(), k = i * 11; a.set(p, k); a.set(q || [0, 0, 0], k + 3); a.set(c, k + 6); a[k + 9] = s; a[k + 10] = m; }
  const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, a, gl.STATIC_DRAW); return cloud[n] = b;
};
const pva = gl.createVertexArray();
const pts = prog(`layout(location=0)in vec3 P;layout(location=1)in vec3 Q;layout(location=2)in vec4 C;layout(location=3)in float m;layout(location=4)in vec3 P2;layout(location=5)in vec3 Q2;layout(location=6)in vec4 C2;layout(location=7)in float m2;layout(location=8)in vec4 R;
uniform mat4 v;uniform vec4 a,b;uniform vec2 yw,ap;uniform float k,t,px,fl,ref,asp,wild;uniform vec3 mo;out vec4 c;
vec3 rx(vec3 p,float g){float s=sin(g),o=cos(g);return vec3(p.x*o+p.z*s,p.y,p.z*o-p.x*s);}
vec4 ev(vec3 P,vec3 Q,float m){float i=6.2832;vec3 p=P;float l=1.;
 if(m<.5)p+=.010*sin(t*1.4+R.xyz*40.);
 else if(m<1.5){float u=fract(R.x+t*(.22+.12*R.y));p=mix(P,Q,u);p.y+=sin(u*3.1416)*(.30+.20*R.z);p+=(R.yzw-.5)*.10;l=smoothstep(0.,.12,u)*smoothstep(1.,.86,u)*1.6;}
 else if(m<2.5){p.y+=Q.y*abs(sin(t*Q.z+Q.x));p.x+=Q.y*.4*sin(t*Q.z*.5+Q.x);}
 else if(m<3.5){float u=fract(Q.y+t*.085),g=sin(t*.7+Q.y*30.)*.5;p=rx(P,sin(t*.55+Q.y*20.)*1.1);p=vec3(p.x*cos(g)-p.y*sin(g),p.x*sin(g)+p.y*cos(g),p.z);p+=vec3(Q.x+.35*sin(t*.6+Q.y*40.),4.3-u*4.6,Q.z);l=smoothstep(0.,.08,u)*smoothstep(1.,.62,u);}
 else if(m<4.5){float g=t*.95+P.z*(.13)+3.1416*step(.5,R.w);p=Q+vec3(cos(g)*P.x,-P.x*.10+P.y*P.x*.5,sin(g)*P.x*.8);l=1.1*smoothstep(3.6,.2,P.x);}
 else if(m<5.5){float g=fract(t*.62),h=exp(-pow((g-.12)*11.,2.))+.6*exp(-pow((g-.36)*11.,2.));p=Q+(P-Q)*(1.+.13*h);l=.8+.7*h;}
 else if(m<6.5){p=rx(P,t*.22);p+=.012*sin(t*2.+R.xyz*40.);}
 else if(m<7.5){float u=fract(R.x+t*.20),o=step(.35,R.y);p+=o*u*vec3((R.z-.5)*1.3,.4+1.5*R.w,(R.y-.6)*1.2);l=mix(.75+.25*sin(t*5.),1.-u,o);}
 else if(m<8.5){p+=.35*sin(t*.22*(.5+R.xyz)+R.yzx*i);l=.35+.65*pow(.5+.5*sin(t*(.5+R.x)+R.y*i),2.);}
 else{float g=P.z+t*(1.5/P.x);p=vec3(cos(g)*P.x,P.y+.12*sin(t+R.y*i),sin(g)*P.x*.75);l=mix(1.,.06,smoothstep(-.35,.25,sin(g)));}
 return vec4(p,l);}
void main(){float kk=clamp(k*1.55-R.w*.55,0.,1.),e=kk*kk*(3.-2.*kk),s=sin(3.1416*kk);
 vec4 A=ev(P,Q,m),B=ev(P2,Q2,m2);vec3 pa=a.xyz+rx(A.xyz,yw.x)*a.w,pb=b.xyz+rx(B.xyz,yw.y)*b.w,p=mix(pa,pb,e);
 vec3 o=mix(a.xyz+vec3(0.,1.6*a.w,0.),b.xyz+vec3(0.,1.6*b.w,0.),e),d=p-o;float g=s*wild*(1.2+2.4*R.x);d=rx(d,g)*(1.+s*wild*(.25+1.5*R.y*R.y));d.y+=s*wild*(R.z-.35)*1.5;
 p=o+d+s*wild*.35*sin(p.yzx*2.3+R.xyz*6.28+t);
 c=vec4(mix(C.rgb,C2.rgb,e),1.)*mix(A.w*ap.x,B.w*ap.y,e)*(.8+.4*R.y)*(1.+s*.5);float z=mix(C.w,C2.w,e);
 if(p.y<fl-.02)c*=0.;if(ref>.05)c*=ref*.30*exp(-(p.y-fl)*1.1);
 gl_Position=v*vec4(p,1.);vec2 n=gl_Position.xy/gl_Position.w*vec2(asp,1.)-mo.xy*vec2(asp,1.);float r=dot(n,n);if(ref<.05)gl_Position.xy+=normalize(n+1e-4)/vec2(asp,1.)*.040*exp(-r*22.)*mo.z*gl_Position.w;
 gl_PointSize=max(1.,z*px*(1.+s*.4)/gl_Position.w);}`,
  `in vec4 c;void main(){float d=length(gl_PointCoord-.5)*2.;float a=exp(-d*d*3.6)-.027;if(a<=0.)discard;o=vec4(c.rgb*a,0.);}`);
// where a scene stands on the page: [x, floor, z, scale]
let PA = null; // this frame's pair: {a, b, k, pa, pb, ya, yb, la, lb, wild}
const spark = () => {
  if (!PA) return; const A = grow(PA.a), B = grow(PA.b); if (!A || !B) return; const u = use(pts);
  gl.bindVertexArray(pva); [A, B].forEach((buf, j) => { gl.bindBuffer(gl.ARRAY_BUFFER, buf); [[0, 3, 0], [1, 3, 12], [2, 4, 24], [3, 1, 40]].forEach(([l, n, o]) => { gl.enableVertexAttribArray(l + j * 4); gl.vertexAttribPointer(l + j * 4, n, gl.FLOAT, false, 44, o); }); });
  gl.bindBuffer(gl.ARRAY_BUFFER, SB); gl.enableVertexAttribArray(8); gl.vertexAttribPointer(8, 4, gl.FLOAT, false, 0, 0);
  gl.uniform4fv(u.a, PA.pa); gl.uniform4fv(u.b, PA.pb); gl.uniform2f(u.yw, PA.ya, PA.yb); const dim = small ? .62 : 1; gl.uniform2f(u.ap, PA.la * dim, PA.lb * dim); gl.uniform1f(u.k, PA.k); gl.uniform1f(u.t, PA.t); gl.uniform1f(u.px, vh * dpr * (small ? .044 : .052)); gl.uniform1f(u.asp, vw / vh); gl.uniform1f(u.wild, PA.wild); gl.uniform3f(u.mo, ex, ey, seen ? Math.exp(-(PA.now - stir) / 700) : 0);
  gl.enable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.depthMask(false); gl.drawArrays(gl.POINTS, 0, NP); gl.depthMask(true); solid();
};

const B = { x: 0, y: 0, z: 0 }; let stepOn = -1, day0 = 0, lift = 0;
const beats = projects.map(p => ({ el: document.querySelectorAll(`#${p.id} .bt`), bar: document.querySelectorAll(`#${p.id} .way i`), o: [-1, -1, -1], w: [-1, -1, -1] }));
const SCN = { p1: ['ak1', 'ak2'], p2: ['mn1', 'mn2'], p3: ['br1', 'br2'], p4: ['dy1', 'dy2'] };
const spring = x => x <= 0 ? 0 : x >= 1 ? 1 : 1 - Math.exp(-5.5 * x) * Math.cos(7.5 * x);

const frame = now => {
  const dt = cl((now - last) / 1000, 0, .05), t = now / 1000, y = scrollY; last = now;
  ex += (mx - ex) * (1 - Math.exp(-dt * 5)); ey += (my - ey) * (1 - Math.exp(-dt * 5));
  open = cl(open + (wantOpen ? dt / 1.3 : -dt / .9));
  const hs = (y - S.top.t) / vh, burst = Math.max(ss(.08, .8, hs), 1 - (1 - open) ** 2);
  if (!drag) { spin += spinV; spinV *= Math.exp(-dt * 3.5); }
  FLy = wide ? -2.05 : lp(-.22, -2.05, ss(.8, .3, Math.abs(y - S.gal.k) / vh));
  if (!wide) { let w = 0, f = 0; for (const p of projects) { const s = S[p.id], v = ss(s.t - vh, s.t - vh * .45, y) * (1 - ss(s.t + s.h - vh * .55, s.t + s.h, y)); w += v; f += v * s.fl; } FLy = FLy * (1 - Math.min(1, w)) + f / Math.max(1, w); }
  const room = wide ? 9 : (H3 / 2 - FLy - .72) / 3.2;

  const q = wide ? W3 * .235 : 0, hx = wide ? -W3 * .15 : 0, cs = wide ? 1.42 : Math.min(1.02, W3 / 3.4), cy = FLy + 1.09 * cs, sc0 = wide ? Math.min(1.12, W3 / 11) : Math.min(W3 / 6.4, room);
  const hp = cl((y - S.how.t) / Math.max(1, S.how.h - vh)), hk = Math.min(3, Math.floor(hp * 4)), hf = ss(.5, 1, hp * 4 - hk), sg = wide ? Math.min(1, W3 / 12.6) : .52, sx = -q;
  const hgt = i => (.42 + i * .62) * sg, stp = i => [sx + (1.86 - i * 1.24) * sg, FLy + hgt(i)];
  const s0 = stp(hk), s1 = stp(Math.min(3, hk + 1)), kk = hk < 3 ? hf : 0;
  const st = Math.min(3, hk + (hf > .5 ? 1 : 0)); if (st !== stepOn) { stepOn = st; document.querySelectorAll('#how li').forEach((l, i) => l.classList.toggle('on', i === st)); }

  // the running order: each scene holds between two scroll positions and turns into the next in between
  const bulbAt = [hx, cy - 1.75 * .52 * cs, 0, .52 * cs], list = [[open > .5 ? 'word' : 'bulb', -1e9, S.top.t + vh * .06, open > .5 ? [wide ? -q * 1.05 : 0, FLy + (wide ? .35 : .55), 0, sc0 * (wide ? 1 : .95)] : bulbAt, 1, spin], ['tools', S.out.k - vh * .22, S.out.k + vh * .25, [-q, FLy + .05, 0, sc0], 1, 0]];
  for (const p of projects) {
    const R = S[p.id].h - vh, T = S[p.id].t, at = [p.side * q, FLy + .02, 0, sc0], [a, b] = SCN[p.id];
    list.push([a, T - vh * .1, T + R * .20, at, 1, 0], [b, T + R * .40, T + R * .62, at, 1, 0], ['halo', T + R * .84, T + R, [at[0], FLy, 0, sc0 * .95], .75, 0]);
    if (p.id === 'p2') list.push(['dust', S.gal.t - vh * .1, S.gal.t + S.gal.h - vh * .9, [0, FLy, -1.5, wide ? 1.3 : .8], .6, 0]);
  }
  const standY = lp(s0[1], s1[1], kk) + Math.sin(kk * PI) * .75 * sg;
  list.push(['man', S.how.t - vh * .1, S.how.t + S.how.h - vh * .95, [lp(s0[0], s1[0], kk), standY, 0, .84 * sg], wide ? .17 : .13, -kk * 2 * PI]);
  const ia = wide ? [-q, -2.0, 0, 1.25] : [0, H3 / 2 - 2.36 + Math.max(0, y - S.idea.t) / vh * H3, 0, .42];
  list.push(['bulb', wide ? S.idea.k - vh * .1 : S.idea.t - vh * .1, 1e9, ia, .5 + 1.5 * day0, 0]);
  let i = 0; while (i < list.length - 1 && y > list[i][2]) i++; // the scene we are in, or travelling to
  let a = list[Math.max(0, i - 1)], b = list[i], k = i ? cl((y - a[2]) / Math.max(1, b[1] - a[2])) : 1;
  if (!i) { a = ['bulb', 0, 0, bulbAt, 1, spin]; b = ['word', 0, 0, [wide ? -q * 1.05 : 0, FLy + (wide ? .35 : .55), 0, sc0 * (wide ? 1 : .95)], 1, 0]; k = open; }
  if (!SH[a[0]]) a = [ 'bulb', ...a.slice(1)]; if (!SH[b[0]]) b = ['bulb', ...b.slice(1)];
  day0 += (typed - day0) * (1 - Math.exp(-dt * 4)); const ide = i === list.length - 1 ? k : 0; let wild = 1;
  if (ide >= 1) { a = ['dust', 0, 0, [ia[0], FLy - .5, 0, wide ? .8 : .5], .8, 0]; k = .62 + .38 * day0; wild = .8; } // the lamp comes together out of what they type
  else if (ide > 0) { k = ide; }
  const sway = s => (s[0] === 'word' ? .5 : 1) * (Math.sin(t * .45) * .16 + ex * .32) + s[5];
  PA = { a: a[0], b: b[0], k, pa: a[3], pb: b[3], la: a[4], lb: b[4], ya: sway(a), yb: sway(b), t, wild, now };
  [1, 2].forEach(n => { const s = list[i + n]; if (s && y > list[Math.min(i, list.length - 1)][1] - vh && !cloud[s[0]] && SH[s[0]] && !lift) { lift = 1; setTimeout(() => { grow(s[0]); lift = 0; }, 30); } }); // build the coming scene between frames

  // the light in the room follows the scene
  const e = k * k * (3 - 2 * k), F = [0, 1, 2].map(n => lp(a[3][n], b[3][n], e)), fy = F[1] + 1.6 * lp(a[3][3], b[3][3], e); for (const [n, v] of [['x', F[0]], ['y', fy], ['z', F[2]]]) B[n] += (v - B[n]) * (1 - Math.exp(-dt * 7));
  if (hs < .05 && burst < .02) { B.x = hx; B.y = cy + .12 * cs; B.z = 0; }
  const li = (1 + .04 * Math.sin(t * 7) * (1 - burst)) * lp(1, .72, ss(.5, 1.4, hs)) * (1 + .9 * ss(0, 1, Math.sin(k * PI)) * (i ? 1 : open < 1 ? 1 : 0)), idea = ss(.6, 0, Math.max(0, (S.idea.t - y) / vh)), day = idea * day0;
  L = { p: [B.x, B.y, B.z + (burst > .5 ? 1.6 : 0)], i: li * (burst > .5 ? .8 : 1.2) }; keyL = .95;

  fades.forEach(f => { const e = S[f.id], o = 1 - ss(.36, .62, Math.max(0, f.id === 'how' ? Math.max(e.t - y, y - e.t - e.h + vh) / vh : Math.abs(y - e.k) / vh - (f.id === 'top' ? .12 : 0))); if (Math.abs(o - f.o) > .01 || (o !== f.o && (o === 0 || o === 1))) { f.o = o; f.el.style.opacity = o; } });
  projects.forEach((p, n) => { // three lines, one at a time, and the little road above them
    const R = S[p.id].h - vh, u = (y - S[p.id].t) / R, g = beats[n], pre = ss(-.16, -.02, u) * (1 - ss(1.04, 1.18, u)), v = [pre * (1 - ss(.24, .31, u)), pre * ss(.33, .41, u) * (1 - ss(.60, .67, u)), pre * ss(.70, .79, u)], mv = [ss(.24, .33, u) * -1, (1 - ss(.31, .42, u)) - ss(.60, .69, u), 1 - ss(.68, .8, u)], w = [ss(-.05, .3, u), ss(.3, .66, u), ss(.66, .82, u)];
    g.el.forEach((el, j) => { const o = Math.round(v[j] * 100) / 100; if (o !== g.o[j]) { g.o[j] = o; el.style.opacity = o; el.style.transform = `translateY(${(mv[j] * 46).toFixed(1)}px)`; el.style.visibility = o ? 'visible' : 'hidden'; } });
    g.bar.forEach((el, j) => { const o = Math.round(w[j] * 100) / 100; if (o !== g.w[j]) { g.w[j] = o; el.style.transform = `scaleX(${o})`; if (!j) el.closest('.way').style.opacity = pre; } }); if (g.pre !== pre && g.bar.length) { g.pre = pre; g.bar[0].closest('.way').style.opacity = pre; }
  });

  const cam = M(0, 0, -CZ, -ey * .03, ex * .05), vp = mul(PRJ, cam), mirror = new Float32Array([1, 0, 0, 0, 0, -1, 0, 0, 0, 0, 1, 0, 0, 2 * FLy, 0, 1]);
  const px = (x, yy, z) => { const d = CZ - z; return [(.5 + x * FL / d / 2 * vh / vw) * cv.width, (.5 + yy * FL / d / 2) * cv.height]; };
  gl.viewport(0, 0, cv.width, cv.height); gl.depthMask(true); gl.clear(gl.DEPTH_BUFFER_BIT); gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND);
  const rp = px(B.x, B.y, -1.5); VP = vp; cur = null; let u = use(bg);
  gl.uniform2fv(u.C, rp); gl.uniform1f(u.S, Math.min(vh, vw * 1.5) * dpr); gl.uniform1f(u.F, px(0, FLy, -4)[1]); gl.uniform1f(u.li, li * lp(.62, .36, burst)); gl.uniform1f(u.ray, 1 - ss(0, .35, burst)); gl.uniform1f(u.rot, spin + ex * .28 + t * .04); gl.uniform1f(u.day, day); go(quad);

  const scene = () => {
    solid(); gl.enable(gl.DEPTH_TEST);
    if (hs < 1.15 && burst < 1) {
      const shake = wantOpen && open < .16 ? Math.sin(t * 70) * .03 : 0, cr = M(hx + shake, cy, 0, 0, -.32 + ex * .22 + spin + Math.sin(t * .4) * .03, shake, cs), d = burst * 1.05;
      for (const s of slats) { const k = s.i, a = s.s * d * (1 - .25 * d) * .9; put(G.box, mul(cr, M(s.p[0] + s.d[0] * a, s.p[1] + s.d[1] * a + 1.9 * d - 2.4 * d * d, s.p[2] + s.d[2] * a + 3 * d * rnd(k + 9), s.r[0] + d * (rnd(k + 3) - .5) * 9, s.r[1] + d * (rnd(k + 5) - .5) * 8, s.r[2] + d * (rnd(k + 7) - .5) * 8, s.w, s.h, .07)), WOOD, .42, 0, 1, rnd(k + 20)); }
    }
    // the last beat of every story: the real thing spins up out of the light
    for (const p of projects) {
      const R = S[p.id].h - vh, un = (y - S[p.id].t) / R, out = (y - S[p.id].t - R) / vh, near = un > -.6 && out < 1.4; if (near) (p.phones || p.web).forEach(tex);
      const reel = ref ? 0 : film(p, un > .6 && out < .6); if (!ref) p.reel = reel; if (un < .62 || out > 1.15) continue;
      const e = Math.max(0, out), sc = wide ? Math.min(1.2, W3 / 8.4) : Math.min(.95, W3 / 4.2, p.phones ? room : room * 1.08), fl = Math.sin(t * .9) * .035, on = ss(.70, .82, un) * (1 - ss(.3, .85, e));
      if (p.phones) p.phones.forEach((n, i) => { const g = spring((un - .63 - i * .035) / .2), f = i ? 1.12 : .98, h = 1.525 * sc, m = M(p.side * q + (i ? -.82 : .82) * sc * g - e * W3 * 1.05 * f * p.side * -1, FLy + h + .1 + (i ? 0 : .16) * sc + fl * (i ? 1 : -1) - (1 - g) * 1.1, i ? -.55 : .25, 0, (i ? .3 : -.24) + ex * .16 + (1 - g) * (i ? -5.5 : 5.5) + e * 1.2, 0, Math.max(.001, sc * g)); put(G.phone, m, BODY, .26, .9); screen(m, 1.31, 2.922, .155, !i && p.reel || n, null, 0, on, now); });
      else { const g = spring((un - .63) / .2), w = (wide ? sc * 1.24 : sc * 1.2) * Math.max(.001, g), m = M(p.side * q + e * W3 * 1.05 * p.side, FLy + 1.21 * (wide ? sc * 1.24 : sc * 1.2) + .14 + fl - (1 - g) * 1.1, 0, 0, -p.side * .2 + ex * .16 + (1 - g) * 5.5 + e * 1.2, 0, w); put(G.web, m, BODY, .26, .9); screen(m, 2.88, 2.3, .06, p.web[0], p.web[1], p.web[1] ? ss(.8, .9, un) * (.92 + .08 * Math.sin(t * 5)) : 0, on, now); }
    }
    const hv = (y - S.how.t) / vh, hr = (y - S.how.t - S.how.h + vh) / vh; if (hv > -1.1 && hr < 1.1) { for (let i = 0; i < 4; i++) { const a = stp(i), h = hgt(i), g = spring((hv + .75 - i * .1) / .7) * (1 - ss(.15, .8, hr)); if (g > .01) put(G.plinth, M(a[0], FLy + h * g / 2, 0, 0, -.32 + ex * .06, 0, sg, h * g, sg), STONE, .2); } }
    spark();
  };
  ref = wide ? 1 : .32; VP = mul(vp, mirror); cur = null; scene(); gl.clear(gl.DEPTH_BUFFER_BIT);
  ref = 0; VP = vp; cur = null; scene();
};

/* ---------- loop: adapts resolution to the device, rests when nothing happens ---------- */
const full = dpr, born = performance.now(); let gaps = [], prev = 0, tick = 0, raised = 0;
const loop = now => {
  requestAnimationFrame(loop); if (document.hidden) { prev = 0; last = now; return; }
  if (now - busy > 20000 && ++tick % 2) { prev = 0; return; } // idle: half the frames
  frame(now);
  if (prev && now - born > 2000) gaps.push(now - prev); prev = now;
  if (gaps.length === 60) { // judge by the typical frame, so one slow moment never blurs the page
    const m = gaps.sort((p, q) => p - q)[30]; gaps = [];
    if (m > 24 && dpr > .75) { dpr = Math.max(.75, dpr * .84); measure(); } else if (m < 17.5 && dpr < full && raised < 2) { raised++; dpr = Math.min(full, dpr / .84); measure(); }
  }
};
try { measure(); last = performance.now(); frame(last); root.classList.add('live'); requestAnimationFrame(loop); } catch (e) { root.classList.add('flat'); console.error(e); }
cv.addEventListener('webglcontextlost', e => { e.preventDefault(); root.classList.remove('live'); root.classList.add('flat'); });
window.__lamba = { frame, info: () => ({ dpr, open }) };
})();
