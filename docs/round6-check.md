# Kiểm round 6 — `9a57b27` (Rigel, 2026-12-17)
Chrome 158 headless, giả lập prefers-reduced-motion qua CDP, 1440/768/360. Chỉ đọc code, không sửa.

| # | Mục | Kết quả |
|---|---|---|
| 1 | Chữ gõ + con trỏ | Đạt: "team lead." cố định, caret animation none; tắt giảm chuyển động thì gõ lại |
| 2 | Logo Clients | Đạt: không animation, không transform ở cả 3 cỡ |
| 3 | Sóng wave-on | Không áp dụng: trang không còn phần tử sóng (CSS thừa) |
| 4 | Địa cầu | Đạt phần đứng yên (ảnh canvas không đổi 2,5s; bật lại thì quay). Kéo bằng chuột chưa xác nhận |
| 5 | Kim đồng hồ | Đạt: giờ đúng, transition kim giây 0s |
| 6 | Lật đồng hồ | Đạt: đổi mặt ngay (60ms), bấm lại về mặt trước |
| 7 | Mode switch | Đạt: đổi sáng ngay, núm đúng vị trí |
| 8 | Hover | Đạt: mọi transition 0s |
| 9 | Không bật giảm chuyển động | Đạt: gõ, caret, logo chạy như cũ; diff chỉ trong @media và nhánh RMQ |
| 10 | Console | Sạch cả 2 trạng thái (chỉ 404 favicon.ico) |
Đổi cài đặt khi trang mở: đạt (gõ chạy lại / dừng ngay).
