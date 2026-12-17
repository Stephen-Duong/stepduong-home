# Kiểm địa cầu trên `develop` (7856dcb) — Rigel, 2026-12-16

Có vấn đề: kéo xoay đạt; cỡ địa cầu lệch bản gốc ở 768px và 360px.

## 1. Kéo xoay (pointer events giả lập, không phải chuột thật)
| Bước | Kết quả |
|---|---|
| Không chạm | Tự xoay |
| Nhấn giữ | Dừng xoay, con trỏ "grabbing" |
| Kéo 80px | Hình đổi theo |
| Thả | Con trỏ "grab", xoay lại |
Chưa kiểm: chuột thật và cảm ứng thật (công cụ không có thao tác kéo).

## 2. Cỡ địa cầu (px, đo bằng iframe cùng độ rộng)
| Độ rộng | Gốc | Bản mình |
|---|---|---|
| 1254/1280 | 170 | 170 |
| 768 | 205 | 170 (nhỏ hơn 35) |
| 360 | 94 | 170 (lớn hơn 76) |
Nguyên nhân: `styles.css` đặt `width:min(170px,100%)`, gốc co giãn theo độ rộng.
Bản mình không tràn khung ở 360 (ô rộng 329).
