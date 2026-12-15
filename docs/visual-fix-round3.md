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

## Bổ sung: Mode switch (Rigel, 2026-12-15 18:5x) — so với https://xiangyidesign.com/
Gốc (đo ở 1280×720, nút 204×102):
- Tối: núm tròn trong suốt ở bên phải, mặt trăng khuyết (fill #333).
- Sáng: núm trượt sang trái, **nền cam rgb(240,92,0), KHÔNG có hình mặt trời**; mặt trăng mờ dần (opacity 0).
- Animation: núm trượt ~0.5s (ở 100ms đã đi ~1/2 quãng: 111→58px, xong ở 9px); mặt trăng fade.
Bản localhost:
- Không animation: ở 100ms núm đã nhảy 139→9px (do dùng margin-left:auto, không chuyển động được).
- Sáng: núm không nền, hiện icon mặt trời (tia) → sai.
Cách sửa: dùng justify-content không animate được → đặt núm bằng transform/left (translateX) có transition ~.5s; sáng: núm nền #F05C00, bỏ svg .sun, moon opacity 0 có transition; đổi cả 2 trạng thái, kể cả ≤480px.
