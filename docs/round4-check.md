# Round 4 check — Rigel, 2026-12-16 (develop 7856dcb)

Có vấn đề: cỡ địa cầu lệch >10% ở 768px và 360px (đã báo Lin); kéo xoay đạt với sự kiện giả lập.

| Mục | Gốc | Bản mình | Đạt/Lỗi |
|---|---|---|---|
| Kéo xoay 1280×720: tự xoay khi rảnh | có | có | Đạt |
| Nhấn giữ: dừng xoay, con trỏ grabbing | có | có | Đạt |
| Kéo 80px: hình đổi theo hướng kéo | có | có | Đạt |
| Thả: xoay tiếp | có | có | Đạt |
| Cỡ địa cầu 1280 (px) | 170 | 170 | Đạt |
| Cỡ địa cầu 768 (px) | 205 | 170 (−17%) | Lỗi |
| Cỡ địa cầu 360 (px) | 94 | 170 (+81%) | Lỗi |
| Vị trí trong ô, 360: không tràn khung | — | ô 329px, không tràn | Đạt |

Ghi chú:
- Kéo chỉ kiểm bằng pointer events giả lập; chuột thật và cảm ứng thật chưa kiểm (công cụ không có thao tác kéo).
- Nguyên nhân: `styles.css` `width:min(170px,100%)`; gốc co giãn theo độ rộng.
- 170px cố định là yêu cầu round 4 của người dùng; đang chờ người dùng chọn giữ hay theo gốc. Số đo chi tiết: `stephome/globe-check-2026-12-16.md`.

## Round 4b – globe responsive (fix/globe-responsive 21875e4)

OK: cả 3 mục đạt; lệch lớn nhất 1,8% (ngưỡng 10%).

| Mục | Gốc | Bản mình | Đạt/Lỗi |
|---|---|---|---|
| 1. Cỡ địa cầu 1280 (px) | 174 | 174 (0%) | Đạt |
| 1. Cỡ địa cầu 768 (px) | 204,8 | 206,1 (+0,6%) | Đạt |
| 1. Cỡ địa cầu 360 (px) | 93,5 | 91,8 (−1,8%) | Đạt |
| 2. Đổi cỡ 1280→768→360→768→1280 không tải lại | — | 174→206,1→91,8→206,1→174; vuông; canvas = 2× cỡ hiển thị (348/412/184) nên không mờ, không méo | Đạt |
| 3. 360px không tràn khung | — | không cuộn ngang; địa cầu nằm trong ô 329px | Đạt |
| 3. Tự xoay khi rảnh | có | có | Đạt |
| 3. Nhấn giữ | dừng | dừng, con trỏ grabbing | Đạt |
| 3. Kéo 40px | hình đổi | hình đổi | Đạt |
| 3. Thả | xoay lại | xoay lại, con trỏ grab | Đạt |

Chưa kiểm:
- Kéo bằng pointer events giả lập; chuột thật và cảm ứng thật chưa kiểm.
- Đổi cỡ mô phỏng bằng đổi độ rộng iframe, không phải kéo cửa sổ trình duyệt thật.

## Round 5 (develop aaf0f6b; spec `docs/round5-spec.md`)

OK: 8/8 mục đạt ở 1440, 768, 360, cả sáng lẫn tối; không có lỗi để báo Lin.
Số gốc lấy từ spec (Rigel đo 16/12). Không kiểm mặt sau đồng hồ (Lin đang làm).

| Mục | Khổ | Gốc | Bản mình | Đạt/Lỗi |
|---|---|---|---|---|
| 1 Info: tên = chức danh = giới thiệu | 1440 / 768 / 360 | tên 10,2/10,6/8; giới thiệu 12,1/12,6/7 | 10,7px cả ba, Inter Tight, #333 sáng / #BBB tối; không tràn | Đạt |
| 2a Tên địa điểm theo chấm | 1440 (30s, tối) | — | còn 2 chấm; tên đổi đúng lúc chấm gần tâm đổi (VN −1 / JP 15 → "Vietnam"); mờ ~0,4s, 1 lần đổi, không nháy | Đạt |
| 2a | 768 | — | hiện, 11px, #999 sáng / #777 tối | Đạt |
| 2a | 360 | ẩn | ẩn (display:none) | Đạt |
| 2b Chấm cam | 1440 / 768 / 360 | size 0,12; địa cầu 196,6/204,8/93,5 | size 0,12, cam; địa cầu 200,7/206,1/91,8 (≤2,1%) | Đạt |
| 3 Contact | 1440 | nhãn 9,1; giá trị 11,4; tiêu đề 12 | 9,1 / 11,4 / 12; Inter Tight | Đạt |
| 3 | 768 | 9,5 / 11,9 / 12 | 9,5 / 11,9 / 12 | Đạt |
| 3 | 360 | 8 / 8 / 8 | 8 / 8 / 8 | Đạt |
| 4 Some Statistic | 1440 / 768 / 360 | khung + tiêu đề 12px, #999 / #777 | chỉ còn tiêu đề (1 phần tử, không svg/canvas); 12px, #999 / #777; không lỗi console | Đạt |
| 5 Currently at | 1440 / 768 / 360 | như mục 4 | như mục 4 | Đạt |
| 6 Đồng hồ — cỡ | 1440 / 768 / 360 | 233 / 243 / 112 | 230,7 / 245,3 / 109,3 (−1,0% / +0,9% / −2,4%) | Đạt |
| 6 Kim giờ, 1440 / 768 / 360 | | dài 93/97/45; dày 6 | 91 / 97 / 43 (−2,2% / 0% / −4,4%); dày 6; #333 | Đạt |
| 6 Kim phút | | dài 107/112/52; dày 4 | 105 / 112 / 49 (−1,9% / 0% / −5,8%); dày 4; #333 | Đạt |
| 6 Kim giây | | dài 107/112/52; dày 3; #FF0000; bóng | 105 / 112 / 49; dày 3; #FF0000; bóng 0 0 2px đen 24% | Đạt |
| 6 Tâm | 3 khổ | 12px trắng, viền #FF4800 | 12px | Đạt |
| 6 Kiểu chạy kim giây | 1440 | nhảy 6°/giây | 6° mỗi giây, dư nhẹ rồi đứng (24→31,5→30) | Đạt |
| 7 Clients | 1440 / 768 / 360 sáng | #F5F5F5 / #DBDBDB; tiêu đề #999; 27,9/29/16px; khung logo trắng | trùng; 27,9/29/16px; khung trắng | Đạt |
| 7 | 3 khổ tối | #141414 / #333; tiêu đề #777 | trùng | Đạt |
| 8 Tag skill | 1440 | 9,88px; cao 21 | 9,88; 21; viền 1px; padding 2,8 7,1 1,4 | Đạt |
| 8 | 768 | 10,29; 21,8 | 10,29; 21,8 | Đạt |
| 8 | 360 | 4,79; 11,2 | 4,79; 11,2 | Đạt |
| 8 | sáng / tối | viền #333, chữ #000 / viền #BBB, chữ #FFF, nền trong suốt | trùng; 1 hàng, không tràn | Đạt |
| Tràn ngang | 3 khổ, sáng + tối | — | không cuộn ngang | Đạt |

Lưu ý (ngoài tiêu chí Round 5):
- Khung Clients: mình 469×271 / 737×190 / 329×190, gốc 467×233 / 486×243 / 224×112; khác bố cục, không nằm trong tiêu chí nghiệm thu.
- Tiêu đề Contact màu #888 sáng; spec chỉ ghi cỡ 12px, chưa đối chiếu màu gốc.
- Chưa kiểm: kéo địa cầu bằng chuột thật, chấm cam so ảnh chụp cạnh gốc, đổi tên khi kéo tay.
