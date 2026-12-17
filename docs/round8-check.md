# Round 8 check — Rigel, 2026-12-17, `adbda26`
Có vấn đề: mục 7 chưa đạt (Lin đã tự báo). Mục 1–3, 4, 5 (một phần), 8 đạt ở 1440. Mục 6, 9–11 chưa kiểm đủ.
| # | Kết quả |
|---|---|
| 1 | Tải ở tối: mặt trắng (flipped), không lật khi tải. Sáng: mặt 4 màu. Đạt |
| 2 | Bấm sáng/tối: tự lật, transition 0.8s. Sau khi lật tay, đổi chế độ vẫn về đúng mặt. Đạt |
| 3 | Click, Enter, Space lật; 0.8s. Viền focus chưa chụp |
| 4 | Giờ đúng (UTC+7) trên cả hai mặt, so với bản `975bbec` hình hai mặt giống. Độ dày kim không đổi |
| 5 | `translate: 0 0 40px` trên kim mặt 4 màu (đọc CSS tính toán). Chưa chụp giữa lúc lật |
| 6 | Mặt trắng giống `975bbec`. Chưa đối chiếu mã màu |
| 7 | Chưa đạt: không có 3 lớp 8/16/24px; chỉ thêm bóng. Lin đã ghi nhận |
| 8 | Kim giây có transition 0.3s mỗi giây, đặt ngay lần vẽ đầu/quay lại tab (đọc code). Không quay ngược (góc tăng theo epoch) |
| 9–11 | Chưa kiểm: 768/360, giảm chuyển động, console, so ảnh trang với `975bbec` |
