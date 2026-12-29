// Tự tạo từ chinh.js và hinh.js của game bằng nguon/trang-rieng.mjs, đừng sửa tay
const $ = s => document.querySelector(s), kep = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), nho = () => {};
let ac = null, tong = null, bat = false; /* nhạc chỉ phát khi người xem bấm vào đĩa */
window.demLuot?.('Mở trang riêng', 'Trang riêng');
{ const c = $('#choi'), t = new URLSearchParams(location.search).get('tu'); if (t) c.href = './?tu=' + encodeURIComponent(t); c.addEventListener('click', () => window.demLuot?.('Từ trang riêng sang chơi game')); }
const PHIM = [
  ["phim-bay-hien", "Phường|Bảy Hiền", "Hai tuyến metro gặp nhau dưới lòng đất.", "Tin Hay Nhà Đất", "https://www.tiktok.com/@tinhaynhadat.vn", ["Dựng phim", "Chuyển động chữ", "Bản đồ 3D", "Kịch bản", "Chỉnh màu", "Âm thanh"]],
  ["phim-hugs", "Hậu trường|Cocoon", "Một ngày trong phim trường.", "HUGs Studio", "https://www.tiktok.com/@hugs_studio", ["Dựng phim", "Chuyển động chữ", "Quay phim", "Kịch bản", "Chỉnh màu", "Âm thanh"]],
  ["phim-lifehouse", "Bàn giao|mặt bằng", "Cần chuẩn bị gì trước khi thi công.", "Lifehouse", "https://www.tiktok.com/@thietkethicong.lifehouse", ["Dựng phim", "Chuyển động chữ", "Âm thanh", "Chỉnh màu"]],
  ["phim-giang-sinh", "Phim|Giáng Sinh", "Mỗi mẫu sofa một kiểu chữ.", "TAM Furniture", "", ["Dựng phim", "Chuyển động chữ", "Quay phim", "Kịch bản", "Chỉnh màu", "Âm thanh"]],
  ["phim-timeline", "Phía sau|bộ phim", "Chính bộ phim đó, nhìn từ timeline After Effects.", "Dự án cá nhân", "", []],
  ["phim-olive", "Sofa Bed|Olive", "", "TAM Furniture", "https://www.facebook.com/gotrangtrigiaxuong", ["Dựng phim", "Chuyển động chữ", "Quay phim", "Chỉnh màu", "Âm thanh"]],
  ["phim-tan-son-nhat", "Phường|Tân Sơn Nhất", "", "Tin Hay Nhà Đất", "https://www.tiktok.com/@tinhaynhadat.vn", []],
  ["phim-od12", "Trò chuyện cùng|TT Archi", "", "Tinhay Agency", "https://www.facebook.com/tinhayagency", ["Dựng phim", "Chuyển động chữ", "Chỉnh màu", "Âm thanh"]],
  ["phim-lara", "Sofa Bed|Lara", "", "TAM Furniture", "https://www.facebook.com/gotrangtrigiaxuong", []],
  ["phim-od2", "Cú huých|100.000 tỷ", "", "Tin Hay Nhà Đất", "https://www.tiktok.com/@tinhaynhadat.vn", []],
  ["phim-gema", "Gema|OptiFlex", "", "Gema", "https://www.gemapowdercoating.com/en/products/manual-equipment-and-guns/optiflex-go", ["Quay phim", "Dựng phim", "Chỉnh màu", "Chuyển động chữ"]],
  ["phim-litche", "Sofa điện|Litche", "", "TAM Furniture", "https://www.facebook.com/gotrangtrigiaxuong", []],
  ["phim-ttarchi", "Quy hoạch|TPHCM", "Tầm nhìn 100 năm.", "TT Archi", "https://www.facebook.com/Thuoctam.Design.Interior", []],
  ["phim-hiep", "Mr|Hiệp", "", "TAM Furniture", "https://www.facebook.com/gotrangtrigiaxuong", []],
  ["phim-tan-binh", "Phường|Tân Bình", "", "Tin Hay Nhà Đất", "https://www.tiktok.com/@tinhaynhadat.vn", []],
  ["phim-od1", "Lương 15 triệu|và giá nhà", "", "Tin Hay Nhà Đất", "https://www.tiktok.com/@tinhaynhadat.vn", []],
  ["phim-vung-ven", "Mua nhà|vùng ven", "", "Tin Hay Nhà Đất", "https://www.tiktok.com/@tinhaynhadat.vn", []],
  ["phim-od19", "Đường sắt|ra Cần Giờ", "", "Tin Hay Nhà Đất", "https://www.tiktok.com/@tinhaynhadat.vn", []],
  ["phim-brody", "Sofa Bed|Brody", "", "TAM Furniture", "https://www.facebook.com/gotrangtrigiaxuong", []],
  ["phim-leadar", "Sofa Bed|Leadar", "", "TAM Furniture", "https://www.facebook.com/gotrangtrigiaxuong", []],
  ["phim-orana", "Sofa Bed|Orana", "", "TAM Furniture", "https://www.facebook.com/gotrangtrigiaxuong", []],
  ["phim-oranki", "Sofa Bed|Oranki", "", "TAM Furniture", "https://www.facebook.com/gotrangtrigiaxuong", []],
  ["phim-pinko", "Sofa Bed|Pinko", "", "TAM Furniture", "https://www.facebook.com/gotrangtrigiaxuong", []],
  ["phim-khim", "Sinh nhật|sếp Khim", "", "Dự án cá nhân", "", []]
];
const ANH = [['anh-pringles', 'Pringles', 1500, 1000], ['anh-banh-trung-thu', 'Bánh trung thu Bảo Ngọc', 997, 1500], ['anh-cocoon', 'Cocoon', 1500, 1000], ['anh-chinsu-lua', 'Chin-su', 1000, 1500], ['anh-cocoon-duong', 'Cocoon', 1500, 991], ['anh-pringles-bay', 'Pringles', 1000, 1500], ['anh-tra-linh', 'Trà Linh 88', 1500, 1000], ['anh-chinsu-rot', 'Chin-su', 1000, 1500], ['anh-armaf', 'Club de Nuit', 1500, 1000]];
const ANH_THEM = [['anh-trung-thu-hop', 'Bánh trung thu Bảo Ngọc', 1000, 1500], ['anh-chinsu-dan', 'Chin-su', 1500, 1000], ['anh-cocoon-nuoc', 'Cocoon', 1000, 1500], ['anh-tra-linh-cung-ly', 'Trà Linh 88', 1120, 1500], ['anh-chinsu-bay', 'Chin-su', 1000, 1500], ['anh-cocoon-bot', 'Cocoon', 1000, 1500], ['anh-pringles-co', 'Pringles', 1000, 1500], ['anh-armaf-dung', 'Club de Nuit', 1000, 1500], ['anh-tra-linh-chai', 'Trà Linh 88', 1000, 1500]];
$('#am').onclick = () => { bat = !bat; dia(); };
/* đĩa than ở trang portfolio: vào trang thì nhạc trò chơi lặng đi, đĩa quay; xem phim thì đĩa tự dừng, đóng phim thì phát tiếp. Dừng và chạy có đà như đĩa thật: tiếng chùng xuống rồi tắt */
const dia = (() => {
  const n = $('#dia'), trang = $('#thang'), xe = $('#xem'), au = new Audio(); au.preload = 'none'; au.loop = true; au.src = 'media/cv/nhac-dia.m4a'; au.preservesPitch = false;
  const quay = n.querySelector('img').animate([{ transform: 'rotate(0)' }, { transform: 'rotate(360deg)' }], { duration: 7000, iterations: Infinity }); quay?.pause();
  let chay = false, da = 0, truoc = 0, r = 0; const chu = n.querySelector('textPath');
  const ve = t => { const dt = Math.min(.05, (t - truoc) / 1000); truoc = t; da = Math.min(1, Math.max(0, da + (chay ? dt / .9 : -dt / .8))); au.volume = .6 * da * da; au.playbackRate = .35 + .65 * da; if (quay) quay.playbackRate = da; r = 0; if (chay ? da < 1 : da > 0) r = requestAnimationFrame(ve); else if (!chay) { au.pause(); quay?.pause(); } };
  const kim = () => n.style.setProperty('--g', chay ? 23 + 21 * (au.duration ? au.currentTime / au.duration : 0) + 'deg' : '-8deg'); au.ontimeupdate = kim;
  const dat = k => { if (k !== chay) { chay = k; if (k) { au.play().catch(() => dat(false)); quay?.play(); } if (!r) { truoc = performance.now(); r = requestAnimationFrame(ve); } } n.setAttribute('aria-pressed', k); chu.textContent = k ? 'Tạm dừng nhạc ở đây' : 'Phát nhạc ở đây'; kim(); };
  const lai = () => { const d = !trang.hidden; if (tong) tong.gain.setTargetAtTime(bat && !d ? 1 : 0, ac.currentTime, d ? .35 : .1); dat(d && bat && !(xe.open && !!xe.querySelector('video'))); };
  n.onclick = () => bat && !chay ? lai() : $('#am').onclick();
  new MutationObserver(lai).observe(trang, { attributeFilter: ['hidden'] }); new MutationObserver(lai).observe(xe, { attributeFilter: ['open'] }); lai.au = au; return lai;
})();
dia();
/* giỏ hàng ở trang cuối. Vài phim, ảnh từ phía trên trang bay xuống thành thẻ, xoè ra rồi trượt vào xe; ba thẻ Nam vào sau cùng */
{ const cuoi = $('#cuoi'), gio_ = $('#giohang'), hop = $('#theg'), to = cuoi.querySelector('.to'), cauDau = to.innerHTML; let hen = [], luot = 0;
  /* tiếng nhẹ, tự tạo: thẻ lướt qua là hơi giấy sột, vào xe là tiếng "tóc" nhỏ lên dần từng nốt, xong thì hai nốt chuông dịu */
  const not = (f, t, v, d) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = 'sine'; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .006); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + d + .02); };
  const tieng = (k, i = 0) => { ac ??= new AudioContext(); const t = ac.currentTime + .005; if (k === 'vao') not([523, 587, 659, 784, 880, 1047, 1175, 1319, 1568][i], t, .045, .16); else if (k === 'xong') { not(1047, t, .05, .5); not(1568, t + .11, .045, .8); } else { const n = ac.sampleRate * .16 | 0, bf = ac.createBuffer(1, n, ac.sampleRate), x = bf.getChannelData(0); for (let q = 0; q < n; q++) x[q] = (Math.random() * 2 - 1) * Math.sin(q / n * 3.1416) ** 2; const s = ac.createBufferSource(), l = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = bf; l.type = 'bandpass'; l.frequency.value = 2600 + i * 120; l.Q.value = .7; g.gain.value = .035; s.connect(l).connect(g).connect(ac.destination); s.start(t); } };
  /* ảnh, chỗ nằm trong xe (x giữa, cách đáy, rộng: % của xe), nghiêng, [cắt ảnh] */
  const THE = [['phim-lara-nho.jpg', 36, 32, 27, -13], ['anh-cocoon-nuoc.jpg', 78, 32, 27, 12], ['phim-bay-hien-nho.jpg', 47, 34, 27, -5], ['anh-chinsu-bay.jpg', 67, 34, 27, 6], ['phim-giang-sinh.jpg', 57, 31, 27, 2], ['anh-banh-trung-thu.jpg', 41, 30, 26, -8], ['cv/the-ghe.webp', 39, 46, 33, -13], ['cv/the-toc.webp', 76, 46, 33, 13], ['cv/the-mat.webp', 57, 53, 37, -1]];
  const nay = m => gio_.firstElementChild.animate([{ transform: 'none' }, { transform: `translateY(${m}px) scale(1.03,.96)` }, { transform: 'none' }], { duration: 260, easing: 'ease-out' });
  const xongRoi = () => { cuoi.classList.remove('dang'); cuoi.classList.add('xong'); to.innerHTML = 'Nam đã nằm<br>trong giỏ của bạn.'; gio_.setAttribute('aria-label', 'Giỏ hàng: 1 Kỳ Nam'); };
  gio_.onclick = () => {
    if (cuoi.classList.contains('dang')) return;
    if (cuoi.classList.contains('xong')) { to.innerHTML = 'Chỉ có một Nam thôi,<br>bạn lấy rồi mà.'; tieng('vao', 0); gio_.firstElementChild.animate([0, -9, 8, -6, 4, 0].map(x => ({ transform: `translateX(${x}px)` })), 420); return; }
    luot++; cuoi.classList.add('dang'); hop.replaceChildren(); $('#thang').scrollTo({ top: 1e6, behavior: 'smooth' });
    const F = cuoi.getBoundingClientRect(), nho_ = F.width < 640; /* người xem tự bấm nên luôn chạy, kể cả máy bật giảm chuyển động */
    THE.forEach(([f, x, b, w, r, vt, z], i) => { const c = document.createElement('i'), a = document.createElement('img'); a.src = 'media/' + f; a.alt = ''; if (vt) { a.style.objectPosition = vt; if (z > 1) { a.style.transformOrigin = '58% 24%'; a.style.transform = `scale(${z})`; } } c.append(a); for (const [k, v] of [['--x', x + '%'], ['--b', b + '%'], ['--w', w + '%'], ['--r', r + 'deg']]) c.style.setProperty(k, v); hop.append(c);
      const n = i > 5, j = n ? i - 6 : i, X = hop.getBoundingClientRect(), R = { x: X.x + X.width * x / 100, y: X.bottom - X.height * b / 100 - c.offsetHeight / 2 }, vv = document.querySelector(`#thang button[data-f="${f.replace(/(-nho)?\.jpg$/, '')}"]`)?.getBoundingClientRect();
      const s = n ? (nho_ ? 1.22 : 1.75) : nho_ ? .95 : 1.4, q = n ? j - 1 : j - 2.5, buoc = Math.min(F.width * (n ? .29 : nho_ ? .15 : .135), c.offsetWidth * s * 1.12), xoe = { x: F.x + F.width / 2 + q * buoc, y: F.y + F.height * (nho_ ? .145 : .235) + q * q * (n ? 16 : 7) };
      const tu = { x: vv ? vv.x + vv.width / 2 : xoe.x, y: F.y - c.offsetHeight * 1.6 }, t0 = n ? 1750 + j * 110 : j * 75, t1 = t0 + 640, t2 = n ? 3150 + j * 210 : 1150 + j * 150, T_ = t2 + 560, P = (p, g, k) => `translate(${p.x - R.x}px,${p.y - R.y}px) rotate(${g}deg) scale(${k})`, mieng = { x: R.x, y: X.y - c.offsetHeight * .42 };
      c.animate([{ transform: P(tu, q * 22 + 30, s), offset: 0 }, { transform: P(tu, q * 22 + 30, s), offset: t0 / T_, easing: 'cubic-bezier(.2,.9,.25,1)' }, { transform: P(xoe, q * 4, s), offset: t1 / T_, easing: 'linear' }, { transform: P({ x: xoe.x, y: xoe.y - 5 }, q * 5, s), offset: t2 / T_, easing: 'cubic-bezier(.5,0,.7,.6)' }, { transform: P(mieng, r * .6, 1.04), offset: (t2 + 360) / T_, easing: 'cubic-bezier(.3,.2,.6,1)' }, { transform: `rotate(${r}deg)`, offset: 1 }], { duration: T_, fill: 'backwards' });
      const l = luot; hen.push(setTimeout(() => tieng('giay', i), t0), setTimeout(() => { if (l !== luot) return; nay(n ? 9 : 5); tieng('vao', i); if (i === THE.length - 1) { setTimeout(() => tieng('xong'), 200); hen.push(setTimeout(xongRoi, 260)); } }, T_)); }); };
  $('#bora').onclick = () => { luot++; hen.forEach(clearTimeout); hen = []; cuoi.classList.remove('xong'); to.innerHTML = cauDau; gio_.setAttribute('aria-label', 'Thêm Nam vào giỏ hàng'); tieng('giay', 0); const l = luot; [...hop.children].reverse().forEach((c, i) => c.animate([{ transform: getComputedStyle(c).transform }, { transform: `translate(${(i % 3 - 1) * 160}px,-${innerHeight}px) rotate(${(i % 3 - 1) * 50}deg)` }], { duration: 620, delay: i * 45, easing: 'cubic-bezier(.5,0,.8,.5)', fill: 'forwards' })); setTimeout(() => l === luot && hop.replaceChildren(), 1050); }; }

const tua = s => { const [a, b] = s.split('|'); return b ? `${a} <em>${b}</em>` : a; };
/* bảng ghi công: khách hàng, phần Nam làm, đường tới trang của khách */
const congViec = p => { const o = document.createElement('div'); o.id = 'xemcong'; const dong = (a, b) => { const x = document.createElement('p'), s = document.createElement('span'); s.textContent = a; x.append(s, b); o.append(x); }; dong('Khách hàng', p[3]); if (p[5].length) dong('Nam làm', p[5].join(', ')); if (p[4]) { const a = document.createElement('a'); a.href = p[4]; a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'Tới trang của khách'; o.append(a); } return o; };
const xemPhim = p => { xem(p[0], 1, p[1], p[2]); $('#xemchu').after(congViec(p)); };
const TO = { 'phim-hugs': .6, 'phim-olive': .56 }; /* hai phim gốc to hơn các phim khác khoảng 5 dB */
const xem = (f, phim, ten, chu = '') => { $('#xemcong')?.remove(); $('#xemten').innerHTML = tua(ten); window.demLuot?.('Xem: ' + f); $('#xemhinh').innerHTML = phim ? `<video src="media/${f}.mp4" poster="media/${f}.jpg" controls autoplay loop playsinline></video>` : `<img src="media/${f}.jpg" alt="">`; $('#xemchu').textContent = chu; { const v = $('#xemhinh video'); if (v) v.volume = TO[f] ?? 1; } $('#xem').showModal(); nho(1); };
$('#dongxem').onclick = () => $('#xem').close(); $('#xem').addEventListener('click', e => { if (e.target === $('#xem')) $('#xem').close(); }); $('#xem').addEventListener('close', () => { $('#xemhinh').innerHTML = ''; nho(0); });
  const o_ = (f, t, p, k) => `<figure><button data-f="${f}" data-p="${p}" aria-label="Xem ${t.replace('|', ' ')}"><img src="media/${f}.jpg" alt="" loading="lazy"></button><figcaption>${t.replace('|', ' ')}${k ? `<small>${k}</small>` : ''}</figcaption></figure>`; /* ba dự án như trên CV */ const TIEU = { 'phim-leadar': ['Sofa Leadar', 'Quay và dựng video giới thiệu sản phẩm cho TAM Furniture.'], 'phim-bay-hien': ['Phường Bảy Hiền', 'Bản đồ động 3D về quy hoạch phường, làm cho kênh Tin Hay Nhà Đất.'], 'phim-giang-sinh': ['Phim Giáng Sinh', 'Video mùa lễ cho TAM Furniture.'] };
  $('#otieu').innerHTML = Object.entries(TIEU).map(([f, [t, m]]) => `<figure><button data-f="${f}" data-p="1" aria-label="Xem ${t}"><img src="media/${f}.jpg" alt="" loading="lazy"></button><figcaption><b>${t}</b>${m}</figcaption></figure>`).join(''); $('#ophim').innerHTML = PHIM.filter(p => !TIEU[p[0]]).map(p => o_(p[0], p[1], 1, p[3])).join(''); $('#oanh').innerHTML = [...ANH, ...ANH_THEM].map(p => o_(p[0], p[1], 0).replace('<button', `<button style="aspect-ratio:${p[2]}/${p[3]}"`)).join('');
  /* rê chuột lên phim thì chạy thử bản nhỏ, không tiếng */
  if (matchMedia('(hover:hover)').matches) for (const b of document.querySelectorAll('#thang button[data-p="1"]')) { b.onpointerenter = () => { const v = document.createElement('video'); v.src = `media/${b.dataset.f}-nho.mp4`; v.muted = v.loop = v.playsInline = v.autoplay = true; v.onerror = () => v.remove(); v.style.opacity = 0; v.onplaying = () => v.style.opacity = 1; b.append(v); }; b.onpointerleave = () => b.querySelector('video')?.remove(); }
  { const d = $('#duong'), o = [...d.querySelectorAll('article')]; $('#thang').addEventListener('scroll', () => { const q = d.getBoundingClientRect(), k = kep((innerHeight * .86 - q.top) / Math.min(q.height, innerHeight * .62)); d.style.setProperty('--k', k); o.forEach((x, i) => x.style.setProperty('--h', k > .1 + i * .24 ? 1 : 0)); }, { passive: true }); }
  $('#thang').addEventListener('click', e => { const b = e.target.closest('button[data-f]'); if (!b) return; const p = PHIM.find(q => q[0] === b.dataset.f); if (p) xemPhim(p); else xem(b.dataset.f, 0, 'Ảnh|' + [...ANH, ...ANH_THEM].find(q => q[0] === b.dataset.f)[1], 'Nam chụp và hậu kỳ.'); });
$('#thang').dispatchEvent(new Event('scroll'));
