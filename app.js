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
// a thin tube along a path: the filament
const tube = (pts, r, seg = 6) => {
  const p = [], n = [], i = []; pts.forEach((q, a) => {
    const u = pts[Math.max(0, a - 1)], w = pts[Math.min(pts.length - 1, a + 1)]; let d = [0, 1, 2].map(k => w[k] - u[k]); const l = Math.hypot(...d); d = d.map(x => x / l);
    const h = Math.abs(d[1]) > .9 ? [1, 0, 0] : [0, 1, 0]; let e = [d[1] * h[2] - d[2] * h[1], d[2] * h[0] - d[0] * h[2], d[0] * h[1] - d[1] * h[0]]; const m = Math.hypot(...e); e = e.map(x => x / m); const f = [d[1] * e[2] - d[2] * e[1], d[2] * e[0] - d[0] * e[2], d[0] * e[1] - d[1] * e[0]];
    for (let s = 0; s < seg; s++) { const t = s / seg * 2 * PI, c = Math.cos(t), g = Math.sin(t), o = [0, 1, 2].map(k => e[k] * c + f[k] * g); p.push(...q.map((x, k) => x + o[k] * r)); n.push(...o); }
    if (a) for (let s = 0; s < seg; s++) { const k = (a - 1) * seg + s, k2 = (a - 1) * seg + (s + 1) % seg; i.push(k, k + seg, k2, k2, k + seg, k2 + seg); }
  }); return mesh(p, n, i);
};
const K = [.03, .03, .035], cage = [], loops = 7;
for (let a = 0; a <= loops * 24; a++) { const t = a / 24, z = Math.abs((t % 1) * 2 - 1), h = .5 - .5 * Math.cos(z * PI), g = t / loops * 2 * PI * .92; cage.push([Math.cos(g) * (.075 + .085 * h), -.06 + h * .5, Math.sin(g) * (.075 + .085 * h)]); }
const G = {
  box: box(),
  glass: lathe(smooth([[.26, -.45], [.265, -.38], [.295, -.28], [.36, -.16], [.44, -.02], [.5, .13], [.525, .28], [.51, .42], [.46, .55], [.37, .66], [.25, .735], [.12, .772], [0, .78]], 5), 56),
  screw: lathe([[0, -.83, K], [.09, -.82, K], [.15, -.76, K], [.17, -.73, K], ...Array.from({ length: 31 }, (_, i) => [.255 + .032 * Math.cos(i / 30 * 6 * PI), -.72 + i * .0092]), [.275, -.435], [.275, -.4], [.262, -.39]], 48),
  stem: lathe(smooth([[.0, -.46], [.13, -.44], [.075, -.36], [.034, -.26], [.03, -.12], [.045, -.09], [0, -.07]], 4), 20),
  post: lathe([[0, -.12], [.009, -.12], [.009, .5], [.02, .51], [0, .53]], 8),
  cage: tube(cage, .0065, 5),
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
const glow = prog(`layout(location=0)in vec3 P;uniform mat4 v;uniform vec4 c;out vec2 u;void main(){u=P.xy;gl_Position=v*vec4(c.xyz+P*c.w,1.);}`,
  `in vec2 u;uniform vec3 a;void main(){float d=max(0.,1.-length(u));o=vec4(a*(d*d*d*.6+pow(d,9.)*.9),0.);}`);
const word = prog(`layout(location=0)in vec3 P;uniform mat4 m,v;out vec2 u;out vec3 w;void main(){u=vec2(P.x*.5+.5,.5-P.y*.5);vec4 a=m*vec4(P,1.);w=a.xyz;gl_Position=v*a;}`,
  FLOOR + `in vec2 u;in vec3 w;uniform sampler2D a;uniform vec3 lp;uniform float li;void main(){float f=mir(w.y),t=texture(a,u).r;if(t<.01)discard;float d=distance(w.xy,lp.xy);o=vec4(vec3(1.,.70,.42)*li*exp(-d*.36)*t*f,0.);}`);

/* ---------- textures, fetched only when their section is near ---------- */
const TX = {}, blank = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, blank); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([20, 28, 70, 255]));
const upload = src => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, src); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); if (aniso) gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, 8); return t; };
const aniso = gl.getExtension('EXT_texture_filter_anisotropic');
const tex = n => { if (!TX[n]) { TX[n] = { t: blank, at: 0 }; const i = new Image(); i.src = n; i.decode().then(() => { TX[n].t = upload(i); TX[n].at = performance.now(); }).catch(() => {}); } return TX[n]; };
let wordTex = null;
document.fonts.load('600 400px Alx', 'لمبة').then(() => { const c = document.createElement('canvas'); c.width = 1536; c.height = 900; const g = c.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, 1536, 900); g.fillStyle = '#fff'; g.font = '600 560px Alx'; g.textAlign = 'center'; g.direction = 'rtl'; const b = g.measureText('لمبة'); g.fillText('لمبة', 768, 450 + (b.actualBoundingBoxAscent - b.actualBoundingBoxDescent) / 2); wordTex = upload(c); });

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
  for (const i of ['top', 'out', 'p1', 'p2', 'gal', 'p3', 'p4', 'road', 'r1', 'r2', 'r3', 'r4', 'r5', 'how', 'idea']) { const e = $(i), r = e.getBoundingClientRect(); S[i] = { t: r.top + scrollY, h: r.height }; S[i].k = S[i].t + (r.height - vh) / 2; }
};
addEventListener('resize', measure); new ResizeObserver(measure).observe(document.body);

const fades = [['top', '#top .pin'], ['out', '#out .pin'], ...projects.map(p => [p.id, `#${p.id} .pin`]), ['gal', '#gal .pin'], ...[1, 2, 3, 4, 5].map(i => ['r' + i, `#r${i} .in`]), ['how', '#how .pin']].map(([id, q]) => ({ id, el: document.querySelector(q), o: 1 }));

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

/* ---------- the road: one wire through every story, lit as far as the bulb has walked ---------- */
let road = null, roadKey = '';
const at = s => wide ? [-W3 * .25 + W3 * .125 * Math.cos(s * PI), .7 * Math.sin(s * PI)] : [-W3 * .415 + W3 * .03 * Math.cos(s * PI), 0];
const lay = sp => {
  const k = [W3, sp, wide].map(x => (+x).toFixed(2)).join(); if (k === roadKey) return; roadKey = k;
  if (road) gl.deleteVertexArray(road.v);
  const p = []; for (let i = 0; i <= 180; i++) { const s = -1.6 + i / 180 * 5.6, [x, z] = at(s); p.push([x, -s * sp * H3, z]); }
  road = tube(p, wide ? .022 : .012, 6);
};

/* ---------- drawing ---------- */
let VP, cur, L = { p: [0, 0, 0], i: 0 }, FLy = -2, ref = 0, keyL = 1;
const use = p => { if (cur !== p) { cur = p; gl.useProgram(p.p); if (p.u.v) gl.uniformMatrix4fv(p.u.v, false, VP); if (p.u.fl) { gl.uniform1f(p.u.fl, FLy); gl.uniform1f(p.u.ref, ref); } if (p === std) { gl.uniform3f(p.u.eye, 0, 0, CZ); gl.uniform3fv(p.u.lp, L.p); gl.uniform1f(p.u.li, L.i); gl.uniform1f(p.u.key, keyL); } } return p.u; };
const go = g => { gl.bindVertexArray(g.v); gl.drawElements(gl.TRIANGLES, g.n, gl.UNSIGNED_SHORT, 0); };
const put = (g, m, col, rough = .4, metal = 0, kind = 0, seed = 0) => { const u = use(std); gl.uniformMatrix4fv(u.m, false, m); gl.uniform3fv(u.col, col); gl.uniform1f(u.rough, rough); gl.uniform1f(u.metal, metal); gl.uniform1f(u.kind, kind); gl.uniform1f(u.seed, seed); gl.vertexAttrib3f(2, 1, 1, 1); go(g); };
const solid = () => { if (ref) { gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); } else gl.disable(gl.BLEND); };
const WOOD = lin('#8a5836'), BODY = lin('#3a3b40'), BRASS = lin('#d8a860'), STONE = lin('#2b2b2f'), ONE = [1, 1, 1];
const screen = (m, w, h, r, a, b, k, on, now) => { const A = tex(a), B = b ? tex(b) : A, u = use(scr); gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, ref ? gl.ONE : gl.ONE_MINUS_SRC_ALPHA); gl.uniformMatrix4fv(u.m, false, mul(m, M(0, 0, .064, 0, 0, 0, w / 2, h / 2, 1))); gl.uniform2f(u.s, w, h); gl.uniform1f(u.r, r); gl.uniform1i(u.a, 0); gl.uniform1i(u.b, 1); gl.uniform1f(u.k, B.at ? k : 0); gl.uniform1f(u.on, A.at ? on * cl((now - A.at) / 500) : 0); gl.uniform1f(u.sh, .7 + ex * .5); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, B.t); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, A.t); go(quad); solid(); };

const B = { x: 0, y: 0, z: 0, s: 1, vx: 0, rz: 0 }, ring = [0, 0]; let first = true, stepOn = -1, glowNow = 1;
const pose = (x, y, z, s, li) => ({ x, y, z, s, li });
const mix = (a, b, k) => ({ x: lp(a.x, b.x, k), y: lp(a.y, b.y, k) + Math.sin(k * PI) * .55, z: lp(a.z, b.z, k), s: lp(a.s, b.s, k), li: lp(a.li, b.li, k) });

const frame = now => {
  const dt = cl((now - last) / 1000, 0, .05), t = now / 1000, y = scrollY; last = now;
  ex += (mx - ex) * (1 - Math.exp(-dt * 4)); ey += (my - ey) * (1 - Math.exp(-dt * 4));
  open = cl(open + (wantOpen ? dt / 1.1 : -dt / .7));
  const hs = (y - S.top.t) / vh, burst = Math.max(ss(.1, .9, hs), 1 - (1 - open) ** 2);
  if (!drag) { spin += spinV; spinV *= Math.exp(-dt * 3.5); }
  FLy = wide ? -2.05 : lp(-.22, -2.05, ss(.8, .3, Math.abs(y - S.gal.k) / vh));

  const sp = (S.r2.k - S.r1.k) / vh, rs = (y - S.r1.k) / vh / sp, rk = ss(S.road.t - vh * .6, S.road.t - vh * .05, y) * (1 - ss(S.how.t - vh * .75, S.how.t - vh * .1, y));
  if (rk > 0) { lay(sp); FLy = lp(FLy, -9, rk * rk); }

  // where the bulb wants to be in every section
  const q = wide ? W3 * .235 : 0, hx = wide ? -W3 * .15 : 0, cs = wide ? 1.42 : Math.min(1.02, W3 / 3.4), cy = FLy + 1.09 * cs;
  const P = [[S.top.k, pose(hx, cy - .1 * cs, .05, cs * .92, 1)], [S.out.k, pose(-q, wide ? -.15 : FLy + 1.35, 1.2, wide ? 1.7 : 1.12, 1.25)]];
  projects.forEach(p => { const s = wide ? .62 : .42; P.push([S[p.id].k, pose(p.side * q - p.side * (wide ? 2.05 : W3 * .33), FLy + .9 * s, 1.5, s, .85)]); if (p.id === 'p2') P.push([S.gal.k, wide ? pose(-W3 * .17, 2.3, .3, .4, 1.05) : pose(-W3 * .3, 1.98, .3, .34, 1)]); });
  const way = s => { const [x, z] = at(s); return pose(x, 0, z, wide ? lp(.62, .95, ss(3.5, 4, s)) : .3, lp(1, 1.25, ss(3.5, 4, s))); }; P.push([S.r1.k - vh * .35, way(-.3)], [S.r5.k, way(4)]);
  const hp = cl((y - S.how.t) / Math.max(1, S.how.h - vh)), hk = Math.min(3, Math.floor(hp * 4)), hf = ss(.55, 1, hp * 4 - hk), sg = wide ? Math.min(1, W3 / 12.6) : .52, sx = -q;
  const hgt = i => (.42 + i * .62) * sg, stp = i => [sx + (1.86 - i * 1.24) * sg, FLy + hgt(i)];
  const s0 = stp(hk), s1 = stp(Math.min(3, hk + 1)), kk = hk < 3 ? hf : 0, bs = .74 * sg, stand = pose(lp(s0[0], s1[0], kk), lp(s0[1], s1[1], kk) + .86 * bs + Math.sin(kk * PI) * .55 * sg, 0, bs, 1);
  P.push([S.how.t + 1, stand], [S.how.t + S.how.h - vh, stand], [wide ? S.idea.k : S.idea.t, pose(wide ? -q : 0, wide ? -.1 : H3 / 2 - 1.5 + Math.max(0, y - S.idea.t) / vh * H3, .6, wide ? 1.9 : .8, .22 + 1.5 * typed)]);
  const st = Math.min(3, hk + (hf > .5 ? 1 : 0)); if (st !== stepOn) { stepOn = st; document.querySelectorAll('#how li').forEach((l, i) => l.classList.toggle('on', i === st)); }
  let T = P[0][1]; for (let i = 0; i < P.length - 1; i++) if (y >= P[i][0]) T = y >= P[i + 1][0] ? P[i + 1][1] : mix(P[i][1], P[i + 1][1], ss(.2, .82, (y - P[i][0]) / (P[i + 1][0] - P[i][0])));
  if (rs > -.32 && rs < 4) T = way(rs);
  if (y < S.out.k && open > 0) { const j = ss(0, 1, open) * (1 - ss(.05, .7, hs)); T = { ...T, y: T.y + j * (wide ? .75 : .55), z: T.z + j * 1.6, li: T.li + .35 * j }; }
  const rate = first || burst < .03 ? 1 : 1 - Math.exp(-dt * 8), ox = B.x; for (const k of ['x', 'y', 'z', 's']) B[k] += (T[k] - B[k]) * rate;
  glowNow += (T.li - glowNow) * (1 - Math.exp(-dt * 5)); B.vx += ((dt ? (B.x - ox) / dt : 0) - B.vx) * .12; B.rz += (cl(-B.vx * .035, -.32, .32) - B.rz) * .1;

  fades.forEach(f => { const e = S[f.id], o = 1 - ss(.36, .62, Math.max(0, f.id === 'how' ? Math.max(e.t - y, y - e.t - e.h + vh) / vh : Math.abs(y - e.k) / vh - (f.id === 'top' ? .12 : 0))); if (Math.abs(o - f.o) > .01 || (o !== f.o && (o === 0 || o === 1))) { f.o = o; f.el.style.opacity = o; } });

  const flick = 1 - .14 * (rnd(Math.floor(t * 13)) > .93 ? 1 : 0) * (1 - burst), li = glowNow * flick * (1 + .015 * Math.sin(t * 9));
  const bob = burst > .05 ? Math.sin(t * 1.2) * .035 : 0, bx = B.x, by = B.y + bob, bz = B.z, idea = ss(.6, 0, Math.max(0, (S.idea.t - y) / vh)), day = idea * typed;
  L = { p: [bx, by + .2 * B.s, bz], i: li * 1.25 }; keyL = .9;

  const cam = M(0, 0, -CZ, -ey * .022, ex * .035), vp = mul(PRJ, cam), mirror = new Float32Array([1, 0, 0, 0, 0, -1, 0, 0, 0, 0, 1, 0, 0, 2 * FLy, 0, 1]);
  const px = (x, yy, z) => { const d = CZ - z; return [(.5 + x * FL / d / 2 * vh / vw) * cv.width, (.5 + yy * FL / d / 2) * cv.height]; };
  gl.viewport(0, 0, cv.width, cv.height); gl.depthMask(true); gl.clear(gl.DEPTH_BUFFER_BIT); gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND);
  const rp = px(bx, by + .2 * B.s, -1.5); VP = vp; cur = null; let u = use(bg);
  gl.uniform2fv(u.C, rp); gl.uniform1f(u.S, Math.min(vh, vw * 1.5) * dpr); gl.uniform1f(u.F, px(0, FLy, -4)[1]); gl.uniform1f(u.li, li * lp(.62, .5, burst)); gl.uniform1f(u.ray, 1 - ss(0, .35, burst)); gl.uniform1f(u.rot, spin + ex * .28); gl.uniform1f(u.day, day); go(quad);

  const scene = () => {
    solid(); gl.enable(gl.DEPTH_TEST);
    // the name on the wall, readable only once the light is out of the box
    if (wordTex && hs < 1.2) { u = use(word); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.depthMask(false); const ww = wide ? Math.min(W3 * .43, 5.6) : W3 * .72; gl.uniformMatrix4fv(u.m, false, M(wide ? hx * 1.4 : 0, (wide ? 1.25 : 2.35), -2.6, 0, 0, 0, ww, ww * 900 / 1536, 1)); gl.uniform3fv(u.lp, [bx, by, 0]); gl.uniform1f(u.li, li * .85 * ss(.05, .6, burst) * (1 - ss(.75, 1.15, hs))); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, wordTex); go(quad); gl.depthMask(true); solid(); }
    if (hs < 1.15 && burst < 1) {
      const cr = M(hx, cy, 0, 0, -.32 + ex * .22 + spin + Math.sin(t * .4) * .03, 0, cs), d = burst * 1.05;
      for (const s of slats) { const k = s.i, a = s.s * d * (1 - .25 * d) * .9; put(G.box, mul(cr, M(s.p[0] + s.d[0] * a, s.p[1] + s.d[1] * a + 1.9 * d - 2.4 * d * d, s.p[2] + s.d[2] * a + 3 * d * rnd(k + 9), s.r[0] + d * (rnd(k + 3) - .5) * 9, s.r[1] + d * (rnd(k + 5) - .5) * 8, s.r[2] + d * (rnd(k + 7) - .5) * 8, s.w, s.h, .07)), WOOD, .42, 0, 1, rnd(k + 20)); }
    }
    // the gallery: scrolling walks sideways past each piece
    for (const p of projects) {
      const raw = (y - S[p.id].k) / vh, a = Math.abs(raw); if (a < 2) (p.phones || p.web).forEach(tex); const reel = ref ? 0 : film(p, a < .75); if (!ref) p.reel = reel; if (a > 1.3) continue;
      const e = Math.sign(raw) * Math.max(0, a - .14) / .86, on = 1 - ss(.3, .85, a), cx = p.side * q + e * W3 * 1.05, sc = wide ? Math.min(1.2, W3 / 8.4) : Math.min(.95, W3 / 4.2);
      if (p.phones) p.phones.forEach((n, i) => { const f = i ? 1.12 : .98, h = 1.525 * sc, m = M(p.side * q + e * W3 * 1.05 * f + (i ? -.82 : .82) * sc, FLy + h + .1 + (i ? 0 : .16) * sc, i ? -.55 : .25, 0, (i ? .3 : -.24) + ex * .1 + e * .9, 0, sc); put(G.phone, m, BODY, .26, .9); screen(m, 1.31, 2.922, .155, !i && p.reel || n, null, 0, on, now); });
      else { const w = wide ? sc * 1.24 : sc * 1.2, m = M(cx, FLy + 1.21 * w + .14, 0, 0, -p.side * .2 + ex * .1 + e * .9, 0, w); put(G.web, m, BODY, .26, .9); screen(m, 2.88, 2.3, .06, p.web[0], p.web[1], p.web[1] ? ss(.34, .1, a) * (.92 + .08 * Math.sin(t * 5)) : 0, on, now); }
    }
    const hv = (y - S.how.t) / vh, hr = (y - S.how.t - S.how.h + vh) / vh; if (hv > -1.1 && hr < 1.1) { const off = (hv < 0 ? hv : hr > 0 ? hr : 0) * W3 * 1.05; for (let i = 0; i < 4; i++) { const a = stp(i), h = hgt(i); put(G.plinth, M(a[0] + off, FLy + h / 2, 0, 0, -.32 + ex * .06, 0, sg, h, sg), STONE, .2); } }
    if (rk > 0 && road && !ref) {
      const dy = rs * sp * H3, m = M(0, dy, 0, 0, 0, 0, 1), n = Math.round(cl((rs + 1.6) / 5.6) * 180) * 36, lit = [1, .52, .16];
      if (wide) projects.forEach((p, k) => {
        const yy = dy - k * sp * H3; if (Math.abs(yy) > 5.4) return; (p.phones || p.web).slice(0, 1).forEach(tex);
        const c = Math.cos(k * PI), x = -W3 * .25 - W3 * .125 * c, on = lp(.06, 1, ss(-.55, -.12, rs - k)), ry = c * .3 + ex * .1, rx = -yy * .035;
        if (p.phones) { const d = M(x, yy, -.5, rx, ry, 0, .98); put(G.phone, d, BODY, .26, .9); screen(d, 1.31, 2.922, .155, p.phones[0], null, 0, on, now); }
        else { const d = M(x + c * .1, yy, -.6, rx, ry, 0, .86); put(G.web, d, BODY, .26, .9); screen(d, 2.88, 2.3, .06, p.web[0], null, 0, on, now); }
      });
      const wire = (a, b, col, kind, key) => { if (b <= a) return; const u = use(std); gl.uniformMatrix4fv(u.m, false, m); gl.uniform3fv(u.col, col); gl.uniform1f(u.rough, .35); gl.uniform1f(u.metal, 1); gl.uniform1f(u.kind, kind); gl.uniform1f(u.key, key); gl.vertexAttrib3f(2, 1, 1, 1); gl.bindVertexArray(road.v); gl.drawElements(gl.TRIANGLES, b - a, gl.UNSIGNED_SHORT, a * 2); gl.uniform1f(u.key, keyL); };
      wire(0, n, lit, 5, 1.5 * li * rk * rk); wire(n, road.n, BRASS.map(c => c * rk), 0, .9 * rk);
    }
    // the bulb: brass, stem, filament, then glass over them
    const m = M(bx, by, bz, ref ? 0 : -ey * .06, .4 + ex * .35 + t * .06, B.rz, B.s);
    put(G.screw, m, BRASS, .24, 1); put(G.post, m, BRASS, .3, 1);
    u = use(std); gl.uniform1f(u.key, 1.6 + li * 7); put(G.cage, m, [1, .47, .12], 1, 0, 5); gl.uniform1f(u.key, keyL);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, ref ? gl.ONE : gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); put(G.stem, m, ONE, .05, 0, 2); put(G.glass, m, ONE, .03, 0, 2);
    if (!ref) { gl.blendFunc(gl.ONE, gl.ONE); u = use(glow); const c = [bx, by + .19 * B.s, bz + .1]; gl.uniform4f(u.c, ...c, B.s * 1.05); gl.uniform3f(u.a, li * .95, li * .52, li * .2); go(quad); gl.uniform4f(u.c, ...c, B.s * 3.4); gl.uniform3f(u.a, li * .24, li * .125, li * .05); go(quad); }
    gl.depthMask(true); solid();
  };
  if (FLy > -6) { ref = wide ? 1 : .45; VP = mul(vp, mirror); cur = null; scene(); gl.clear(gl.DEPTH_BUFFER_BIT); }
  ref = 0; VP = vp; cur = null; scene();
  first = false;
};

/* ---------- loop: adapts resolution to the device, rests when nothing happens ---------- */
const full = dpr, born = performance.now(); let gaps = [], prev = 0, tick = 0, raised = 0;
const loop = now => {
  requestAnimationFrame(loop); if (document.hidden) { prev = 0; last = now; return; }
  if (now - busy > 5000 && ++tick % 2) { prev = 0; return; } // idle: half the frames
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
