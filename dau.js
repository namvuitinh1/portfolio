// Đầu người khổng lồ ("Vương miện gai"): mặt sơn cọ Arcane, vương miện gai xương, tóc dài đỏ cam với hoạ tiết dữ chạy dọc lọn.
// Đơn vị: đầu cao 3 (cằm y=0, đỉnh y=3), mặt hướng +z. Con mắt thứ ba được khonglo.js gắn tại (0, 2.12, 0.9).
import { T, da, goi, ong, luoi } from './chat.js';
import { V, R, kep, em } from './hinh.js';

//        y    rộng  trước  sau    tâm z
const K = [[0, .02, .6, .5, .55], [.05, .2, .84, .28, .5], [.16, .35, .95, 0, .3], [.32, .49, .955, -.3, .1], [.55, .66, .95, -.6, 0], [.85, .82, .96, -.86, -.05], [1.15, .93, .97, -1.05, -.08], [1.45, .985, 1.0, -1.18, -.1], [1.8, 1.01, 1.045, -1.26, -.1], [2.15, .99, 1.0, -1.26, -.12], [2.5, .87, .83, -1.1, -.13], [2.78, .62, .5, -.8, -.15], [2.94, .33, .17, -.5, -.16], [3, .01, -.15, -.19, -.17]];
const noi = (y, c) => { let i = 0; while (i < K.length - 2 && y > K[i + 1][0]) i++; const p = K[Math.max(0, i - 1)], a = K[i], b = K[i + 1], q = K[Math.min(K.length - 1, i + 2)], h = b[0] - a[0], t = kep((y - a[0]) / h), m0 = i ? (b[c] - p[c]) / (b[0] - p[0]) * h : (b[c] - a[c]), m1 = i < K.length - 2 ? (q[c] - a[c]) / (q[0] - a[0]) * h : (b[c] - a[c]), t2 = t * t, t3 = t2 * t; return (2 * t3 - 3 * t2 + 1) * a[c] + (t3 - 2 * t2 + t) * m0 + (3 * t2 - 2 * t3) * b[c] + (t3 - t2) * m1; };
const ga = (x, s) => Math.exp(-x * x / (s * s));

function be(y, a) { // điểm trên mặt da (không gờ mũ máy để giữ đầu người tự nhiên)
  const ca = Math.cos(a), sa = Math.sin(a), n = sa > 0 ? 2 + .4 * em(y / .9) : 2.05, k = 2 / n, W = noi(y, 1), zc = noi(y, 4);
  let x = W * Math.sign(ca) * Math.pow(Math.abs(ca), k), z = sa > 0 ? zc + (noi(y, 2) - zc) * Math.pow(sa, k) : zc - (zc - noi(y, 3)) * Math.pow(-sa, k);
  if (sa > 0) {
    const X = Math.abs(x), w = em(sa / .35); let d = 0;
    const ny = y < .82 ? em((y - .7) / .12) * .27 : .27 - .235 * Math.pow(kep((y - .82) / .62), .8);
    if (y > .68 && y < 1.7) d += Math.max(0, ny) * ga(x, .075 + .05 * ga(y - .83, .1)) * (1 - em((y - 1.44) / .25));
    d += .07 * ga(X - .115, .05) * ga(y - .81, .055);
    d -= .115 * ga(X - .39, .22) * ga(y - 1.34, .12); d += .045 * ga(X - .41, .15) * ga(y - 1.33, .08);
    d += .05 * ga(X - .6, .22) * ga(y - 1.07, .17); d += .035 * ga(X - .4, .3) * ga(y - 1.6, .08);
    d += .07 * ga(x, .17) * ga(y - .575, .045) + .085 * ga(x, .14) * ga(y - .47, .05) - .035 * ga(x, .2) * ga(y - .525, .016) - .04 * ga(x, .2) * ga(y - .37, .05) + .045 * ga(x, .16) * ga(y - .17, .11);
    d -= .05 * ga(X - .5, .16) * ga(y - .62, .2);
    z += d * w;
  }
  return [x, y, z];
}

/* Mặt "Vương miện gai" vẽ sơn cọ trên canvas: mắt vàng sắc, lông mày đỏ nâu, má ửng cam đỏ, hạt vàng hai má, môi đỏ thẫm */
function veMat() {
  const c = document.createElement('canvas'); c.width = c.height = 2048; const x = c.getContext('2d');
  x.setTransform(931, 0, 0, -931, 1024, 2048); x.lineCap = x.lineJoin = 'round';
  const MU = '#1c0c14';
  const co = (p, w0, w1, m = MU) => {
    x.fillStyle = m; const A = [], B = [];
    for (let i = 0; i <= 26; i++) {
      const t = i / 26, u = 1 - t;
      const X = u * u * p[0] + 2 * u * t * p[2] + t * t * p[4], Y = u * u * p[1] + 2 * u * t * p[3] + t * t * p[5];
      const dx = 2 * u * (p[2] - p[0]) + 2 * t * (p[4] - p[2]), dy = 2 * u * (p[3] - p[1]) + 2 * t * (p[5] - p[3]);
      const L = Math.hypot(dx, dy) || 1, w = (w0 + (w1 - w0) * t) * Math.pow(Math.sin(Math.PI * (.06 + .9 * t)), .6) / 2;
      A.push([X - dy / L * w, Y + dx / L * w]); B.unshift([X + dy / L * w, Y - dx / L * w]);
    }
    x.beginPath(); [...A, ...B].forEach((q, i) => i ? x.lineTo(...q) : x.moveTo(...q)); x.fill();
  };
  const mo = (X, Y, r, m, sy = 1) => {
    x.save(); x.translate(X, Y); x.scale(1, sy);
    const g = x.createRadialGradient(0, 0, 0, 0, 0, r); g.addColorStop(0, m); g.addColorStop(1, m.slice(0, 7) + '00');
    x.fillStyle = g; x.beginPath(); x.arc(0, 0, r, 0, 7); x.fill(); x.restore();
  };
  /* ửng ấm sống mũi và gò má, bóng tím lạnh hốc mắt và dưới cằm */
  mo(0, .92, .26, '#d96b4844', .9);
  mo(0, .28, .28, '#4a365838', .6);
  for (const s of [-1, 1]) {
    x.save(); x.scale(s, 1);
    mo(.45, 1.36, .34, '#8c3a4460', .58); mo(.54, 1.06, .34, '#e0604055', .72); mo(.20, 1.30, .11, '#b8322877');
    const m = new Path2D('M.195 1.292C.26 1.4 .36 1.452 .46 1.446C.56 1.44 .63 1.4 .665 1.372C.6 1.3 .52 1.262 .43 1.258C.33 1.255 .25 1.275 .195 1.292Z');
    x.fillStyle = '#e8dfd6'; x.fill(m); x.save(); x.clip(m);
    x.fillStyle = '#3d300c'; x.beginPath(); x.arc(.43, 1.362, .114, 0, 7); x.fill();
    const g = x.createRadialGradient(.43, 1.355, .02, .43, 1.36, .102);
    g.addColorStop(0, '#fff7b8'); g.addColorStop(.4, '#f6e03c'); g.addColorStop(.82, '#c89b14'); g.addColorStop(1, '#4a3b0c');
    x.fillStyle = g; x.beginPath(); x.arc(.43, 1.362, .10, 0, 7); x.fill();
    x.strokeStyle = '#6e520a';
    for (let i = 0; i < 36; i++) { const a = i * .1745; x.lineWidth = .003; x.beginPath(); x.moveTo(.43 + Math.cos(a) * .045, 1.362 + Math.sin(a) * .045); x.lineTo(.43 + Math.cos(a) * (.076 + .018 * (i % 3)), 1.362 + Math.sin(a) * (.076 + .018 * (i % 3))); x.stroke(); }
    x.fillStyle = '#120a10'; x.beginPath(); x.arc(.43, 1.362, .034, 0, 7); x.fill();
    x.fillStyle = '#fffaf0'; x.beginPath(); x.arc(.395, 1.398, .022, 0, 7); x.arc(.47, 1.32, .009, 0, 7); x.fill();
    x.fillStyle = '#2c142055'; x.fillRect(.15, 1.41, .6, .1); x.restore();
    /* mí trên sắc, lông mi cánh, lông mày đỏ nâu */
    co([.185, 1.285, .4, 1.545, .74, 1.41], .022, .052, MU); co([.6, 1.4, .7, 1.4, .82, 1.47], .048, .012, MU);
    co([.27, 1.262, .45, 1.22, .665, 1.36], .006, .018, '#3d1c24'); co([.23, 1.42, .42, 1.6, .74, 1.47], .006, .012, '#6e2c24');
    for (let i = 0; i < 8; i++) { const t = i / 7, X = .42 + .28 * t; co([X, 1.466 - .065 * t * t, X + .03 + .03 * t, 1.5 - .06 * t, X + .05 + .085 * t, 1.542 - .05 * t], .013, .003, MU); }
    for (let i = 0; i < 5; i++) { const X = .42 + i * .048; co([X, 1.252 + i * i * .0035, X + .01, 1.234 + i * i * .0035, X + .026, 1.214 + i * i * .004], .007, .002, '#3a1a22'); }
    co([.13, 1.59, .34, 1.72, .8, 1.60], .058, .016, '#6b1c18'); co([.15, 1.56, .31, 1.65, .56, 1.65], .024, .008, '#9c2d1e');
    co([.1, 1.48, .068, 1.34, .1, 1.2], .004, .009, '#9e6858'); co([.165, .85, .20, .80, .155, .765], .008, .013, '#6e3a34'); co([.03, .755, .07, .785, .115, .765], .012, .022, '#5c2a28');
    /* hai hàng hạt vàng đặc trưng trên gò má (giống arcane_chan_dung.jpg) */
    for (const [X, Y, r] of [[.34, 1.13, .024], [.36, 1.04, .028], [.40, .94, .026], [.44, .84, .022], [.51, 1.15, .020], [.54, 1.05, .024], [.57, .95, .021]]) {
      x.fillStyle = '#5a2a0c88'; x.beginPath(); x.arc(X + .006, Y - .007, r * 1.1, 0, 7); x.fill();
      const gd = x.createRadialGradient(X - r * .35, Y + r * .35, r * .1, X, Y, r);
      gd.addColorStop(0, '#fff2b0'); gd.addColorStop(.45, '#e89e26'); gd.addColorStop(1, '#7c3c0c');
      x.fillStyle = gd; x.beginPath(); x.arc(X, Y, r, 0, 7); x.fill();
    }
    x.restore();
  }
  /* môi đỏ thẫm sơn cọ */
  x.fillStyle = '#7e1a18'; x.fill(new Path2D('M-.225 .53C-.13 .575 -.07 .625 -.035 .62C-.015 .612 .015 .612 .035 .62C.07 .625 .13 .575 .225 .53C.12 .535 .06 .53 0 .522C-.06 .53 -.12 .535 -.225 .53Z'));
  x.fillStyle = '#a82c22'; x.fill(new Path2D('M-.215 .526C-.12 .522 -.06 .515 0 .508C.06 .515 .12 .522 .215 .526C.13 .44 .06 .415 0 .415C-.06 .415 -.13 .44 -.215 .526Z'));
  co([-.24, .532, 0, .5, .24, .532], .014, .014, '#3d0c10');
  co([-.08, .465, -.01, .45, .06, .465], .015, .01, '#f7bfa6');
  co([-.09, .375, 0, .35, .09, .375], .01, .01, '#7d4d48');
  co([-.02, 1.09, -.03, .97, -.02, .90], .018, .028, '#fff2e2aa');
  const t = new T.CanvasTexture(c); t.anisotropy = 8; t.generateMipmaps = true; t.minFilter = T.LinearMipmapLinearFilter; return t;
}

// Bảng màu sơn cọ cho đầu, tóc đỏ cam, tóc gân lửa, và vương miện gai xương
const DA_MAU = ['#2c1622', '#8c5a50', '#c8987e', '#e8cbb2', '#fff3e2'];
const TOC_CHINH = ['#280408', '#781616', '#e04814', '#f68224', '#ffb84a'];
const TOC_DU = ['#1e0308', '#680e14', '#d83610', '#ff8c26', '#ffe078'];
const GAI_XUONG = ['#26141e', '#6d5c54', '#c2b08e', '#ebe0c2', '#fff9ec'];

/* Tạo một lọn tóc thuôn, phần đuôi bẻ móc nhọn (uốn móc) */
function themLonMoc(G, pts, r0, r1, seg, rad, hookDir, hookLen = .34, go = .05) {
  const n = pts.length, pEnd = pts[n - 1], pPrev = pts[n - 2];
  const tan = pEnd.clone().sub(pPrev).normalize();
  const h = hookDir.clone().normalize();
  const m1 = pEnd.clone().addScaledVector(tan, hookLen * .45).addScaledVector(h, hookLen * .35);
  const m2 = pEnd.clone().addScaledVector(tan, hookLen * .25).addScaledVector(h, hookLen * 1.05);
  ong(G, [...pts, m1, m2], r0, r1, seg, rad, go);
}

export function Dau(o = {}) {
  const g = new T.Group();
  if (o.geo) {
    /* Đầu & mặt 3D thật từ Blender ("Vương miện gai"): mắt vàng, mi, hạt vàng má, khuyên ngọc, vương miện gai */
    const so = new T.Mesh(o.geo, da(DA_MAU, {
      side: T.DoubleSide, s: 1.55, k: 0, w: .12, day: 0, rim: .55, mep: 0, lech: .20, loang: .12, canh: .18,
      l: [-.55, .65, .75], suong: o.suong, fd: o.fd,
      vh: 'attribute vec3 color;attribute float aTag;varying vec3 vCol;varying float vTag;',
      dv: 'vCol=color;vTag=aTag;',
      fh: 'varying vec3 vCol;varying float vTag;',
      fp: 'C1=vCol*.58;C2=vCol*.88;C3=vCol*1.04;C4=min(vec3(1.),vCol*1.20);',
      df: 'if(vTag>1.5){c=mix(c,vCol*(.75+.35*clamp(l,0.,1.)),.68);}else if(vTag<.5){float _ck=smoothstep(-.2,-1.6,vP.y);vec3 _qp=vec3(abs(vP.x)*2.4,vP.y*1.9,vP.z*2.);float _gv=1.-smoothstep(.0,.042,abs(vn(_qp*2.6+vec3(0.,fb(_qp*1.8)*1.7,3.1))-.5));c=mix(c,vec3(.14,.02,.08),_gv*_ck*.62);}'
    }));
    g.add(so);
  } else {
    const NY = 170, NA = 220, P = [], U = [], I = [];
    for (let i = 0; i <= NY; i++) {
      const y = 1.5 - 1.5 * Math.cos(Math.PI * i / NY);
      for (let j = 0; j < NA; j++) { P.push(...be(kep(y, .0005, 2.9995), j / NA * 6.28318)); U.push(j / NA, i / NY); }
    }
    for (let i = 0; i < NY; i++) for (let j = 0; j < NA; j++) {
      const a = i * NA + j, b = i * NA + (j + 1) % NA;
      I.push(a, a + NA, b, b, a + NA, b + NA);
    }
    const G = new T.BufferGeometry();
    G.setAttribute('position', new T.Float32BufferAttribute(P, 3));
    G.setAttribute('uv', new T.Float32BufferAttribute(U, 2));
    G.setIndex(I); G.computeVertexNormals();

    /* Đầu & mặt sơn cọ: giữ da ấm kiểu Arcane, phần da đầu chuyển dần sang đỏ sẫm chân tóc */
    const so = new T.Mesh(G, da(DA_MAU, {
      s: 1.45, k: 0, w: .18, day: 0, rim: .55, mep: 0, lech: .18, loang: .10, canh: .14,
      l: [-.55, .65, .75], suong: o.suong, fd: o.fd, u: { tM: { value: veMat() } },
      vh: 'varying vec3 vO;', dv: 'vO=normal;',
      fh: 'varying vec3 vO;uniform sampler2D tM;',
      fp: `float _daToc=smoothstep(1.82,2.22,vP.y-vP.z*.38+.12*(vn(vP*3.5)-.5));
        C1=mix(C1,vec3(.34,.06,.08),_daToc);
        C2=mix(C2,vec3(.62,.14,.10),_daToc);
        C3=mix(C3,vec3(.84,.30,.12),_daToc);`,
      df: `vec4 tm=texture2D(tM,vec2(vP.x/2.2+.5,vP.y/2.2));
        float tr=smoothstep(.05,.22,vO.z)*(1.-_daToc)*step(vP.y,2.15);
        c=mix(c,tm.rgb/max(tm.a,.001),tm.a*tr);`
    }));
    g.add(so);
  }

  /* ===== TÓC DÀI ĐỎ CAM: lọn to nhỏ khác nhau, đuôi nhọn uốn móc, vắt qua vai trái rồi hất lên ===== */
  const H = goi(), HD = goi();
  const lon = (g_, p0, d, L, r, uon, xuong, moc) => {
    const p = [p0.clone()], v = d.clone().normalize(), ph = R(0, 6.28), n = 9;
    for (let i = 1; i <= n; i++) {
      const t = i / n;
      v.lerp(V(d.x * .55, -xuong, d.z * .25 - .12), .26);
      v.x += Math.sin(ph + t * 7) * uon;
      v.z += Math.cos(ph * 1.7 + t * 6) * uon * .45;
      const q = p[i - 1].clone().addScaledVector(v.clone().normalize(), L / n);
      const s = Math.hypot(q.x, q.z + .1);
      if (q.y > -.1 && s < 1.15) { q.x *= 1.15 / s; q.z = (q.z + .1) * 1.15 / s - .1; }
      if (q.y <= 0 && q.z > -1.75 && Math.abs(q.x) < 3.4) q.z = -1.75 - .1 * Math.random();
      p.push(q);
    }
    const hDir = moc || V(Math.sign(d.x || 1) * .7 + R(-.3, .3), .85, R(-.4, .4));
    themLonMoc(g_, p, r, .003, 44, 6, hDir, Math.min(.55, L * .11), .06);
  };

  /* 1. Khối tóc chính: 48 lọn lớn + trung bình cùng uốn một dòng dài, vắt qua vai trái rồi hất lên, đuôi uốn móc */
  for (let i = 0; i < 48; i++) {
    const u = i / 47, a = -Math.PI * (.08 + .84 * u);
    const [x, yy, z] = be(R(.95, 1.75), a);
    const k = R(-.18, .18), L = R(.82, 1.22), s = .35 + .65 * u, e = R(-.55, .55);
    // Xen kẽ lọn to chủ lực và lọn mảnh len giữa để có nhịp to-nhỏ rõ rệt
    const to = i % 3 !== 2;
    const r0 = to ? R(.15, .28) : R(.06, .11);
    const pts = [
      V(x * .98, yy, z * .98),
      V(x * .96 + .1, .52, Math.min(z * 1.02, -.75) - .16),
      V(x * .56 + .32 + k, -.55, -1.35 + k),
      V(x * .42 + .78 + k, -1.68 * L, -1.95 + k),
      V(x * .46 + .72 + s * .52 + k * 2, -2.98 * L, -2.06 + k),
      V(x * .62 + .1 - s * .95 + e, -4.18 * L, -2.02),
      V(x * .72 - 1.38 * s + e * 2, -4.76 * L + e, -2.14),
      V(x * .82 - 2.6 * s + e * 2.5, -4.62 * L + Math.abs(e) * 2.2, -2.32)
    ];
    const hDir = V(-.75 + R(-.3, .3), 1.15, R(-.35, .45));
    themLonMoc(i % 6 === 2 ? HD : H, pts, r0, .003, 66, to ? 8 : 6, hDir, R(.36, .68), .06);
  }

  /* 2. Tóc bay & lọn phụ: 54 lọn to nhỏ vung ra từ gáy và hai bên, đuôi móc nhọn */
  for (let i = 0; i < 54; i++) {
    const a = -Math.PI * R(.08, .92), y = R(.85, 2.05), [x, yy, z] = be(y, a);
    const bay = Math.random() < .78;
    lon(i % 7 === 0 ? HD : H, V(x, yy, z), V(x * (bay ? 2.15 : .55), bay ? R(-.08, .55) : -.42, z * .92),
      bay ? R(2.8, 5.4) : R(3.5, 6.5), bay ? R(.022, .072) : R(.055, .115), bay ? .42 : .18, bay ? R(.22, .78) : 1.08);
  }

  /* 3. Chỏm tóc dày trên đỉnh đầu (che kín hộp sọ, uốn xoáy kiểu Arcane, chừa rõ con mắt thứ ba ở (0, 2.12, 0.9)) */
  for (let i = 0; i < 28; i++) {
    const u = i / 27, a = -Math.PI * .95 + Math.PI * 1.9 * u;
    const y0 = R(2.25, 2.92), [x, y, z] = be(y0, a);
    if (z > .45 && Math.abs(x) < .46 && y < 2.55) continue; // không che con mắt trên trán
    const len = R(1.3, 2.6), r0 = R(.11, .21);
    const sx = Math.sign(x || (i % 2 ? 1 : -1));
    const p1 = V(x * 1.16 + sx * .12, y + .22, z * 1.12 - .12);
    const p2 = V(x * 1.24 + sx * .26, y - len * .35, z * 1.15 - .48);
    const p3 = V(x * 1.12 + sx * .42, y - len * .88, z * 1.12 - .95);
    themLonMoc(i % 5 === 0 ? HD : H, [V(x * .92, y - .04, z * .92), p1, p2, p3], r0, .004, 34, 7, V(sx * .7, .9, -.4), .32, .05);
  }

  /* 4. Lọn mái hai bên mặt uốn chữ S nhọn đuôi, né vùng con mắt thứ ba (0, 2.12, 0.9) */
  for (const [a, L0, r] of [
    [2.05, 1.05, .042], [2.25, 1.65, .055], [2.42, 2.25, .062], [2.66, 2.65, .075], [2.84, 3.0, .085],
    [1.10, 1.0, .040], [.90, 1.60, .052], [.72, 2.20, .060], [.48, 2.60, .072], [.30, 2.95, .082]
  ]) {
    const L = o.geo ? Math.min(.62, L0 * .4) : L0; /* tóc mai ngắn, lộ hai má (Nam góp ý 26/12) */
    const y = 2.08 + .25 * Math.sin(a), [x, , z] = be(y, a), sx = Math.sign(x || 1);
    const pts = [
      V(x * .98, y, z * .98),
      V(x * 1.12, y - L * .14, z * 1.08 + .06),
      V(x * 1.22, y - L * .42, z * 1.05 + .14),
      V(x * 1.06, y - L * .72, z * 1.00 + .12),
      V(x * 1.38, y - L, z * .88)
    ];
    themLonMoc(H, pts, r, .003, 36, 6, V(sx * .85, .7, .45), .28, .04);
  }

  /* Gió thổi lọn tóc & hoạ tiết dữ chạy dọc lọn:
     - Chân tóc đỏ sẫm -> thân đỏ cam -> ngọn & sợi sáng vàng cam
     - Hoạ tiết đốt gai/mắt dữ & gân lửa chạy dọc theo vU.x (từ gốc tới ngọn) */
  const gio_ = 'float t9=uv.x*uv.x;p.x+=t9*.22*sin(uT*.9+position.y*1.3+uv.x*3.);p.z+=t9*.12*cos(uT*.7+position.x*2.);p.y+=t9*.08*sin(uT*1.1+position.x*2.);';
  const tocFp = `
    float _tGoc=smoothstep(.0,.34,vU.x);
    float _tNgon=smoothstep(.58,1.,vU.x);
    C1=mix(vec3(.24,.02,.04),C1,_tGoc);
    C2=mix(vec3(.50,.06,.06),C2,_tGoc);
    C3=mix(C3,vec3(1.,.64,.20),_tNgon*.7);
    C4=mix(C4,vec3(1.,.86,.45),_tNgon*.5);
  `;
  const tocDf = `
    // Sợi sơn cọ dọc lọn tóc (rãnh tối đỏ rượu + sợi sáng vàng cam)
    float _sDoc=sin(vU.y*25.1327+vn(vP*1.9)*3.4+vU.x*6.);
    c=mix(c,vec3(.32,.04,.06),smoothstep(.45,.92,-_sDoc)*.42);
    c=mix(c,vec3(1.,.72,.26),smoothstep(.55,.95,_sDoc)*smoothstep(.12,.65,vU.x)*.48);
    // Hoạ tiết ghê gớm chạy dọc lọn: chuỗi mắt dữ & đốt gai xương (giữa tới gần ngọn)
    float _vung=smoothstep(.16,.28,vU.x)*smoothstep(.94,.76,vU.x);
    float _oX=fract(vU.x*7.5)-.5;
    float _oY=abs(fract(vU.y*2.+.25)-.5)*2.;
    // Vết rạch hình mắt thoi tối tím thẫm
    float _mat=length(vec2(_oX*2.4,_oY*1.65));
    float _vien=1.-smoothstep(.34,.46,_mat);
    // Con ngươi dọc rực vàng cam ở tâm mắt
    float _con=1.-smoothstep(.08,.18,length(vec2(_oX*5.2,_oY*2.1)));
    // Gai chữ V chạy dọc sống lọn nối giữa các mắt
    float _gai=1.-smoothstep(.04,.11,abs(_oY-.55+abs(_oX)*.9));
    c=mix(c,vec3(.16,.02,.06),_vien*_vung*.78);
    c=mix(c,vec3(1.,.82,.24),_con*_vung*.92);
    c=mix(c,vec3(.92,.82,.64),_gai*_vung*.32);
  `;
  const tocDuDf = `
    float _sDoc=sin(vU.y*31.415+vn(vP*2.4)*4.+vU.x*8.);
    c=mix(c,vec3(1.,.78,.28),smoothstep(.4,.9,_sDoc)*.55);
    // Gân xương & đốt gai sáng chạy dọc lọn nhấn
    float _vung=smoothstep(.12,.24,vU.x)*smoothstep(.96,.78,vU.x);
    float _dot=abs(fract(vU.x*11.-abs(vU.y-.5)*1.4)-.5);
    float _xuong=1.-smoothstep(.05,.12,_dot);
    float _khe=1.-smoothstep(.12,.22,_dot);
    c=mix(c,vec3(.14,.02,.05),_khe*_vung*.65);
    c=mix(c,vec3(1.,.68,.18),_xuong*_vung*.88);
  `;

  const tocG = new T.Group();
  tocG.add(
    new T.Mesh(luoi(H), da(TOC_CHINH, { s: 2.2, k: 0, w: .35, day: 0, rim: .75, mep: 0, lech: .24, loang: .18, canh: .34, l: [-.55, .7, .6], suong: o.suong, fd: (o.fd || 0) * .35, dv: gio_, fp: tocFp, df: tocDf })),
    new T.Mesh(luoi(HD), da(TOC_DU, { s: 2.0, k: 0, w: .4, day: .15, gan: '#ffaa28', rim: .9, mep: 0, lech: .26, loang: .20, canh: .40, l: [-.55, .7, .6], suong: o.suong, fd: (o.fd || 0) * .35, dv: gio_, fp: tocFp, df: tocDuDf }))
  );
  if (o.geo) { tocG.scale.set(1.18, 1.04, 1.22); tocG.position.set(0, .06, -.08); }
  g.add(tocG);

  /* ===== VƯƠNG MIỆN GAI: chỉ dựng khi chưa dùng đầu 3D thật (đầu Blender đã có sẵn vương miện gai) ===== */
  if (!o.geo) {
  const VG = goi();
  const diemVM = (a, nhanh) => {
    // Vòng nghiêng nhẹ giống arcane_chan_dung.jpg; phía trước (sin(a)>0) vồng lên y~2.52 để khung lấy con mắt thứ ba
    const ca = Math.cos(a), sa = Math.sin(a);
    const rx = 1.24 + .06 * Math.sin(a * 3 + nhanh * 2.1);
    const rz = 1.30 + .05 * Math.cos(a * 2 + nhanh * 1.4);
    const yBase = 2.16 + .28 * Math.max(0, sa) - .18 * ca - .16 * Math.max(0, -sa);
    const xoan = (nhanh ? 1 : -1) * .055;
    const x = ca * rx + xoan * Math.cos(a * 6);
    const y = yBase + xoan * Math.sin(a * 6);
    const z = -.10 + sa * rz + xoan * .6 * Math.cos(a * 5);
    return V(x, y, z);
  };
  for (let nhanh = 0; nhanh < 2; nhanh++) {
    const pts = [];
    const N = 28;
    for (let i = 0; i <= N; i++) pts.push(diemVM(i / N * Math.PI * 2, nhanh));
    ong(VG, pts, .042, .038, 84, 7, .16);
  }
  /* 36 chiếc gai xương nhọn uốn nhẹ mọc toả ra từ hai nhánh vương miện */
  for (let i = 0; i < 36; i++) {
    const a = i / 36 * Math.PI * 2 + R(-.04, .04);
    const p0 = diemVM(a, i & 1);
    const ra = V(Math.cos(a), 0, Math.sin(a)).normalize();
    const len = R(.18, .36);
    const huong = ra.clone().multiplyScalar(.75).add(V(R(-.2, .2), (i % 3 === 0 ? .65 : -.32) + R(-.15, .2), R(-.2, .2))).normalize();
    const p1 = p0.clone().addScaledVector(huong, len * .55);
    const p2 = p0.clone().addScaledVector(huong, len).add(V(0, .06, 0));
    ong(VG, [p0, p1, p2], R(.026, .038), .002, 8, 5, .08);
  }
  const vuongMien = new T.Mesh(luoi(VG), da(GAI_XUONG, {
    s: 3.4, k: 0, w: .3, day: 0, rim: .85, mep: 0, lech: .38, loang: .26, canh: .55,
    l: [-.6, .75, .6], suong: o.suong, fd: (o.fd || 0) * .35
  }));
  g.add(vuongMien);
  }

  /* 5. Tóc ngắn phủ kín da đầu (Nam góp ý 26/12: đầu trông bị hói): mọc thẳng từ lớp da đầu đỏ của mô hình, rẽ ngôi hai bên, tránh con mắt trên trán */
  if (o.geo) {
    const P = o.geo.attributes.position, Nn = o.geo.attributes.normal, C = o.geo.attributes.color, Tg = o.geo.attributes.aTag, goc = [], S1 = goi(), S2 = goi(), p = V(0, 0, 0), n = V(0, 0, 0), xoay = V(.12, 3.3, -.35);
    for (let q = 0; q < 26000 && goc.length < 640; q++) {
      const i = Math.random() * P.count | 0; if (Math.abs(Tg.getX(i) - 1) > .2 || C.getX(i) < .55 || C.getY(i) > .35) continue;
      p.fromBufferAttribute(P, i); n.fromBufferAttribute(Nn, i).normalize(); if (p.y < (p.z > -.45 ? 1.75 : .75) || (p.z > .55 && Math.abs(p.x) < .42 && p.y < 2.36) || n.dot(V(p.x, p.y - 1.5, p.z + .1)) < 0) continue;
      const cach = p.z > .2 ? .1 : .14; if (goc.some(k => k[0].distanceTo(p) < cach)) continue; goc.push([p.clone(), n.clone()]);
    }
    /* xoáy tóc trên đỉnh: lọn mọc từ vòng quanh, đan chéo qua giữa */
    for (let i = 0; i < 70; i++) { const a = i * 2.4, r = .15 + .75 * Math.random(), x = Math.cos(a) * r, z = -.45 + Math.sin(a) * r, y = q => 3.42 - .3 * q * q, b = a + R(1.7, 3.6), e = R(.5, .95), x2 = Math.cos(b) * e, z2 = -.45 + Math.sin(b) * e; ong(i % 5 ? S1 : S2, [V(x, y(r) - .06, z), V((x * 2 + x2) / 3, y(r * .6) + .08, (z * 2 + z2) / 3), V((x + x2 * 2) / 3, y(e * .7) + .07, (z + z2 * 2) / 3), V(x2 * 1.1, y(e) - .08, z2 - .05)], R(.07, .11), .004, 9, 5, .08); }
    for (const [a, N] of goc) {
      const truoc = kep((a.z - .1) / .7), ben = Math.sign(a.x - .12 || 1), f = a.clone().sub(xoay); f.x += ben * 1.5 * truoc; f.y -= .5; f.z -= .55 * truoc; f.addScaledVector(N, -f.dot(N)).normalize(); f.x += R(-.22, .22); f.z += R(-.18, .18);
      const L = Math.min(R(.5, .95) * (1 - .15 * truoc), a.z > -.45 ? Math.max(.22, (a.y - 1.5) * .85) : 9), phong = R(.07, .2), pts = [0, .3, .62, 1].map(t => { const k = a.clone().addScaledVector(f, L * t).addScaledVector(N, -.04 + phong * Math.sin(t * 2.6) - L * L * t * t * .3); k.y -= .1 * t * t; if (k.z > .45 && Math.abs(k.x) < .5 && k.y < 2.42) k.x = ben * (.5 + .1 * Math.random()); return k; });
      ong(Math.random() < .2 ? S2 : S1, pts, R(.06, .105), .004, 9, 5, .08);
    }
    g.add(new T.Mesh(luoi(S1), tocG.children[0].material), new T.Mesh(luoi(S2), tocG.children[1].material));
  }

  g.traverse(m => { m.frustumCulled = false; });
  return g;
}
