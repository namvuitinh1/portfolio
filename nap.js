// Thanh chờ lúc mới vào trang: tải trước các file nặng cùng lúc, đo tiến độ thật, và nói chuyện cho người ta đỡ sốt ruột.
(() => {
  const NANG = { 'media/caurong.js': 2884, 'media/vmg-dau.js': 1883, 'media/vmg-than.js': 1671, 'media/tay.js': 1472, 'media/tim.js': 541, 'media/dat.jpg': 235 }, TONG = Object.values(NANG).reduce((a, b) => a + b, 0); // KB
  const CAU = [
    [0, ['Đợi xíu nha', 'Đang gọi thợ điện…', 'Đang đánh thức cầu Rồng…', 'Đang đi mượn cái thang…']],
    [.25, ['Đang xếp nhà cho thẳng hàng…', 'Đang treo phim lên tường…', 'Người khổng lồ đang thay đồ…', 'Được kha khá rồi đó']],
    [.6, ['Sắp xong rồi', '1 tí nữa thôi', 'Đang gỡ rối sợi chỉ đỏ…', 'Thề, sắp xong thật']],
    [.86, ['Xong ngay nè', 'Nốt cái bóng đèn cuối cùng…', 'Đây đây, tới liền', 'Lần này là xong thật']] ];
  const LAU = ['Mạng hơi chậm, bạn ráng chút nha', 'Vẫn đang chạy, không bị đứng đâu', 'Cảm ơn bạn đã kiên nhẫn'];
  const $ = s => document.querySelector(s), thanh = $('#nap i'), so = $('#nap b'), noi = $('#napchu'), t0 = performance.now(); let byte = 0, buoc = 0, ve = 0, dung = 0; const da = new Set();
  const that = () => .55 * Math.min(1, byte / TONG) + .45 * buoc;
  const chu = () => { const k = that(), lau = performance.now() - t0 > 24000; let ds = lau && k < .86 ? LAU : CAU.filter(c => k >= c[0]).pop()[1], con = ds.filter(c => !da.has(c)); if (!con.length) { ds.forEach(c => da.delete(c)); con = ds.filter(c => c !== noi.textContent); } const c = con[0]; da.add(c); noi.textContent = c; noi.classList.remove('moi'); void noi.offsetWidth; noi.classList.add('moi'); };
  const hien = () => { if (dung) return; const k = that(); ve = Math.max(ve, Math.min(k, ve + Math.max(.004, (k - ve) * .12))); thanh.style.transform = `scaleX(${k})`; so.textContent = Math.round(ve * 100) + '%'; requestAnimationFrame(hien); };
  chu(); const h = setInterval(chu, 2100); hien();
  const tai = Promise.all(Object.entries(NANG).map(async ([f, kb]) => { let n = 0; try { const r = await fetch(f), d = r.body.getReader(); for (;;) { const { done, value } = await d.read(); if (done) break; const m = Math.min(kb - n, value.length / 1000); n += m; byte += m; } } catch {} byte += kb - n; }));
  window.NAP = { tai, /* k: phần dựng cảnh đã xong, 0..1 */ buoc: k => { buoc = Math.max(buoc, k); return new Promise(r => setTimeout(r, 16)); }, xong: async () => { buoc = 1; byte = TONG; await new Promise(r => setTimeout(r, 420)); dung = 1; clearInterval(h); so.textContent = '100%'; } };
})();
