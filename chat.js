// Chất liệu và hình khối: phong cách sơn cọ Arcane (vệt cọ Voronoi nướng sẵn + chiếu ba mặt theo toạ độ vật).
import * as T from './vendor/three.module.min.js';

export const gio = { value: 0 };
export const mau = h => { const c = new T.Color(); c.setStyle(h); return c; };

export const ON = /* glsl */`
float h13(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(h13(i),h13(i+vec3(1,0,0)),f.x),mix(h13(i+vec3(0,1,0)),h13(i+vec3(1,1,0)),f.x),f.y),
  mix(mix(h13(i+vec3(0,0,1)),h13(i+vec3(1,0,1)),f.x),mix(h13(i+vec3(0,1,1)),h13(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){return vn(p)*.55+vn(p*2.03+7.1)*.29+vn(p*4.1+3.7)*.16;}
`;

/* Tạo một lần duy nhất texture vệt cọ Voronoi kéo dài, méo nhẹ và lặp liền mạch (256x256).
   RGB = màu ngẫu nhiên từng ô cọ (dùng lệch pháp tuyến & loang sắc/sáng); A = khoảng cách tới mép vệt (F2-F1). */
let _texCo = null;
export function texCo() {
  if (_texCo) return _texCo;
  const W = 256, GX = 12, GY = 24, data = new Uint8Array(W * W * 4);
  const hash = (ix, iy, s) => {
    const n = Math.sin(ix * 127.1 + iy * 311.7 + s * 74.7) * 43758.5453123;
    return n - Math.floor(n);
  };
  const TAU = Math.PI * 2;
  // Nướng sẵn điểm tâm và màu ID cho lưới tuần hoàn GX x GY
  const px = new Float32Array(GX * GY), py = new Float32Array(GX * GY);
  const cr = new Float32Array(GX * GY), cg = new Float32Array(GX * GY), cb = new Float32Array(GX * GY);
  for (let y = 0; y < GY; y++) for (let x = 0; x < GX; x++) {
    const k = y * GX + x;
    px[k] = .12 + .76 * hash(x, y, 1.3);
    py[k] = .12 + .76 * hash(x, y, 2.7);
    cr[k] = hash(x, y, 7.1);
    cg[k] = hash(x, y, 13.7);
    cb[k] = hash(x, y, 19.3);
  }
  for (let j = 0; j < W; j++) {
    const v = j / W;
    for (let i = 0; i < W; i++) {
      const u = i / W;
      // Méo nhẹ tuần hoàn để vệt cọ mềm và tự nhiên nhưng vẫn nối liền 4 cạnh
      const wx = .028 * Math.sin(v * TAU * 3 + .7) + .014 * Math.cos((u + v) * TAU * 5);
      const wy = .022 * Math.cos(u * TAU * 3 + 1.4) + .012 * Math.sin((u - v) * TAU * 4);
      const ux = ((u + wx) % 1 + 1) % 1 * GX;
      const uy = ((v + wy) % 1 + 1) % 1 * GY;
      const cx = Math.floor(ux), cy = Math.floor(uy);
      let d1 = 99, d2 = 99, best = 0;
      for (let oy = -1; oy <= 1; oy++) {
        const ny = ((cy + oy) % GY + GY) % GY;
        for (let ox = -1; ox <= 1; ox++) {
          const nx = ((cx + ox) % GX + GX) % GX;
          const k = ny * GX + nx;
          const dx = (cx + ox + px[k]) - ux;
          const dy = (cy + oy + py[k]) - uy;
          const d = dx * dx + dy * dy;
          if (d < d1) { d2 = d1; d1 = d; best = k; }
          else if (d < d2) { d2 = d; }
        }
      }
      const edge = Math.min(1, Math.max(0, (Math.sqrt(d2) - Math.sqrt(d1)) * 1.65));
      // Thêm chút sớ cọ rất mảnh theo chiều ngang ô
      const fiber = (.5 + .5 * Math.sin((u * 18 + v * 92 + cr[best] * 6.28))) * .08;
      const idx = (j * W + i) * 4;
      data[idx] = Math.min(255, Math.max(0, (cr[best] * .92 + fiber) * 255)) | 0;
      data[idx + 1] = Math.min(255, Math.max(0, (cg[best] * .92 + fiber) * 255)) | 0;
      data[idx + 2] = Math.min(255, Math.max(0, (cb[best] * .92 + fiber) * 255)) | 0;
      data[idx + 3] = Math.min(255, Math.max(0, edge * 255)) | 0;
    }
  }
  const t = new T.DataTexture(data, W, W, T.RGBAFormat);
  t.wrapS = t.wrapT = T.RepeatWrapping;
  t.generateMipmaps = true;
  t.minFilter = T.LinearMipmapLinearFilter;
  t.magFilter = T.LinearFilter;
  t.needsUpdate = true;
  _texCo = t;
  return t;
}

export const AR_TRI = /* glsl */`
vec4 _arTri(sampler2D tx, vec3 pos, vec3 nrm){
 vec3 w=pow(abs(nrm),vec3(4.));
 w/=max(w.x+w.y+w.z,.0001);
 return texture2D(tx,pos.zy)*w.x+texture2D(tx,pos.xz)*w.y+texture2D(tx,pos.xy)*w.z;
}
`;

/* Vật liệu sơn cọ Arcane dùng chung:
   b = [tối sâu, tối, vừa, sáng, chói]; giữ nguyên mọi uniform & biến GLSL (C0..C4, l, f, q, p, vP, vN, vW, vU, c, N, V, g, fr)
   để các file khác chèn mã (vh, dv, fh, fp, df) chạy nguyên vẹn. */
export function da(b, o = {}) {
  const u = {
    uT: gio, uC: { value: b.map(mau) }, uV: { value: mau(o.gan || '#e01818') }, uVein: { value: o.day ?? .5 },
    uS: { value: o.s ?? 1 }, uK: { value: o.k ?? 9 }, uW: { value: o.w ?? .7 },
    uL: { value: new T.Vector3(...(o.l || [-.62, .68, .55])).normalize() },
    uR: { value: mau(o.vien || '#ff4260') }, uRim: { value: o.rim ?? .8 },
    uF: { value: mau(o.suong || '#1a152e') }, uFd: { value: o.fd ?? .0 }, uMep: { value: o.mep ?? .8 },
    uH: { value: 0 }, uX: { value: 0 },
    uArTex: { value: texCo() }, uArLech: { value: o.lech ?? .26 }, uArLoang: { value: o.loang ?? .16 }, uArCanh: { value: o.canh ?? .38 },
    ...(o.u || {})
  };
  const m = new T.ShaderMaterial({
    side: o.side ?? T.FrontSide, uniforms: u, defines: o.def || {},
    vertexShader: `${ON} uniform float uT,uX,uH; varying vec3 vP,vN,vW,vArP,vArN; varying vec2 vU; ${o.vh || ''}
     void main(){vec3 p=position,n=normal; vU=uv; vP=p; ${o.dv || ''}
      vArP=p; vArN=length(n)>1e-4?normalize(n):vec3(0.,1.,0.);
      #ifdef USE_INSTANCING
       float _arI=float(gl_InstanceID);
       vArP+=vec3(fract(sin(_arI*12.9898)*43758.5453),fract(sin(_arI*78.233)*43758.5453),fract(sin(_arI*37.719)*43758.5453))*7.3;
       vec4 w=modelMatrix*instanceMatrix*vec4(p,1.); vN=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*n); vP=w.xyz;
      #else
       vec4 w=modelMatrix*vec4(p,1.); vN=normalize(mat3(modelMatrix)*n);
      #endif
      vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader: `${ON} ${AR_TRI}
     uniform float uT,uS,uK,uW,uVein,uRim,uFd,uH,uX,uMep,uArLech,uArLoang,uArCanh;
     uniform sampler2D uArTex;
     uniform vec3 uC[5],uV,uL,uR,uF;
     varying vec3 vP,vN,vW,vArP,vArN; varying vec2 vU; ${o.fh || ''}
     void main(){
      vec3 N=normalize(vN); if(!gl_FrontFacing)N=-N;
      vec3 V=normalize(cameraPosition-vW);
      vec3 p=vP*uS;
      vec3 q=p+1.1*vec3(fb(p+1.7),fb(p*1.1+9.2),vn(p*1.6+4.1));
      float f=fb(q*1.25);
      // Chiếu ba mặt vệt cọ theo toạ độ vật để vệt không trôi khi vật/máy di chuyển
      vec4 _arCo=_arTri(uArTex,vArP*(uS*.28),normalize(vArN+vec3(1e-5,0.,0.)));
      vec3 _arNp=normalize(N+(_arCo.rgb-.5)*uArLech);
      // Đèn chính ấm từ trái phía trước (hoà nhẹ với hướng uL riêng của từng vật)
      vec3 _arLk=normalize(mix(uL,vec3(-.62,.68,.55),.68));
      float l=dot(_arNp,_arLk)*.5+.5+(f-.5)*(uW*.42)+(_arCo.g-.5)*.14;
      vec3 C0=uC[0],C1=uC[1],C2=uC[2],C3=uC[3],C4=uC[4]; ${o.fp || ''}
      // Mảng sơn cọ chuyển mềm hơn bậc thang truyện tranh, không viền mực đen, không halftone
      vec3 c=mix(C1,C2,smoothstep(.18,.44,l));
      c=mix(c,C3,smoothstep(.44,.68,l));
      c=mix(c,C4,smoothstep(.72,.90,l));
      // Loang sắc ấm/lạnh và độ sáng từng ô cọ (±10-20%)
      vec3 _arTint=mix(vec3(.90,.94,1.08),vec3(1.10,.98,.88),_arCo.r);
      c*=_arTint*(1.+(_arCo.g-.5)*(uArLoang*1.6));
      // Gân (giữ biến g cho các file chèn df như trongtim.js)
      float g=1.-smoothstep(.0,.055,abs(vn(q*1.4+30.)-.5));
      c=mix(c,uV,g*uVein*.85);
      // Đèn chính ấm & vùng tối ngả xanh tím (không đen)
      float _arKey=smoothstep(.32,.86,dot(_arNp,_arLk)*.5+.5);
      c*=mix(vec3(.86,.84,.98),vec3(1.08,.97,.86),_arKey);
      float _arSh=1.-smoothstep(.06,.50,l);
      c=mix(c,max(c*vec3(.74,.70,.98),vec3(.095,.075,.18)),_arSh*.48);
      // Mép lồi quét sáng, kẽ lõm tối tím than (ước lượng độ cong màn hình + gờ vệt cọ)
      vec3 _arDxN=dFdx(N),_arDyN=dFdy(N),_arDxP=dFdx(vW),_arDyP=dFdy(vW);
      float _arDen=max(dot(_arDxP,_arDxP)+dot(_arDyP,_arDyP),1e-5);
      float _arCurv=clamp((dot(_arDxN,_arDxP)+dot(_arDyN,_arDyP))/_arDen*.14,-1.,1.);
      float _arEdge=clamp(_arCurv,0.,1.)*.65+(1.-smoothstep(.0,.22,_arCo.a))*.35;
      float _arCrease=clamp(-_arCurv,0.,1.)*.68+smoothstep(.58,.86,1.-l)*.32;
      c=mix(c,c*1.24+vec3(.055,.038,.02),_arEdge*uArCanh*.42);
      c=mix(c,vec3(.157,.063,.133),_arCrease*uArCanh*.38);
      // Viền đôi Arcane: hồng đỏ từ sau bên phải, xanh lơ từ sau bên trái (giữ biến fr cho df)
      float fr=1.-max(dot(_arNp,V),0.);
      float _arRm=smoothstep(.44,.84,fr);
      float _arRp=smoothstep(.08,.74,dot(_arNp,normalize(vec3(.72,.36,-.60)))*.5+.5);
      float _arRc=smoothstep(.08,.74,dot(_arNp,normalize(vec3(-.74,.30,-.62)))*.5+.5);
      float _arRs=mix(.42,1.,clamp(uRim,0.,1.));
      c+=vec3(1.,.26,.38)*_arRm*_arRp*.46*_arRs;
      c+=vec3(.14,.78,.96)*_arRm*_arRc*.40*_arRs;
      ${o.df || ''}
      c+=uH*.22*vec3(1.,.8,.3);
      float d=length(cameraPosition-vW);
      c=mix(c,uF,1.-exp(-d*d*uFd*uFd));
      gl_FragColor=vec4(c,1.);}`
  });
  m.u = u;
  return m;
}

/* Bầu trời nền sơn Arcane: xanh đêm chuyển tím than, vầng sơn cam đỏ, mảng cọ to, ít tàn lửa */
export function troi(o) {
  const u = {
    uT: gio, a: { value: mau(o.a) }, b: { value: mau(o.b) }, c: { value: mau(o.c) }, e: { value: mau(o.e) },
    pd: { value: new T.Vector3(...(o.pd || [0, .2, -1])).normalize() }, pr: { value: o.pr ?? .3 },
    p1: { value: mau(o.p1 || '#f0380f') }, p2: { value: mau(o.p2 || '#ffd21f') },
    set: { value: o.set ?? .6 }, sao: { value: o.sao ?? 1 }, vg: { value: o.vg ?? .9 },
    hc: { value: mau(o.chan || '#000') }, hz: { value: o.chan ? 1 : 0 },
    uArTex: { value: texCo() }
  };
  const m = new T.Mesh(new T.SphereGeometry(400, 48, 32), new T.ShaderMaterial({
    side: T.BackSide, depthWrite: false, uniforms: u,
    vertexShader: 'varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}',
    fragmentShader: `${ON} ${AR_TRI}
     varying vec3 d; uniform float uT,pr,set,sao,vg,hz; uniform vec3 hc,a,b,c,e,pd,p1,p2; uniform sampler2D uArTex;
     void main(){
      vec3 n=normalize(d);
      // Mảng cọ to chiếu ba mặt lên vòm trời
      vec4 _arB1=_arTri(uArTex,n*.85,n);
      vec4 _arB2=_arTri(uArTex,n*2.1+vec3(.3,.7,.1),n);
      vec3 q=n*2.0+vec3(uT*.008,0.,uT*.005);
      float w=fb(q+(_arB1.rgb-.5)*.35);
      // Nền xanh đêm -> tím than kiểu hoan_thien.py, pha nhẹ sắc điệu riêng của từng cảnh
      float t=clamp(.52-n.y*.65+(w-.5)*.28+(_arB1.g-.5)*.14,0.,1.);
      vec3 nenDem=mix(vec3(.095,.165,.255),vec3(.155,.095,.175),t);
      vec3 nenCanh=mix(a,c,smoothstep(.15,.85,n.y*.5+.5))*.28;
      vec3 k=mix(nenDem,nenCanh,.18);
      // Mảng cọ lớn tạo nhịp sáng tối ấm/lạnh
      k*=mix(vec3(.88,.92,1.08),vec3(1.08,.94,.90),_arB1.r)*(.88+.24*_arB1.g);
      k*=.92+.16*_arB2.g;
      // Vầng sơn cam đỏ (quầng mặt trời/hào quang sơn cọ theo hướng pd)
      float an=acos(clamp(dot(n,pd),-1.,1.));
      float rad=max(pr*1.55,.28);
      float dn=an/rad+(_arB1.r-.5)*.14+(w-.5)*.12;
      float fDia=smoothstep(1.06,.86,dn);
      vec3 dia=mix(vec3(.96,.72,.44),vec3(.78,.24,.16),clamp(dn,0.,1.));
      dia*=.90+.22*_arB2.r;
      k=mix(k,dia,fDia*.86);
      // Hào quang đỏ cam lan mềm quanh vầng sơn
      float gOut=exp(-pow(max(dn-.82,0.),2.)/.42);
      k+=vec3(.38,.14,.10)*gOut*(1.-fDia*.7);
      // Vầng cam mờ sát đường chân trời
      k+=vec3(.24,.09,.07)*exp(-abs(n.y+.02)*5.5)*(.7+.5*_arB1.g);
      // Ít tàn lửa nhỏ trôi nhẹ
      vec3 sp=n*34.+vec3(0.,-uT*.16,0.);
      vec3 si=floor(sp);
      float sr=h13(si+17.3);
      vec3 so=vec3(h13(si+3.1),h13(si+7.4),h13(si+11.9))*.6+.2;
      float ds=length(fract(sp)-so);
      float ember=step(.978,sr)*smoothstep(.14,.0,ds)*(.55+.45*sin(uT*2.4+sr*300.));
      k+=vec3(1.,.54,.24)*ember*(.55+.45*sao);
      // Giữ hoà chân trời khi cảnh truyền chan (dịu hơn để không xoá mất nền xanh tím)
      k=mix(k,mix(vec3(.18,.08,.14),hc,.38),hz*exp(-max(n.y,0.)*9.5)*.72);
      gl_FragColor=vec4(k,1.);}`
  }));
  m.frustumCulled = false; m.renderOrder = -10;
  return m;
}

/* Gom nhiều ống thuôn vào một lưới */
export function goi() { return { p: [], n: [], u: [], i: [] }; }
export function ong(G, pts, r0, r1, seg = 40, rad = 7, go = 0) {
  const cv = new T.CatmullRomCurve3(pts), fr = cv.computeFrenetFrames(seg), b = G.p.length / 3, P = new T.Vector3();
  for (let i = 0; i <= seg; i++) { const t = i / seg; cv.getPointAt(t, P); const r = (r0 + (r1 - r0) * Math.pow(t, .8)) * (1 + go * Math.sin(i * 1.7) * .5 + go * (Math.random() - .5));
    for (let j = 0; j <= rad; j++) { const a = j / rad * 6.28318, s = Math.sin(a), c = -Math.cos(a), N = fr.normals[i], B = fr.binormals[i], x = c * N.x + s * B.x, y = c * N.y + s * B.y, z = c * N.z + s * B.z;
      G.p.push(P.x + r * x, P.y + r * y, P.z + r * z); G.n.push(x, y, z); G.u.push(t, j / rad); } }
  for (let i = 0; i < seg; i++) for (let j = 0; j < rad; j++) { const a = b + i * (rad + 1) + j, c = a + rad + 1; G.i.push(a, c, a + 1, c, c + 1, a + 1); }
  return cv;
}
export function luoi(G) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(G.p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(G.n, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(G.u, 2)); g.setIndex(G.i); return g; }

/* Rễ: đi lang thang rồi chẻ nhánh */
export function re(G, a, d, dai, r, bac = 2, keo = null) {
  const p = [a.clone()], v = d.clone().normalize(), n = 7, buoc = dai / n;
  for (let i = 0; i < n; i++) { v.add(new T.Vector3(Math.random() - .5, Math.random() - .5, Math.random() - .5).multiplyScalar(.75)); if (keo) v.addScaledVector(keo, .16); v.normalize(); p.push(p[i].clone().addScaledVector(v, buoc)); }
  ong(G, p, r, r * .12, 26, 6, .16);
  if (bac > 0) for (let i = 2; i < n; i += 1 + (Math.random() * 2 | 0)) re(G, p[i], v.clone().add(new T.Vector3(Math.random() - .5, Math.random() - .5, Math.random() - .5).multiplyScalar(2)), dai * .5, r * (1 - i / n) * .7 + .003, bac - 1, keo);
}

/* Hậu kỳ: bỏ nét mực đen ở kieu 0 (Arcane), giữ nguyên kieu 1, 2, 3 (các thế giới lạc) */
export function hauky(r, nhe) {
  const rt = new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, samples: nhe ? 0 : 4, generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter, stencilBuffer: true, depthTexture: new T.DepthTexture(4, 4, T.UnsignedInt248Type, undefined, undefined, undefined, undefined, undefined, undefined, T.DepthStencilFormat) });
  const u = { t: { value: rt.texture }, z: { value: rt.depthTexture }, uT: gio, px: { value: new T.Vector2() }, toi: { value: 0 }, doe: { value: 0 }, loe: { value: 0 }, net: { value: 1 }, nf: { value: new T.Vector2(.1, 900) }, kieu: { value: 0 }, vien: { value: 0 }, ai: { value: 0 }, rung: { value: 0 }, as: { value: 1 } };
  const m = new T.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: u, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader: `${ON} varying vec2 v;uniform sampler2D t,z;uniform vec2 px,nf;uniform float uT,toi,doe,loe,net,rung,as,vien,ai,kieu;
    float L(vec2 p){float d=texture2D(z,p).x;return nf.x*nf.y/(nf.y-d*(nf.y-nf.x));}
    void main(){vec2 p=v;float hh=1./px.y;if(kieu>1.5&&kieu<2.5){vec2 o9=px*hh/200.;p=(floor(v/o9)+.5)*o9;}if(kieu>.5&&kieu<1.5){vec3 b9=vec3(v*vec2(px.y/px.x,1.)*26.,floor(uT*7.)*3.);p+=px*hh/810.*4.5*(vec2(vn(b9),vn(b9+40.))-.5);}p.x+=rung*(vn(vec3(v.y*60.,uT*30.,1.))-.5)*.05;
     vec2 o=(p-.5);float ca=dot(o,o)*.006+rung*.01;vec3 c=vec3(texture2D(t,p+o*ca).r,texture2D(t,p).g,texture2D(t,p-o*ca).b);
     // Bỏ nét mực theo chiều sâu ở kieu 0 (Arcane), chỉ chạy cho kieu 1 và 2
     if(kieu>.5&&kieu<2.5){
       vec2 e=px*(1.25+vien*4.);float d=L(p),q=(L(p+vec2(e.x,0))+L(p-vec2(e.x,0))+L(p+vec2(0,e.y))+L(p-vec2(0,e.y))-4.*d)/d;
       float ink=smoothstep(.035,.11,abs(q))*step(d,nf.y*.6);c=mix(c,mix(vec3(.03,.015,.06),vec3(1.),vien),min(1.,ink*net*(1.+vien)));
     }
     vec3 b=vec3(0);for(int i=2;i<7;i++)b+=max(textureLod(t,p,float(i)).rgb-.72,0.);c+=b*(kieu<.5?.18:.16);
     c=mix(vec3(dot(c,vec3(.3,.59,.11))),c,1.1);
     if(kieu<.5){vec3 sc=clamp(c,0.,1.);c=mix(c,sc*sc*(3.-2.*sc),.22);}
     if(ai>.001){float gl=dot(c,vec3(.3,.59,.11));vec3 tg=mix(mix(vec3(.36,.2,.95),vec3(.93,.35,.75),v.x+.25*sin(v.y*3.+uT)),vec3(.35,.8,1.),v.y*.6);c=mix(c,tg*(.55+.75*gl)+.12,ai*.92);}
     float g=h13(vec3(gl_FragCoord.xy,floor(uT*12.)));c+=(g-.5)*(kieu<.5?.034:.075);c*=1.-dot(o,o)*(kieu<.5?.42:.55);
     c=mix(c,vec3(1.,.97,.9),loe);
     if(kieu>.5&&kieu<1.5){float gl=dot(c,vec3(.3,.59,.11)),k9=810./hh;vec2 h9=gl_FragCoord.xy*k9+3.*vec2(vn(vec3(gl_FragCoord.xy*k9*.03,floor(uT*7.))));float s1=1.-smoothstep(.12,.2,abs(fract((h9.x+h9.y)/6.5)-.5)),s2=1.-smoothstep(.12,.2,abs(fract((h9.x-h9.y*1.1)/6.)-.5));float rd=smoothstep(.12,.45,c.r-max(c.g,c.b));
       vec3 gi=vec3(.965,.95,.9)-.05*vn(vec3(gl_FragCoord.xy*k9*.5,1.))-.04*vn(vec3(gl_FragCoord.xy*k9*.02,4.));float m9=max(max(s1*smoothstep(.72,.6,gl),s2*smoothstep(.45,.3,gl)),smoothstep(.2,.08,gl))*.82;vec3 o8=mix(gi,vec3(.13,.13,.16),m9);c=mix(o8,vec3(.88,.1,.05),rd);}
     else if(kieu>1.5&&kieu<2.5){vec2 q9=floor(gl_FragCoord.xy/(hh/200.));vec2 a9=mod(q9,4.);float b1=mod(a9.x,2.),b2=mod(a9.y,2.),b3=floor(a9.x/2.),b4=floor(a9.y/2.);float by=(4.*(mod(b1+b2,2.)*2.+b2)+(mod(b3+b4,2.)*2.+b4)+.5)/16.;float gl=dot(c,vec3(.3,.59,.11));c=mix(vec3(.05,.13,.1),vec3(.84,.96,.72),step(by,gl*1.12-.04));}
     float e9=length(o*vec2(1.,.9));c=mix(c,vec3(.75,.02,.01),doe*smoothstep(.34,.78,e9)*(.75+.25*sin(uT*9.)));c*=1.-toi;
     gl_FragColor=vec4(c,1.);}` });
  const q = new T.Mesh(new T.PlaneGeometry(2, 2), m); q.frustumCulled = false; const s = new T.Scene(); s.add(q); const k = new T.Camera();
  return { u, rt, co(w, h) { rt.setSize(w, h); u.px.value.set(1 / w, 1 / h); u.as.value = w / h; }, ve(canh, cam) { u.nf.value.set(cam.near, cam.far); r.setRenderTarget(rt); r.render(canh, cam); r.setRenderTarget(null); r.render(s, k); } };
}
export { T };
