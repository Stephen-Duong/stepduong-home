# Round 8 check — Rigel, 2026-12-17, `8cac8d3` + sửa mục 3 `31078a0`
OK: cả 11 mục đạt trên `31078a0` (mục 3 đã sửa và kiểm lại). Mục 6 có lưu ý mã màu; mục 10 kiểm bằng mô phỏng.
Cách kiểm: mở trang bằng trình duyệt, so từng phần tử với `975bbec` (cùng máy chủ tĩnh), 1440/768/360, sáng và tối. Ảnh trong `docs/round8-shots/`.

| # | Kết quả | Cách kiểm / bằng chứng |
|---|---|---|
| 1 | Đạt | Tối: mặt trắng; sáng: mặt 4 màu; lớp `init` tắt transition khi tải (không lật) |
| 2 | Đạt | Bấm sáng/tối: flipper transition 0.8s; sau khi lật tay, đổi chế độ vẫn về đúng mặt |
| 3 | Đạt sau sửa `31078a0` (trên `8cac8d3` chưa đạt) | Sau sửa: focus bàn phím → outline solid 2px `rgb(255,77,0)` offset 2px, không bị cắt (`focus-ring-31078a0.png`). Trước sửa: | Click, Enter, Space lật 0.8s. Nhưng khi focus bàn phím (`:focus-visible` = true) outline là `none`: không có viền 2px accent. Nguyên nhân: `.clock{outline:none}` (styles.css:242), không có `.clock:focus-visible`. Lỗi có sẵn từ `975bbec`, spec yêu cầu phải hiện |
| 4 | Đạt | Kim giờ 6px (≈39.6% đường kính), phút 4px (≈45.5%), giây 3px `#f00` có bóng, giờ/phút `#333`; giờ VN đúng (13:28:05 → kim phút ≈168.7°) |
| 5 | Đạt | `translate: 0 0 40px` trên kim và hub mặt 4 màu; ảnh lúc đang lật cho thấy kim lệch khỏi mặt: `midflip-white-to-color.png`, `color-face-late-flip.png` |
| 6 | Đạt, có lưu ý | Asset mặt trắng không đổi so với `975bbec`. Mã màu nằm trong gradient/độ trong suốt (vành `#E0E0E0` so với #e3e3e3; mặt `#F7F7F7→#FFFCFC` so với #fafafa; vạch và số `black` so với #1a1a1a). Giữ asset theo spec; @Ada quyết định có cần khớp mã chính xác không |
| 7 | Đạt | Lớp riêng: đế 4px (`shadow-pad` 0 4px 10px .18), giờ 8px, phút 16px, giây 24px, mỗi kim `drop-shadow(0 2px 3px .28)`. Giờ/phút `#1d1d1d` có khe `#fff`. Giây phẳng `#f0a830` có đối trọng tròn. Ảnh: `white-face-dark.png` |
| 8 | Đạt | Kim giây transition 0.3s cubic-bezier nảy, góc = giây epoch × 6 (không quay ngược ở :00); lần vẽ đầu và quay lại tab dùng class `snap` (đọc code). Chưa quan sát từng khung hình |
| 9 | Đạt | Đồng hồ vuông, bằng đúng `975bbec`: 231×231 (1440), 245×245 (768), 109×109 (360) |
| 10 | Đạt (mô phỏng) | Trình duyệt không bật được "giảm chuyển động" thật. Mình chạy bản sao có 2 media query ép bật: transition flipper và kim giây = 0s, lật bằng chế độ hoặc tay đổi mặt ngay (0 animation sau 60ms), giờ vẫn đúng |
| 11 | Đạt | 57 phần tử ngoài thẻ đồng hồ có vị trí/kích thước trùng `975bbec` ở 6 tổ hợp (3 cỡ × sáng/tối). Không báo lỗi trang khi mở. Chưa so từng điểm ảnh, chưa so màu |

## Bug
- Mục 3: đã báo Lin, đã sửa ở `31078a0` và kiểm lại, đạt.

## Chưa kiểm
- So điểm ảnh cả trang với `975bbec`; giảm chuyển động thật của hệ điều hành; quan sát kim giây bằng mắt.
