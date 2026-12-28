// Đếm lượt xem bằng Umami: ai vào từ link nào (?tu=ancuong), tới màn nào, ở lại bao lâu, máy có giật không, xem phim tới đâu, rời trang ở đâu. Không gửi tên, không gửi chữ người chơi gõ.
(() => {
  /* mở trang với ?tu=nam một lần thì máy đó thôi được đếm; ?tu=thu thì đếm lại */
  const tu = (new URLSearchParams(location.search).get('tu') || '').toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 30), hang = [], da = {};
  try { if (tu === 'nam') localStorage.setItem('umami.disabled', '1'); if (tu === 'thu') localStorage.removeItem('umami.disabled'); } catch {}
  let dang = 'Chờ tải', roi = 0;
  const gui = t => { if (window.umami) window.umami.track(t); else if (hang.length < 60) hang.push(t); };
  /* mỗi việc chỉ gửi tối đa `lan` lần trong một lượt vào trang */
  const L = window.demLuot = (ten, o, lan = 1) => { try { if (o && o !== dang) { oLai(); dang = o; luc = Date.now(); muot(o); } ten = ten.slice(0, 50); if ((da[ten] = (da[ten] || 0) + 1) <= lan) gui(ten); } catch {} };
  const nac = (v, ds) => (ds.find(d => v < d[0]) || ds[ds.length - 1])[1];
  /* ở mỗi nơi bao lâu: chỉ tính lúc trang đang hiện trên màn hình; quay lại nơi cũ thì cộng dồn chứ không gửi thêm */
  let luc = Date.now(); const lau = {}, xongO = {};
  const cong = () => { if (luc) lau[dang] = (lau[dang] || 0) + (Date.now() - luc) / 1000; luc = document.hidden ? 0 : Date.now(); };
  const oLai = () => { cong(); if (xongO[dang] || dang === 'Chờ tải') return; xongO[dang] = 1; gui('Ở lại ' + nac(lau[dang], [[15, 'dưới 15 giây'], [60, '15–60 giây'], [180, '1–3 phút'], [600, '3–10 phút'], [1e9, 'trên 10 phút']]) + ': ' + dang); };
  document.addEventListener('visibilitychange', () => { if (document.hidden) cong(); else luc = Date.now(); });
  /* độ mượt: tới mỗi nơi, đợi 4 giây rồi đếm khung hình trong 3 giây */
  const muot = o => setTimeout(() => { if (o !== dang || document.hidden) return; let n = 0, t0 = 0; const f = t => { t0 = t0 || t; n++; if (t - t0 < 3000) return requestAnimationFrame(f); if (o !== dang || document.hidden || t - t0 > 6000) return; const h = (n - 1) / (t - t0) * 1000; if (h < 28) L('Giật ở: ' + o); L('Độ mượt: ' + nac(h, [[28, 'giật'], [45, 'tạm được'], [1e9, 'mượt']])); }; requestAnimationFrame(f); }, 4000);
  window.demTai = () => { L('Tải xong', 'Trang đầu'); L('Tải mất ' + nac(performance.now() / 1000, [[5, 'dưới 5 giây'], [10, '5–10 giây'], [20, '10–20 giây'], [40, '20–40 giây'], [1e9, 'trên 40 giây']])); };
  /* phim: chỉ cộng đoạn thật sự được xem, tua thì không tính */
  const phim = {}; document.addEventListener('timeupdate', e => { const v = e.target; if (v.tagName !== 'VIDEO' || !v.closest('#xemhinh') || !(v.duration > 0)) return; const k = (v.currentSrc.match(/([^/]+)\.mp4/) || [])[1]; if (!k) return; const p = phim[k] = phim[k] || { x: 0, t: 0 }, d = v.currentTime - p.t; if (d > 0 && d < 1.5) p.x += d; p.t = v.currentTime; const r = p.x / v.duration; if (r >= .9) L('Xem hết: ' + k); else if (r >= .5) L('Xem nửa: ' + k); }, true);
  /* kéo tới đâu trong trang portfolio */
  const nhin = new IntersectionObserver(ds => ds.forEach(d => { if (d.isIntersecting) { nhin.unobserve(d.target); L('Kéo tới: ' + d.target.dataset.toi); } }), { threshold: .15 });
  addEventListener('DOMContentLoaded', () => Object.entries({ otieu: 'Dự án tiêu biểu', ophim: 'Phim khác', oanh: 'Ảnh sản phẩm', duong: 'Ham đi, hay ngắm', nghe: 'Công cụ, học vấn', cuoi: 'Liên hệ' }).forEach(([id, t]) => { const x = document.querySelector('#thang #' + id); if (x) { x.dataset.toi = t; nhin.observe(x); } }));
  addEventListener('pagehide', () => { if (roi++) return; gui(('Rời trang ở: ' + dang).slice(0, 50)); oLai(); });
  addEventListener('click', e => { const h = e.target.closest?.('a[href]')?.getAttribute('href') || ''; const t = h.startsWith('mailto:') ? 'Bấm gửi mail' : h.startsWith('tel:') ? 'Bấm gọi điện' : h.endsWith('.pdf') ? 'Mở CV PDF' : h.includes('fb.com') ? 'Mở Facebook' : ''; if (t) L(t); if (e.target.closest?.('#giohang')) L('Thêm Nam vào giỏ'); const am = e.target.closest?.('#am'); if (am && am.getAttribute('aria-pressed') === 'true') L('Tắt tiếng'); }, true);
  const s = document.createElement('script'); s.async = true; s.src = 'https://cloud.umami.is/script.js';
  Object.entries({ websiteId: '40a11dd8-77a8-41e7-bd0c-436065409523', domains: 'namvuitinh1.github.io', tag: tu || 'khong-ro', doNotTrack: 'true' }).forEach(([k, v]) => { s.dataset[k] = v; });
  s.onload = () => { hang.splice(0).forEach(gui); }; s.onerror = () => { hang.length = 0; };
  if (!navigator.webdriver || window.demThu) document.head.append(s); /* máy chạy thử tự động thì không đếm */
})();
