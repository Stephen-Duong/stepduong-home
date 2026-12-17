# Bug: kim giây mặt trắng đứng yên / nhảy loạn (2026-12-17)

Người dùng báo: kim giây không nhúc nhích; ở dark mode (mặt trắng), hover vào đồng hồ thì kim giây nhảy loạn.

## Tái hiện
1. Mở http://localhost:8080/ ở dark mode (mặc định, đồng hồ `flipped`, mặt trắng).
2. Nhìn kim giây vài giây: đứng yên. Hover vào thẻ đồng hồ: kim nhảy tới vị trí bất kỳ.

## Nguyên nhân (đã đo trên develop @ b60d4ac)
- `main.js`: `sec=Math.floor(n/1000)` là số giây từ 1970 (~1.78e9), góc `toA=sec*6` ≈ 1.08e10 độ.
- `#b-s` nhận `rotate(10784935940.7)`; trình duyệt lưu góc dạng float32, sai số ở mức này ~1000 độ, nên bước 6 độ mỗi giây bị mất: kim đứng yên, lúc vẽ lại (hover) thì nhảy tới góc sai.
- Mặt 4 màu (`.a-s`, CSS rotate) dùng cùng góc lớn, có cùng rủi ro.

## Yêu cầu sửa
- Giữ góc nhỏ: tính theo số giây kể từ lúc tải trang (vd. `sec - sec0`, cộng góc ban đầu `p.second*6`), vẫn tăng đều để không quay ngược khi qua 0.
- Không đổi gì khác (lớp 8/16/24px, bóng, ease 0.3s, giảm chuyển động, snap khi quay lại tab).

## Tiêu chí nghiệm thu
1. Mặt trắng và mặt 4 màu: kim giây nhảy đúng 1 vạch mỗi giây, khớp giây của đồng hồ hệ thống (UTC+7).
2. Hover, click lật, đổi sáng/tối: kim giây không nhảy sai vị trí.
3. Qua giây 59 → 0: kim đi tới, không quay ngược.
4. Giá trị `rotate` của `#b-s` và `.a-s` luôn < 1e6 độ sau 2 phút chạy.
5. Console không lỗi; các mục round 8 khác vẫn đạt.
