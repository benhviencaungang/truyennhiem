# Tiện ích HIS - Nhập bệnh truyền nhiễm

IT Design: Trần Quốc Huy

## Cài lần đầu (mỗi máy 1 lần)
1. Tải `HIS-TruyenNhiem.zip`: https://benhviencaungang.github.io/truyennhiem/tien-ich-his/HIS-TruyenNhiem.zip
2. Giải nén vào một thư mục cố định (ví dụ `C:\TienIch\HIS-TruyenNhiem`), không xóa thư mục này.
3. Chrome/Edge: mở `chrome://extensions` (Edge: `edge://extensions`), bật **Chế độ nhà phát triển**,
   bấm **Tải tiện ích đã giải nén**, chọn thư mục `HIS-TruyenNhiem`.

## Phần tự cập nhật (không cần cài lại)
- `his-config.json`: ô nào trên HIS lấy dữ liệu gì, nút hiện ở màn hình nào, chữ trên nút.
- `index.html`: cách điền dữ liệu vào form (chuẩn hóa ngày, CCCD, địa chỉ...).

Sửa hai file này rồi đẩy lên GitHub, các máy tự nhận sau khoảng 5-15 phút (tải lại trang HIS).

## Khi sửa code tiện ích (content.js, background.js, manifest.json)
1. Tăng `version` trong `manifest.json`, tạo lại `HIS-TruyenNhiem.zip`.
2. Sửa `phienBanTienIch` trong `his-config.json` cho bằng phiên bản mới.
3. Các máy sẽ thấy nút vàng **"Có bản tiện ích mới"** cạnh nút trên HIS. Bấm để tải,
   giải nén đè lên thư mục cũ, vào `chrome://extensions` bấm nút tải lại (↻).
