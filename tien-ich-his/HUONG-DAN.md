# Tiện ích HIS - Nhập bệnh truyền nhiễm

IT Design: Trần Quốc Huy

## Cài 1 lần (mỗi máy)
1. Tải `HIS-TruyenNhiem.zip`: https://benhviencaungang.github.io/truyennhiem/tien-ich-his/HIS-TruyenNhiem.zip
2. Giải nén vào một thư mục cố định (ví dụ `C:\TienIch\HIS-TruyenNhiem`), không xóa thư mục này.
3. Chrome/Edge: mở `chrome://extensions` (Edge: `edge://extensions`), bật **Chế độ nhà phát triển**,
   bấm **Tải tiện ích đã giải nén**, chọn thư mục `HIS-TruyenNhiem`.
   (Máy đã cài bản cũ: giải nén đè lên thư mục cũ rồi bấm nút tải lại ↻.)

## Tự cập nhật (không cần cài lại)
Tiện ích là **bộ nạp**: mỗi lần mở HIS, nó tải code mới nhất từ GitHub về chạy.

| File trên GitHub | Nội dung |
|---|---|
| `tien-ich-his/his-nut.js` | Code chính: gắn nút, lấy thông tin bệnh nhân, mở khung nhập |
| `his-config.json` | Ô nào trên HIS lấy dữ liệu gì, nút hiện ở màn hình nào, chữ trên nút |
| `index.html` | Trang nhập: cách điền dữ liệu vào form |

Sửa các file này rồi đẩy lên GitHub, các máy tự nhận sau khoảng 5-15 phút (tải lại trang HIS).
Nếu không tải được code từ GitHub (mất mạng), tiện ích tự dùng bản dự phòng có sẵn (`du-phong.js`).

## Khi nào phải cài lại
Chỉ khi sửa chính bộ nạp (`content.js`, `du-phong.js`, `background.js`, `manifest.json`) - rất hiếm.
Khi đó tăng `version` trong `manifest.json`, tạo lại zip, và tăng `phienBanTienIch` trong `his-config.json`:
các máy sẽ thấy nút vàng "Có bản tiện ích mới" để tải.
