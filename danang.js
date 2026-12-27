// Đà Nẵng ban đêm: nhà cửa, đường, sông lấy từ bản đồ thật. Đơn vị trong file này là mét, gốc ở giữa cầu Rồng.
import { T, ON, gio, texCo, AR_TRI } from './chat.js';
import { V } from './hinh.js';
import PHO from './media/thanhpho.js';

export const M = 21; // 1 mét = 21 đơn vị của thế giới (vì con mắt trong tờ báo là gốc)
export const TOA = { x: -486, z: -402, san: 64, cao: 96 }; // toà nhà chỉ sáng một phòng
export const GOC = V(486 * M, -32.5 - TOA.san * M, 109 + 402 * M); // chỗ đặt cả thành phố trong thế giới
const R = (a, b) => a + Math.random() * (b - a);

/* media/caurong.js: số phần, rồi [số đỉnh, số chỉ mục] từng phần, rồi đỉnh int16 (2 cm một nấc) và chỉ mục uint32 */
async function docCau() {
  const s = atob((await import('./media/caurong.js')).default), u8 = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u8[i] = s.charCodeAt(i); const b = u8.buffer, n = new Uint32Array(b, 0, 1)[0], h = new Uint32Array(b, 4, n * 2), o = {}; let p = 4 + n * 8;
  ['than', 'than2', 'dau', 'vay', 'mat', 'den', 'tru', 'chan'].forEach((k, i) => { const [v, c] = [h[i * 2], h[i * 2 + 1]], q = new Int16Array(b, p, v * 3), f = new Float32Array(v * 3); for (let j = 0; j < f.length; j++) f[j] = q[j] / 50; p += Math.ceil(v * 6 / 4) * 4; const G = new T.BufferGeometry(); G.setAttribute('position', new T.BufferAttribute(f, 3)); G.setIndex(new T.BufferAttribute(new Uint32Array(b, p, c), 1)); p += c * 4; if (i < 2) G.computeVertexNormals(); else G.setAttribute('normal', new T.BufferAttribute(new Float32Array(v * 3), 3)); o[k] = G; }); return o;
}

export async function DaNang() {
  const g = new T.Group(); g.position.copy(GOC); g.scale.setScalar(M);
  const u = { uT: gio, uC: { value: new T.Vector2(-180, -120) }, uR: { value: 4000 }, uCam: { value: V(0, 0, 0) }, uDen: { value: 1 }, t: { value: null }, uArTex: { value: texCo() } };
  const CHUNG = /* glsl */`${ON} ${AR_TRI} uniform float uT,uR,uDen; uniform vec2 uC; uniform vec3 uCam; uniform sampler2D uArTex; varying vec3 vC;
   float sang(vec3 p){float d=length(p.xz-uC),n=(fb(vec3(p.xz*.011,uT*.15))-.5)*.5;return 1.-smoothstep(.62,1.,d/max(uR,1.)+n);}
   vec3 suong(vec3 c,vec3 p){float d=length(p-uCam);vec3 f=mix(vec3(.012,.026,.075),vec3(.075,.06,.085),exp(-max(p.y,0.)*.012));return mix(c,f,1.-exp(-d*d*2.1e-7));}
   vec3 arSon(vec3 c,vec3 p,vec3 n,float sc,float st){vec4 b=_arTri(uArTex,p*sc,normalize(n+vec3(1e-5,0.,0.)));vec3 tn=mix(vec3(.9,.94,1.08),vec3(1.1,.97,.88),b.r);c*=mix(vec3(1.),tn*(.84+.32*b.g),st);float ed=1.-smoothstep(.0,.22,b.a);c+=c*ed*st*.22;return c;}`;

  /* ---- nhà ---- */
  const P = [], U = [], I = [], X = [], nap = (...a) => { const b = P.length / 3; return b; };
  const tuong = (x0, z0, x1, z1, y0, y1, id, tl, u0 = 0) => { const b = P.length / 3, L = Math.hypot(x1 - x0, z1 - z0); P.push(x0, y0, z0, x1, y0, z1, x1, y1, z1, x0, y1, z0); U.push(u0, y0, u0 + L, y0, u0 + L, y1, u0, y1); for (let i = 0; i < 4; i++) I.push(id, tl); X.push(b, b + 1, b + 2, b, b + 2, b + 3); };
  /* bản đồ thật có nhà vẽ chồng nhau (2.281 cặp tường trùng mặt, trong đó có toà cao bên trái toà nhà tối) nên hai mặt tường tranh nhau và nháy: bỏ nhà trùng, còn lại thu vào mỗi nhà một chút khác nhau */
  const TRUNG = {}, bo = new Set(), khoa = n => { let x = 0, z = 0, k = (n.length - 1) / 2; for (let i = 1; i < n.length; i += 2) { x += n[i]; z += n[i + 1]; } return Math.round(x / k / 10) + ',' + Math.round(z / k / 10); }; PHO.forEach((n, i) => { const k = khoa(n), j = TRUNG[k]; if (j === undefined) TRUNG[k] = i; else if (PHO[j][0] >= n[0]) bo.add(i); else { bo.add(j); TRUNG[k] = i; } });
  for (const [so_, n] of PHO.entries()) { if (bo.has(so_)) continue; let h = n[0]; const p = []; for (let i = 1; i < n.length; i += 2) p.push(new T.Vector2(n[i] / 10, n[i + 1] / 10)); { const m = p.reduce((a, b) => a.add(b), new T.Vector2()).divideScalar(p.length), thu = .08 + .55 * (so_ * .618034 % 1); p.forEach(a => { const l = a.distanceTo(m); a.lerp(m, Math.min(.2, thu / Math.max(l, .1))); }); } const c = p[0], id = Math.random(), tl = Math.random() < .2 ? R(.45, .8) : R(.08, .4);
    if (Math.abs(c.x - TOA.x) < 150 && c.y > TOA.z - 10 && c.y < 120) h = Math.min(h, 40); // chừa đường bay
    p.forEach((a, i) => { const b = p[(i + 1) % p.length]; tuong(a.x, a.y, b.x, b.y, 0, h, id, tl); });
    const b = P.length / 3; p.forEach(a => { P.push(a.x, h, a.y); U.push(-9, -9); I.push(id, 0); }); T.ShapeUtils.triangulateShape(p, []).forEach(f => X.push(b + f[0], b + f[1], b + f[2])); }
  { const { x, z, cao, san } = TOA, w = 13, d = 24, c0 = x - 2.5, c1 = x + 2.5, y0 = san + .6, y1 = san + 3.17; // mặt trước khoét đúng một ô cửa
    tuong(x - w, z, c0, z, 0, cao, .5, 0); tuong(c1, z, x + w, z, 0, cao, .5, 0, 3.2 * 5); tuong(c0, z, c1, z, 0, y0, .5, 0); tuong(c0, z, c1, z, y1, cao, .5, 0);
    tuong(x + w, z, x + w, z - d, 0, cao, .5, 0); tuong(x - w, z - d, x - w, z, 0, cao, .5, 0); tuong(x + w, z - d, x - w, z - d, 0, cao, .5, 0); tuong(x - w - .6, z + .6, x + w + .6, z + .6, cao, cao + 1.2, .5, 0);
    const b = P.length / 3; P.push(x - w, cao, z, x + w, cao, z, x + w, cao, z - d, x - w, cao, z - d); U.push(-9, -9, -9, -9, -9, -9, -9, -9); for (let i = 0; i < 4; i++) I.push(.5, 0); X.push(b, b + 1, b + 2, b, b + 2, b + 3); }
  const G = new T.BufferGeometry(); G.setAttribute('position', new T.Float32BufferAttribute(P, 3)); G.setAttribute('uv', new T.Float32BufferAttribute(U, 2)); G.setAttribute('aI', new T.Float32BufferAttribute(I, 2)); G.setIndex(X);
  const daNha = guong => new T.ShaderMaterial({ side: T.DoubleSide, uniforms: u, vertexShader: `${ON} attribute vec2 aI;uniform float uT;varying vec2 vU;flat varying vec2 vI;varying vec3 vC;void main(){vU=uv;vI=aI;vC=position;vec3 p=position;${guong ? 'p.x+=sin(p.y*.55+uT*2.1)*(.5+p.y*.03);p.z+=sin(p.y*.31+uT*1.3)*.8;' : ''}gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
    fragmentShader: `${CHUNG} varying vec2 vU;flat varying vec2 vI;void main(){vec3 c;float s=sang(vC);if(vU.x<-5.){c=vec3(.016,.026,.06)+.02*vn(vC*.2);}else{
      vec2 w=vU/vec2(3.2,3.4),f=fract(w),id=floor(w);float mo=smoothstep(.35,1.1,max(fwidth(w.x),fwidth(w.y)));float h=h13(vec3(id,floor(vI.x*911.)));
      float o=step(.2,f.x)*step(f.x,.84)*step(.24,f.y)*step(f.y,.8);float bat=step(1.-vI.y,h);vec3 mau=mix(vec3(1.,.5,.14),vec3(1.,.74,.36),h13(vec3(id.yx,3.)));mau=mix(mau,vec3(.55,.75,1.),step(.93,h13(vec3(id,8.))));
      float nhay=.75+.5*h13(vec3(id,floor(vI.x*70.)));vec3 kinh=vec3(.012,.02,.045);c=vec3(.018,.028,.062)*(.8+.5*vn(vec3(vU*.3,1.)));vec3 ro=mix(c,mix(kinh,mau*nhay*1.3,bat),o);vec3 xa=mix(c,mau*.95,vI.y*.5);c=mix(ro,xa,mo);
      c+=vec3(.55,.25,.07)*exp(-vC.y*.13)*.55;if(vI.y==0.)c+=vec3(.012,.02,.045)*(.6+.9*smoothstep(0.,96.,vC.y))+vec3(.03,.045,.08)*o*(1.-mo)*h;}
      c=arSon(c,vC,normalize(cross(dFdx(vC),dFdy(vC))+vec3(0.,1e-4,0.)),.018,.78);c=suong(c,vC);c*=s;gl_FragColor=vec4(c${guong ? '*vec3(.8,.75,.8)' : ''},1.);}` });
  const nha = new T.Mesh(G, daNha(0)), bong = new T.Mesh(G, daNha(1)); bong.scale.y = -1; bong.position.y = -1; bong.renderOrder = -2; g.add(nha, bong);

  /* ---- mặt đất và sông ---- */
  const im = new Image(); im.src = 'media/dat.jpg'; await im.decode(); const tx = new T.Texture(im); tx.generateMipmaps = true; tx.minFilter = T.LinearMipmapLinearFilter; tx.anisotropy = 8; tx.needsUpdate = true; u.t.value = tx;
  const vC = 'varying vec3 vC;varying vec2 v;void main(){vC=position;v=vec2(position.x,-position.z)/3400.+.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
  const dat = new T.Mesh(new T.PlaneGeometry(3400, 3400).rotateX(-Math.PI / 2), new T.ShaderMaterial({ uniforms: u, vertexShader: vC, fragmentShader: `${CHUNG} varying vec2 v;uniform sampler2D t;void main(){vec3 k=texture2D(t,v).rgb;if(k.b>.5)discard;float s=sang(vC);vec3 c=vec3(.01,.018,.042)+.012*vn(vC*.05);c+=vec3(1.,.42,.1)*(smoothstep(.1,.9,k.r)*.55);c+=vec3(1.,.5,.16)*textureLod(t,v,5.).r*.18;c=arSon(c,vC,vec3(0.,1.,0.),.008,.65);c=suong(c,vC);gl_FragColor=vec4(c*s,1.);}` }));
  const nuoc = new T.Mesh(new T.PlaneGeometry(3400, 3400).rotateX(-Math.PI / 2).translate(0, -.6, 0), new T.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, vertexShader: vC, fragmentShader: `${CHUNG} varying vec2 v;uniform sampler2D t;void main(){if(texture2D(t,v).b<.45)discard;float s=sang(vC);vec2 q=vC.xz;float n=fb(vec3(q.x*.05,q.y*.16,uT*.35)),m=vn(vec3(q.x*.22,q.y*.9,uT*.9));vec3 c=vec3(.008,.022,.06)+vec3(.02,.05,.11)*smoothstep(.45,.8,n);
     float bo=textureLod(t,v+vec2((n-.5)*.004,.012),4.).r;c+=vec3(1.,.5,.16)*bo*(.35+.9*smoothstep(.55,.8,m));float ca=exp(-pow(q.y/46.,2.))*step(-350.,q.x)*step(q.x,195.);c+=vec3(1.,.6,.14)*ca*(.1+.62*smoothstep(.5,.82,m));c=arSon(c,vC+vec3(uT*.6,0.,0.),vec3(0.,1.,0.),.011,.72);c=suong(c,vC);gl_FragColor=vec4(c*s,.42+.58*(1.-s));}` })); nuoc.renderOrder = -1; g.add(dat, nuoc);

  /* ---- cầu Rồng: mô hình từ file SketchUp của Nam, đúng tỉ lệ thật, nhịp 64 + 128 + 200 + 128 + 72 m ---- */
  const cv = document.createElement('canvas'); cv.width = 32; cv.height = 32; { const x = cv.getContext('2d'), k = x.createRadialGradient(16, 16, 0, 16, 16, 16); k.addColorStop(0, '#fff'); k.addColorStop(.18, '#fff9'); k.addColorStop(1, '#fff0'); x.fillStyle = k; x.fillRect(0, 0, 32, 32); }
  const dom = new T.CanvasTexture(cv), RO = await docCau();
  const vCau = (guong, phang) => `uniform float uT;varying vec3 vC,vN;void main(){vC=position;vN=${phang ? 'vec3(0.)' : 'normal'};vec3 p=position;${guong ? 'p.x+=sin(p.y*.7+uT*2.1)*1.1;' : ''}gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`, PH = phang => phang ? 'vec3 N=normalize(cross(dFdx(vC),dFdy(vC)));' : 'vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;';
  /* thân, đầu, đuôi, vây: thép vàng, đèn hắt từ mặt cầu lên */
  const vang = (guong, phang, tay) => new T.ShaderMaterial({ side: T.DoubleSide, uniforms: u, vertexShader: vCau(guong, phang), fragmentShader: `${CHUNG} varying vec3 vN;void main(){float s=sang(vC);${PH(phang)}vec3 E=normalize(uCam-vC);${phang ? 'if(dot(N,E)<0.)N=-N;' : ''}
     vec4 _b=_arTri(uArTex,vC*.045,N);N=normalize(N+(_b.rgb-.5)*.28);
     float duoi=.5-.5*N.y,ben=.5+.5*dot(N,normalize(vec3(.35,.1,.9)*vec3(1.,1.,sign(E.z)))),bong_=pow(max(dot(reflect(-E,N),normalize(vec3(.2,-.35,.9*sign(E.z)))),0.),22.);float chay=.86+.22*sin(vC.x*.03-uT*1.3);
     vec3 c=mix(vec3(.3,.1,.012),vec3(1.,.6,.1),clamp(.12+.62*ben*ben+.42*duoi*exp(-max(vC.y-6.,0.)*.03),0.,1.))*chay;c+=vec3(1.,.86,.5)*bong_*.55;c=mix(c,vec3(.95,.9,.78)*(.25+.6*ben),${tay});c=arSon(c,vC,N,.045,.85);c=mix(vec3(.02,.03,.06),c,uDen);c=suong(c,vC);gl_FragColor=vec4(c*s*${guong ? '.62' : '1.'},1.);}` });
  /* mặt cầu, trụ, cột đèn: bê tông tối, mặt đường ăn ánh đèn, mép lượn sóng chạy một dải đèn */
  const beTong = guong => new T.ShaderMaterial({ side: T.DoubleSide, uniforms: u, vertexShader: vCau(guong, 1), fragmentShader: `${CHUNG} varying vec3 vN;void main(){float s=sang(vC);${PH(1)}if(dot(N,uCam-vC)<0.)N=-N;float az=abs(vC.z);
     vec3 c=vec3(.035,.045,.08)*(.6+.8*max(dot(N,normalize(vec3(.3,.5,.8))),0.));float mat_=smoothstep(.6,.95,N.y)*step(3.,vC.y);float cot=.55+.45*cos(vC.x*6.2832/29.81+2.1);c+=vec3(1.,.55,.2)*mat_*(.16+.2*cot*smoothstep(4.,15.,az));c+=vec3(1.,.93,.8)*mat_*.3*smoothstep(.12,.05,abs(az-9.))*step(.45,fract(vC.x*.12));
     float mep=smoothstep(.55,.2,abs(N.y))*smoothstep(12.,14.5,az)*step(1.,vC.y);c+=vec3(1.,.5,.13)*mep*.42;c+=vec3(1.,.5,.14)*(1.-smoothstep(.0,14.,vC.y))*.05;c=arSon(c,vC,N,.028,.75);c=suong(c,vC);gl_FragColor=vec4(c*s*${guong ? '.7' : '1.'},1.);}` });
  const lop = { than: [0, 0], than2: [0, 0], dau: [1, 0], vay: [1, .22], mat: 1, den: 1, tru: 1, chan: [1, 0] };
  for (const k in lop) for (const guong of [0, 1]) { if (guong && (k === 'chan' || k === 'den')) continue; const q = lop[k], m = new T.Mesh(RO[k], q === 1 ? beTong(guong) : vang(guong, q[0], q[1].toFixed(2))); if (guong) { m.scale.y = -1; m.position.y = -1.2; m.renderOrder = -2; } g.add(m); }
  for (const s of [-1, 1]) { const m = new T.Mesh(new T.SphereGeometry(.55, 12, 10), new T.MeshBasicMaterial({ color: '#ff4a16' })); m.position.set(180.9, 25.2, s * 2.6); g.add(m); }
  /* cao độ mặt đường theo x, và hai đoạn dốc nối vào phố */
  const X0 = -376, X1 = 216.6, cao_ = new Float32Array(34).fill(-1); { const p = RO.mat.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = Math.abs(p.getZ(i)), y = p.getY(i), k = Math.round((x - X0) / (X1 - X0) * 33); if (z > 4 && z < 14 && k >= 0 && k < 34) cao_[k] = Math.max(cao_[k], y); } let t = [...cao_].map((y, i) => [i, y]).filter(q => q[1] > 0); for (let i = 0; i < 34; i++) if (cao_[i] < 0) { const l = t.filter(q => q[0] < i).pop() ?? t[0], r = t.find(q => q[0] > i) ?? t[t.length - 1]; cao_[i] = l[0] === r[0] ? l[1] : l[1] + (r[1] - l[1]) * (i - l[0]) / (r[0] - l[0]); } }
  const caoMat = x => { if (x < X0) return Math.max(1.2, cao_[0] + (x - X0) * .055); if (x > X1) return Math.max(1.2, cao_[33] - (x - X1) * .055); const k = (x - X0) / (X1 - X0) * 33, i = Math.min(32, k | 0); return cao_[i] + (cao_[i + 1] - cao_[i]) * (k - i); };
  { const P2 = [], I2 = [], them = (a, b2) => { const n = 24; for (let i = 0; i <= n; i++) { const x = a + (b2 - a) * i / n, y = caoMat(x), b = P2.length / 3; P2.push(x, -1, -17, x, y, -17, x, y, 17, x, -1, 17); if (i) for (let k = 0; k < 3; k++) I2.push(b - 4 + k, b - 3 + k, b + 1 + k, b - 4 + k, b + 1 + k, b + k); } }; them(-560, X0 + .5); them(X1 - .5, 440); const G2 = new T.BufferGeometry(); G2.setAttribute('position', new T.Float32BufferAttribute(P2, 3)); G2.setAttribute('normal', new T.Float32BufferAttribute(new Float32Array(P2.length), 3)); G2.setIndex(I2); g.add(new T.Mesh(G2, beTong(0))); }

  /* ---- đèn đường: nhặt điểm từ chính mặt bản đồ, đèn trên cầu nằm đúng đầu cột ---- */
  const k = document.createElement('canvas'); k.width = k.height = 680; const kx = k.getContext('2d', { willReadFrequently: true }); kx.drawImage(im, 0, 0, 680, 680); const px = kx.getImageData(0, 0, 680, 680).data, D = [], DS = [];
  for (let i = 0; i < 90000 && D.length < 9000; i++) { const a = Math.random() * 680 | 0, b = Math.random() * 680 | 0, q = (b * 680 + a) * 4, x = a * 5 - 1700, z = b * 5 - 1700; if (px[q] > 120 && px[q + 2] < 90 && !(Math.abs(z) < 22 && x > -560 && x < 440)) { D.push(x + R(-2, 2), 7, z + R(-2, 2)); DS.push(R(.6, 1.2), 0); } }
  { const p = RO.den.attributes.position, c = {}; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), q = Math.round((x + 376) / 29.81) + (z > 0 ? 'a' : 'b'); if (!c[q] || y > c[q][1]) c[q] = [x, y, z]; } for (const q in c) { const [x, y, z] = c[q]; D.push(x, y - .3, z - Math.sign(z) * 2.4); DS.push(1.25, 0); } for (const [a, b] of [[-560, -376], [240, 440]]) for (let x = a; x < b; x += 26) for (const s of [-15, 15]) { D.push(x, caoMat(x) + 7, s); DS.push(1.1, 0); } }
  for (let i = 0; i < 84; i++) { const s = i % 2 ? 1 : -1; D.push(R(-560, 440), 1.1, s * R(5, 11.5)); DS.push(R(.35, .6), s * R(12, 22)); }
  const gd = new T.BufferGeometry(); gd.setAttribute('position', new T.Float32BufferAttribute(D, 3)); gd.setAttribute('s', new T.Float32BufferAttribute(DS, 2));
  const uMat = { value: [...Array(41)].map((_, i) => caoMat(-560 + i * 25)) };
  const uPx = { value: 900 }, den = new T.Points(gd, new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: { ...u, uPx, uMat, d: { value: dom } }, vertexShader: `attribute vec2 s;uniform float uPx,uT,uMat[41];varying vec3 vC;varying float k;void main(){vec3 p=position;k=s.y;if(s.y!=0.){p.x=mod(p.x+560.+uT*s.y,1000.)-560.;float q=(p.x+560.)/25.;int i=int(min(q,39.));p.y+=mix(uMat[i],uMat[i+1],q-float(i));}vC=p;vec4 m=modelViewMatrix*vec4(p,1.);m.xyz*=.95;float z=-m.z/${M}.;gl_PointSize=clamp(uPx*s.x*13./z,2.,70.);gl_Position=projectionMatrix*m;}`,
    fragmentShader: `${CHUNG} varying float k;uniform sampler2D d;void main(){float a=texture2D(d,gl_PointCoord).a;vec3 c=k<0.?vec3(1.,.16,.08):k>0.?vec3(1.,.95,.8):vec3(1.,.56,.2);gl_FragColor=vec4(c*a*sang(vC)*.85*exp(-length(vC-uCam)*.0006),1.);}` })); den.frustumCulled = false; g.add(den);

  /* quầng sáng của căn phòng, và lửa rồng */
  const ph = new T.Sprite(new T.SpriteMaterial({ map: dom, color: '#ff9a3a', blending: T.AdditiveBlending, transparent: true, depthWrite: false, depthTest: false })); ph.position.set(TOA.x, TOA.san + 1.9, TOA.z + 2); ph.scale.setScalar(46); g.add(ph);
  const NL = 260, ld = [...Array(NL)].map(() => [Math.random(), R(-1, 1), R(-1, 1), R(.7, 1.3)]), lg = new T.BufferGeometry(); lg.setAttribute('position', new T.Float32BufferAttribute(new Float32Array(NL * 3), 3)); lg.setAttribute('q', new T.Float32BufferAttribute(ld.flat(), 4));
  const uL = { value: 0 }, lua = new T.Points(lg, new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: { uT: gio, uPx, uL, d: { value: dom } }, vertexShader: `attribute vec4 q;uniform float uT,uPx,uL;varying float a;void main(){a=fract(q.x+uT*.9*q.w);vec3 p=vec3(185.+a*62.,23.4-a*3.+a*a*12.,0.)+vec3(0.,q.y,q.z)*a*13.;vec4 m=modelViewMatrix*vec4(p,1.);gl_PointSize=uPx*(10.+a*52.)*uL/(-m.z/${M}.);gl_Position=projectionMatrix*m;}`, fragmentShader: `varying float a;uniform float uL;uniform sampler2D d;void main(){float k=texture2D(d,gl_PointCoord).a;vec3 c=mix(vec3(1.,.85,.4),vec3(1.,.22,.03),smoothstep(.05,.7,a));gl_FragColor=vec4(c*k*(1.-a)*.5*uL,1.);}` })); lua.frustumCulled = false; g.add(lua);
  const vungRong = new T.Mesh(new T.BoxGeometry(545, 50, 40).translate(-80, 22, 0), new T.MeshBasicMaterial({ visible: false })); g.add(vungRong);

  /* trời đêm, dãy Sơn Trà (vệt cọ sơn Arcane, giữ nguyên bảng màu đêm Đà Nẵng) */
  const tr = new T.Mesh(new T.SphereGeometry(400, 48, 32), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, uniforms: u, vertexShader: 'varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}',
    fragmentShader: `${ON} ${AR_TRI} varying vec3 d;uniform float uT,uR;uniform sampler2D uArTex;void main(){vec3 n=normalize(d);float y=n.y;vec4 _b1=_arTri(uArTex,n*.9,n),_b2=_arTri(uArTex,n*2.2+vec3(.2,.6,.1),n);
     vec3 c=mix(vec3(.08,.066,.095),vec3(.012,.03,.09),smoothstep(-.02,.2,y+(_b1.g-.5)*.06));c=mix(c,vec3(.004,.01,.035),smoothstep(.15,.7,y));float m=fb(vec3(n.x*3.+uT*.01,n.y*8.,n.z*3.)+(_b1.rgb-.5)*.35);c+=vec3(.05,.045,.07)*smoothstep(.5,.75,m)*smoothstep(.6,.03,y);
     c*=mix(vec3(.88,.92,1.1),vec3(1.1,.94,.88),_b1.r)*(.86+.28*_b1.g)*(.92+.16*_b2.g);
     vec3 q=n*130.,i=floor(q);float r=h13(i);c+=step(.988,r)*smoothstep(.22,.0,length(fract(q)-.5))*smoothstep(.12,.4,y)*(.5+.4*sin(uT*2.+r*700.));
     float a=atan(n.x,-n.z);float nui=.035+.05*vn(vec3(a*3.,1.,0.))+.05*exp(-pow((a-.55)*2.4,2.));c=mix(c,vec3(.014,.022,.05)*(.85+.3*_b2.r),smoothstep(.004,-.004,y-nui));gl_FragColor=vec4(c*smoothstep(40.,1500.,uR),1.);}` })); tr.frustumCulled = false; tr.renderOrder = -10;
  let phun = 0;
  return { g, tr, u, vungRong, phunLua() { phun = 3.2; }, up(dt, cam, cao, gan) { g.worldToLocal(u.uCam.value.copy(cam.position)); uPx.value = cao; phun = Math.max(0, phun - dt); uL.value += (Math.min(1, phun) - uL.value) * (1 - Math.exp(-5 * dt)); lua.visible = uL.value > .01; ph.material.opacity = Math.max(0, .95 - gan * 1.15); ph.visible = ph.material.opacity > .01; } };
}
