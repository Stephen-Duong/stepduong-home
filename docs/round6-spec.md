# Spec Round 6 — ĐÃ CHỐT (Mira, 2026-12-17)

Trạng thái: ĐÃ CHỐT 2026-12-17. Người dùng chọn "theo ý Mira" cho mọi câu hỏi; mọi thiết kế bám design system Claude: https://claude.ai/artifact/QR4g6QhBRyc7Ree9JJ6yQx
Bản mình: `develop` 759a706. Code thẳng trên `develop`. Kiểm ở 1440, 768, 360; cả sáng lẫn tối.

## Quyết định đã chốt
| # | Câu hỏi | Chốt |
|---|---|---|
| Q1 | Làm "giảm chuyển động" (prefers-reduced-motion) | Làm, theo design system: chuyển động trang trí dừng khi máy bật chế độ này |
| Q2 | Tương phản chữ phụ (mute #777 tối / #888 sáng) | A: giữ nguyên như bản gốc, không đổi màu |
| Q3 | Commit `docs/` và `stephome/` | Commit vào `develop` (Ada hoặc Lin làm, cùng PR round 6 hoặc commit riêng) |
| Q4 | Sửa "eleven cards" → "nine cards" trong design system | Người dùng tự sửa trên Claude; không phải việc của dev |

## Nguyên tắc
- Chỉ áp dụng khi `prefers-reduced-motion: reduce`; khi không bật, trang giữ nguyên như 759a706.
- Chuyển động trang trí: dừng hẳn, hiện trạng thái cuối/tĩnh.
- Thông tin (giờ, ngày) vẫn cập nhật đúng, nhưng đổi ngay, không có hiệu ứng.
- Thao tác người dùng (bấm, kéo) vẫn chạy, nhưng kết quả hiện ngay, không có chuyển tiếp.
- Đổi cài đặt hệ điều hành khi trang đang mở: trang theo ngay (lắng nghe `change`), không cần tải lại.

## Các mục
| # | Thành phần | Khi bật giảm chuyển động | Tiêu chí nghiệm thu |
|---|---|---|---|
| 1 | Chữ gõ "I am a …" + con trỏ | Không gõ/xoá; hiện cố định "team lead."; con trỏ không nhấp nháy (hiện liền hoặc ẩn) | Quan sát 10 giây: chữ không đổi, con trỏ không nháy |
| 2 | Logo Clients chạy ngang | Dừng, hiện tĩnh ở vị trí đầu; không cắt logo giữa chừng | Quan sát 10 giây: logo không dịch chuyển |
| 3 | Sóng vẽ (wave-on) | Hiện ngay nét cuối, không vẽ dần 2,4s | Tải trang: sóng hiện đủ ngay |
| 4 | Địa cầu | Không tự quay, không trôi quán tính sau khi thả; kéo tay vẫn xoay theo ngón/chuột. Tên địa điểm đổi ngay, không mờ 0,2s | Quan sát 10 giây không chạm: địa cầu đứng yên; kéo: xoay theo, thả: dừng ngay |
| 5 | Đồng hồ — kim | Kim giờ/phút/giây vẫn chỉ đúng giờ VN; kim giây nhảy mỗi giây nhưng không nảy (bỏ transition 0,3s); mặt sau cũng vậy | Kim đúng giờ (±1s); kim giây không nảy |
| 6 | Đồng hồ — lật | Bấm/Enter vẫn lật, mặt kia hiện ngay, không xoay 0,8s | Bấm: đổi mặt ngay; bấm lại: về mặt trước |
| 7 | Mode switch | Bấm vẫn đổi sáng/tối; núm và màu nền đổi ngay, không trượt 0,5s | Bấm: đổi chế độ ngay, núm đúng vị trí |
| 8 | Hover thẻ, nút | Viền/độ mờ đổi ngay, không chuyển 0,2s | Rê chuột: đổi ngay |
| 9 | Không bật giảm chuyển động | Mọi thứ như 759a706 | So với 759a706: không khác |
| 10 | Chung | Không lỗi console ở cả 2 trạng thái | Console sạch |

## Ngoài phạm vi
- Đổi màu chữ phụ (Q2 = A).
- Sửa nội dung design system trên Claude.
- Kiểm trên máy thật (vẫn chỉ Chrome máy bàn, giả lập "giảm chuyển động" trong DevTools → Rendering).

## Giả định (Mira đề xuất, người dùng chấp nhận "theo ý Mira")
- Đồng hồ và ngày giờ là thông tin nên vẫn chạy, chỉ bỏ hiệu ứng.
- Kéo địa cầu là thao tác của người dùng nên vẫn cho phép.
- Chữ gõ dừng ở từ đầu "team lead.".
- Các mục design system cần đăng nhập Claude (Typography, Spacing, Radius, Shadow, Components, Assets) chưa đọc được; nếu sau này đọc được và thấy lệch, làm ở round sau.
