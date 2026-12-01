# Đo CT trạm

Phần mềm đo cycle time (CT) cho trạm sản xuất. Chạy trên trình duyệt của máy tính và điện thoại, cài được như app.

- Bấm giờ Bắt đầu / Dừng, hiển thị đến 1/100 giây, quy đổi JPH trực tiếp
- Quay video mỗi lần đo, trên video có sẵn tên trạm, giờ thực và đồng hồ CT
- Xuất Excel theo ngày và trạm, gộp file Excel của nhiều người đo thành một file
- Chạy được khi mất mạng sau lần mở đầu tiên

## Các file

| File | Vai trò |
|---|---|
| `index.html` | Toàn bộ phần mềm |
| `manifest.webmanifest` | Thông tin để cài như app (tên, biểu tượng, màu) |
| `sw.js` | Cho phép chạy khi mất mạng |
| `icons/` | Biểu tượng app |

## Cập nhật phiên bản

1. Sửa `index.html` rồi tải lên đè file cũ.
2. Mở `sw.js`, tăng số phiên bản ở dòng `const V = 'do-ct-v2';` (ví dụ thành `do-ct-v3`) rồi tải lên.
3. Điện thoại của mọi người sẽ nhận bản mới ở lần mở app tiếp theo khi có mạng.

Dữ liệu đo và video nằm trong trình duyệt của từng máy. Cập nhật phiên bản không làm mất dữ liệu.
