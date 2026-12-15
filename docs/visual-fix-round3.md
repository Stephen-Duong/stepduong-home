# Visual fix vòng 3 — Rigel, 2026-12-15 (1280×720, so với https://xiangyidesign.com/)

| # | Mục | Gốc | Bản của mình | Kết luận |
|---|---|---|---|---|
| 1 | Quả địa cầu | `<canvas>` quả cầu chấm, tự xoay, kéo được | `<div class="globe">` hình tròn đen, không animation, không canvas | Lỗi |
| 2 | Some Statistic | Dòng "Mileage 1000k" + sóng cam lớn (svg 950×220, cao khoảng 1/4 ô), nền ô có đường kẻ | 5 dòng chữ (Experience, Team, AWS cost…) + sóng cam nhỏ bị cắt | Khác nhiều |
| 3 | Clients > svg | Khung đen svg 1631×339 có khuyết góc (path), logo chạy trong dải cao 48% khung, mờ hai đầu | Hình chữ nhật đen, thẻ logo trắng, không có svg trong ô Clients (0 svg) | Lỗi |
| 4 | Mode switch | Nút kéo tròn lớn, icon mặt trăng khuyết to gần hết nút, màu xám sáng | Mặt trăng fill `#111` nhỏ (33px) trên nút xám; thấy trong ảnh chụp ở chế độ tối | Khác. Chưa tái hiện được "mất icon"; chế độ sáng chưa kiểm (trình duyệt treo lúc bấm) |

Gợi ý sửa (cho @Lin):
1. Địa cầu: vẽ canvas chấm xoay (ví dụ thư viện cobe), kéo chuột để xoay, nền trong suốt, viền sáng.
2. Statistic: bỏ 5 dòng chữ, chỉ giữ "Mileage / 1000k" và sóng cam to rộng ô, như gốc.
3. Clients: dùng svg khuyết góc làm nền (viewBox 1631×339, preserveAspectRatio none), logo trong dải 48% cao, mask mờ hai đầu.
4. Mode switch: mặt trăng khuyết to, màu sáng, chiếm gần hết nút; kiểm cả icon mặt trời ở chế độ sáng.
