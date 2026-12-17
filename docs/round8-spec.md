# Spec round 8: đồng hồ theo design system (Components > Clock) — Mira, 2026-12-17

Trạng thái: đã chốt (người dùng yêu cầu "apply phần đồng hồ trong Components > Clock"). Làm trên `develop`, không đụng `main`.
Nguồn: artifact "Portfolio homepage design system" › Files › components/Clock/README.md (đọc được không cần đăng nhập) và bản xem trước Clock.

## Mục tiêu
Đồng hồ trên trang hoạt động đúng như component Clock của design system: mặt đồng hồ đi theo chế độ sáng/tối.

## Khác biệt với trang hiện tại (`975bbec`)
- Hiện: mặt 4 màu luôn hiện trước, chỉ lật khi bấm. Thiết kế: **sáng = mặt 4 màu, tối = mặt trắng**, tự lật khi đổi chế độ.
- Hiện: kim mặt trước dính sát mặt. Thiết kế: kim nổi cách mặt 40px nên tách khỏi mặt khi lật.
- Hiện: kim mặt trắng nằm chung một lớp, không bóng. Thiết kế: mỗi kim một lớp riêng, có bóng, có đế trắng bên dưới.
- Hiện: kim giây mặt trắng nhảy không nảy. Thiết kế: kim giây nhảy mỗi giây và hơi nảy, ở cả hai mặt.

## Các mục
| # | Việc | Tiêu chí nghiệm thu |
|---|---|---|
| 1 | Mặt theo chế độ | Tải trang ở chế độ tối (mặc định): thấy mặt trắng. Ở chế độ sáng: thấy mặt 4 màu. Không có hiệu ứng lật khi tải trang |
| 2 | Tự lật khi đổi chế độ | Bấm nút sáng/tối: đồng hồ lật sang mặt tương ứng trong 0.8s. Nếu trước đó người dùng đã lật tay, đổi chế độ vẫn đưa về đúng mặt của chế độ mới |
| 3 | Lật tay | Bấm chuột, Enter (và Space như hiện tại) trên đồng hồ: lật sang mặt kia trong 0.8s; viền focus 2px `accent` vẫn hiện khi dùng bàn phím |
| 4 | Kim mặt 4 màu | Kim giờ 6px dài 40% đường kính, kim phút 4px dài 46%, kim giây 3px `clock-second` (#ff0000) có bóng `shadow-second`; giờ/phút màu `clock-hand` (#333333), đầu bo tròn; độ dày không đổi ở mọi cỡ (giữ như hiện tại) |
| 5 | Kim nổi khi lật | Kim mặt 4 màu nằm cao hơn mặt 40px (3D); trong lúc lật thấy kim tách khỏi mặt |
| 6 | Mặt trắng | Vành `clock-dial-bezel` #e3e3e3, vòng `clock-dial-ring` #fff, mặt `clock-dial` #fafafa, 60 vạch phút, vạch giờ đậm và số màu `clock-dial-ink` #1a1a1a (giữ asset hiện có nếu đã đúng) |
| 7 | Kim mặt trắng | Giờ/phút dạng thanh `clock-dial-hand` #1d1d1d có khe `clock-dial-lume` #fff gần đầu và đuôi ngắn; kim giây `clock-dial-second` #f0a830 có đối trọng tròn; mỗi kim một lớp cao 8px (giờ), 16px (phút), 24px (giây) có bóng `shadow-hand` (0 2px 3px rgba(0,0,0,.28)); đế trắng dưới các kim có bóng `shadow-pad` (0 4px 10px rgba(0,0,0,.18)) |
| 8 | Kim giây | Cả hai mặt: nhảy mỗi giây, hơi nảy (0.3s); không quay ngược ở giây :00; lần vẽ đầu và lúc quay lại tab bị ẩn thì đặt kim ngay, không chạy hiệu ứng |
| 9 | Kích thước | Đồng hồ vuông, căn giữa ô, không rộng hơn chiều cao một hàng lưới (giữ như hiện tại) ở 1440/768/360 |
| 10 | Giảm chuyển động | Khi bật "giảm chuyển động": lật (tự hoặc tay) đổi mặt ngay, không chạy; kim giây không nảy; giờ vẫn đúng (giữ round 6) |
| 11 | Phần còn lại | Trừ thẻ đồng hồ, trang giống hệt `975bbec` ở 1440/768/360, sáng và tối; console sạch (trừ 404 `favicon.ico`) |

## Giả định (người dùng chưa xác nhận riêng, theo đúng design system)
- Mặc định là chế độ tối nên khách vào trang sẽ thấy mặt trắng trước, không còn thấy mặt 4 màu ngay.
- Giữ múi giờ Việt Nam (UTC+7) như hiện tại; design system cho phép đặt múi giờ riêng.

## Ngoài phạm vi
- Thay đổi khác của design system ngoài Clock.
- Merge `main`: chờ người dùng đồng ý.
