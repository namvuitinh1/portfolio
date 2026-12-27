// Biển quảng cáo chiếu phim của Nam, kiểu châu Á: cột sơn son, mái ngói cong, viền vàng, đèn lồng hai bên.
// Dùng chung cho thành phố ngăn nắp, con phố, trong tim và thành phố ngập.
// Mỗi biển gộp còn năm khối (gỗ, vàng, ngói, đèn, phim) nên gần như không tốn máy.
import { T, da } from './chat.js';
import { NGOI, mai } from './phuongdong.js';
const gop = ds => { const p = [], n = [], u = []; for (const g0 of ds) { const g = g0.index ? g0.toNonIndexed() : g0; p.push(...g.attributes.position.array); n.push(...g.attributes.normal.array); u.push(...g.attributes.uv.array); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(n, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(u, 2)); return g; };
const hop = (w, h, d, x, y, z) => new T.BoxGeometry(w, h, d).translate(x, y, z), tru = (r0, r1, h, x, y, z, n = 10) => new T.CylinderGeometry(r0, r1, h, n).translate(x, y + h / 2, z);
const MAI = { hai: mai(1, .3, 1), chop: mai(.02, .5) };
/* hình khối của một biển: mặt phim rộng w cao h, mép dưới cách đất ch, cột cắm sâu thêm sau */
export function khungA(w, h, ch, sau = 0) {
  const W = Math.min(w, h * .8), t = W * .07, x = w / 2 + t * 1.1, y1 = ch + h, son = [], vang = [], den = [];
  for (const s of [-1, 1]) { son.push(tru(t * .8, t * .95, y1 + sau + t * 3.2, s * x, -sau, 0)); vang.push(tru(t * 1.25, t * 1.35, t * .7, s * x, y1 + t * .35, 0), tru(t * 1.25, t * 1.35, t * .7, s * x, ch - t * 1.4, 0));
    const lx = s * (x + W * .26), ly = y1 - W * .2, r = W * .13; den.push(new T.SphereGeometry(r, 14, 10).scale(1, .86, 1).translate(lx, ly, 0)); vang.push(tru(r * .5, r * .5, r * .22, lx, ly + r * .78, 0), tru(r * .5, r * .5, r * .22, lx, ly - r, 0), tru(r * .05, r * .05, r * .9, lx, ly + r, 0, 5), tru(r * .16, r * .06, r * .9, lx, ly - r * 1.9, 0, 6)); }
  son.push(hop(w + W * .86, t * 1.2, t * 1.5, 0, y1 + t * 1.7, 0), hop(w + t * 3.4, t * 1.1, t * 1.4, 0, ch - t * .9, 0), hop(w + t, h + t * .6, t * .7, 0, ch + h / 2, -t * .4), hop(w * .9, t * 1.1, t * 1.1, 0, y1 + t * 3, 0));
  for (const s of [-1, 1]) { vang.push(hop(w + t * .8, t * .4, t * .5, 0, ch + h / 2 + s * (h / 2 + t * .1), t * .2), hop(t * .4, h + t * .4, t * .5, s * (w / 2 + t * .1), ch + h / 2, t * .2)); }
  return { son: gop(son), vang: gop(vang), den: gop(den), mai: MAI.hai.clone().scale(w / 2 + W * .5, W * .36, W * .34).translate(0, y1 + t * 3, 0), z: t * .22, y: ch + h / 2 };
}
const NGOI_DF = 'if(vU.x<-.5)c=mix(c,vec3(1.,.86,.5),.72);else if(vU.y>1.02)c=mix(c,vec3(1.,.82,.4),.55);else{float r7=abs(fract(vU.x*9.)-.5);c*=.66+.5*smoothstep(.46,.18,r7);if(!gl_FrontFacing)c*=.4;}';
export const SON = ['#3a0408', '#8a0f12', '#cf2a1c', '#f2683a', '#ffc58a'], DEN_LONG = ['#a01008', '#e0240f', '#ff4a1c', '#ff9a3c', '#ffe08a'];
/* phim: tự sáng, chỉ chìm vào sương khi thật xa */
const matPhim = o => new T.ShaderMaterial({ side: T.DoubleSide, uniforms: { t: { value: null }, uF: { value: new T.Color().setStyle(o.suong || '#0a2bd0') }, uFd: { value: o.fd ?? 0 } }, vertexShader: 'varying vec2 v;varying vec3 w;void main(){v=uv;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}', fragmentShader: 'varying vec2 v;varying vec3 w;uniform sampler2D t;uniform vec3 uF;uniform float uFd;void main(){vec3 c=(texture2D(t,v).rgb-.5)*1.06+.52;float d=length(cameraPosition-w);gl_FragColor=vec4(mix(c,uF,1.-exp(-d*d*uFd*uFd)),1.);}' });
export function bienPhim(w, h, o = {}) {
  const g = new T.Group(), K = khungA(w, h, o.ch ?? .7, o.sau ?? 3), s = 2.6 / w, q = { suong: o.suong, fd: o.fd, l: [-.6, .7, .6] };
  const m = new T.Mesh(new T.PlaneGeometry(w, h), matPhim(o)); m.position.set(0, K.y, K.z);
  g.add(new T.Mesh(K.son, da(SON, { s, k: 6, w: .3, day: .1, rim: .25, ...q })), new T.Mesh(K.vang, da(NGOI.vang, { s, k: 5, w: .25, day: 0, ...q })), new T.Mesh(K.mai, da(NGOI[o.ngoi || 'giua'], { side: T.DoubleSide, s, k: 6, w: .3, day: 0, rim: .25, ...q, df: NGOI_DF })), new T.Mesh(K.den, da(DEN_LONG, { s, k: 0, w: .2, day: .3, rim: 0, ...q, df: 'c=c*.55+vec3(.52,.12,.03);' })), m); g.userData.m = m; return g;
}
/* đặt một loạt biển vào nhóm cha: ds = [[x, y, z, rộng, cao, xoay], …], dsDoc cho màn hình dọc */
export function dayBien(cha, ds, dsDoc, o = {}) {
  const bien = ds.map(([, , , w, h, , rieng], i) => { const p = bienPhim(w, h, { ngoi: ['giua', 'tay', 'dong'][i % 3], ...o, ...rieng }); cha.add(p); return p; });
  const co = doc => bien.forEach((p, i) => { const [x, y, z, w, , ry] = (doc ? dsDoc : ds)[i]; p.position.set(x, y, z); p.rotation.y = ry; p.scale.setScalar(w / ds[i][3]); p.userData.y = y; }); co(false);
  return { bien, man: bien.map(p => p.userData.m), co };
}
