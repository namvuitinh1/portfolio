// Đếm lượt xem bằng Umami: ai vào từ link nào (?tu=ancuong), tới màn nào, rời trang ở đâu. Không gửi tên, không gửi chữ người chơi gõ.
(() => {
  /* mở trang với ?tu=nam một lần thì máy đó thôi được đếm; ?tu=thu thì đếm lại */
  const tu = (new URLSearchParams(location.search).get('tu') || '').toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 30), hang = [], da = {};
  try { if (tu === 'nam') localStorage.setItem('umami.disabled', '1'); if (tu === 'thu') localStorage.removeItem('umami.disabled'); } catch {}
  let dang = 'Chờ tải', roi = 0;
  const gui = t => { if (window.umami) window.umami.track(t); else if (hang.length < 40) hang.push(t); };
  /* mỗi việc chỉ gửi tối đa `lan` lần trong một lượt vào trang */
  window.demLuot = (ten, o, lan = 1) => { try { if (o) dang = o; ten = ten.slice(0, 50); if ((da[ten] = (da[ten] || 0) + 1) <= lan) gui(ten); } catch {} };
  addEventListener('pagehide', () => { if (!roi++) gui(('Rời trang ở: ' + dang).slice(0, 50)); });
  addEventListener('click', e => { const h = e.target.closest?.('a[href]')?.getAttribute('href') || ''; const t = h.startsWith('mailto:') ? 'Bấm gửi mail' : h.startsWith('tel:') ? 'Bấm gọi điện' : h.endsWith('.pdf') ? 'Mở CV PDF' : h.includes('fb.com') ? 'Mở Facebook' : ''; if (t) window.demLuot(t); }, true);
  const s = document.createElement('script'); s.async = true; s.src = 'https://cloud.umami.is/script.js';
  Object.entries({ websiteId: '40a11dd8-77a8-41e7-bd0c-436065409523', domains: 'namvuitinh1.github.io', tag: tu || 'khong-ro', doNotTrack: 'true' }).forEach(([k, v]) => { s.dataset[k] = v; });
  s.onload = () => { hang.splice(0).forEach(gui); }; s.onerror = () => { hang.length = 0; };
  if (!navigator.webdriver || window.demThu) document.head.append(s); /* máy chạy thử tự động thì không đếm */
})();
