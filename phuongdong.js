// Phố phương Đông cho màn "Con đường dưới mắt nó". Mỗi hướng một kiểu nhà, một mốc cao để nhớ đường:
// Tây = phố cổ tường vàng ngói nung, tháp bát giác. Giữa = chùa ngói ngọc cột son. Đông = nhà gỗ ngói xám tía, thành trắng. Nam = cổng tam quan. Bắc = người khổng lồ.
import { T, da, goi, ong, luoi } from './chat.js';
import { V } from './hinh.js';

export const NGOI = {
  tay: ['#2c0a05', '#7c2511', '#c64c1d', '#f08a3c', '#ffd694'],
  giua: ['#03201c', '#0a5747', '#149175', '#5ed2a2', '#eafccc'],
  dong: ['#0e0b1c', '#2d2846', '#565080', '#9d97c4', '#efeafb'],
  do: ['#3a0204', '#8e0c0a', '#d8231a', '#ff7a2e', '#ffe08a'],
  vang: ['#4a2604', '#a8640c', '#eaa51a', '#ffd24a', '#fff6c0'],
};
export const khu = x => x < -8.4 ? 'tay' : x > 8.4 ? 'dong' : 'giua';

/* mái đao: bốn mái cong, góc hất lên. Nửa cạnh = 1, cao = 1, nóc dài 2r theo trục x. hai = 1: mái hai dốc, có đầu hồi */
export function mai(r, cong, hai = 0) {
  const G = goi(), n = 10, m = 5, goc = [[-1, 1], [1, 1], [1, -1], [-1, -1]];
  const diem = (k, u, t) => { const a = goc[k], b = goc[(k + 1) % 4], c = Math.abs(2 * u - 1), bx = a[0] + (b[0] - a[0]) * u, bz = a[1] + (b[1] - a[1]) * u, tx = hai ? bx * .94 : k % 2 ? Math.sign(bx) * r : (2 * u - 1) * r * (k ? -1 : 1), e = 1 + .1 * Math.pow(c, 4) * t * t; return V((tx + (bx - tx) * t) * e, Math.pow(1 - t, 1.55) + cong * Math.pow(c, hai ? 6 : 3) * t * t * t, bz * t * e); };
  for (const k of hai ? [0, 2] : [0, 1, 2, 3]) {
    const b = G.p.length / 3;
    for (let i = 0; i <= n; i++) for (let j = 0; j <= m + 1; j++) { const u = i / n, t = Math.min(1, j / m), p = diem(k, u, t), q = diem(k, u + .01, t).sub(diem(k, u - .01, t)), w = diem(k, u, t + .01).sub(diem(k, u, t - .01)), N = w.cross(q).normalize(); if (j > m) p.y -= .12; G.p.push(p.x, p.y, p.z); G.n.push(N.x, N.y, N.z); G.u.push(u, j > m ? 1.2 : t); }
    for (let i = 0; i < n; i++) for (let j = 0; j <= m; j++) { const a = b + i * (m + 2) + j, c = a + m + 2; G.i.push(a, a + 1, c, c, a + 1, c + 1); }
  }
  if (hai) for (const s of [-1, 1]) { const b = G.p.length / 3; G.p.push(s * .8, 0, .62, s * .8, 0, -.62, s * .8, .9, 0); for (let i = 0; i < 3; i++) { G.n.push(s, 0, 0); G.u.push(-2, 0); } G.i.push(b, b + 1, b + 2); }
  /* bờ nóc, bờ dải: gờ sáng, hai đầu vểnh */
  const go = pts => { const b = G.u.length; ong(G, pts, .05, .06, 8, 4); for (let i = b; i < G.u.length; i += 2) G.u[i] = -1; }, L = hai ? .96 : r;
  go([V(-L - .1, 1.2, 0), V(-L, 1.04, 0), V(0, 1, 0), V(L, 1.04, 0), V(L + .1, 1.2, 0)]);
  if (!hai) for (let k = 0; k < 4; k++) { const p = [.02, .35, .7, 1].map(t => diem(k, 0, t).add(V(0, .03, 0))), e = p[3].clone(); e.x *= 1.05; e.z *= 1.05; e.y += .16; go([...p, e]); }
  return luoi(G);
}

/* mái cho nhà của "Thành phố ngăn nắp": một lưới duy nhất, mỗi nhà một mái, màu ngói theo phía tây, giữa, đông */
export function maiPho(N, SU, fd, anh, uGoc) {
  const v = h => { const c = new T.Color(); c.setStyle(h); return `vec3(${c.r.toFixed(3)},${c.g.toFixed(3)},${c.b.toFixed(3)})`; }, bo = k => NGOI[k].map((h, i) => i ? `C${i}=${v(h)};` : '').join('');
  const m = new T.InstancedMesh(mai(.42, .5), da(NGOI.giua, { side: T.DoubleSide, s: .9, k: 6, w: .3, day: 0, rim: .25, suong: SU, fd, l: [-.7, .8, .5], u: { ...anh.u, uGoc }, fh: anh.fh + 'uniform vec3 uGoc;', fp: `float x7=vW.x-uGoc.x;if(x7<-8.4){${bo('tay')}}else if(x7>8.4){${bo('dong')}}`, df: 'if(vU.x<-.5)c=mix(c,vec3(1.,.86,.5),.72);else if(vU.y>1.02)c=mix(c,vec3(1.,.82,.4),.55);else{float r7=abs(fract(vU.x*9.)-.5);c*=.66+.5*smoothstep(.46,.18,r7);if(!gl_FrontFacing)c*=.4;}' + anh.df }), N);
  m.frustumCulled = false; return m;
}

export function PhuongDong({ nha, thap, cuaDo, nhaA, PX, PZ, ox, oz, SU, fd, anh }) {
  const g = new T.Group(), o = new T.Object3D(), GEO = { dao: mai(.42, .5), hai: mai(1, .3, 1), chop: mai(.02, .5) }, H = {};
  const them = (kieu, mau, x, y, z, w, h, d = w, ry = 0) => (H[kieu + '|' + mau] ??= []).push([x, y, z, w, h, d, ry]);
  const bam = (x, z) => { const s = Math.sin(x * 12.99 + z * 78.23) * 43758.5; return s - Math.floor(s); };
  for (const [x, z, h] of nha) { const k = khu(x), b = bam(x, z), ry = b > .5 ? Math.PI / 2 : 0; them(k === 'giua' ? 'dao' : b < .3 ? 'dao' : 'hai', k, x, h - .06, z, .97, .5 + .3 * b, .97, ry); if (h > 1.9) them('dao', k, x, 1.02, z, .95, .26); }
  for (const [x, z, h] of thap) { const k = khu(x); let y = 1.7; for (; y < h - .7; y += 1.18) them('chop', k, x, y, z, 1.34 - y * .025, .5); them('chop', k, x, h - .05, z, 1.3, 1.25); }
  for (const [x, z] of cuaDo) { them('dao', 'do', x, 2.66, z, 1.04, .8); them('dao', 'do', x, 1.42, z + .1, .98, .3); }
  them('dao', 'vang', nhaA.x, 2.66, nhaA.z + .56, 1.12, 1); them('dao', 'vang', nhaA.x, 1.42, nhaA.z + .66, 1.02, .32);
  const da_ = (b, k = {}) => da(b, { s: .9, k: 6, w: .3, day: 0, rim: .25, suong: SU, fd, l: [-.7, .8, .5], u: anh.u, fh: anh.fh, ...k, df: (k.df || '') + anh.df });
  /* mốc lớn ở ba phía thành phố */
  const hop = (m, w, h, d, x, y, z) => { const q = new T.Mesh(new T.BoxGeometry(w, h, d).translate(0, h / 2, 0), m); q.position.set(x, y, z); g.add(q); return q; }, tru = (m, r0, r1, h, n, x, y, z) => { const q = new T.Mesh(new T.CylinderGeometry(r0, r1, h, n).translate(0, h / 2, 0), m); q.position.set(x, y, z); g.add(q); return q; };
  const SON = da_(['#3a0408', '#8a0f12', '#cf2a1c', '#f2683a', '#ffc58a']), TRANG = da_(['#6a5a6c', '#b7a9b4', '#ece2dc', '#fff8ec', '#ffffff'], { df: 'vec2 w7=vec2((abs(vN.x)>.5?vP.z:vP.x)*1.6,vP.y*1.1);vec2 a7=abs(fract(w7)-.5);c=mix(c,vec3(.13,.1,.2),step(a7.x,.16)*step(a7.y,.2)*step(abs(vN.y),.5));' }), DA = da_(['#1c1620', '#4a4048', '#80727a', '#b9a9a6', '#eadfce'], { w: .8 }), GACH = da_(['#2c0c08', '#7a2c18', '#c45a30', '#f0985a', '#ffe0b0'], { df: 'vec3 r7=vW;float y7=fract(r7.y*.62);float a7=abs(fract(atan(vN.z,vN.x)*1.2732+.5)-.5);c=mix(c,vec3(.1,.03,.05),step(a7,.16)*step(.25,y7)*step(y7,.72));' }), NGOC = da_(NGOI.giua, { side: T.DoubleSide }), VG = da_(NGOI.vang);
  { const x = -29.7, z = -3; let y = 0; tru(DA, 2.1, 2.3, .5, 8, x, y, z); y = .5; for (let i = 0; i < 7; i++) { const r = 1.5 - i * .14; tru(GACH, r * .97, r, 1.75, 8, x, y, z); y += 1.75; tru(NGOC, r * .86, r * 1.5, .36, 8, x, y - .3, z); tru(NGOC, r * 1.5, r * 1.56, .07, 8, x, y - .36, z); } tru(VG, .02, .55, 1.6, 8, x, y - .05, z); for (let i = 0; i < 4; i++) tru(VG, .3 - i * .05, .34 - i * .05, .1, 12, x, y + .5 + i * .3, z); }
  { const x = 29.9, z = -3; let y = 0; const q = tru(DA, 2.5, 3.3, 2.6, 4, x, 0, z); q.rotation.y = Math.PI / 4; y = 2.6; for (let i = 0; i < 5; i++) { const w = 3.2 - i * .48; hop(TRANG, w, 1.9, w, x, y, z); y += 1.9; them(i === 4 ? 'dao' : 'chop', 'dong', x, y - .25, z, w * .5 * 1.42, i === 4 ? 1.5 : .95); if (i < 4 && i % 2 === 0) for (const s of [-1, 1]) them('hai', 'dong', x + s * w * .42, y - .05, z, .75, .8, .75, 0); y += .12; } }
  { const z = 14.5; for (const x of [-4.6, -1.9, 1.9, 4.6]) { tru(SON, .26, .3, Math.abs(x) < 3 ? 5 : 3.9, 12, x, 0, z); tru(DA, .42, .5, .4, 12, x, 0, z); } hop(SON, 4.6, .5, .4, 0, 3.9, z); hop(VG, 1.6, .7, .3, 0, 4.15, z - .1); for (const s of [-1, 1]) { hop(SON, 3.1, .42, .36, s * 3.3, 3.1, z); them('dao', 'do', s * 3.35, 3.75, z, 1.9, .9, 1.05); } them('dao', 'do', 0, 4.85, z, 2.75, 1.35, 1.35); }
  /* cổng đầu mỗi con phố: tây = cổng vôi vàng mái ngói, giữa = cổng tam quan ngọc, đông = torii */
  PX.forEach((c, i) => { const x = ox(c), z = 8.05, k = khu(x); const cot = k === 'tay' ? da_(['#5c2c08', '#a8640c', '#eab13a', '#ffd978', '#fff4cc']) : SON; for (const s of [-1, 1]) tru(cot, .1, .13, 2.5 + (i % 2) * .3, 10, x + s * 1.52, 0, z); const y = 2.35 + (i % 2) * .3; hop(cot, 3.3, .16, .16, x, y - .32, z); if (k === 'dong') { hop(SON, 3.9, .2, .26, x, y + .12, z); hop(DA, 4.1, .08, .34, x, y + .32, z); } else { hop(cot, 3.4, .16, .2, x, y, z); them('dao', k, x, y + .12, z, 1.95, .6, .55); } });
  /* dây đèn lồng ngang phố: tây vàng, giữa đỏ, đông trắng */
  const DL = [], day = goi(), MAU = { tay: '#ffc62e', giua: '#f5281c', dong: '#fff3d8' }, treo = (a, b) => { const p = [...Array(9)].map((_, i) => { const t = i / 8; return a.clone().lerp(b, t).add(V(0, -.34 * 4 * t * (1 - t), 0)); }); ong(day, p, .008, .008, 16, 3); for (let i = 1; i < 6; i++) { const t = i / 6; DL.push([a.clone().lerp(b, t).add(V(0, -.34 * 4 * t * (1 - t) - .13, 0)), khu((a.x + b.x) / 2)]); } };
  for (const c of PX) for (let j = 1; j < 14; j += 2) if (!PZ.includes(j)) treo(V(ox(c) - 1.66, 2.02, oz(j)), V(ox(c) + 1.66, 2.02, oz(j)));
  for (const r of PZ) for (let i = 1; i < 22; i += 2) if (!PX.includes(i)) treo(V(ox(i), 2.02, oz(r) - 1.66), V(ox(i), 2.02, oz(r) + 1.66));
  g.add(new T.Mesh(luoi(day), new T.MeshBasicMaterial({ color: '#2a0a10' })));
  const den = new T.InstancedMesh(new T.SphereGeometry(.12, 12, 8).scale(1, .84, 1), new T.ShaderMaterial({ vertexShader: 'varying vec3 c,p;void main(){p=position;c=vec3(1.);\n#ifdef USE_INSTANCING_COLOR\nc=instanceColor;\n#endif\ngl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}', fragmentShader: 'varying vec3 c,p;void main(){float y=p.y/.1;vec3 k=c*(.78+.3*(1.-abs(y)))*(.86+.14*step(.3,abs(sin(atan(p.z,p.x)*6.))));k=mix(k,vec3(.95,.65,.15)*.8,step(.8,abs(y)));gl_FragColor=vec4(k,1.);}' }), DL.length), mc = new T.Color();
  DL.forEach(([p, k], n) => { o.position.copy(p); o.rotation.set(0, 0, 0); o.scale.setScalar(1); o.updateMatrix(); den.setMatrixAt(n, o.matrix); den.setColorAt(n, mc.setStyle(MAU[k])); }); den.frustumCulled = false; g.add(den);
  /* mái: hàng ngói chạy dọc, viền diềm sáng, mặt dưới tối có rui son */
  for (const k in H) { const [kieu, mau] = k.split('|'), m = new T.InstancedMesh(GEO[kieu], da_(NGOI[mau], { side: T.DoubleSide, df: `if(vU.x<-1.5){c=mix(c,vec3(.95,.84,.62),.8);}else if(vU.x<-.5){c=mix(c,${mau === 'tay' ? 'vec3(1.,.93,.78)' : mau === 'giua' ? 'vec3(1.,.8,.25)' : mau === 'vang' ? 'vec3(.85,.16,.08)' : 'vec3(.98,.95,.9)'},.72);}else if(vU.y>1.02){c=mix(c,vec3(1.,.82,.4),.55);}else{float r7=abs(fract(vU.x*13.)-.5);c*=.62+.6*smoothstep(.46,.18,r7);c*=1.-.28*step(.8,fract(vU.y*7.));if(!gl_FrontFacing)c=mix(c*.35,vec3(.55,.1,.06),step(.3,abs(fract(vU.x*16.)-.5))*.6);}` }), H[k].length); H[k].forEach(([x, y, z, w, h, d, ry], n) => { o.position.set(x, y, z); o.rotation.set(0, ry, 0); o.scale.set(w, h, d); o.updateMatrix(); m.setMatrixAt(n, o.matrix); }); m.frustumCulled = false; g.add(m); }
  g.traverse(m => { m.frustumCulled = false; }); g.visible = false; return g;
}

/* Lối tắt: đường ngắn nhất từ (x0, z0) tới (x1, z1), được lách qua kẽ giữa các nhà. can(x, z) = 1 nếu đứng được */
export function loiTat(can, x0, z0, x1, z1) {
  const B = .2, X = -27.2, Z = -25.2, W = 273, H = 190, c = new Float32Array(W * H).fill(1e9), t = new Int32Array(W * H).fill(-1), ok = new Uint8Array(W * H), id = (x, z) => Math.round((z - Z) / B) * W + Math.round((x - X) / B), xz = i => [X + (i % W) * B, Z + (i / W | 0) * B];
  for (let i = 0; i < W * H; i++) ok[i] = can(...xz(i)) ? 1 : 0;
  const s = id(x0, z0), e = id(x1, z1), XO = [...Array(900)].map(() => []); ok[s] = ok[e] = 1; c[s] = 0; XO[0].push(s);
  for (let k = 0; k < XO.length; k++) for (const i of XO[k]) { if (c[i] < k * .1 - 1e-6) continue; const x = i % W, z = i / W | 0; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { const u = x + a, v = z + b, n = v * W + u; if (u < 0 || v < 0 || u >= W || v >= H || !ok[n]) continue; const d = c[i] + B * Math.hypot(a, b); if (d < c[n] - 1e-6) { c[n] = d; t[n] = i; XO[Math.min(XO.length - 1, Math.max(k, d * 10 | 0))].push(n); } } }
  if (t[e] < 0) return null; const p = []; for (let i = e; i >= 0; i = t[i]) p.unshift(xz(i));
  /* kéo thẳng các đoạn nhìn thấy nhau */
  const thong = (a, b) => { const n = Math.ceil(Math.hypot(a[0] - b[0], a[1] - b[1]) / .06); for (let i = 0; i <= n; i++) if (!can(a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n)) return 0; return 1; };
  const r = [p[0]]; let i = 0; while (i < p.length - 1) { let j = p.length - 1; while (j > i + 1 && !thong(p[i], p[j])) j--; r.push(p[j]); i = j; } return r;
}
/* sợi chỉ mỏng như tóc: luôn đúng một điểm ảnh, mờ dần theo khoảng cách, ai để ý mới thấy */
export function soiChi(d) {
  const p = []; d.forEach((a, i) => { const b = d[i + 1]; if (!b) return p.push(V(a[0], .02, a[1])); const n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / .12)); for (let k = 0; k < n; k++) p.push(V(a[0] + (b[0] - a[0]) * k / n + .03 * Math.sin(p.length * .43), .02, a[1] + (b[1] - a[1]) * k / n + .03 * Math.cos(p.length * .31))); });
  return new T.BufferGeometry().setFromPoints(p);
}
export const vatChi = () => new T.ShaderMaterial({ transparent: true, depthWrite: false, vertexShader: 'varying float d;void main(){vec4 m=modelViewMatrix*vec4(position,1.);d=-m.z;gl_Position=projectionMatrix*m;}', fragmentShader: 'varying float d;void main(){gl_FragColor=vec4(.86,.045,.03,.95*smoothstep(46.,8.,d));}' });
