# Round 5 check — Rigel, 2026-12-16 (develop 0570acc)

Có vấn đề: 5/8 mục đạt hoàn toàn; 4 lỗi cần Lin sửa (tên địa điểm, kim giây, màu khung Clients, cỡ đồng hồ ở 768/360).
Đo trong trình duyệt ở 1440, 768, 360, sáng và tối; gốc đo cùng ngày (số gốc trong `docs/round5-spec.md`).

| # | Mục | Gốc | Bản mình | Đạt/Lỗi |
|---|---|---|---|---|
| 1 | Info: tên = chức danh = giới thiệu | 10,2/8,4/12,1 (1440) | 10,7px cả ba, Inter Tight, ở cả 3 khổ; #BBB tối, #333 sáng; không tràn | Đạt |
| 2a | Tên địa điểm theo chấm | JP ở trước → JP; VN ở trước → VN | **Đảo ngược**: chữ "Vietnam" hiện khi Japan đang vào, "Japan" hiện cả lúc VN ở giữa mặt trước (chu kỳ ~26s: Japan 7,9–15,2s, VN chỉ khi cả hai chấm ở mặt sau). Ẩn ở 360, màu #777/#999 đúng | **Lỗi** |
| 2b | Chấm cam | size 0,12 | size 0,12, cam; địa cầu 200,7 / 206,1 / 91,8 so gốc 196,6 / 204,8 / 93,5 (≤2,1%) | Đạt |
| 3 | Contact | 9,1/11,4 · 9,5/11,9 · 8/8 | trùng, Inter Tight, màu đúng; tiêu đề 12/12/8 | Đạt |
| 4 | Some Statistic | khung + tiêu đề | không còn radar, kích thước không đổi; tiêu đề 12px. Chế độ sáng màu #888 (spec #999) | Đạt (lệch nhỏ) |
| 5 | Currently at | như 4 | như 4 | Đạt (lệch nhỏ) |
| 6 | Đồng hồ — kim | dày 6/4/3, dài 40/46/46% | 6/4/3px; 39,7/45,6/45,6%; tâm 12px; màu mặt đúng; kim giây đỏ + bóng đúng | Đạt |
| 6 | Kim giờ/phút màu | #333 | #222 (`.face i:not(.tk)` đè `.arm i`) | Lỗi nhỏ |
| 6 | Kim giây kiểu chạy | **nhảy từng giây** 6°, mượt ~0,3s rồi đứng | quét liên tục | **Lỗi** |
| 6 | Cỡ đồng hồ | 233 / 243 / 112 | 230,7 (−1%) / 200 (−18%) / 200 (+79%) | **Lỗi** (Lin đã biết) |
| 6 | Mặt sau (lật) | có | chưa làm | Chưa làm |
| 7 | Clients — màu card | sáng #F5F5F5/#DBDBDB/#999; tối #141414/#333/#777 | trùng cả 2 chế độ; tiêu đề 27,9/29/16px | Đạt |
| 7 | Clients — khung trong chạy logo | sáng: nền trắng | sáng: nền đen #111 | **Lỗi** |
| 8 | Tag skill | 9,88/10,29/4,79; cao 21/21,8/11,2 | trùng; viền, bo, khoảng cách, màu đúng; 1 hàng, không tràn | Đạt |

Chưa kiểm: so ảnh chụp cạnh gốc; kéo tay địa cầu bằng chuột thật; mặt sau đồng hồ.
Ghi chú: ở viewport 1280×620 chữ tên địa điểm đè lên mép địa cầu (ở 1440/768 không đè).

---
# Kiểm lại — Rigel, 2026-12-16 (develop aaf0f6b)

Kết luận: OK cho 6/6 lỗi cũ; còn 2 điểm chưa chắc ở mặt sau đồng hồ và tên địa điểm.
Đo ở 1440, 768, 360, sáng và tối (khung iframe, không tràn ngang).

| Mục | Kết quả |
|---|---|
| Tên địa điểm (2a) | Đổi theo kinh độ gần nhất; điểm chuyển ~121°E, chu kỳ ~13s. Ẩn ở 360. Đạt (xem ghi chú) |
| Kim giây (6) | Nhảy 6° mỗi giây, rồi đứng. Đạt |
| Cỡ đồng hồ (6) | 230,7 / 245,3 / 109,3 so gốc 233 / 243 / 112 (≤2,4%). Đạt |
| Màu kim (6) | giờ/phút #333, giây #F00; dày 6/4/3. Đạt |
| Clients sáng (7) | khung logo trắng; card #F5F5F5/#DBDBDB/#999. Đạt |
| Tiêu đề Statistic, Currently at | #999 sáng, #777 tối, 12px. Đạt |
| Info (1), tag (8) | 10,7px cả ba; tag 9,88/10,29/4,79, cao 21/21,8/11,2. Đạt |
| Lật đồng hồ (6) | Bấm vào thì lật, mặt sau hiện số 1–12 và kim. Chạy được |

Chưa chắc / chưa kiểm:
- Mặt sau: chưa so với gốc; ảnh chụp lúc 13:34 cho thấy kim giây (cam) chỉ ~7 giờ trong khi giây = 26 (đáng ra ~5,2). Cần so cùng giờ với gốc.
- Cách lật là bấm/Enter do Lin đoán, spec chưa ghi.
- Chấm cam chưa đo được vị trí bằng canvas; chưa kéo địa cầu bằng chuột thật.
- Khổ 1280×620: chữ tên địa điểm đè mép địa cầu — chưa kiểm lại.

## Kiểm lại — Rigel, develop 759a706 (chuột thật + nhãn Worldspan)

Cách đo: Chrome tách riêng, chuột thật (CDP trusted drag), chụp màn hình sau mỗi lần kéo.

| # | Khổ | Thao tác | Chấm cam | Nhãn | Kết quả |
|---|---|---|---|---|---|
| 1 | 1438 | Kéo trái 100px | VN ở giữa, JP phía trên-phải | Vietnam | Đạt |
| 2 | 1438 | Kéo trái 48px | JP sát mép trái, VN ngoài mép | Japan | Đạt |
| 3 | 1438 | Kéo phải 60px | VN gần giữa hơn JP | Vietnam | Đạt |
| 4 | 753 | Kéo trái 100px | VN cách tâm 36px, JP 55px | Vietnam | Đạt |
| 5 | 753 | Kéo thêm trái 40px | JP cách tâm 10px, VN 50px | Japan | Đạt |
| 6 | 1280×622 | Không kéo | — | Vietnam, góc dưới-phải thẻ | Đạt: nhãn cách đáy quả cầu ~16px, quả cầu nằm trọn trong thẻ, tiêu đề Worldspan không chạm |

Chưa kiểm: JP đúng tâm ở 1438 (chỉ có ca JP sát mép); khổ 753 thay cho 768 (cửa sổ không thu nhỏ hơn); cảm ứng và thiết bị thật.
Ghi chú: trang tự chuyển sáng/tối một lần trong lúc kéo, chưa rõ nguyên nhân (không tái hiện chắc chắn).

## Kiểm e78ea22 — Rigel (sáng + tối)

| # | Mục | Khổ | Gốc | Bản e78ea22 (sáng = tối) | Kết quả |
|---|---|---|---|---|---|
| 1 | Nhãn không đè mép địa cầu, địa cầu không cắt | 1280×620 | — | Quả cầu 143,3px, đáy 166,1; hộp nhãn 157–172 nhưng cách mép tròn ≥7px; quả cầu nằm trong thẻ | Đạt (sát; 759a706 dời nhãn vào góc, cách xa hơn) |
| 2 | Cỡ địa cầu | 1440 | 196,6 | 200,7 (+2,1%) | Đạt |
| 2 | | 768 | 204,8 | 206,1 (+0,6%) | Đạt |
| 2 | | 360 | 93,5 | 91,8 (−1,8%) | Đạt |
| 3 | Kéo chuột thật, tên khớp chấm trước | 1438 / 753 | — | Xem mục "Kiểm lại 759a706": 5/5 ca đạt | Đạt |

Ghi chú: `globe.js` không đổi từ aaf0f6b đến 759a706 (chỉ CSS), nên kết quả kéo chuột áp dụng cho e78ea22. Mục 3 kéo ở chế độ tối (753) và cả sáng/tối (1438); 768 thật chưa đo (cửa sổ tối thiểu 753).

---
# Kiểm chốt — Rigel, 2026-12-16 (develop 759a706)

Kết luận: Đạt 3/3 điểm kiểm; không có lỗi để báo Lin. Chưa kiểm: chuột thật của hệ điều hành và cảm ứng thật.
Đo bằng Chrome 158, GPU thật; 1280×620, 1440, 768, 360, sáng và tối.

| # | Điểm kiểm | Kết quả | Kết luận |
|---|---|---|---|
| 1 | 1280×620: tên địa điểm không đè địa cầu | Địa cầu 143,3px nằm trọn trong card 204×177,3; chữ cách mép địa cầu 12,7px (tối 19,3px); ảnh chụp không bị cắt | Đạt |
| 2 | Cỡ địa cầu so với aaf0f6b | 1440: 200,7 · 768: 206,1 · 360: 91,8 (trùng số đo trước; gốc 196,6 / 204,8 / 93,5, lệch ≤2,1%); card trong khung ở cả 4 khổ | Đạt |
| 2 | Hồi quy 8 mục ở 1440/768/360 sáng+tối | Info 10,7px cả ba; Contact 9,1/11,4 · 9,5/11,9 · 8/8, Inter Tight; Statistic và Currently at chỉ còn khung + tiêu đề 12px, không radar; tiêu đề #999 sáng / #777 tối; đồng hồ 230,7 / 245,3 / 109,3; kim giờ/phút #333, giây #F00; Clients sáng #F5F5F5/#DBDBDB, tối #141414/#333, tiêu đề 27,9/29/16; tag 9,88/10,29/4,79, cao 21/21,8/11,2; tên địa điểm ẩn ở 360; không tràn ngang | Đạt |
| 3 | Kéo xoay | Nhấn giữ: con trỏ grabbing, hình đứng yên; kéo 80px: hình đổi; thả: con trỏ grab, xoay lại; tên địa điểm đổi Japan/Vietnam sau 12/12 lần kéo ở cả 1280 và 1440 | Đạt |

Ghi chú:
- Kéo dùng sự kiện chuột do Chrome sinh ra (đáng tin cậy, không phải chuột thật của Windows); chưa kiểm chuột vật lý và cảm ứng.
- Chưa so ảnh mặt sau đồng hồ với gốc cùng giờ (còn từ lần kiểm trước).
- Khổ 1280×620 chỉ đo ở 1 lần chạy mỗi chế độ; tên địa điểm chọn theo chấm gần mặt trước nhất, nên luôn hiện một trong hai tên.

---
# Kiểm chốt — Rigel, 2026-12-16 15:50 (develop aaf0f6b)

Kết luận: Đạt cho mặt sau đồng hồ và tên địa điểm khi kéo; chưa làm đủ ảnh chụp cạnh gốc ở 768/360 và chưa kéo bằng chuột thật. Không có lỗi để giao Lin.

| # | Mục | Cách đo | Kết quả | Đạt/Lỗi |
|---|---|---|---|---|
| 1 | Mặt sau đồng hồ: công thức góc | Đọc transform trong DOM gốc lúc 15:42:08 (giờ JST) | Gốc: giờ 80,94° / phút 217,30° / giây −81,3° = đúng giờ×30−30,14, phút×6−35,5, giây×6−129,3; bản mình dùng cùng công thức và cùng hình học kim (translate −236,958/−266,316 và −65,49/−56,55) | Đạt |
| 1 | Mặt sau: hình kim cùng thời điểm | Ép mình đúng góc của gốc lúc 15:46:50, chụp cạnh ảnh gốc ở 1440 | Kim giờ ~10,5–11 giờ, kim phút ~9,3, kim giây cam ~10 ở cả hai. Kim giờ chỉ ~10,5 giờ là đúng thiết kế (góc gốc của ảnh kim), không phải lỗi | Đạt |
| 1 | Mặt sau ở 768 / 360 | — | Chưa đo: không đổi được khổ cửa sổ của gốc. Góc kim không phụ thuộc kích thước | Chưa kiểm |
| 2 | Kéo địa cầu: tên Japan/Vietnam | Kéo 750px (2 vòng), ghi nhãn mỗi khung hình ở 1280 | Mỗi lần đổi: mờ dần ~0,15s, đổi chữ, hiện lại ~0,16s; tổng ~0,35s (≤0,5s). Chỉ đổi 1 lần mỗi điểm chuyển, không nháy, không đổi lại giữa chừng | Đạt |
| 2 | Kéo bằng chuột thật | — | Dùng sự kiện pointer giả lập (máy đang bị luồng khác giữ). Khớp tên với chấm ở mặt trước đã đo ở vòng trước | Chưa kiểm chuột thật |
| 3 | Ảnh chụp cạnh gốc mục 6, 3 khổ, sáng + tối | Chụp 1440 (tối) | Đạt ở 1440 tối (xem mục 1). 768, 360 và chế độ sáng chưa chụp cạnh | Chưa đủ |

Lưu ý:
- Gốc lật bằng cách nào chưa xác định: bấm, Enter, Space, kéo, hover giả lập đều không đổi `rotateY` của gốc; mặt có số chỉ thấy khi gốc nằm trong iframe. Cách lật của mình (bấm / Enter) vẫn theo spec đã chốt.
- Giờ đồng hồ: mình chạy giờ Việt Nam (UTC+7), gốc chạy giờ máy (JST) — kim giờ/phút khác nhau nếu so cùng lúc; đã so bằng cách ép cùng góc.
- Cần Mira quyết: có giữ giờ VN hay theo giờ máy như gốc không.
- Khi mở bằng file://, `globe.js` (module) không chạy nên địa cầu, Statistic, Currently at trống; cần máy chủ HTTP. Mình dùng bản thử không module ở `stephome/t/` (chỉ để kiểm, không commit).
