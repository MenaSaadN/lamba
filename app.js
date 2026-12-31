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
const Y = [1, .55, .02], W = [.9, .9, .92], K = [.02, .02, .05], R = [.75, .06, .03], T = [.8, .5, .25], O = [.62, .24, .06], CR = [.92, .84, .7];
const G = {
  box: box(),
  glass: lathe(smooth([[.26, -.45], [.265, -.38], [.295, -.28], [.36, -.16], [.44, -.02], [.5, .13], [.525, .28], [.51, .42], [.46, .55], [.37, .66], [.25, .735], [.12, .772], [0, .78]], 4), 48),
  screw: lathe([[0, -.83, K], [.09, -.82, K], [.15, -.76, K], [.17, -.73, K], ...Array.from({ length: 25 }, (_, i) => [.255 + .036 * Math.cos(i / 24 * 6 * PI), -.72 + i * .0115]), [.27, -.435]], 40),
  eye: lathe(ball(1, 14), 20),
  phone: slab(1.44, 3.05, .21, .12), web: slab(2.98, 2.42, .1, .12), stair: slab(1.2, 1, .14, 1.5, .06), plusA: slab(1, .34, .1, .34, .06), plusB: slab(.34, 1, .1, .34, .06),
  balloon: lathe([[.03, -1.28], [.12, -1.24], [.02, -1.14], ...smooth([[.05, -1.1], [.42, -.72], [.78, -.12], [.84, .32], [.62, .76], [.3, .96], [0, 1.02]], 4)], 28),
  pencil: lathe([[0, 1.5, R], [.15, 1.5, R], [.16, 1.28, R], [.16, 1.28, W], [.16, 1.12, W], [.16, 1.12, Y], [.16, -1, Y], [.16, -1, T], [.055, -1.38, T], [.055, -1.38, K], [0, -1.54, K]].reverse(), 6),
  tower: lathe([[0, -1.6, CR], [.62, -1.6, CR], [.55, -1, CR], [.55, -1, O], [.49, -.45, O], [.49, -.45, CR], [.43, .1, CR], [.43, .1, O], [.38, .6, O], [.5, .62, O], [.5, .72, O], [.24, .74, [3, 2, .7]], [.24, 1.15, [3, 2, .7]], [.36, 1.17, O], [.2, 1.42, O], [0, 1.55, O]], 32),
};

/* ---------- shaders ---------- */
const prog = (vs, fs) => {
  const p = gl.createProgram();
  [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, 'precision highp float;out vec4 o;' + fs]].forEach(([t, s]) => { const h = gl.createShader(t); gl.shaderSource(h, '#version 300 es\n' + s); gl.compileShader(h); gl.attachShader(p, h); });
  gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p));
  const u = {}; for (let i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < n; i++) { const a = gl.getActiveUniform(p, i).name; u[a] = gl.getUniformLocation(p, a); }
  return { p, u };
};
const TONE = `vec3 tone(vec3 c){float p=max(c.r,max(c.g,c.b));if(p>.76){float n=1.-.0576/(p-.52);c*=n/p;c=mix(c,vec3(n),1.-1./(.15*(p-n)+1.));}return pow(max(c,0.),vec3(.4545));}`;
const VS = `layout(location=0)in vec3 P;layout(location=1)in vec3 N;layout(location=2)in vec3 C;uniform mat4 m,v;out vec3 w,n,c,q;void main(){vec4 a=m*vec4(P,1.);w=a.xyz;mat3 k=mat3(m);n=mat3(cross(k[1],k[2]),cross(k[2],k[0]),cross(k[0],k[1]))*N;c=C;q=P*vec3(length(k[0]),length(k[1]),length(k[2]));gl_Position=v*a;}`;
const std = prog(VS, TONE + `in vec3 w,n,c,q;uniform vec3 col,eye,lo,hi,lp;uniform float rough,metal,glow,key,li,kind,seed;
vec3 env(vec3 d,float r){vec3 e=mix(lo,hi,smoothstep(-.7,.9,d.y));float s=mix(.015,.5,r);
 e+=key*vec3(1.,.97,.92)*smoothstep(.972-s,.984+s*.2,dot(d,normalize(vec3(-.5,.62,.6))))*mix(4.4,.6,r);
 e+=key*vec3(.75,.86,1.)*smoothstep(.16+s,.1,abs(d.x-.74))*smoothstep(-.55,-.1,d.y)*smoothstep(.85,.5,d.y)*mix(1.2,.15,r);return e;}
void main(){vec3 N=normalize(n),V=normalize(eye-w);if(dot(N,V)<0.)N=-N;float nv=max(dot(N,V),0.);vec3 b=col*c;
 if(kind>.5&&kind<1.5){float g=sin(q.y*70.+sin(q.x*2.3+seed*7.)*3.+seed*20.)*.5+.5,h=sin(q.y*23.+sin(q.x*1.1+seed*3.)*4.+seed*40.)*.5+.5;b*=mix(.62,1.12,g*.45+h*.55)*(.82+.36*fract(seed*3.7));}
 vec3 d=b*mix(lo,hi,N.y*.5+.5)*.85+b*key*max(dot(N,normalize(vec3(-.45,.65,.62))),0.)*vec3(1.,.97,.93)*1.15;
 vec3 l=lp-w;float r2=dot(l,l);d+=b*li*vec3(1.,.55,.16)*max(dot(N,l)/sqrt(r2),0.)/(.35+r2);
 vec3 F=mix(vec3(.04),b,metal);F+=(max(vec3(1.-rough),F)-F)*pow(1.-nv,5.);
 vec3 a=d*(1.-metal)+env(reflect(-V,N),rough)*F;
 if(kind>1.5)a+=glow*mix(vec3(1.,.27,.0),vec3(1.,.56,.03),nv)*(.55+.45*nv);
 a+=max(c-1.,0.)*b*.8;o=vec4(tone(a),1.);}`);
const scr = prog(`layout(location=0)in vec3 P;uniform mat4 m,v;out vec2 u;void main(){u=P.xy*.5+.5;gl_Position=v*m*vec4(P,1.);}`,
  `in vec2 u;uniform sampler2D a,b;uniform vec2 s;uniform float r,k,on,sh;void main(){vec2 d=abs((u-.5)*s)-s*.5+r;float e=length(max(d,0.))-r;float w=fwidth(e);float al=1.-smoothstep(-w,w,e);if(al<.01)discard;vec2 t=vec2(u.x,1.-u.y);vec3 c=mix(texture(a,t).rgb,texture(b,t).rgb,k);c=mix(vec3(.05,.08,.2),c,on);c+=.10*smoothstep(.0,.25,.5-abs(u.x*.8+u.y*.5-sh))*smoothstep(.2,.5,.5-abs(u.x*.8+u.y*.5-sh));o=vec4(c,al);}`);
const bg = prog(`layout(location=0)in vec3 P;void main(){gl_Position=vec4(P.xy,.9999,1.);}`,
  `uniform vec3 A,B;uniform vec2 C;uniform float S,pu,li;void main(){float d=distance(gl_FragCoord.xy,C)/S/(1.+pu),k=0.,w=1.5/S;for(int i=0;i<4;i++){float r=.36+float(i)*.27;k+=(1.-smoothstep(r-w,r+w,d))*.25;}vec3 c=mix(A,B,k);c+=vec3(1.,.55,.16)*li*exp(-d*3.2);o=vec4(c,1.);}`);
const glow = prog(`layout(location=0)in vec3 P;uniform mat4 v;uniform vec4 c;out vec2 u;void main(){u=P.xy;gl_Position=v*vec4(c.xyz+P*c.w,1.);}`,
  `in vec2 u;uniform float a;void main(){float d=max(0.,1.-length(u));o=vec4(vec3(1.,.66,.2)*a*(d*d*.8+pow(d,6.)*.5),0.);}`);
const word = prog(`layout(location=0)in vec3 P;uniform mat4 m,v;out vec2 u;out vec3 w;void main(){u=vec2(P.x*.5+.5,.5-P.y*.5);vec4 a=m*vec4(P,1.);w=a.xyz;gl_Position=v*a;}`,
  `in vec2 u;in vec3 w;uniform sampler2D a;uniform vec3 lp,dark;uniform float li,al;void main(){float t=texture(a,u).r*al;if(t<.01)discard;float d=distance(w.xy,lp.xy);vec3 c=dark+vec3(1.,.74,.3)*li*exp(-d*.62);o=vec4(min(c,1.),t);}`);

/* ---------- textures, fetched only when their section is near ---------- */
const TX = {}, blank = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, blank); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([20, 28, 70, 255]));
const upload = src => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, src); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); if (aniso) gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, 8); return t; };
const aniso = gl.getExtension('EXT_texture_filter_anisotropic');
const tex = n => { if (!TX[n]) { TX[n] = { t: blank, at: 0 }; const i = new Image(); i.src = n; i.decode().then(() => { TX[n].t = upload(i); TX[n].at = performance.now(); }).catch(() => {}); } return TX[n]; };
let wordTex = null;
document.fonts.load('400px Lal', 'لمبة').then(() => { const c = document.createElement('canvas'); c.width = 1536; c.height = 900; const g = c.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, 1536, 900); g.fillStyle = '#fff'; g.font = '760px Lal'; g.textAlign = 'center'; g.direction = 'rtl'; const b = g.measureText('لمبة'); g.fillText('لمبة', 768, 450 + (b.actualBoundingBoxAscent - b.actualBoundingBoxDescent) / 2); wordTex = upload(c); });

/* ---------- the box ---------- */
const slats = [], Cq = 2.1, hh = Cq / 2, slat = (w, h, x, y, z, rx = 0, ry = 0, rz = 0) => { const p = [x, y - hh, z], l = Math.hypot(p[0], p[1] + .2, p[2]) || 1, i = slats.length; slats.push({ w, h, p, r: [rx, ry, rz], d: [p[0] / l, (p[1] + .2) / l, p[2] / l], s: 6 + 4 * rnd(i), i }); };
for (let i = 0; i < 4; i++) { const y = .27 + i * .52; slat(Cq, .36, 0, y, -hh); slat(Cq, .36, -hh, y, 0, 0, PI / 2); slat(Cq, .36, hh, y, 0, 0, PI / 2); }
slat(Cq + .1, .26, 0, .15, hh + .03); slat(Cq + .1, .26, 0, Cq - .12, hh + .03);
[-.95, -.4, .4, .95].forEach(x => slat(Cq, .13, x, hh, hh - .04, 0, 0, PI / 2));
for (let i = 0; i < 4; i++) { slat(Cq + .08, .42, 0, Cq + .02, -.78 + i * .52, PI / 2); if (i < 4) slat(Cq, .42, 0, .02, -.78 + i * .52, PI / 2); }

/* ---------- worlds ---------- */
const world = (a, b) => [lin(a), lin(b), a, b];
const NIGHT = world('#060920', '#151b52'), BLUE = world('#1b3cdb', '#4f7bff');
const srgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
const projects = [
  { id: 'p1', w: world('#083f49', '#1c7f7e'), side: -1, phones: ['s-ak1.webp', 's-ak3.webp'], props: ['plus', ['#e9fff8', '#6fe0c4', '#ff6a4d']] },
  { id: 'p2', w: world('#081f1e', '#1c4d47'), side: 1, phones: ['s-m0.webp', 's-m23.webp'], props: ['tower', ['#ffffff']] },
  { id: 'p3', w: world('#432513', '#87512d'), side: -1, web: ['s-bar.webp'], props: ['pencil', ['#ffffff', '#ff9f8a', '#8fd0ff']] },
  { id: 'p4', w: world('#82101a', '#c92a2c'), side: 1, web: ['s-dy0.webp', 's-dy1.webp'], props: ['balloon', ['#ffc928', '#ffffff', '#2f3cff', '#ff6a5a']] },
];
const PP = [[-.44, .36, -1.5, .5], [.46, .42, -2.5, .62], [-.5, -.34, .8, .42], [.5, -.3, -.6, .5], [.04, .47, -3, .4], [-.1, -.48, 1, .34], [.2, -.46, -2.5, .46]];

/* ---------- layout ---------- */
let vw, vh, wide, W3, H3 = 6.43, keys = [], S = {}, dpr = Math.min(devicePixelRatio || 1, 1.75);
const CZ = 12, FL = 1 / Math.tan(PI / 12), PRJ = new Float32Array(16);
const measure = () => {
  vw = innerWidth; vh = cv.clientHeight || innerHeight; wide = vw / vh > 1; cv.width = Math.round(vw * dpr); cv.height = Math.round(vh * dpr); W3 = H3 * vw / vh;
  PRJ.fill(0); PRJ[0] = FL * vh / vw; PRJ[5] = FL; PRJ[10] = -(40 + 1) / 39; PRJ[11] = -1; PRJ[14] = -80 / 39;
  for (const i of ['top', 'out', 'p1', 'p2', 'p3', 'p4', 'how', 'idea']) { const e = $(i), r = e.getBoundingClientRect(); S[i] = { t: r.top + scrollY, h: r.height }; S[i].k = S[i].t + (r.height - vh) / 2; }
};
addEventListener('resize', measure); new ResizeObserver(measure).observe(document.body);

const fades = [['top', '#top .pin'], ['out', '#out .pin'], ...projects.map(p => [p.id, `#${p.id} .pin`]), ['how', '#how .pin']].map(([id, q]) => ({ id, el: document.querySelector(q), o: 1 }));

/* ---------- input ---------- */
let mx = 0, my = 0, ex = 0, ey = 0, drag = 0, spin = 0, spinV = 0, open = 0, wantOpen = false, seen = false, last = performance.now(), busy = last;
addEventListener('pointermove', e => { mx = e.clientX / vw * 2 - 1; my = 1 - e.clientY / vh * 2; seen = e.pointerType === 'mouse'; busy = performance.now(); if (drag) { spinV = (e.clientX - drag) * .012; spin += spinV; moved += Math.abs(e.clientX - drag); drag = e.clientX; } }, { passive: true });
let moved = 0;
$('top').addEventListener('pointerdown', e => { if (e.target.closest('a,button')) return; drag = e.clientX || 1; moved = 0; });
addEventListener('pointerup', () => { drag = 0; }); addEventListener('pointercancel', () => { drag = 0; });
const toggle = () => { wantOpen = !wantOpen; $('open').textContent = wantOpen ? 'رجّعها الصندوق' : 'افتح الصندوق'; };
$('open').addEventListener('click', toggle); $('top').addEventListener('click', e => { if (!e.target.closest('a,button') && moved < 6) toggle(); });
addEventListener('scroll', () => busy = performance.now(), { passive: true });
let typed = 0; const ty = () => { typed = cl($('d').value.trim().length / 45); busy = performance.now(); }; $('d').addEventListener('input', ty); ty();

/* ---------- drawing ---------- */
let VP, cur, L = { p: [0, 0, 0], i: 0 }, env = {};
const use = p => { if (cur !== p) { cur = p; gl.useProgram(p.p); if (p.u.v) gl.uniformMatrix4fv(p.u.v, false, VP); if (p === std) { gl.uniform3f(std.u.eye, 0, 0, CZ); gl.uniform3fv(std.u.lo, env.lo); gl.uniform3fv(std.u.hi, env.hi); gl.uniform3fv(std.u.lp, L.p); gl.uniform1f(std.u.li, L.i); gl.uniform1f(std.u.key, env.key); } } return p.u; };
const go = g => { gl.bindVertexArray(g.v); gl.drawElements(gl.TRIANGLES, g.n, gl.UNSIGNED_SHORT, 0); };
const put = (g, m, col, rough = .4, metal = 0, kind = 0, seed = 0, gw = 0) => { const u = use(std); gl.uniformMatrix4fv(u.m, false, m); gl.uniform3fv(u.col, col); gl.uniform1f(u.rough, rough); gl.uniform1f(u.metal, metal); gl.uniform1f(u.kind, kind); gl.uniform1f(u.seed, seed); gl.uniform1f(u.glow, gw); gl.vertexAttrib3f(2, 1, 1, 1); go(g); };
const WOOD = lin('#b87a42'), BODY = lin('#141c48'), GLASS = lin('#ffc814'), MET = lin('#c9d0e0'), EYE = lin('#0c1020'), WHITE = [1, 1, 1], STAIR = lin('#ffc928'), PALE = lin('#e8edff');
const screen = (m, w, h, r, a, b, k, now) => { const A = tex(a), B = b ? tex(b) : A, u = use(scr); gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.uniformMatrix4fv(u.m, false, mul(m, M(0, 0, .064, 0, 0, 0, w / 2, h / 2, 1))); gl.uniform2f(u.s, w, h); gl.uniform1f(u.r, r); gl.uniform1i(u.a, 0); gl.uniform1i(u.b, 1); gl.uniform1f(u.k, B.at ? k : 0); gl.uniform1f(u.on, A.at ? cl((now - A.at) / 350) : 0); gl.uniform1f(u.sh, .7 + ex * .5); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, B.t); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, A.t); go(quad); gl.disable(gl.BLEND); };

const B = { x: 0, y: 0, z: 0, s: 1, vy: 0, ry: 0, rz: 0 }, colA = [...srgb('#060920')], colB = [...srgb('#151b52')], ring = [0, 0]; let first = true, stepOn = -1;
const pose = (x, y, z, s, ry = 0) => ({ x, y, z, s, ry });
const mix = (a, b, k) => ({ x: lp(a.x, b.x, k), y: lp(a.y, b.y, k) + Math.sin(k * PI) * .5, z: lp(a.z, b.z, k), s: lp(a.s, b.s, k), ry: lp(a.ry, b.ry, k) });

const frame = now => {
  const dt = Math.min(.05, (now - last) / 1000), t = now / 1000, y = scrollY; last = now;
  ex += (mx - ex) * (1 - Math.exp(-dt * 6)); ey += (my - ey) * (1 - Math.exp(-dt * 6));
  open = cl(open + (wantOpen ? dt / .9 : -dt / .5));
  const hs = (y - S.top.t) / vh, burst = Math.max(ss(.08, .85, hs), open >= 1 ? 1 : 1 - (1 - open) ** 2);
  if (!drag) { spin += spinV; spinV *= Math.exp(-dt * 4); }

  // where the bulb wants to be for every section
  const q = wide ? W3 * .25 : 0, dy = wide ? 0 : 1.25, cs = wide ? 1.3 : Math.min(1.1, W3 / 3.55), cy = wide ? .62 : 1.02;
  const P = [[S.top.k, pose(0, cy + hs * H3 * .55 - .12 * cs, .05, cs * .92)], [S.out.k, pose(-q, dy, 2.2, wide ? 1.75 : 1.15, 0)]];
  projects.forEach(p => { const e = S[p.id]; const x = p.side * (wide ? W3 * .25 : 0) - p.side * (wide ? 1.75 : W3 * .27); P.push([e.k, pose(x, wide ? -1.75 : -.02, 2.3, wide ? .58 : .36, p.side * -.25)]); });
  // stairs
  const hp = cl((y - S.how.t) / Math.max(1, S.how.h - vh)), hk = Math.min(3, Math.floor(hp * 4)), hf = ss(.62, 1, hp * 4 - hk), sg = wide ? Math.min(1, W3 / 12.6) : .5, sx = -q * .92, sy = wide ? -1.9 : .72, stp = i => [sx + (1.95 - i * 1.3) * sg, sy + (i * .72 - .1) * sg];
  const s0 = stp(hk), s1 = stp(Math.min(3, hk + 1)), kk = hk < 3 ? hf : 0, bs = .72 * sg, stand = pose(lp(s0[0], s1[0], kk), lp(s0[1], s1[1], kk) + .5 * sg + .83 * bs + Math.sin(kk * PI) * .9 * sg, .1, bs, .15 + kk * 2 * PI);
  P.push([S.how.t + 1, stand], [S.how.t + S.how.h - vh, stand], [wide ? S.idea.k : S.idea.t, pose(wide ? -q : 0, wide ? .1 : H3 / 2 - 1.42 + Math.max(0, y - S.idea.t) / vh * H3, .6, wide ? 1.95 : .72, 0)]);
  const st = Math.min(3, hk + (hf > .5 ? 1 : 0)); if (st !== stepOn) { stepOn = st; document.querySelectorAll('#how li').forEach((l, i) => l.classList.toggle('on', i === st)); }
  let T = P[0][1]; for (let i = 0; i < P.length - 1; i++) if (y >= P[i][0]) T = y >= P[i + 1][0] ? P[i + 1][1] : mix(P[i][1], P[i + 1][1], ss(.22, .8, (y - P[i][0]) / (P[i + 1][0] - P[i][0])));
  if (y < S.out.k && burst > 0) { // popped out by a tap: jump towards the visitor
    const j = open * (1 - ss(.05, .6, hs)), o = back(cl(open)); T = { ...T, y: T.y + j * .35, z: T.z + j * 2.6 * o, s: T.s * (1 + .12 * j), ry: T.ry + j * 2 * PI * ss(0, 1, open) };
  }
  const rate = first || burst < .04 ? 1 : 1 - Math.exp(-dt * 11), oy = B.y; for (const k of ['x', 'y', 'z', 's', 'ry']) B[k] += (T[k] - B[k]) * rate;
  const vy = dt ? (B.y - oy) / dt : 0; B.vy += (vy - B.vy) * .2; B.rz += (cl((T.x - B.x) * .5, -.5, .5) - B.rz) * .15;

  fades.forEach(f => { const e = S[f.id], o = 1 - ss(.36, .62, Math.max(0, f.id === 'how' ? Math.max(e.t - y, y - e.t - e.h + vh) / vh : Math.abs(y - e.k) / vh - (f.id === 'top' ? .12 : 0))); if (Math.abs(o - f.o) > .01 || (o !== f.o && (o === 0 || o === 1))) { f.o = o; f.el.style.opacity = o; } });

  // world colour
  const wk = [[S.top.k, NIGHT], [S.out.k, BLUE], ...projects.map(p => [S[p.id].k, p.w]), [S.how.t, BLUE], [S.how.t + S.how.h - vh, BLUE], [S.idea.k, NIGHT]];
  let wa = wk[0][1], wb = wa, wt = 0; for (let i = 0; i < wk.length - 1; i++) if (y >= wk[i][0]) { wa = wk[i][1]; wb = wk[i + 1][1]; wt = y >= wk[i + 1][0] ? 1 : ss(.32, .68, (y - wk[i][0]) / (wk[i + 1][0] - wk[i][0])); }
  const ideaK = ss(.6, 0, Math.max(0, (S.idea.t - y) / vh)), lit = ideaK * typed, tap = y < S.out.k ? open * (1 - hs) : 0;
  const lift = Math.max(lit, cl(tap)); const cA = [0, 1, 2].map(i => lp(lp(srgb(wa[2])[i], srgb(wb[2])[i], wt), srgb(BLUE[2])[i], lift)), cB = [0, 1, 2].map(i => lp(lp(srgb(wa[3])[i], srgb(wb[3])[i], wt), srgb(BLUE[3])[i], lift));
  const lum = cl((cB[0] + cB[1] + cB[2]) * .9 - .25), lA = cA.map(c => c ** 2.2), lB = cB.map(c => c ** 2.2);
  env = { lo: lA.map(c => c * .7 + .012), hi: lB.map(c => c * .9 + .05 + .16 * lum), key: lp(.52, 1, lum) };

  // camera, with a little parallax
  const cam = M(0, 0, -CZ, -ey * .045, ex * .06), view = cam; VP = mul(PRJ, view); cur = null;
  const flick = 1 - .22 * (rnd(Math.floor(t * 14)) > .9 ? 1 : 0) * (1 - burst), breathe = 1 + .04 * Math.sin(t * 2.2);
  const shake = burst < .05 && Math.sin(t * 1.9) > .93 ? Math.sin(t * 55) * .035 : 0;
  const bob = Math.sin(t * 1.7) * .05 * (burst > .05 ? 1 : .3), bx = B.x + shake, by = B.y + bob, bz = B.z;
  L = { p: [bx, by + .2 * B.s, bz + .15], i: lp(3.1, 1.4, ss(0, .5, burst)) * flick * (1 - .75 * lum) + lit * 1.5 };

  gl.viewport(0, 0, cv.width, cv.height); gl.clear(gl.DEPTH_BUFFER_BIT); gl.disable(gl.DEPTH_TEST);
  const px = (x, yy, z) => { const d = CZ - z; return [(.5 + x * FL / d / 2 * vh / vw) * cv.width, (.5 + yy * FL / d / 2) * cv.height]; };
  // rings sit behind whatever the section is about
  let rx = bx, ry = by, rz = bz; projects.forEach(p => { const a = cl(1 - Math.abs(y - S[p.id].k) / vh * 1.6); if (a > 0) { rx = lp(rx, p.side * q, a); ry = lp(ry, wide ? 0 : 1.2, a); rz = lp(rz, 0, a); } });
  const rp = px(rx, ry, rz); if (first) ring.splice(0, 2, ...rp); ring[0] += (rp[0] - ring[0]) * (first ? 1 : .12); ring[1] += (rp[1] - ring[1]) * (first ? 1 : .2);
  let u = use(bg); gl.uniform3fv(u.A, cA); gl.uniform3fv(u.B, cB); gl.uniform2fv(u.C, ring); gl.uniform1f(u.S, Math.min(vh * 1.0, vw * 1.25) * dpr); gl.uniform1f(u.pu, .02 * Math.sin(t * 1.4)); gl.uniform1f(u.li, .3 * (1 - lum) * flick); go(quad);

  // giant word behind the box
  if (wordTex && hs < 1.1) { u = use(word); gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); const ww = wide ? Math.min(W3 * .62, 6.1) : W3 * .69; gl.uniformMatrix4fv(u.m, false, M(0, cy + (wide ? .15 : .45) + hs * H3 * .8, -2.5, 0, 0, 0, ww, ww * 900 / 1536, 1)); gl.uniform3fv(u.lp, [bx, by, 0]); gl.uniform3f(u.dark, lp(.13, .32, lift), lp(.17, .49, lift), lp(.42, 1, lift)); gl.uniform1f(u.li, 1.15 * flick * breathe); gl.uniform1f(u.al, 1 - ss(.35, .95, hs)); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, wordTex); go(quad); gl.disable(gl.BLEND); }
  gl.enable(gl.DEPTH_TEST);

  // box
  if (hs < 1.15 && burst < 1) {
    const cr = mul(M(shake * 1.4, cy + hs * H3 * .55, 0, .06 - ey * .12, -.3 + ex * .28 + spin + Math.sin(t * .5) * .05, shake * .6, cs), M(0, 0, 0)), d = burst * 1.05;
    for (const s of slats) { const k = s.i; const m = mul(cr, M(s.p[0] + s.d[0] * s.s * d * (1 - .25 * d), s.p[1] + s.d[1] * s.s * d * (1 - .25 * d) + 1.6 * d - 3 * d * d, s.p[2] + s.d[2] * s.s * d * (1 - .25 * d) + 3 * d * rnd(k + 9), s.r[0] + d * (rnd(k + 3) - .5) * 15, s.r[1] + d * (rnd(k + 5) - .5) * 13, s.r[2] + d * (rnd(k + 7) - .5) * 13, s.w, s.h, .07)); put(G.box, m, WOOD, .7, 0, 1, rnd(k + 20)); }
  }

  // projects
  for (const p of projects) {
    const raw = (y - S[p.id].k) / vh, a = Math.abs(raw); if (a < 2.2) (p.phones || p.web).forEach(tex); if (a > 1.25) continue;
    const e = Math.sign(raw) * Math.max(0, a - .14) / .86, cx = p.side * q, cyy = wide ? 0 : 1.2, sc = wide ? Math.min(1.24, W3 / 8.2) : Math.min(.95, W3 / 4.1);
    if (p.phones) p.phones.forEach((n, i) => { const f = i ? 1.3 : 1.05, m = M(cx + (i ? -.8 : .8) * sc * 1.02, cyy + (i ? -.16 : .12) * sc + e * H3 * f + Math.sin(t * 1.1 + i * 2) * .04, i ? -.35 : .15, -ey * .1 + e * .3, (i ? .26 : -.26) + ex * .22 - e * 1.5, (i ? .03 : -.03) + e * .15, sc); put(G.phone, m, BODY, .28); screen(m, 1.31, 2.922, .155, n, null, 0, now); });
    else { const w = wide ? sc * 1.22 : sc * 1.2, m = M(cx, cyy + e * H3 * 1.1 + Math.sin(t * 1.1) * .04, 0, -ey * .1 + e * .35, -p.side * .22 + ex * .22 - e * 1.4, e * .1, w); put(G.web, m, BODY, .3); screen(m, 2.88, 2.3, .06, p.web[0], p.web[1], p.web[1] ? ss(.32, .1, a) * (.86 + .14 * Math.sin(t * 7)) : 0, now); }
    PP.forEach(([x, yy, z, s], i) => { const [kind, cols] = p.props, col = lin(cols[i % cols.length]), d = (CZ - z) / CZ, f = 1.2 + i * .13, ps = s * (wide ? 1 : .62); if ((kind === 'tower' && i > 2) || (!wide && yy < 0)) return;
      const X = x * W3 * d, Yy = (yy * H3 + (wide ? 0 : i % 2 ? .3 : 0)) * d + raw * H3 * f + Math.sin(t * .9 + i * 1.7) * .12, r1 = t * .25 + i * 1.3 + raw * 2;
      if (kind === 'plus') { const m = M(X, Yy, z, .3 + r1 * .4, r1, .3, ps); put(G.plusA, m, col, .32); put(G.plusB, m, col, .32); }
      else if (kind === 'pencil') put(G.pencil, M(X, Yy, z, .3, r1 * .6, .7 + i * .9 + raw, ps * 1.05), col, .4);
      else if (kind === 'balloon') put(G.balloon, M(X, Yy + ps * .4, z, .12 * Math.sin(t + i), r1 * .3, .16 * Math.sin(t * .8 + i), ps), col, .14);
      else put(G.tower, M(X, Yy - (i ? 0 : 1), z - 1, 0, r1 * .5, (i - 1) * .1, ps * (i ? .8 : 1.5)), WHITE, .5); });
  }

  // stairs
  const hv = (y - S.how.t) / vh, hr = (y - S.how.t - S.how.h + vh) / vh; if (hv > -1.1 && hr < 1.1) { const off = hv < 0 ? hv * H3 * 1.05 : hr > 0 ? hr * H3 * 1.05 : 0; for (let i = 0; i < 4; i++) { const a = stp(i), on = i <= st; put(G.stair, M(a[0], a[1] + off, -.2, .16, -.28 + ex * .1, 0, sg * 1.02), on ? STAIR : PALE, .35); } }

  // the bulb
  if (y < S.how.t || hr > 0 || 1) {
    const sq = cl(1 + Math.abs(B.vy) * .012, 1, 1.16), rr = first ? 0 : B.rz + Math.sin(t * 1.3) * .04, lookY = seen ? cl(ex - bx / W3 * 1.2, -1, 1) : Math.sin(t * .6) * .4, lookX = seen ? cl(ey - by / H3, -1, 1) : Math.sin(t * .43) * .25;
    const m = M(bx, by, bz, -lookX * .16, B.ry + lookY * .3, rr, B.s / Math.sqrt(sq), B.s * sq, B.s / Math.sqrt(sq)), gw = lp(.95, .2, lum) * flick * breathe + lit * .5;
    put(G.glass, m, GLASS, .1, 0, 2, 0, gw); put(G.screw, m, MET, .22, .85);
    const bl = Math.min(1, Math.abs((t % 3.7) - .2) / .07, Math.abs((t % 5.3) - 2.9) / .07), wideE = 1 + .12 * lit;
    for (const s of [-1, 1]) { const a = s * .36 + lookY * .2, yy = .3 + lookX * .09, r = .514, em = mul(m, M(Math.sin(a) * r, yy, Math.cos(a) * r, 0, a, 0, wideE)); put(G.eye, mul(em, M(0, 0, 0, 0, 0, 0, .082, .111 * Math.max(.08, bl), .037)), EYE, .12); if (bl > .4) put(G.eye, mul(em, M(.026, .045, .032, 0, 0, 0, .026)), [6, 6, 6], .5); }
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.depthMask(false); u = use(glow); gl.uniform4f(u.c, bx, by + .2 * B.s, bz - .3, B.s * (1.7 + lit * 1.2)); gl.uniform1f(u.a, (lp(.85, .2, lum) + lit * .25) * flick); go(quad); gl.depthMask(true); gl.disable(gl.BLEND);
  }
  first = false;
};

/* ---------- loop: adapts resolution to the device, rests when nothing happens ---------- */
let acc = 0, cnt = 0, prev = 0, tick = 0;
const loop = now => {
  requestAnimationFrame(loop); if (document.hidden) { prev = 0; last = now; return; }
  if (now - busy > 5000 && ++tick % 2) return; // idle: half the frames
  frame(now);
  if (prev && now - prev < 120 && now - busy < 5000) { acc += now - prev; if (++cnt === 45) { const a = acc / cnt; if (a > 23 && dpr > .75) { dpr = Math.max(.75, dpr * .82); measure(); } acc = cnt = 0; } } prev = now;
};
try { measure(); last = performance.now(); frame(last); root.classList.add('live'); requestAnimationFrame(loop); } catch (e) { root.classList.add('flat'); console.error(e); }
cv.addEventListener('webglcontextlost', e => { e.preventDefault(); root.classList.remove('live'); root.classList.add('flat'); });
window.__lamba = { frame, info: () => ({ dpr, open }) };
})();
