# Spec round 7: link My Resume và domain — Mira, 2026-12-17

Trạng thái: đã chốt (người dùng yêu cầu 15:03 JST). Làm trên `develop`, không đụng `main`.

## Mục tiêu
- Nút "My Resume" mở trang resume mới.
- Domain chính thức của homepage là https://stepduong.io.vn/.

## Các mục
| # | Việc | Tiêu chí nghiệm thu |
|---|---|---|
| 1 | Thẻ Contact, dòng "Other:", nút "My Resume": đổi href thành `https://stepwise.stepduong.io.vn/` | Bấm nút mở đúng https://stepwise.stepduong.io.vn/ ở tab mới; giữ `target="_blank" rel="noopener noreferrer"`; chữ nút, kiểu nút không đổi |
| 2 | Thêm `<link rel="canonical" href="https://stepduong.io.vn/">` trong `<head>` | Có đúng 1 thẻ canonical, trỏ đúng domain trên |
| 3 | Cấu hình domain cho nơi đang host (ví dụ file `CNAME` nếu dùng GitHub Pages) | Ada quyết định theo nơi host; ghi lại trong handoff việc đã làm và việc DNS người dùng phải tự làm (nếu có) |
| 4 | Không còn link nào trỏ domain cũ hay link resume cũ `https://stepduong.io.vn` dùng cho nút My Resume | Tìm trong `index.html`: chỉ còn `stepduong.io.vn` ở canonical (và CNAME nếu có) |
| 5 | Phần còn lại của trang | Giống hệt `3341758` ở 1440/768/360, sáng và tối; console sạch (trừ 404 `favicon.ico`) |

## Ngoài phạm vi
- Đồng hồ theo Components > Clock của design system: chờ đọc được artifact (cần đăng nhập Claude), sẽ làm spec riêng.
- Trỏ DNS domain: việc của người dùng nếu Ada báo cần.
