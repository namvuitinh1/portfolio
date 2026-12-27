// Bên trong bức tranh: con mắt dõi theo người xem, con ngươi là miệng đường hầm. Đi tới đâu sáng tới đó.
import { T, da, troi, goi, ong, luoi, re, gio, mau } from './chat.js';
import { V, R, kep, em, DO, XUONG, LUC, anh, tranhTreo, matLuoi, ANH } from './hinh.js';
import { TRANH } from './phong.js';
import { matChi } from './chi.js';
const P = [V(0, 0, -.8), V(0, 0, -6)]; for (let i = 1; i < 12; i++) P.push(V(Math.sin(i * .85) * 5, -Math.sin(i * .6) * 3.4, -6 - i * 9.4)); P.push(V(P[12].x * .6, P[12].y, -118), V(P[12].x * .5, P[12].y, -125));
export const DUONG = new T.CatmullRomCurve3(P), CUOI = P[P.length - 1];
/* sợi chỉ trong hầm: chỗ chỉ ra khỏi miệng hầm (CHI_CUOI) là chỗ khonglo.js nối tiếp xuống thành phố */
const diemChi = u => { const p = DUONG.getPointAt(u), i = u * 90; return V(p.x + .75 * Math.sin(i * .17) * Math.min(1, u * 9), p.y - .55 - 1.35 * Math.min(1, u * 9) + .22 * Math.sin(i * .29), p.z); };
export const CHI_CUOI = diemChi(1);
export function Tranh() {
  const g = new T.Group(), mat = new T.Group(), ham = new T.Group(), uMo = { value: 1 }, uG = { value: V(0, 0, 1) }, uD = { value: 0 };
  /* khuôn: chỗ duy nhất trên tờ báo nhìn xuyên được vào trong */
  const khuon = new T.Mesh(new T.PlaneGeometry(TRANH.w, TRANH.h), new T.ShaderMaterial({ depthFunc: T.AlwaysDepth, stencilWrite: true, stencilRef: 1, stencilFunc: T.EqualStencilFunc, vertexShader: 'void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'void main(){gl_FragDepth=1.;gl_FragColor=vec4(0.,0.,0.,1.);}' }));
  khuon.renderOrder = 5.5; const to = new T.Mesh(khuon.geometry, new T.MeshBasicMaterial({ color: '#000', depthWrite: false, stencilWrite: true, stencilRef: 1, stencilZPass: T.ReplaceStencilOp })); to.renderOrder = 5; to.position.z = khuon.position.z = -.02; g.add(khuon, to);
  const troi1 = troi({ a: '#04135a', b: '#0b3fe8', c: '#0a1a55', e: '#2aa9ff', pd: [.62, .34, -1], pr: .36, set: .55 }); mat.add(troi1);
  const m = matLuoi(uMo, uG, uD, .62, 1), con = new T.Group(); con.add(m.mi, m.nhan, m.long);
  const r1 = goi(), r2 = goi(); for (let i = 0; i < 22; i++) { const a = i / 22 * 6.283 + R(-.1, .1), d = V(Math.cos(a) * 1.3, Math.sin(a), R(-.6, .1)); re(i % 3 ? r1 : r2, d.clone().multiplyScalar(R(2, 2.8)).setZ(R(-2.4, -1)), d, R(3, 5), R(.08, .18), 2); }
  con.add(new T.Mesh(luoi(r1), da(DO, { s: 1.6, k: 6 })), new T.Mesh(luoi(r2), da(LUC, { s: 1.6, k: 6 }))); con.position.z = -2.2; mat.add(con); g.add(mat);
  /* đường hầm. Chỗ treo tranh tính trước để vách ở đó phẳng ra và dây leo tránh đi */
  const CHO = [...ANH.map((_, i) => [.15 + i * .088, i % 2 ? 1 : -1]), [.238, -1], [.414, -1], [.59, -1], [.766, -1]].map(([u, s]) => { const c = DUONG.getPointAt(u), t = DUONG.getTangentAt(u), n = V(-t.z, 0, t.x).normalize().multiplyScalar(s); return { u, n, p: c.clone().addScaledVector(n, 3.36) }; }), uTr = { value: CHO.map(c => c.p) };
  const uVao = { value: 0 }, SANG = 'float dz9=vW.z-cameraPosition.z;float sg9=smoothstep(2.5,-3.,dz9)*smoothstep(-17.,-3.5,dz9)*uVao;sg9*=.86+.14*vn(vec3(uT*5.,1.,1.));c*=sg9;', FV = 'uniform float uVao;', DAI = 520;
  const o = new T.Mesh(new T.TubeGeometry(DUONG, 560, 3.6, 96, false), da(['#16020a', '#5c0512', '#a81a12', '#e2561c', '#ffc04a'], { side: T.BackSide, mep: 0, u: { uVao, uTr }, fh: FV, s: .55, k: 13, w: .85, vh: 'uniform vec3 uTr[13];', day: .8, gan: '#1f8f7a', l: [.2, .8, .6], rim: 0,
    dv: `float a=uv.x*${DAI}.;p+=normal*(-3.6+1.02)*(1.-smoothstep(.0,.05,uv.x));float fo=pow(abs(sin(a*.27+sin(uv.y*6.283*3.)*.5)),6.)*smoothstep(.02,.07,uv.x)*smoothstep(1.,.96,uv.x);float w2=fb(position*.9),ph9=1.;for(int i=0;i<13;i++)ph9=min(ph9,smoothstep(1.7,3.,distance(position,uTr[i])));fo*=ph9;w2=mix(.42,w2,ph9);p-=normal*(fo*.6+(w2-.5)*1.3*smoothstep(.02,.07,uv.x)+.1*sin(uv.y*6.283*9.+a*.1));vP=p;n=normalize(normal+.9*vec3(vn(position*2.1)-.5,vn(position*2.1+5.)-.5,cos(a*.27)*fo));`,
    df: `float a=vU.x*${DAI}.;c=mix(c,vec3(.02,.2,.22),smoothstep(.12,.0,abs(sin(a*.27)))*.7);c*=vec3(1.05,.8,.75);${SANG}c*=.74;` })); ham.add(o);
  const G1 = goi(), G2 = goi(); for (let i = 0; i < 34; i++) { const u = R(.1, .95), c = DUONG.getPointAt(u), a = R(0, 6.28), d = V(Math.cos(a), Math.sin(a), 0), q = c.clone().addScaledVector(d, 3.4), e = c.clone().addScaledVector(V(Math.cos(a + R(.5, 1.1)), Math.sin(a + R(.5, 1.1)), 0), 3.4).add(V(0, 0, R(-5, -2))), k = q.clone().lerp(e, .5); if (CHO.some(t => [q, k, e].some(x => x.distanceTo(t.p) < 2.7))) continue; ong(i % 3 ? G1 : G2, [q, k, e], R(.05, .14), R(.04, .09), 24, 6, .3); if (i % 2) re(G1, q, d.clone().negate().add(V(0, 0, R(-1, 1))), R(.8, 1.5), .04, 1); }
  ham.add(new T.Mesh(luoi(G1), da(LUC, { s: 1.4, df: SANG, u: { uVao }, fh: FV })), new T.Mesh(luoi(G2), da(XUONG, { s: 1.4, df: SANG, u: { uVao }, fh: FV })));
  /* nối tiếp sợi chỉ trên bảng tin (phong.js), vắt qua mí dưới con mắt rồi chui vào con ngươi */
  const gc = goi(), dc = []; ong(gc, [V(1.6, -3.2, .3), V(1.2, -2.65, .12), V(.75, -1.9, .16), V(.4, -1.35, .2), V(.12, -.75, -.2), diemChi(0)], .118, .055, 90, 7); for (let i = 0; i <= 90; i++) dc.push(diemChi(i / 90)); ong(gc, dc, .055, .075, 700, 6);
  ham.add(new T.Mesh(luoi(gc), matChi([.24, .16, .2, -999], 135, { u: { uVao }, fh: 'uniform float uVao;', mo: 'max(smoothstep(3.,-1.,vW.z-cameraPosition.z)*max(smoothstep(-46.,-6.,vW.z-cameraPosition.z),smoothstep(-96.,-118.,vW.z))*uVao,smoothstep(-6.,-1.,vW.z))' })));
  /* ảnh sản phẩm: khung gỗ treo sát vách, tắt đèn cho tới khi có người đi tới */
  const treo = ANH.map(([f, ten, w, h], i) => { const { p, n } = CHO[i], cao = w > h ? 1.6 : 2.3, k = tranhTreo(anh(f), cao * w / h, cao, { den: { value: 0 }, ten }); k.position.copy(p).addScaledVector(n, -.5); k.lookAt(k.position.clone().sub(n)); k.rotateY((i % 2 ? 1 : -1) * .5); k.userData.ben = i % 2 ? 1 : -1; /* tranh xoay sẵn về phía người đang trượt tới, máy chỉ cần nghiêng nhẹ */ k.userData.m.userData = { f, ten }; ham.add(k); return k; });
  /* phim của Nam: bốn khung sáng đèn sẵn, treo ở vách đối diện các bức ảnh */
  const phim = CHO.slice(ANH.length).map(({ p, n }) => { const k = tranhTreo(null, 1.42, 2.52, { den: { value: 0 }, go: '#b01a10' }); k.position.copy(p).addScaledVector(n, -.5); k.lookAt(k.position.clone().sub(n)); k.rotateY(-.5); ham.add(k); return k; });
  const nap = new T.Mesh(new T.CircleGeometry(1.4, 32), new T.MeshBasicMaterial({ color: '#000', side: T.DoubleSide })); nap.position.z = -.95; nap.visible = false; ham.add(nap); g.add(ham);
  const ms = []; g.traverse(x => { if (x.isMesh && x !== khuon && x !== to) { x.renderOrder = x === troi1 ? 6 : 7; x.material.stencilWrite = true; x.material.stencilRef = 1; x.material.stencilFunc = T.EqualStencilFunc; ms.push(x.material); } });
  /* nhìn từ xa thì giấu ống hầm sau con mắt, chỉ để một đĩa đen làm con ngươi, không thì lòi mảng đen ra ngoài mí */ const nguoi = new T.Mesh(new T.CircleGeometry(.62, 40), new T.MeshBasicMaterial({ color: '#000', stencilWrite: true, stencilRef: 1, stencilFunc: T.EqualStencilFunc })); nguoi.position.z = -1.3; nguoi.renderOrder = 7; con.add(nguoi);
  let trong = null, nx = 0, ny = 0, chop = 4; const cr = V(0, 0, 0);
  return { g, ham, mat, treo, bien: phim.map(k => k.userData.m),  khuon, bam: treo.map(k => k.userData.m), up(dt, cam, s, doc) {
    const z = cam.position.z, t = z < 1.4; if (t !== trong) { trong = t; ms.forEach(m => { m.stencilFunc = t ? T.AlwaysStencilFunc : T.EqualStencilFunc; m.stencilWrite = !t; }); khuon.visible = to.visible = !t; } mat.visible = z > -1.05; { const xa = z > 5; for (const k of ham.children.slice(0, 3)) k.visible = !xa; { const G = ham.children[3].geometry, n = G.index ? G.index.count : G.attributes.position.count; G.setDrawRange(0, xa ? Math.round(n * 630 / 4830 / 3) * 3 : Infinity); } /* từ xa chỉ vẽ khúc chỉ ngoài con ngươi */ nguoi.visible = xa; con.scale.setScalar(1 - .16 * em(kep((z - 4.5) / 6))); } nap.visible = z < -1.3;
    /* con mắt nhìn đúng chỗ người xem đang đứng */
    cr.copy(cam.position).sub(con.position).normalize(); const k = kep((z - 1) / 8); nx += (kep(cr.x * 1.05, -.62, .62) * k - nx) * (1 - Math.exp(-6 * dt)); ny += (kep(cr.y * 1.05, -.4, .4) * k - ny) * (1 - Math.exp(-6 * dt)); uG.value.set(nx, ny, Math.sqrt(1 - nx * nx - ny * ny)); chop -= dt; uMo.value = z > 9 && chop < 0 ? kep(Math.abs(chop + .13) / .13) : 1; if (chop < -.26) chop = R(3, 7); uD.value = .5 * em(kep((6 - z) / 5)); uVao.value = em(kep((1.6 - z) / 4.5));
    for (const q of [...treo, ...phim]) { const d = q.position.z - z, m = d < .8 && d > -15 ? em(kep((d + 15) / 6)) : 0, u = q.userData; u.den.value += (m - u.den.value) * (1 - Math.exp(-3.2 * dt)); q.scale.setScalar(doc && u.m.geometry.parameters.width > 2 ? .78 : 1); q.visible = u.den.value > .004; } } };
}
