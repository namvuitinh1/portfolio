// Sổ của người chơi: màn đã tới, đoạn kết đã mở, khung hình đã nhặt. Lưu trên máy người chơi.
/* ===== CHỮ ===== */
/* tên màn cũng là tên chương hiện ra khi tới nơi; dòng thứ ba là lời dẫn */
export const MAN = [['cau', 'Cầu Rồng', 'Đà Nẵng, 2025. Năm Nam bắt đầu cầm máy.'], ['phong', 'Căn phòng sáng đèn', 'Ai đó đang đi tìm Nam.'], ['ham', 'Trong con mắt', 'Đi tới đâu, sáng tới đó.'], ['tro', 'Thành phố ngăn nắp', 'Có gì đó đang trồi lên.'], ['nha', 'Nhà chiếu phim', 'Tranh trên tường là phim Nam làm. Nhìn cho hết phòng.'], ['chay', 'Con đường dưới mắt nó', 'Nhà nào cũng cửa đỏ. Chỉ một nhà có cổng.'], ['tim', 'Trong tim người khổng lồ', 'Nó vẫn còn đập.'], ['ngap', 'Thành phố ngập', 'Người khổng lồ đã ngã.']];
export const KET = { cai: ['Bóng tối', 'Bạn cứ đòi tìm thân mình, nên bị kéo thẳng tới đây.'], khonglo: ['Bị nhìn thấy', 'Nó quay lại rồi. Nó thấy bạn.'], chay: ['Chạy hụt', 'Bạn đứng trong vùng sáng lâu quá.'], tim: ['Lỡ nhịp', 'Tim nó vẫn đập. Bạn thì bị đẩy ra ngoài.'], mat: ['Thua con mắt', 'Nó nói rồi mà. Thua thì vẫn được xem, chỉ là chẳng đọc được gì.'], thoat: ['Đọc được rồi', ''], that: ['Cuộn phim đủ khung', ''] };
export const TONG = 14, CAN = 9, XEM = 5; // xem đủ XEM phim hoặc ảnh thì tới được phòng tối
/* ===== HẾT CHỮ ===== */
const K = 'da-nang-2025'; let d = { man: [], ket: [], vat: [], xem: [] }; try { d = { ...d, ...JSON.parse(localStorage.getItem(K) || '{}') }; } catch {}
const ghi = () => { try { localStorage.setItem(K, JSON.stringify(d)); } catch {} };
const them = (o, x) => { if (d[o].includes(x)) return false; d[o].push(x); ghi(); return true; };
export const so = { man: x => them('man', x), ket: x => them('ket', x), vat: x => them('vat', x), xem: x => them('xem', x), co: (o, x) => d[o].includes(x), dem: o => d[o].length, get duVat() { return d.vat.length >= CAN; } };
