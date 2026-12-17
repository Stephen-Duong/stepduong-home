# Kiểm design system (Claude artifact QR4g6QhBRyc7Ree9JJ6yQx) so với trang hiện tại — Mira, 2026-12-17

Có vấn đề: 2 chỗ design system ghi sai so với trang, 1 chỗ trang thiếu, 1 việc cần quyết định.

## Đã khớp
- Màu: bg, card, ink, mute, line, line-hover, accent, chip, value, intro-dot (#0ff), knob, clients khớp styles.css.
- Font: Inter Tight cho toàn trang, Bricolage Grotesque cho chữ Moodboard.
- Breakpoint 860px / 480px; vòng focus 2px accent, lệch 2px; nút/link cao tối thiểu 44px.
- Chuyển động: lật đồng hồ 0.8s, kim giây nảy 0.3s, núm công tắc 0.5s, viền thẻ đổi màu khi rê chuột.
- Statistic và Currently at để trống (giống round 5).

## Cần sửa
| # | Chỗ | Hiện tại | Đề xuất | Ai sửa |
|---|---|---|---|---|
| 1 | Design system, phần mở đầu | Ghi "eleven cards" | Trang có 9 thẻ, sửa thành "nine cards" | Người dùng (trong Claude) |
| 2 | Design system, Content fundamentals | Ví dụ "Phone:", "ig", "X", chữ chạy "designer./developer./builder." | Không bắt buộc sửa (đã ghi là chữ mẫu); nếu muốn khớp trang: "E-mail:", "LinkedIn:", "Other:", "team lead." | Người dùng |
| 3 | Trang | Design system ghi mọi chuyển động dừng khi máy bật "giảm chuyển động"; trang chưa làm | Thêm xử lý prefers-reduced-motion (chữ chạy, kim giây, logo cuộn, địa cầu tự quay) | Lin (cần spec round 6) |

## Cần quyết định
- Màu chữ phụ (mute, label, tiêu đề Clients) dưới chuẩn tương phản 4.5:1 (dark 4.1:1, light 2.6–3.5:1). A: giữ như bản gốc; B: làm đậm hơn để dễ đọc. Khuyên A, vì design system đã ghi rõ chỉ dùng cho chữ phụ.

## Chưa đọc được
- Các mục Typography, Spacing, Radius, Shadow, Breakpoint, Components, Assets không hiện khi chưa đăng nhập Claude; chỉ đọc được phần Tổng quan và Màu.
