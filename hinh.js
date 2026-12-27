// Hình khối dùng chung: khung ảnh, con mắt, đọc mô hình
import { T, da, goi, ong, luoi, re, mau } from './chat.js';
export const V = (x, y, z) => new T.Vector3(x, y, z), R = (a, b) => a + Math.random() * (b - a), kep = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const em = x => { x = kep(x); return x * x * (3 - 2 * x); }, tien = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
export const DO = ['#1a0206', '#7d0510', '#e01a12', '#ff5a1c', '#ffd23a'], XUONG = ['#0b0710', '#4d7a35', '#c9d64a', '#f6efcf', '#ffffff'], XANH = ['#03040f', '#0a1c6b', '#1447e6', '#49b4f5', '#e8fbff'], LUC = ['#04100a', '#0d3f2e', '#2f8f3a', '#a6d930', '#f7ffb0'], VANG = ['#140805', '#7a2a08', '#e8900f', '#ffd21f', '#fffbd8'];
export const tl = new T.TextureLoader(), anh = f => { const t = tl.load('media/' + f + '.jpg'); t.anisotropy = 4; return t; };

/* khung hình: ảnh/phim có viền mực và viền xương, cong nhẹ */
export function khung(tex, w, h, o = {}) {
  const g = new T.Group(), G = goi(), n = 5, p = [], k = .06 * Math.min(w, h);
  const goc = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
  goc.forEach(([x, y], a) => { const [x2, y2] = goc[(a + 1) % 4]; for (let i = 0; i < n; i++) { const t = i / n; p.push(V((x + (x2 - x) * t) * w / 2 + R(-k, k) * .5, (y + (y2 - y) * t) * h / 2 + R(-k, k) * .5, R(0, k))); } }); p.push(p[0].clone());
  ong(G, p, k * .8, k * .8, 120, 7, .35);
  goc.forEach(([x, y]) => { for (let i = 0; i < 3; i++) re(G, V(x * w / 2, y * h / 2, 0), V(x * R(.4, 1), y * R(.4, 1), R(-.6, .2)), Math.min(w, h) * R(.3, .6), k * .6, 1); });
  const vien = new T.Mesh(luoi(G), da(o.b || XUONG, { s: 2 / w, k: 7, gan: '#d01515', suong: o.suong, fd: o.fd }));
  const m = new T.Mesh(new T.PlaneGeometry(w, h, 1, 1), new T.ShaderMaterial({ side: T.DoubleSide, uniforms: { t: { value: tex }, uF: { value: mau(o.suong || '#0a2bd0') }, uFd: { value: o.fd ?? 0 }, uH: { value: 0 }, uSang: { value: 1 } },
    vertexShader: 'varying vec2 v;varying vec3 w;void main(){v=uv;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',
    fragmentShader: 'varying vec2 v;varying vec3 w;uniform sampler2D t;uniform vec3 uF;uniform float uFd,uH,uSang;void main(){vec3 c=texture2D(t,v).rgb*uSang;c=(c-.5)*1.06+.5+uH*.1;float d=length(cameraPosition-w);gl_FragColor=vec4(mix(c,uF,1.-exp(-d*d*uFd*uFd)),1.);}' }));
  g.add(vien, m); g.userData = { m, vien }; return g;
}
/* tranh treo tường bình thường: khung gỗ, viền giấy trắng, lưng áp sát tường (z = 0), mặt quay về +z */
export function tranhTreo(tex, w, h, o = {}) {
  const g = new T.Group(), le = Math.min(w, h) * .09, kh = Math.min(w, h) * .075, W = w / 2 + le, H = h / 2 + le, s = new T.Shape(), lo = new T.Path(), den = o.den ?? { value: 1 };
  s.moveTo(-W - kh, -H - kh); s.lineTo(W + kh, -H - kh); s.lineTo(W + kh, H + kh); s.lineTo(-W - kh, H + kh); s.closePath(); lo.moveTo(-W, -H); lo.lineTo(-W, H); lo.lineTo(W, H); lo.lineTo(W, -H); lo.closePath(); s.holes.push(lo);
  const u = { den, go: { value: mau(o.go || '#5a3218') } }, vs = 'varying vec3 p,n;varying vec2 v;void main(){p=position;n=normal;v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
  const vien = new T.Mesh(new T.ExtrudeGeometry(s, { depth: .07, bevelEnabled: true, bevelThickness: .03, bevelSize: .025, bevelSegments: 2 }).translate(0, 0, .035), new T.ShaderMaterial({ uniforms: u, vertexShader: vs, fragmentShader: 'varying vec3 p,n;uniform float den;uniform vec3 go;void main(){float l=.42+.75*max(dot(normalize(n),vec3(0.,.8,.6)),0.);float t=.9+.1*sin((abs(p.x)>abs(p.y)?p.x:p.y)*90.+sin(p.x*7.+p.y*5.)*3.);gl_FragColor=vec4(go*l*t*1.5*den,1.);}' }));
  const bong = new T.Mesh(new T.PlaneGeometry(W * 2 + kh * 7, H * 2 + kh * 7), new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { q: { value: new T.Vector2(W + kh, H + kh) }, r: { value: kh * 2.4 } }, vertexShader: vs, fragmentShader: 'varying vec3 p,n;uniform vec2 q;uniform float r;void main(){vec2 d=abs(p.xy)-q+.02;float k=length(max(d,0.));gl_FragColor=vec4(0.,0.,0.,.5*(1.-smoothstep(0.,r,k)));}' })); bong.position.set(0, -kh * .9, .008);
  const giay = new T.Mesh(new T.PlaneGeometry(W * 2, H * 2), new T.ShaderMaterial({ uniforms: { den, q: { value: new T.Vector2(W, H) } }, vertexShader: vs, fragmentShader: 'varying vec3 p,n;uniform float den;uniform vec2 q;void main(){vec2 d=q-abs(p.xy);float b=.8+.2*smoothstep(0.,.05,min(d.x,q.y-p.y));gl_FragColor=vec4(vec3(.93,.9,.82)*b*den,1.);}' })); giay.position.z = .03;
  const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.ShaderMaterial({ uniforms: { t: { value: tex }, uSang: den }, vertexShader: vs, fragmentShader: 'varying vec3 p,n;varying vec2 v;uniform sampler2D t;uniform float uSang;void main(){gl_FragColor=vec4(texture2D(t,v).rgb*uSang,1.);}' })); m.position.z = .04;
  g.add(bong, vien, giay, m);
  if (o.ten) { const c = document.createElement('canvas'); c.width = 512; c.height = 96; const x = c.getContext('2d'), tx = new T.CanvasTexture(c), ve = () => { x.fillStyle = '#ffce3a'; x.fillRect(0, 0, 512, 96); x.fillStyle = '#14181c'; x.textAlign = 'center'; x.font = '600 58px "Saira Condensed"'; x.fillText(o.ten, 256, 68, 470); tx.needsUpdate = true; }; ve(); document.fonts.ready.then(ve); const b = new T.Mesh(new T.PlaneGeometry(.96, .18), m.material.clone()); b.material.uniforms = { t: { value: tx }, uSang: den }; b.position.set(0, -H - kh - .22, .03); g.add(b); }
  g.userData = { m, vien, den }; return g;
}
const MI = /* glsl */`
uniform float uMo;
vec2 bo(float t){float x=1.55*cos(t),q=max(1.-x*x/2.4025,0.),c=-.26*q,u=.86*pow(q,.62)+.05*x*q,d=-.52*pow(q,.75);float y=sin(t)>=0.?mix(c,u,uMo):mix(c,d,min(1.,uMo*1.15));return vec2(x,y+.07*x);}
float ga(float a,float b,float w){a=(a-b)/w;return exp(-a*a);}
vec3 mat(float t,float s){vec2 e=bo(t);vec2 D=normalize(vec2(cos(t)*1.35,sin(t)));float up=smoothstep(-.1,.5,sin(t));
 float gai=1.+.5*pow(abs(sin(t*3.5+.6)),9.)+.35*pow(abs(sin(t*6.+1.)),14.);float r=pow(s,1.35)*mix(3.,4.3*gai,s*s);vec2 p=e+D*r;
 float z=sqrt(max(2.72-dot(e,e),.12))+.05;z+=.17*ga(s,.055,.045)-.13*ga(s,.17,.05)*(.5+up)+.42*ga(s,.36,.13)*up+.26*ga(s,.33,.12)*(1.-up)-s*s*3.1;z+=.05*(vn(vec3(p*3.,2.))-.5);return vec3(p,z);}
`;
export function matLuoi(uMo, uG, uD, sm, lo = 0) {
  const L = new T.PlaneGeometry(1, 1, 300, 84); // uv.x -> góc, uv.y -> xa mép mi
  const da1 = da(XUONG, { s: 1.15, k: 10, w: .55, day: .75, u: { uMo, uSm: { value: sm } }, l: [-.5, .8, .7], side: T.DoubleSide, vh: MI + 'uniform float uSm;',
    dv: `float t=uv.x*6.28319,s=uv.y*uSm;vU.y=s;p=mat(t,s);vec3 a=mat(t+.012,s)-p,b=mat(t,s+.006)-p;n=normalize(cross(a,b));vP=p;`,
    fh: 'float ch(float x,float w){return 1.-smoothstep(w*.7,w,abs(x));}',
    fp: `float t=vU.x*6.28319,s=vU.y;float up=smoothstep(-.2,.4,sin(t));
     if(s<.1){C1=vec3(.45,.02,.04);C2=vec3(.9,.12,.06);C3=vec3(1.,.42,.1);C4=vec3(1.,.85,.3);}
     float x=smoothstep(.45,.95,s+(f-.5)*.35);C1=mix(C1,vec3(.03,.1,.42),x);C2=mix(C2,vec3(.05,.28,.9),x);C3=mix(C3,vec3(.25,.7,.96),x);C4=mix(C4,vec3(.85,.98,1.),x);
     float y=smoothstep(.12,.0,abs(s-.24)-.04)*up;C1=mix(C1,vec3(.5,.13,.02),y);C2=mix(C2,vec3(.95,.52,.05),y);C3=mix(C3,vec3(1.,.82,.12),y);`,
    df: `float n1=fract(t*22.)-.5;float D=length(vec2(n1*.5,(s-.135)*26.));c=mix(c,vec3(.04,0.,.05),1.-smoothstep(.13,.17,D));
     float n2=fract(t*9.)-.5;vec2 q2=vec2(n2,(s-.262)*15.);float D2=length(q2*vec2(1.,1.));c=mix(c,vec3(.04,0.,.05),1.-smoothstep(.33,.36,D2));c=mix(c,vec3(.93,.1,.05),1.-smoothstep(.24,.27,D2));c=mix(c,vec3(1.,.9,.7),1.-smoothstep(.05,.08,length(q2-vec2(-.08,.08))));
     c=mix(c,vec3(.04,0.,.05),ch(s-.104,.006)+ch(s-.318,.004)+ch(s-.332,.003)+ch(s-.52-.03*sin(t*12.),.004));` });
  const mi = new T.Mesh(L, da1); mi.frustumCulled = false;
  const nhan = new T.Mesh(new T.SphereGeometry(1.62, 96, 64), da(XUONG, { s: 1.4, k: 5, day: 0, rim: 0, u: { uG, uD, uMo }, l: [-.4, .9, .6], fh: 'uniform vec3 uG;uniform float uD,uMo;',
    df: `vec3 m=normalize(vP);float an=acos(clamp(dot(m,uG),-1.,1.));vec3 X=normalize(cross(vec3(0,1,0),uG)),Y=cross(uG,X);float th=atan(dot(m,Y),dot(m,X));
     float vv=abs(vn(vec3(th*5.,an*3.,1.)+vn(vP*6.)*1.4)-.5);c=mix(c,vec3(.9,.08,.06),(1.-smoothstep(.0,.05,vv))*smoothstep(.62,1.,an));
     float I=.6,pu=.19+uD*.4+.01*sin(uT*3.);float r=an/I;${lo ? "if(an<pu)discard;" : ""}float fi=vn(vec3(th*24.,r*2.2,uT*.1))*.6+vn(vec3(th*60.,r*5.,2.))*.4;
     vec3 ir=mix(vec3(1.,.72,.05),vec3(.95,.2,.05),smoothstep(.36,.5,r+(fi-.5)*.3));ir=mix(ir,vec3(.05,.72,.62),smoothstep(.5,.62,r+(fi-.5)*.35));ir=mix(ir,vec3(.55,.98,.6),smoothstep(.45,.6,fi)*smoothstep(.5,.7,r));ir=mix(ir,vec3(.02,.12,.5),smoothstep(.8,.95,r+(fi-.5)*.2));
     ir=mix(ir,vec3(.02,0.,.05),(1.-smoothstep(.0,.05,abs(fi-.42)))*.75);ir=mix(ir,vec3(1.,.95,.8),1.-smoothstep(.012,.022,abs(r-.52)));
     c=mix(ir,c,smoothstep(.985,1.,r));c=mix(c,vec3(.02,0.,.05),1.-smoothstep(.03,.05,abs(r-1.)));c=mix(vec3(.015,.005,.03),c,smoothstep(pu,pu+.012,an));
     vec3 h=m-normalize(vec3(-.34,.42,.86));float st=1./(1.+pow(abs(h.x)*60.,1.)+pow(abs(h.y)*9.,1.5))+1./(1.+pow(abs(h.y)*60.,1.)+pow(abs(h.x)*9.,1.5));c=mix(c,vec3(1.),smoothstep(.55,.8,st)+(1.-smoothstep(.085,.1,length(h))));
     c*=mix(.45,1.,smoothstep(.95,.55,vP.y/1.62+(1.-uMo)));` }));
  nhan.name = 'mat';
  // lông mi: gai cong
  const G = { p: [], n: [], u: [], i: [], a: [] }; const lm = [];
  for (let i = 0; i < 34; i++) lm.push([.16 + i / 33 * 2.82, R(.75, 1.25) * (1 - .35 * Math.abs(i - 16) / 17)]); for (let i = 0; i < 20; i++) lm.push([3.45 + i / 19 * 2.4, R(.3, .52)]);
  lm.forEach(([t, l]) => { const b = G.p.length / 3; for (let i = 0; i <= 8; i++) for (let j = 0; j < 4; j++) { G.p.push(t, i / 8, j / 4 * 6.283); G.n.push(0, 0, 1); G.u.push(l, R(0, 1)); } for (let i = 0; i < 8; i++) for (let j = 0; j < 4; j++) { const a = b + i * 4 + j, c = b + i * 4 + (j + 1) % 4; G.i.push(a, a + 4, c, a + 4, c + 4, c); } });
  const long = new T.Mesh(luoi(G), da(['#050208', '#08030c', '#140614', '#3a0a18', '#d8341c'], { u: { uMo }, side: T.DoubleSide, day: 0, rim: .5, vh: MI,
    dv: `float t=position.x,k=position.y,a=position.z,l=uv.x;vec3 e=mat(t,.03);vec2 D=normalize(vec2(cos(t)*1.1,sin(t)));float dn=sin(t)>0.?mix(-1.1,1.,uMo):1.;vec3 h=normalize(vec3(D.x*.9,D.y*dn*.8,1.));
     p=e+h*l*k+vec3(D.x*.3,D.y*dn*.75,-.25)*l*k*k;float be=.045*(1.-k)+.002;p+=be*(cos(a)*normalize(vec3(-D.y,D.x,0.))+sin(a)*vec3(0,0,1));n=normalize(vec3(cos(a),sin(a),.6));vP=p;` })); long.frustumCulled = false;
  return { mi, nhan, long };
}
/* ảnh sản phẩm lấy từ E:/Kho video/8. Anh san pham: ANH treo trong hầm, ANH_THEM chỉ ở trang cuối */
export const ANH = [['anh-pringles', 'Pringles', 1500, 1000], ['anh-banh-trung-thu', 'Bánh trung thu Bảo Ngọc', 997, 1500], ['anh-cocoon', 'Cocoon', 1500, 1000], ['anh-chinsu-lua', 'Chin-su', 1000, 1500], ['anh-cocoon-duong', 'Cocoon', 1500, 991], ['anh-pringles-bay', 'Pringles', 1000, 1500], ['anh-tra-linh', 'Trà Linh 88', 1500, 1000], ['anh-chinsu-rot', 'Chin-su', 1000, 1500], ['anh-armaf', 'Club de Nuit', 1500, 1000]];
export const ANH_THEM = [['anh-trung-thu-hop', 'Bánh trung thu Bảo Ngọc', 1000, 1500], ['anh-chinsu-dan', 'Chin-su', 1500, 1000], ['anh-cocoon-nuoc', 'Cocoon', 1000, 1500], ['anh-tra-linh-cung-ly', 'Trà Linh 88', 1120, 1500], ['anh-chinsu-bay', 'Chin-su', 1000, 1500], ['anh-cocoon-bot', 'Cocoon', 1000, 1500], ['anh-pringles-co', 'Pringles', 1000, 1500], ['anh-armaf-dung', 'Club de Nuit', 1000, 1500], ['anh-tra-linh-chai', 'Trà Linh 88', 1000, 1500]];
const w_ = k => k.userData.m.geometry.parameters.width > 2;
export async function docLuoi(f) { const s64 = atob((await import('./media/' + f)).default), u8 = new Uint8Array(s64.length); for (let i = 0; i < s64.length; i++) u8[i] = s64.charCodeAt(i); const b = u8.buffer, [v, n] = new Uint32Array(b, 0, 2), g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(b, 8, v * 3), 3)); g.setAttribute('normal', new T.BufferAttribute(new Float32Array(b, 8 + v * 12, v * 3), 3)); g.setAttribute('uv', new T.BufferAttribute(new Float32Array(v * 2), 2)); g.setIndex(new T.BufferAttribute(new Uint32Array(b, 8 + v * 24, n), 1)); return g; }
export const vaoLuoi = (G, m) => new T.Mesh(luoi(G), m);
/* nhà đổ nát: nóc vỡ, nghiêng, ngập một nửa */
export function nhaVo(ds, o = {}) { const n = ds.length, m = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1, 5, 7, 5).translate(0, .5, 0), da(XUONG, { s: .5, k: 5, w: .35, day: .25, gan: '#2f8f3a', rim: 0, l: [-.7, .8, .5], ...o, vh: 'varying vec3 vL;varying float vId;', dv: 'vL=position;\n#ifdef USE_INSTANCING\nvId=float(gl_InstanceID);\n#endif\nif(p.y>.7){float e=vn(vec3(p.x*4.+vId*7.,p.z*4.,vId));p.y-=(p.y-.7)*2.2*e;}', fh: 'varying vec3 vL;varying float vId;' + (o.fh || ''),
  fp: 'float h=h13(vec3(vId,2.,5.));if(h<.26){C1=vec3(.05,.12,.5);C2=vec3(.1,.35,.9);C3=vec3(.4,.75,.98);}else if(h<.4){C1=vec3(.05,.25,.17);C2=vec3(.2,.55,.25);C3=vec3(.7,.86,.25);}else if(h<.5){C1=vec3(.5,.13,.02);C2=vec3(.95,.55,.08);C3=vec3(1.,.82,.2);}',
  df: 'if(vL.y<.72){vec2 w=vec2((abs(vL.x)>.499?vL.z:vL.x)*5.+.5,vL.y*9.);vec2 a=abs(fract(w)-.5);float o9=step(a.x,.27)*step(a.y,.28);c=mix(c,vec3(.05,.04,.16),o9*.9);}' + (o.df || '') }), n), q = new T.Object3D(); ds.forEach(([x, y, z, w, h, rx, ry, rz], i) => { q.position.set(x, y, z); q.rotation.set(rx, ry, rz); q.scale.set(w, h, w); q.updateMatrix(); m.setMatrixAt(i, q.matrix); }); m.frustumCulled = false; return m; }
/* bàn tay khổng lồ: mỗi ngón cuộn theo cung tròn ngay trong shader */
const NG = [[[-1.55, 1.75, 0], [-.16, 1, 0], 4.3, .6], [[-.5, 2.05, .05], [-.03, 1, 0], 4.9, .62], [[.56, 1.95, .03], [.09, 1, 0], 4.5, .59], [[1.52, 1.45, -.05], [.24, 1, 0], 3.5, .5], [[-1.75, -1.1, .35], [-.8, .66, .12], 3.6, .7]];
export function banTay(geo, SU) {
  const P = geo.attributes.position, n = P.count, aB = new Float32Array(n * 3), aD = new Float32Array(n * 3), aZ = new Float32Array(n * 3), aI = new Float32Array(n * 2), p = V(0, 0, 0), q = V(0, 0, 0);
  const N = NG.map(([b, d, L, r], i) => { const D = V(...d).normalize(), z = i === 4 ? V(.62, .1, .78) : V(0, 0, 1); z.addScaledVector(D, -z.dot(D)).normalize(); return { b: V(...b), D, z, L, r }; });
  for (let i = 0; i < n; i++) { p.fromBufferAttribute(P, i); let m = -1, best = 9; N.forEach((g, k) => { q.copy(p).sub(g.b); const d = q.dot(g.D); if (d <= 0) return; const l = q.addScaledVector(g.D, -d).length() / g.r; if (l < 1.75 && l < best) { best = l; m = k; } }); if (m < 0) { aI[i * 2] = -1; continue; } const g = N[m]; g.b.toArray(aB, i * 3); g.D.toArray(aD, i * 3); g.z.toArray(aZ, i * 3); aI[i * 2] = m; aI[i * 2 + 1] = g.L; }
  for (const [k, v, s] of [['aB', aB, 3], ['aD', aD, 3], ['aZ', aZ, 3], ['aI', aI, 2]]) geo.setAttribute(k, new T.BufferAttribute(v, s));
  const g = new T.Group(), uCo = { value: [.5, .35, .4, .6, .5] }, uMo = { value: 0 }, uG = { value: V(0, 0, 1) }, uD = { value: 0 }, uTan = { value: 0 }; /* uTan 0..1: bàn tay tan thành bụi */
  const da_ = new T.Mesh(geo, da(XUONG, { s: .8, k: 11, w: .75, day: .75, gan: '#2f8f3a', suong: SU, fd: .0065, l: [.6, .7, .55], u: { uCo, uTan }, fh: 'uniform float uTan;', df: 'if(uTan>.001){float t9=vn(vW*1.7)*.8+vn(vW*6.)*.2;if(t9<uTan)discard;c=mix(c,vec3(1.,.86,.5),smoothstep(.09,.0,t9-uTan));}', vh: 'attribute vec3 aB,aD,aZ;attribute vec2 aI;uniform float uCo[5];', dv: `if(aI.x>-.5){int k=int(aI.x+.5);float A=max(k==0?uCo[0]:k==1?uCo[1]:k==2?uCo[2]:k==3?uCo[3]:uCo[4],.002),L=aI.y;vec3 r=p-aB;float d=dot(r,aD);vec3 re=r-aD*d;float w9=dot(re,aZ);vec3 sd=re-aZ*w9;float th=A*min(d/L,1.),R=L/A,du=max(d-L,0.);float cs=cos(th),sn=sin(th);p=aB+sd+aD*(R*sn)+aZ*(R*(1.-cs))+(aZ*cs-aD*sn)*w9+(aD*cs+aZ*sn)*du;float nd=dot(n,aD),nz=dot(n,aZ);n=n-aD*nd-aZ*nz+(aD*cs+aZ*sn)*nd+(aZ*cs-aD*sn)*nz;}`,
    fp: 'float dt=smoothstep(3.4,6.6,vP.y+(f-.5)*2.);C1=mix(C1,vec3(.5,.03,.06),dt);C2=mix(C2,vec3(.93,.16,.06),dt);C3=mix(C3,vec3(1.,.55,.14),dt);C4=mix(C4,vec3(1.,.88,.4),dt);float ct=smoothstep(-2.4,-6.,vP.y+(f-.5)*2.);C1=mix(C1,vec3(.03,.1,.45),ct);C2=mix(C2,vec3(.06,.3,.92),ct);C3=mix(C3,vec3(.3,.72,.98),ct);' })); da_.frustumCulled = false;
  const M = matLuoi(uMo, uG, uD, .5), mat = new T.Group(); mat.add(M.mi, M.nhan, M.long); mat.scale.setScalar(.62); mat.position.set(.05, -.1, .1); g.add(da_, mat); mat.visible = false; return { g, uCo, uMo, uG, uD, uTan, mat };
}
/* giải mã mô hình 3D Vương miện gai (pos int16*1000, nrm int8*127, col uint8, tag uint8, idx uint32) */
export async function docVmg(ten) {
  const s = atob((await import('./media/' + ten)).default), u8 = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u8[i] = s.charCodeAt(i);
  const b = u8.buffer, [nv, ni] = new Uint32Array(b, 0, 2); let o = 8;
  const al = () => { if (o % 4) o += 4 - (o % 4); };
  const p16 = new Int16Array(b, o, nv * 3), p = new Float32Array(nv * 3); for (let i = 0; i < p.length; i++) p[i] = p16[i] / 1000; o += nv * 6; al();
  const n8 = new Int8Array(b, o, nv * 3), n = new Float32Array(nv * 3); for (let i = 0; i < n.length; i++) n[i] = n8[i] / 127; o += nv * 3; al();
  const c8 = new Uint8Array(b, o, nv * 3), c = new Float32Array(nv * 3); for (let i = 0; i < c.length; i++) c[i] = c8[i] / 255; o += nv * 3; al();
  const t8 = new Uint8Array(b, o, nv), t = new Float32Array(nv); for (let i = 0; i < nv; i++) t[i] = t8[i]; o += nv; al();
  const idx = new Uint32Array(b, o, ni);
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.BufferAttribute(p, 3));
  g.setAttribute('normal', new T.BufferAttribute(n, 3));
  g.setAttribute('color', new T.BufferAttribute(c, 3));
  g.setAttribute('aTag', new T.BufferAttribute(t, 1));
  g.setIndex(new T.BufferAttribute(idx, 1));
  return g;
}
