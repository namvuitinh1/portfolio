// Căn phòng còn sáng đèn: bảng điều tra, tờ báo, bàn dựng phim. Đơn vị: 21 = 1 mét. Gốc toạ độ là giữa bức tranh trên tờ báo.
import { T, goi, ong, luoi } from './chat.js';
import { V } from './hinh.js';
const M = 21, tl = new T.TextureLoader(), anh = f => { const t = tl.load('media/' + f + '.jpg'); t.anisotropy = 8; return t; };
export const TRANH = { w: 7, h: 7 * .3558 * 1720 / (.47742 * 1240), y: 0 };

export function Phong(tyLe) {
  const g = new T.Group(), B = 7 / tyLe[2], H = B * 1720 / 1240, SAN = -32.5, TRAN = 34, S = 73, Z = 109; TRANH.h = tyLe[3] * H; const by = (tyLe[1] - .5) * H;
  const son = (c, o = {}) => new T.MeshStandardMaterial({ color: c, roughness: .92, metalness: 0, ...o }), them = (geo, m, x = 0, y = 0, z = 0, bong = 1) => { const q = new T.Mesh(geo, m); q.position.set(x, y, z); q.castShadow = q.receiveShadow = !!bong; g.add(q); return q; };
  /* vân tường, sàn gỗ, mặt bần: vẽ bằng canvas */
  const ve = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = 8; return t; }, r = Math.random;
  const ban = ve(1024, 640, (x, w, h) => { x.fillStyle = '#9a6a3a'; x.fillRect(0, 0, w, h); for (let i = 0; i < 26000; i++) { x.fillStyle = ['#7a4d24', '#b98650', '#5f3a1a', '#c99a62'][i & 3]; x.globalAlpha = .5; x.fillRect(r() * w, r() * h, 1 + r() * 4, 1 + r() * 3); } });
  const go = ve(1024, 1024, (x, w, h) => { for (let i = 0; i < 8; i++) { x.fillStyle = `hsl(${22 + r() * 6},38%,${15 + r() * 7}%)`; x.fillRect(i * 128, 0, 126, h); x.globalAlpha = .25; for (let j = 0; j < 60; j++) { x.fillStyle = r() > .5 ? '#000' : '#6b4426'; x.fillRect(i * 128 + r() * 124, r() * h, 1 + r() * 2, 60 + r() * 300); } x.globalAlpha = 1; } }); go.repeat.set(2, 1.6);
  const vua = ve(512, 512, (x, w, h) => { x.fillStyle = '#c9b79a'; x.fillRect(0, 0, w, h); for (let i = 0; i < 9000; i++) { x.globalAlpha = .06; x.fillStyle = r() > .5 ? '#fff' : '#5a4630'; const s = 2 + r() * 26; x.fillRect(r() * w, r() * h, s, s * .4); } });
  /* vỏ phòng */
  const tuong = son('#8d7a63', { map: vua }), P = (w, h) => new T.PlaneGeometry(w, h), cao = TRAN - SAN, gy = (TRAN + SAN) / 2;
  const lung = them(P(2 * S, cao), tuong, 0, gy, -2.4); lung.castShadow = false; for (const s of [-1, 1]) { const q = them(P(Z + 3, cao), tuong, s * S, gy, Z / 2 - 1); q.rotation.y = -s * Math.PI / 2; q.castShadow = false; }
  const sn = them(P(2 * S, Z + 3), son('#ffffff', { map: go, roughness: .55 }), 0, SAN, Z / 2 - 1); sn.rotation.x = -Math.PI / 2; const tn = them(P(2 * S, Z + 3), son('#4a3f36'), 0, TRAN, Z / 2 - 1); tn.rotation.x = Math.PI / 2;
  const kh = son('#1c1612'); for (const s of [-1, 1]) them(new T.BoxGeometry(2.2, 54, 5), kh, s * 52.5, 7, Z - 1); for (const y of [-20, 34]) them(new T.BoxGeometry(107, 2.2, 5), kh, 0, y, Z - 1); them(P(2 * S, 14), tuong, 0, -26.5, Z - .5).rotation.y = Math.PI; for (const s of [-1, 1]) them(P(21, 54), tuong, s * 62.5, 7, Z - .5).rotation.y = Math.PI;
  for (const s of [-1, 1]) { const G = new T.PlaneGeometry(17, 62, 40, 1), p = G.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 2.2) * 1.4); G.computeVertexNormals(); them(G, son('#7a2418', { side: T.DoubleSide }), s * 48, 3, Z - 7); }
  /* bảng bần và khung gỗ */
  const BW = 82, BH = 45, bc = V(0, by - 1.2, 0); const bg = them(P(BW, BH), son('#d8b48a', { map: ban }), 0, bc.y, -1.1); bg.castShadow = false; const vg = son('#5a3216', { roughness: .6 });
  for (const s of [-1, 1]) { them(new T.BoxGeometry(BW + 4, 2, 2), vg, 0, bc.y + s * (BH / 2 + 1), -1); them(new T.BoxGeometry(2, BH, 2), vg, s * (BW / 2 + 1), bc.y, -1); }
  /* giấy: hơi vênh, có ghim */
  const ghim = [], dinh = son('#d0160e', { roughness: .3 }), giay = (f, w, h, x, y, ro, z = -.75, gx = 0) => { const G = new T.PlaneGeometry(w, h, 12, 12), p = G.attributes.position; for (let i = 0; i < p.count; i++) { const a = p.getX(i) / w * 2, b = p.getY(i) / h * 2; p.setZ(i, .5 * Math.pow(Math.max(0, -b), 3) * (.4 + .6 * a * a) * Math.min(1, w / 9)); } G.computeVertexNormals(); const q = them(G, son('#f6efe0', { map: anh(f), side: T.DoubleSide }), x, y, z); q.rotation.z = ro; const d = them(new T.SphereGeometry(.42, 14, 10), dinh, x + gx, y + h / 2 - .8, z + .5); ghim.push(d.position); return q; };
  const to = (f, tiLe, w, ...a) => giay('g-' + f, w, w * tiLe, ...a);
  to('ban', 620 / 760, 14, -18.5, 9, .03); to('phimam', 236 / 900, 15, -17.6, -4.4, -.05); to('anh', 510 / 420, 7.4, 13.4, 10.2, -.06); to('n3', 640 / 520, 8.6, 14.2, -4.2, .035); to('n4', 250 / 620, 13, -30, 15.4, .05); to('n1', 300 / 430, 8, -31.5, 4, -.05); to('n2', 330 / 400, 8.4, 26.4, 11.6, .07); to('n5', 430 / 440, 8.8, 27.4, -2.4, -.04); to('n6', 250 / 360, 7.8, -31, -8.4, .06); giay('anh-senatus', 9, 5.85, 27, -13.6, .05); giay('phim-tan-son-nhat', 5.6, 9.96, -19.6, -15.2, .04); giay('anh-cocoon', 8.6, 5.7, 14.4, -15.6, -.05);
  /* tờ báo: khoét đúng chỗ bức tranh */
  const sh = new T.Shape([[-B / 2, by - H / 2], [B / 2, by - H / 2], [B / 2, by + H / 2], [-B / 2, by + H / 2]].map(a => new T.Vector2(...a))); const w2 = 3.5, h2 = TRANH.h / 2; sh.holes.push(new T.Path([[-w2, -h2], [-w2, h2], [w2, h2], [w2, -h2]].map(a => new T.Vector2(...a))));
  const bG = new T.ShapeGeometry(sh), bp = bG.attributes.position, uv = bG.attributes.uv; for (let i = 0; i < bp.count; i++) uv.setXY(i, bp.getX(i) / B + .5, (bp.getY(i) - by) / H + .5); const tb = anh('g-bao'); tb.anisotropy = 16; const bao = them(bG, son('#fff8ea', { map: tb }), 0, 0, 0);
  for (const s of [-1, 1]) { const d = them(new T.SphereGeometry(.42, 16, 12), dinh, s * (B / 2 - 1), by + H / 2 - .7, .3); ghim.push(d.position); }
  /* khung tranh nổi quanh lỗ */
  const vk = son('#b98a34', { roughness: .35, metalness: .4 }); for (const s of [-1, 1]) { them(new T.BoxGeometry(7.5, .26, .5), vk, 0, s * (h2 + .13), .1); them(new T.BoxGeometry(.26, TRANH.h, .5), vk, s * (w2 + .13), 0, .1); }
  /* chỉ đỏ nối các dữ kiện */
  const Gc = goi(), N = [[0, 1], [0, 4], [0, 12], [2, 13], [2, 6], [3, 13], [3, 7], [1, 5], [5, 8], [6, 7], [7, 9], [1, 10], [3, 11], [4, 12]]; for (const [a, b] of N) { const p = ghim[a], q = ghim[b], m = p.clone().lerp(q, .5); m.y -= p.distanceTo(q) * .045; m.z += .5; ong(Gc, [p.clone().setZ(p.z + .25), m, q.clone().setZ(q.z + .25)], .085, .085, 24, 5); }
  ong(Gc, [V(12.6, 31.6, Z + 6), V(14, 25, 84), V(12, 10, 50), V(8.6, -2, 22), V(6, -6, 7), V(3.2, -4.4, 1.6), V(1.6, -3.2, .3), V(.9, -2.7, -1.2)], .16, .12, 160, 7);
  const chi = them(luoi(Gc), son('#c80f0a', { roughness: .6, emissive: '#3a0302' }));
  /* bàn, màn hình đang dừng ở 99%, đèn bàn, ghế, máy ảnh trên chân */
  const toi = son('#17130f', { roughness: .5 }), gb = son('#3c2413', { roughness: .5 }); them(new T.BoxGeometry(46, 1.4, 17), gb, 47, -17, 14); for (const [x, z] of [[26, 7], [68, 7], [26, 21], [68, 21]]) them(new T.BoxGeometry(1.4, 15, 1.4), gb, x, -25, z);
  const man = ve(640, 380, (x, w, h) => { x.fillStyle = '#0c0d10'; x.fillRect(0, 0, w, h); x.fillStyle = '#1d2026'; x.fillRect(14, 14, 400, 220); const c = ['#3f7fd0', '#d06a3f', '#57a86a', '#c9a13a', '#8a5bc0']; for (let i = 0; i < 8; i++) { let a = 14; while (a < 610) { const l = 14 + r() * 90; x.fillStyle = c[(r() * 5) | 0]; x.globalAlpha = .85; x.fillRect(a, 250 + i * 15, Math.min(l, 620 - a), 12); a += l + r() * 26; } } x.globalAlpha = 1; x.fillStyle = '#e8e2d2'; x.font = '700 74px "Xanh Mono",monospace'; x.fillText('99%', 446, 120); x.font = '22px "Xanh Mono",monospace'; x.fillText('đang xuất…', 446, 156); x.fillStyle = '#c4170f'; x.fillRect(430, 244, 3, 124); });
  const mh = them(new T.BoxGeometry(23, 14, .8), toi, 48, -6, 9); mh.rotation.y = -.42; const ma = them(P(21.6, 12.8), new T.MeshBasicMaterial({ map: man }), 0, 0, .45, 0); mh.add(ma); them(new T.BoxGeometry(2, 5, 2), toi, 48, -14, 9); them(new T.BoxGeometry(20, .6, 6), toi, 45, -16, 17.5).rotation.y = -.3;
  { const G = goi(); ong(G, [V(66, -16, 9), V(68, -7, 8), V(63, 1, 9), V(56, 3, 11)], .3, .3, 30, 8); them(luoi(G), toi); const c = them(new T.ConeGeometry(3.2, 4.4, 24, 1, true), son('#a3271a', { side: T.DoubleSide }), 54.5, 2, 11.5); c.rotation.z = -.5; }
  { const G = goi(), c = V(-50, -9, 26); for (let i = 0; i < 3; i++) { const a = i / 3 * 6.28 + .5; ong(G, [c, V(c.x + Math.cos(a) * 9, SAN, c.z + Math.sin(a) * 9)], .5, .4, 4, 8); } them(luoi(G), toi); const m = them(new T.BoxGeometry(7, 5, 4.4), toi, c.x, c.y + 3.4, c.z); m.rotation.y = 2.5; const o = them(new T.CylinderGeometry(2, 2.2, 5, 24).rotateX(Math.PI / 2), toi, 0, 0, 4); m.add(o); const k = them(new T.CircleGeometry(1.7, 24), new T.MeshStandardMaterial({ color: '#1b2c55', roughness: .1, metalness: .8 }), 0, 0, 6.55); m.add(k); }
  them(new T.BoxGeometry(11, 1.4, 11), son('#2b2a30'), 40, -20.5, 33); them(new T.BoxGeometry(11, 13, 1.4), son('#2b2a30'), 40, -12, 39); them(new T.CylinderGeometry(.6, .6, 11), toi, 40, -26.5, 33);
  /* đèn: chụp thả rọi vào bảng, và hắt vàng cam */
  const den = new T.SpotLight('#ffc27a', 3.1, 0, 1.0, .85, 0); den.position.set(6, 32, 40); den.target.position.set(0, -4, 0); den.castShadow = true; den.shadow.mapSize.set(2048, 2048); den.shadow.camera.near = 5; den.shadow.camera.far = 120; den.shadow.bias = -.002; den.shadow.radius = 5;
  const hat = new T.PointLight('#ff8a3a', 1100, 0, 1.9); hat.position.set(56, -1, 16); const mhD = new T.PointLight('#6aa0ff', 260, 0, 1.9); mhD.position.set(40, -7, 20); g.add(den, den.target, hat, mhD, new T.HemisphereLight('#6d6a8a', '#6b3c1c', .9));
  { const c = them(new T.ConeGeometry(4.6, 4, 32, 1, true), son('#20313a', { side: T.DoubleSide }), 6, 30, 40, 0); them(new T.CylinderGeometry(.12, .12, 6), toi, 6, 33, 40, 0); const b = them(new T.SphereGeometry(1.2, 16, 12), new T.MeshBasicMaterial({ color: '#ffe2b0' }), 6, 29, 40, 0); }
  return { g };
}
