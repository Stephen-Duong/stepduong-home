# Sửa giao diện cho giống trang gốc (2026-12-15)

Trang gốc: https://xiangyidesign.com/ · Bản của mình: develop `290583b`, http://localhost:8080/
Người dùng báo: mode switch quá to, đồng hồ không có số, font sai, Clients xấu. BA so 2 trang ở 1280×720 và ghi thêm các điểm khác.
Chỉ sửa giao diện; nội dung giữ theo `docs/content-map.md`.

## Việc cần làm

| # | Ô | Trang gốc | Bản hiện tại | Sửa |
|---|---|---|---|---|
| V1 | Mode switch | Hình viên thuốc nằm ngang, cao ~95px, rộng hết cột; núm tròn có hình trăng khuyết | Gần vuông, cao ~190px, núm tròn to | Đổi thành viên thuốc ngang cao 90–100px, nhãn "Mode switch" nằm ngoài, phía trên; núm hình trăng khuyết (tối) / mặt trời (sáng) |
| V2 | Đồng hồ | Mặt trắng có viền bạc, 12 số 1–12, vạch phút, kim giờ/phút đen, kim giây cam, tâm cam | Chỉ có kim, không số, không vạch | Thêm 12 số và 60 vạch (vạch giờ đậm hơn); giữ giờ UTC+7 |
| V3 | Font | Inter Tight cho toàn trang | system-ui | Dùng Inter Tight (Google Fonts, có font dự phòng sans-serif); chữ to bằng trang gốc |
| V4 | Wordmark Moodboard | Font hiển thị cách điệu (DT Random Display, font trả phí) | Georgia nghiêng | Dùng font hiển thị miễn phí cùng kiểu, Lin đề xuất 1 font từ Google Fonts; không dùng font trả phí |
| V5 | Clients | Khung đen có cạnh cắt bậc, logo màu chạy ngang | Chữ trắng đậm chạy ngang | Đổi sang logo (SVG/PNG lưu trong `assets/clients/`, không link ảnh từ web khác); giữ khung đen và hiệu ứng chạy; logo cao ~40px, cách đều |
| V6 | Radar | Lưới mờ, viền màu chuyển (tím, xanh, vàng), nhãn có nền bo tròn | Viền hồng một màu, nhãn chữ trơn | Làm giống kiểu trang gốc; giữ 5 trục và điểm như cũ |
| V7 | Statistic | Dải sóng cam/xám | Dải sọc cam | Đổi thành dải sóng; giữ 5 dòng số liệu |
| V8 | Toàn trang | Vừa 1 màn hình 1280×720, không cuộn | Có thanh cuộn dọc ở 1280×720 | Vừa 1 màn hình ở desktop ≥1280×720 |
| V9 | Other (Contact) | Dòng "Other:" có link chữ "My Resume", cùng kiểu với "Email Me" (không phải nút), mở tab mới | Nút "Download CV (PDF)" tải file CV | (Người dùng chốt 15/12) Đổi thành link chữ "My Resume" trỏ tới `https://stepduong.io.vn`, mở tab mới (`target="_blank" rel="noopener noreferrer"`); bỏ nút Download CV và xoá `assets/Duong_Nhat_Tinh_CV.pdf` khỏi nhánh |

## Logo trong Clients (người dùng chốt 15/12)
- Dùng logo các công ty đã làm; bỏ 3 logo tự vẽ, thay bằng logo chính thức tải về `assets/clients/`.
- Care Connect Vietnam: `https://www.care-connect.vn/asset/img/ccv-logo.webp`.
- Care Connect Japan: `https://www.care-connect.vn/asset/img/ccj-logo.webp`, hoặc SVG `<symbol id="ccj_logo">` trong HTML của `https://www.carekarte.jp/`.
- CAREKARTE (sản phẩm): SVG `<symbol id="svg_ck-logo">` trong HTML của `https://www.carekarte.jp/`; quy định dùng logo: `https://www.carekarte.jp/company-info/logo/`.
- FPT IS (người dùng gửi `https://fpt-is.com/`): SVG `https://cdn.fpt-is.com/vi/FPT-IS-set-logo-09-1715516289.svg` (logo trên header); bản khác cùng bộ: `https://cdn.fpt-is.com/vi/FPT-IS-set-logo-08-1715516291.svg`. Chọn bản nhìn rõ trên khung đen.
- Freelance (Macau) không có logo, giữ chữ.
- FrieslandCampina (người dùng gửi `https://careers.frieslandcampina.com/`): SVG inline trong `<a class="header__logo">` của trang đó; bản ở header tô trắng, nên dùng bản màu gốc (xanh) của logo FrieslandCampina từ bộ nhận diện chính thức của `frieslandcampina.com`.
- Vina Kyoei Steel (người dùng gửi `https://www.vinakyoeisteel.com.vn/`): PNG `https://www.vinakyoeisteel.com.vn/public/frontend/images/logo-vinakyoei.png` (đã kiểm tra tải được); dự phòng `https://www.vinakyoeisteel.com.vn/public/frontend/images/logo.png`.
- **Màu (người dùng chốt 15/12):** mọi logo giữ màu gốc, không đổi sang trắng đen hay một màu; Care Connect Vietnam trả lại màu xanh gốc. Logo khó đọc trên nền ô thì đổi nền ô (ví dụ thẻ sáng sau từng logo), không đổi màu logo.
- Logo giữ đúng tỉ lệ, không logo nào bị cắt trong dải chạy.

## Tiêu chí nghiệm thu
1. Mode switch là viên thuốc ngang cao 90–100px ở desktop; bấm vẫn đổi sáng/tối.
2. Đồng hồ có đủ 12 số và vạch phút, các kim chạy đúng giờ UTC+7.
3. Font chữ toàn trang (trừ wordmark) là Inter Tight.
4. Clients hiện logo chính thức của 5 công ty (Care Connect Vietnam, Care Connect Japan, FPT IS, FrieslandCampina, Vina Kyoei Steel), đúng màu gốc, đọc rõ trên nền ô, chạy ngang, không logo nào bị cắt, không có ảnh lỗi, không link ảnh từ web khác.
5. Radar giữ 5 trục và điểm 5/5/5/4/4, nhãn không bị cắt ở 360px.
6. Ở 1280×720 trang không có thanh cuộn.
7. Dòng "Other:" hiện link chữ "My Resume" cùng kiểu với "Email Me"; bấm vào mở https://stepduong.io.vn ở tab mới; trang không còn nút Download CV và repo không còn file CV PDF.
8. Chụp màn hình bản mới cạnh trang gốc ở 1280×720: các ô V1–V7 cùng kiểu dáng.
9. Ở 360px và 768px vẫn đạt tiêu chí 6 của `docs/content-map.md`.
