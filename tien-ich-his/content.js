// HIS - Nhập bệnh truyền nhiễm | IT Design: Trần Quốc Huy
// BỘ NẠP: cài 1 lần. Mỗi lần mở HIS sẽ tải code mới nhất (his-nut.js) từ GitHub về chạy,
// nên mọi thay đổi chỉ cần đẩy lên GitHub là các máy tự cập nhật.
(function () {
    const NGUON = 'https://benhviencaungang.github.io/truyennhiem/tien-ich-his/his-nut.js';
    const root = document.documentElement;
    if (root.dataset.tnBoNap) return;
    root.dataset.tnBoNap = chrome.runtime.getManifest().version;

    let daDuPhong = false;
    const duPhong = () => {
        if (daDuPhong || root.dataset.tnDaChay) return;
        daDuPhong = true;
        console.warn('[HIS - Bệnh truyền nhiễm] Không tải được code từ GitHub, dùng bản dự phòng.');
        window.tnChayDuPhong();
    };

    const s = document.createElement('script');
    s.src = NGUON + '?v=' + Math.floor(Date.now() / 300000); // đổi mỗi 5 phút để luôn lấy bản mới
    s.onload = () => { root.dataset.tnDaChay = '1'; };
    s.onerror = duPhong;
    document.addEventListener('securitypolicyviolation', e => {
        if ((e.blockedURI || '').startsWith('https://benhviencaungang.github.io')) duPhong();
    });
    (document.head || root).appendChild(s);
    setTimeout(() => { if (!root.dataset.tnDaChay) duPhong(); }, 15000); // mạng chậm quá 15 giây
})();
