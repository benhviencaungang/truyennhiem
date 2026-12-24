// Tải cấu hình từ GitHub Pages, giữ 5 phút; mất mạng thì dùng bản tải được lần trước
const URL_CAU_HINH = 'https://benhviencaungang.github.io/truyennhiem/his-config.json';
const GIU_TRONG = 5 * 60 * 1000;
let boNho = null, luc = 0;

async function layCauHinh() {
    if (boNho && Date.now() - luc < GIU_TRONG) return boNho;
    try {
        const r = await fetch(URL_CAU_HINH + '?t=' + Date.now(), { cache: 'no-store' });
        if (!r.ok) throw new Error('HTTP ' + r.status);
        boNho = await r.json();
        luc = Date.now();
        await chrome.storage.local.set({ cauHinh: boNho });
        return boNho;
    } catch (e) {
        const { cauHinh } = await chrome.storage.local.get('cauHinh');
        return cauHinh || null;
    }
}

chrome.runtime.onMessage.addListener((m, nguoiGui, traLoi) => {
    if (m && m.loai === 'cau-hinh') { layCauHinh().then(traLoi); return true; }
});
