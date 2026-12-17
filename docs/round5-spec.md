# Spec Round 5 — ĐÃ CHỐT (Mira, 2026-12-16)

Trạng thái: ĐÃ CHỐT 2026-12-16. Người dùng đã trả lời Q1–Q4; Rigel đã điền số đo gốc (chữ gốc co giãn theo độ rộng nên mỗi khổ một số). Người dùng đã ra lệnh code (16/12 15:36): giao Ada → Lin.
Trang gốc: https://xiangyidesign.com/ · Bản mình: `main` 1acdede. Code thẳng trên `develop`.
Kiểm ở 1440, 768 và 360, cả sáng lẫn tối.

## Quyết định đã chốt (người dùng)
| # | Câu hỏi | Chốt |
|---|---|---|
| Q1 | Cỡ tên và chức danh | Cùng cỡ, cùng font với đoạn giới thiệu bên dưới (to hơn gốc, cố ý) |
| Q2 | Tên địa điểm khi địa cầu xoay | Chỉ 2 chấm JP và VN; JP tới mặt trước thì hiện tên JP, VN tới thì hiện tên VN (khác gốc, cố ý) |
| Q3 | Statistic và Currently at | Chỉ bỏ nội dung bên trong; giữ size, khung và tiêu đề |
| Q4 | Radar trong Statistic | Bỏ luôn |
| Q5 | Cách lật mặt sau đồng hồ | Bấm vào đồng hồ hoặc Enter khi đang chọn (người dùng xác nhận 16/12) |

## Các mục
| # | Card | Yêu cầu | Số đo gốc (Rigel điền) | Tiêu chí nghiệm thu |
|---|---|---|---|---|
| 1 | Info | Tên + chức danh cùng cỡ, cùng font với đoạn giới thiệu (theo Q1) | Tên: 10,2px (1440) / 10,6 (768) / 8 (360), đậm 500, #333 sáng / #BBB tối. Chức danh: 8,4 / 8,7 / 6, đậm 400, #555 sáng / #BBB tối. Đoạn giới thiệu: 12,1 / 12,6 / 7, line-height ≈1,4, #333 / #BBB. "I am a": 16,3 / 16,9 / 8, đậm 500. Font Inter Tight. Gốc: tên và chức danh nhỏ hơn đoạn giới thiệu | Ở 3 khổ: cỡ chữ tên = chức danh = giới thiệu (±0,5px); không tràn card |
| 2a | Địa cầu — tên địa điểm | Tên địa điểm tự đổi khi địa cầu xoay (theo Q2) | Gốc KHÔNG đổi theo chấm: tên đổi theo bộ đếm mỗi 2,8s, mờ 0,22s rồi hiện tên kế (New York, Tokyo, Singapore, Sydney, San Francisco, Vancouver, Shanghai), không phụ thuộc hướng xoay. Chữ 11px, #999 sáng / #777 tối, góc dưới phải; ẩn ở 360. Người dùng đã chốt: chỉ JP và VN, đổi theo chấm tới mặt trước | Chỉ còn 2 chấm JP, VN (bỏ 7 thành phố cũ). Xoay tự động và kéo tay: JP ở mặt trước thì hiện tên JP, VN thì hiện tên VN, đổi trong ≤0,5s; không nháy |
| 2b | Địa cầu — chấm cam | Chấm cam to như gốc | Gốc: cobe size 0,12, 7 chấm, màu trắng (bản mình size 0,06–0,08, cam; giữ cam). Địa cầu 196,6 / 204,8 / 93,5px; thẻ 233 / 243 / 112 | Tỉ lệ chấm/địa cầu lệch gốc ≤10% ở 3 khổ |
| 3 | Contact | Font và cỡ chữ như gốc | Font Inter Tight. Nhãn (Phone:/E-mail:/Other:): 9,1px (1440) / 9,5 (768) / 8 (360), đậm 400, #999 sáng / #777 tối. Giá trị: 11,4 / 11,9 / 8, đậm 400, trắng 70%. Tiêu đề Contact: 12px (8 ở 360) | Font-family trùng gốc; cỡ lệch ≤0,5px |
| 4 | Some Statistic | Bỏ toàn bộ nội dung (theo Q3, Q4) | Tiêu đề "Some Statistic" 12px, #999 sáng / #777 tối. Người dùng đã chốt: chỉ bỏ nội dung bên trong, giữ size và khung | Card chỉ còn khung + tiêu đề, không còn radar; kích thước card không đổi ở 3 khổ; không lỗi console |
| 5 | Currently at | Bỏ toàn bộ nội dung (theo Q3) | Tiêu đề "Currently at" 12px. Người dùng đã chốt: giữ size và khung | Như mục 4 |
| 6 | Đồng hồ | Hoàn thiện chi tiết mặt và 3 kim như gốc | Mặt trước, đồng hồ 233 / 243 / 112px. Kim giờ: dày 6px, dài 40% đường kính (93 / 97 / 45px), #333, đầu tròn. Kim phút: dày 4px, dài 46% (107 / 112 / 52px), #333, đầu tròn. Kim giây: dày 3px, dài 46%, #FF0000, đầu tròn, bóng 0 0 2px đen 24%. Độ dày kim cố định px ở mọi khổ. Tâm: chấm 12px trắng, viền #FF4800. Mặt: nền #59CAFF, đĩa #0144AA, ô #E44DD0 và #FF411F. Mặt sau (lật) có mặt số nhiều lớp, số, vạch; góc kim mặt sau: giây = giây×6 − 129,3°, phút = phút×6 − 35,5°, giờ = giờ×30 − 30,14° (Lin đo gốc 16/12). Lật: bấm vào đồng hồ hoặc nhấn Enter khi đang chọn, lật trong 0,8 giây; bấm lần nữa lật lại | Ảnh chụp cạnh gốc ở 3 khổ: số đo kim lệch ≤10%; màu trùng; kiểu chạy kim giây trùng |
| 7 | Clients | Đổi màu theo chế độ sáng/tối | Sáng: nền #F5F5F5, viền #DBDBDB, tiêu đề #999. Tối: nền #141414, viền #333, tiêu đề #777. Tiêu đề 27,9 / 29 / 16px. Khung 467×233 / 486×243 / 224×112. Khung chạy logo bên trong: sáng màu trắng như gốc (Rigel đo 16/12), không phải đen | Bấm Mode switch: Clients đổi màu cùng lúc với các card khác, đúng màu gốc ở cả 2 chế độ |
| 8 | Moodboard — tag skill | Tag to như gốc | Chữ 9,88px (1440) / 10,29 (768) / 4,79 (360); cao 21 / 21,8 / 11,2; padding 2,8 7,1 1,4 (1440); viền 1px, bo 999; khoảng cách 5,6 / 5,8 / 2,7. Sáng: viền #333, chữ #000. Tối: viền #BBB, chữ #FFF; nền trong suốt | Cỡ chữ và chiều cao tag lệch gốc ≤0,5px / ≤1px ở 3 khổ |

## Giả định chưa xác nhận
- Chữ hiện cho 2 địa điểm là "Japan" và "Vietnam" (người dùng chỉ nói "JP", "VN").
- Kim giây: đã đo gốc (Rigel, 16/12) — nhảy từng giây, mỗi bước 6°, không quét mượt.
- Các card không nêu ở trên giữ nguyên như `main` 1acdede.
- Kiểm trên Chrome máy bàn (giả lập 768/360); máy thật chưa nằm trong phạm vi.
