# Số đo lệch so với trang gốc (Rigel, 2026-12-15)

Đo ở 1280×720, trang gốc https://xiangyidesign.com/ và bản `feat/visual-fix` (`35d76a1`) tại http://localhost:8080/. Ghi chú: localhost đang chạy bản cũ, vẫn còn nút Download CV.

## 1. Font (px, gốc → hiện tại)
| Phần | Gốc | Hiện tại | Sửa |
|---|---|---|---|
| Tiêu đề ô (Contact, Moodboard...) | 12 | 14 | 12 |
| Tiêu đề "Clients" | 24.7 | 14 | 24.7 (to hơn các ô khác) |
| Tên (Yi Xiang) | 9 | 14 | 9; chức danh 7.4 (hiện 11) |
| "I am a ..." | 14.4 | 22 | 14.4 |
| Đoạn giới thiệu | 10.7 | 13 | 10.7 |
| Ngày, giờ | 12 | 14 | 12 |
| Nhãn Contact (Phone:, E-mail:, Other:) | 8.1 | 12 | 8.1 |
| Giá trị Contact (Email Me, My Resume) | 10.1 | 12 | 10.1 |
| Dòng Statistic / Currently | 12 / 10 | 12 | Statistic 12, Currently 10 |
| Thẻ tag | 8.8 | 11 | 8.8 |
| Câu dưới Moodboard | 13.8 (đậm 500) | 13 | 13.8 |
| Wordmark | 200 | 115 | 200 (chiếm gần hết bề ngang ô) |

Chữ gốc nhỏ hơn bản mình ở hầu hết mục; chỉ "Clients" và wordmark là lớn hơn.

## 2. Kích thước card (rộng×cao px)
| Card | Gốc | Hiện tại | Sửa |
|---|---|---|---|
| Intro | 413×207 | 416×211 | gần bằng, OK |
| Worldspan | 207×207 | 204×211 | OK |
| Contact | 204×435 | 204×429 | OK |
| Statistic + Radar | 1 cột 204×435, radar nằm đè phần dưới, to (~170 rộng) | 2 ô 204×211, radar ~110 rộng | gộp thành 1 cột 435; radar to ~170 |
| Currently at | 204×299 | 204×211 | cao 299 |
| Mode switch | 204×~128 | 204×211 | cao ~128 |
| Moodboard | 628×435 | 628×429 | OK |
| Clock | ~204×207 | 204×211 | OK |
| Clients | ~413×207 | 416×211 | OK |

## 3. Logo Clients
- Gốc: logo 100×100 px (ảnh vuông, cao bằng ~half khung đen), tiêu đề 24.7px.
- Hiện tại: logo cao 28px, thẻ trắng ~50px cao; dải chiếm 1/3 chiều cao ô, còn trống nhiều bên dưới.
- Sửa: logo cao khoảng 80–100px, dải đen cao ~130px; giữ màu gốc, thẻ trắng nếu cần; không bị cắt.

## 4. Chưa đo
- Radar nhãn ở 360px. Màu nền chế độ sáng.
