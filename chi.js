// Sợi chỉ đỏ: MỘT kiểu chuyển động cho cả trò chơi. Sóng chậm chạy dọc sợi, hai đầu buộc thì đứng yên, đoạn nằm trên đất chỉ nhích nhẹ.
// lechChi (GLSL) và lech (JS) phải giống hệt nhau: lúc chuyển màn, sợi vẽ đè (SVG) tính bằng JS phải trùng khít sợi thật.
import { T, gio } from './chat.js';
const kep = x => Math.min(1, Math.max(0, x)), min = (x, a, b) => { x = kep((x - a) / (b - a)); return x * x * (3 - 2 * x); };
export const LECH = 'vec3 lechChi(vec3 p,float u,float t,vec4 A){float q=(p.x+p.y+p.z)*A.z,e=smoothstep(0.,.14,u)*smoothstep(1.,.86,u),h=smoothstep(0.,3.,p.y-A.w);return e*vec3(A.x*(.14+.86*h)*(sin(q+t*1.05)+.42*sin(q*2.3+t*1.7+1.7)),A.y*h*(sin(q*1.4+t*.85+.6)+.35*sin(q*2.7+t*1.45)),0.);}';
export const lech = (w, u, t, A) => { const q = (w.x + w.y + w.z) * A[2], e = min(u, 0, .14) * (1 - min(u, .86, 1)), h = min(w.y - A[3], 0, 3); w.x += e * A[0] * (.14 + .86 * h) * (Math.sin(q + t * 1.05) + .42 * Math.sin(q * 2.3 + t * 1.7 + 1.7)); w.y += e * A[1] * h * (Math.sin(q * 1.4 + t * .85 + .6) + .35 * Math.sin(q * 2.7 + t * 1.45)); return w; };
/* A = [biên độ ngang, biên độ dọc, độ dày sóng, cao độ mặt đất]; dai = chiều dài sợi (cho vân xoắn); mo = biểu thức mờ dần */
export const matChi = (A, dai, o = {}) => new T.ShaderMaterial({ uniforms: { uT: gio, uA: { value: new T.Vector4(...A) }, ...o.u }, vertexShader: `uniform float uT;uniform vec4 uA;varying vec2 vU;varying vec3 vW;${LECH}void main(){vU=uv;vW=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position+lechChi(position,uv.x,uT,uA),1.);}`,
  fragmentShader: `uniform float uT;varying vec2 vU;varying vec3 vW;${o.fh || ''}void main(){float s=vU.x*${dai.toFixed(1)}*5.+vU.y*2.,w=fwidth(vU.x)*${dai.toFixed(1)}*5.;float v=mix(.5,.5+.5*sin(s*6.283),smoothstep(.5,.15,w));gl_FragColor=vec4(vec3(.95,.06,.035)*(.8+.3*v)*${o.mo || '1.'},1.);}` });

const N = 40, NS = 'http://www.w3.org/2000/svg', v = new T.Vector3(), w = new T.Vector3(), XONG = 1.3;
const nho = new WeakMap(), cong = p => { if (p.length > 24 || p.length < 4) return p; if (!nho.has(p)) nho.set(p, new T.CatmullRomCurve3(p).getSpacedPoints(90)); return nho.get(p); };
/* noi[màn] = { nhom, diem: () => [Vector3 theo toạ độ nhóm], r: [bán kính đầu, cuối], lech: (điểm, u) => dời theo sóng, luoi: sợi thật để giấu trong lúc bay } */
export function chiNoi(cam, noi) {
  const s = document.createElementNS(NS, 'svg'), p = document.createElementNS(NS, 'path'); s.id = 'chinoi'; s.setAttribute('aria-hidden', 'true'); p.setAttribute('fill', '#f20f09'); s.append(p); document.querySelector('#ve').after(s);
  let cu = null, tu = null, hien = null, san = null, t = 9, n = 0;
  /* đoạn nằm trong khung hình, xếp từ gần tới xa, chia đều N điểm: [x, y, nửa bề dày] */
  const chieu = o => { const W = innerWidth, H = innerHeight, tl = H / 2 / Math.tan(cam.fov * Math.PI / 360); let dai = [], q = []; o.nhom.updateWorldMatrix(true, false); const ds = cong(o.diem()), M = ds.length - 1;
    for (let i = 0; i <= M * 4; i++) { const k = Math.min(M - 1, i >> 2), u = i / 4 / M; w.lerpVectors(ds[k], ds[k + 1], i / 4 - k); o.lech?.(w, u); v.copy(w).applyMatrix4(o.nhom.matrixWorld).applyMatrix4(cam.matrixWorldInverse); const xa = -v.z; let a = null; if (xa > .12) { v.applyMatrix4(cam.projectionMatrix); a = [(v.x * .5 + .5) * W, (.5 - v.y * .5) * H, Math.min(H * .016, Math.max(.8, (o.r[0] + (o.r[1] - o.r[0]) * Math.pow(u, .8)) * tl / xa)), xa]; if (a[0] < -W * .25 || a[0] > W * 1.25 || a[1] < -H * .25 || a[1] > H * 1.25) a = null; } if (a) q.push(a); else { if (q.length > dai.length) dai = q; q = []; } } if (q.length > dai.length) dai = q;
    const L = [0]; for (let i = 1; i < dai.length; i++) L.push(L[i - 1] + Math.hypot(dai[i][0] - dai[i - 1][0], dai[i][1] - dai[i - 1][1]));
    /* màn mới chưa thấy sợi chỉ: để nó tuột xuống khỏi mép dưới chứ không tan giữa màn hình */
    if (!(L.at(-1) > H * .08)) return { rong: true, d: [...Array(N)].map((_, i) => { const x = i / (N - 1); return [W * (.5 + .16 * Math.sin(x * 3)), H * (1.42 - .3 * x), 2.6 - 1.2 * x]; }) };
    const nguoc = dai[0][3] > dai.at(-1)[3]; if (nguoc) dai.reverse(); if (nguoc) { const T_ = L.at(-1); L.reverse(); for (let i = 0; i < L.length; i++) L[i] = T_ - L[i]; }
    const d = [], T_ = L.at(-1); for (let i = 0, k = 0; i < N; i++) { const x = T_ * i / (N - 1); while (k < L.length - 2 && L[k + 1] < x) k++; const e = kep((x - L[k]) / (L[k + 1] - L[k] || 1)); d.push([0, 1, 2].map(c => dai[k][c] + (dai[k + 1][c] - dai[k][c]) * e)); } return { d, rong: false }; };
  const duong = ds => { const A = [], B = []; ds.forEach((q, i) => { const a = ds[Math.max(0, i - 1)], b = ds[Math.min(N - 1, i + 1)], x = b[0] - a[0], y = b[1] - a[1], l = Math.hypot(x, y) || 1; A.push([q[0] - y / l * q[2], q[1] + x / l * q[2]]); B.unshift([q[0] + y / l * q[2], q[1] - x / l * q[2]]); });
    const f = q => q[0].toFixed(1) + ' ' + q[1].toFixed(1), nua = Q => { let r = ''; for (let i = 1; i < N - 1; i++) r += 'Q' + f(Q[i]) + ' ' + f([(Q[i][0] + Q[i + 1][0]) / 2, (Q[i][1] + Q[i + 1][1]) / 2]); return r + 'L' + f(Q[N - 1]); }; return 'M' + f(A[0]) + nua(A) + 'L' + f(B[0]) + nua(B) + 'Z'; };
  const giau = (o, k) => { for (const q in noi) { const l = noi[q].luoi; if (l && l.userData.giau) { l.visible = true; l.userData.giau = 0; } } if (k && o?.luoi && o.luoi.visible) { o.luoi.visible = false; o.luoi.userData.giau = 1; } };
  return { get diem() { return hien && +s.style.opacity > .01 ? hien.d : null; }, up(man, che, dt) { const o = noi[man]; if (!o) { giau(); cu = hien = tu = san = null; s.style.opacity = 0; return; }
    if (man !== cu) { tu = cu ? hien || san : null; cu = man; t = 0; } t += dt; if (tu && t > XONG + .4) tu = null; const a = Math.max(min(che, .12, .4), tu ? 1 - min(t, XONG, XONG + .4) : 0); giau(o, tu && t < XONG);
    if (a < .004) { s.style.opacity = 0; hien = null; if (n++ % 6 === 0 || !san) san = chieu(o); return; } /* nhớ sẵn vị trí để lần chuyển màn đột ngột nào cũng có chỗ bắt đầu */
    let m = chieu(o); if (tu && hien && san && m.rong !== san.rong && t > dt * 1.5) { tu = hien; t = dt; } san = m;
    /* bay: đầu gần tay kéo đi trước, đầu xa đi theo sau, giữa sợi võng và quẫy một nhịp rồi lặng */
    if (tu) { const H = innerHeight, vay = Math.sin(Math.PI * kep(t / XONG)) ** 2; hien = { rong: m.rong, d: m.d.map((q, i) => { const x = i / (N - 1), e = min(t, .32 * x, .32 * x + .92), b = Math.sin(Math.PI * x) * vay * H; return [tu.d[i][0] + (q[0] - tu.d[i][0]) * e + b * .034 * Math.sin(x * 6.5 - t * 6), tu.d[i][1] + (q[1] - tu.d[i][1]) * e + b * .045, tu.d[i][2] + (q[2] - tu.d[i][2]) * e]; }) }; } else hien = m;
    p.setAttribute('d', duong(hien.d)); s.style.opacity = a.toFixed(3); } };
}
