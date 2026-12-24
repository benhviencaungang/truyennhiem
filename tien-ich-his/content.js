// HIS - Nhập bệnh truyền nhiễm | IT Design: Trần Quốc Huy
// Ô nào lấy dữ liệu gì, nút hiện ở đâu: đọc từ his-config.json trên GitHub (tự cập nhật).
// File này chỉ đọc chữ trên HIS theo cấu hình và mở trang bệnh truyền nhiễm.
(function () {
    const GOC_HOP_LE = 'https://benhviencaungang.github.io/'; // chỉ gửi thông tin bệnh nhân tới đây
    const PHIEN_BAN = chrome.runtime.getManifest().version;

    // Cấu hình dự phòng khi chưa tải được từ GitHub
    const MAC_DINH = {
        appUrl: 'https://benhviencaungang.github.io/truyennhiem/index.html',
        nut: [
            { ma: 'hanh-chinh', khung: 'tcHanhChinh', viTri: 'dau', chiKhiDiaChiCo: 'NTU02D059_TraCuuBenhNhan', nhan: '🦠 Cập nhật bệnh truyền nhiễm',
              truong: { ten: 'tcHanhChinhlblTENBENHNHAN', maBA: 'tcHanhChinhlblMAHOSOBENHAN', cccd: 'tcHanhChinhlblCCCD', ngaySinh: 'tcHanhChinhlblNGAYSINH', gioiTinh: 'tcHanhChinhlblGIOITINH', danToc: 'tcHanhChinhlblTEN_DANTOC', ngheNghiep: 'tcHanhChinhlblTENNGHENGHIEP', diaChi: 'tcHanhChinhlblDIACHI', sdt: 'tcHanhChinhlblSDTBN', ngayVao: 'tcHanhChinhlblTHOIGIANVAOVIEN' } },
            { ma: 'dong-thong-tin', khung: 'divMsg', viTri: 'sau', nhan: '🦠 Nhập bệnh truyền nhiễm',
              truong: { ten: 'lblMSG_TENBENHNHAN', maBA: 'lblMSG_MABENHAN', cccd: 'lblMSG_CCCD', ngaySinh: 'lblMSG_NGAYSINH', gioiTinh: 'lblMSG_GIOITINH', diaChi: 'lblMSG_DIACHI' },
              luoi: { dong: '#grdBenhNhan tr.jqgrow.ui-state-highlight', o: 'td[aria-describedby="grdBenhNhan_{cot}"]', khopTruong: 'maBA', khopCot: 'MABENHAN',
                      truong: { icd: 'MABENHCHINH', ngayVao: 'THOIGIANVAOVIEN', ngayVaoKhoa: 'NGAYVAOKHOA', ngheNghiep: 'TENNGHENGHIEP' } } }
        ]
    };
    let CH = MAC_DINH;

    const lamSach = s => (s || '').replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim();
    const chu = id => { const e = id && document.getElementById(id); return e ? lamSach(e.textContent) : ''; };

    const moiHon = (a, b) => { // a mới hơn b?
        const x = String(a || '').split('.').map(Number), y = String(b || '').split('.').map(Number);
        for (let i = 0; i < 3; i++) { if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0); }
        return false;
    };

    function dungManHinh(n) {
        if (!n.chiKhiDiaChiCo) return true;
        if (location.href.includes(n.chiKhiDiaChiCo)) return true;
        try { return window.top.location.href.includes(n.chiKhiDiaChiCo); } catch (e) { return true; }
    }

    // Lấy chữ thô theo cấu hình; trang bệnh truyền nhiễm tự chuẩn hóa (ngày, CCCD, SĐT...)
    function layDuLieu(n) {
        const d = {};
        Object.entries(n.truong || {}).forEach(([k, id]) => { d[k] = chu(id); });
        const l = n.luoi;
        const row = l && l.dong && document.querySelector(l.dong);
        if (row) {
            const o = cot => { const td = row.querySelector(l.o.replace('{cot}', cot)); return td ? lamSach(td.textContent) : ''; };
            if (!l.khopTruong || !d[l.khopTruong] || o(l.khopCot) === d[l.khopTruong]) {
                Object.entries(l.truong || {}).forEach(([k, cot]) => { if (!d[k]) d[k] = o(cot); });
            }
        }
        return d;
    }

    function taiLieuTrenCung() {
        try { const t = window.top.document; if (t.body) return t; } catch (e) { }
        return document;
    }
    function dongKhung() { const k = taiLieuTrenCung().getElementById('tn-his-khung'); if (k) k.remove(); }

    function moKhung(d) {
        const appUrl = (CH.appUrl || '').startsWith(GOC_HOP_LE) ? CH.appUrl : MAC_DINH.appUrl;
        const coDuLieu = !!d.ten;
        const url = coDuLieu ? appUrl + '#his=' + encodeURIComponent(JSON.stringify(d)) : appUrl;
        const doc = taiLieuTrenCung();
        dongKhung();
        const k = doc.createElement('div');
        k.id = 'tn-his-khung';
        k.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:rgba(0,0,0,.45);display:flex;align-items:stretch;justify-content:center;padding:12px;font-family:Arial,sans-serif;';
        k.innerHTML =
            '<div style="background:#fff;width:100%;max-width:1280px;display:flex;flex-direction:column;border-radius:8px;overflow:hidden;box-shadow:0 10px 40px rgba(0,0,0,.4)">' +
            '<div style="background:#b91c1c;color:#fff;padding:8px 12px;display:flex;align-items:center;gap:8px;font-size:14px">' +
            '<b style="flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis"></b>' +
            '<a target="_blank" rel="noopener" style="color:#fff;background:rgba(255,255,255,.2);padding:4px 10px;border-radius:4px;text-decoration:none">Mở tab mới</a>' +
            '<button type="button" style="color:#fff;background:rgba(0,0,0,.25);border:0;padding:4px 12px;border-radius:4px;cursor:pointer;font-size:14px">Đóng ✕</button>' +
            '</div><iframe style="flex:1;width:100%;border:0"></iframe></div>';
        k.querySelector('b').textContent = coDuLieu
            ? '🦠 Nhập bệnh truyền nhiễm — ' + d.ten + (d.maBA ? ' (' + d.maBA + ')' : '')
            : '🦠 Nhập bệnh truyền nhiễm — Không lấy được thông tin từ HIS, vui lòng nhập tay';
        k.querySelector('a').href = url;
        k.querySelector('button').onclick = dongKhung;
        k.addEventListener('click', e => { if (e.target === k) dongKhung(); });
        k.querySelector('iframe').src = url;
        doc.body.appendChild(k);
    }
    document.addEventListener('keydown', e => { if (e.key === 'Escape') dongKhung(); });

    // Trang bệnh truyền nhiễm báo đã lưu
    const daLuu = new Set();
    const nhanTin = e => {
        if (!e.data || e.data.nguon !== 'truyennhiem' || e.data.loai !== 'da-luu') return;
        if (e.data.maBA) daLuu.add(e.data.maBA);
        ganNut();
    };
    window.addEventListener('message', nhanTin);
    try { if (window.top !== window) window.top.addEventListener('message', nhanTin); } catch (e) { }

    function veNut(thanh, n) {
        const b = thanh.querySelector('button');
        const ten = chu(n.truong.ten), maBA = chu(n.truong.maBA);
        const xong = maBA && daLuu.has(maBA);
        const nhan = xong ? '✔ Đã nhập bệnh truyền nhiễm (bấm để mở lại)'
            : ten ? (n.nhan || '🦠 Nhập bệnh truyền nhiễm') : '🦠 Nhập bệnh truyền nhiễm (HIS chưa có thông tin - nhập tay)';
        if (b.textContent !== nhan) b.textContent = nhan; // chỉ sửa khi khác, tránh lặp bộ theo dõi
        const mau = xong ? 'rgb(21, 128, 61)' : 'rgb(185, 28, 28)';
        if (b.style.backgroundColor !== mau) b.style.backgroundColor = mau;
        // Báo có bản tiện ích mới
        const moi = CH.phienBanTienIch && moiHon(CH.phienBanTienIch, PHIEN_BAN) && CH.linkTaiTienIch;
        let a = thanh.querySelector('a');
        if (moi && !a) {
            a = document.createElement('a');
            a.target = '_blank'; a.rel = 'noopener'; a.href = CH.linkTaiTienIch;
            a.style.cssText = 'margin-left:8px;font-size:12px;color:#92400e;background:#fef3c7;border:1px solid #f59e0b;border-radius:4px;padding:4px 8px;text-decoration:none';
            a.textContent = '⬆ Có bản tiện ích mới ' + CH.phienBanTienIch + ' (đang dùng ' + PHIEN_BAN + ') - bấm để tải';
            thanh.appendChild(a);
        } else if (!moi && a) a.remove();
    }

    function ganNut() {
        (CH.nut || []).forEach(n => {
            const khung = document.getElementById(n.khung);
            if (!khung || !n.truong || !dungManHinh(n)) return;
            const idThanh = 'tn-his-thanh-' + n.ma;
            let thanh = document.getElementById(idThanh);
            if (!thanh) {
                thanh = document.createElement('div');
                thanh.id = idThanh;
                thanh.style.cssText = 'clear:both;padding:6px 15px;';
                const b = document.createElement('button');
                b.type = 'button';
                b.style.cssText = 'color:#fff;border:0;border-radius:4px;padding:6px 14px;font-weight:bold;font-size:13px;cursor:pointer;box-shadow:0 1px 3px rgba(0,0,0,.3)';
                b.onclick = e => { e.preventDefault(); e.stopPropagation(); moKhung(layDuLieu(n)); };
                thanh.appendChild(b);
                if (n.viTri === 'dau') khung.insertBefore(thanh, khung.firstChild);
                else khung.parentNode.insertBefore(thanh, khung.nextSibling);
            }
            veNut(thanh, n);
        });
    }

    function batDau() {
        let hen = null;
        new MutationObserver(() => { clearTimeout(hen); hen = setTimeout(ganNut, 300); })
            .observe(document.documentElement, { childList: true, subtree: true, characterData: true });
        ganNut();
    }

    try {
        chrome.runtime.sendMessage({ loai: 'cau-hinh' }, ch => {
            void chrome.runtime.lastError;
            if (ch && Array.isArray(ch.nut) && ch.nut.length) CH = ch;
            batDau();
        });
    } catch (e) { batDau(); }
})();
