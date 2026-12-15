# Homepage content map (đã chốt 2026-12-15, bản EN)

Nguồn: CONTENT.md (bản EN, v1.0.0, 2026-12-09). Chỉ lấy nội dung cho các ô bento hiện có.
Ký hiệu: ✅ lấy từ CONTENT.md hoặc người dùng đã chốt · ⚠️ đề xuất của BA, người dùng chưa xác nhận riêng.

## Nội dung từng ô

| Ô | Hiện tại (placeholder) | Nội dung chốt | Nguồn |
|---|---|---|---|
| Intro – tên | Step Duong | Duong Nhat Tinh | ✅ Hero |
| Intro – chức danh | Fullstack Developer | Team Lead · Solution Architect | ✅ Hero |
| Intro – chữ gõ | developer. / designer. / builder. | team lead. / solution architect. / problem solver. | ✅ 2 từ đầu · ⚠️ từ thứ 3 |
| Intro – câu giới thiệu | Placeholder… | Team Lead and Solution Architect in Ho Chi Minh City. 9+ years in software engineering, 4+ years leading teams that deliver enterprise systems for Japanese customers. | ✅ Meta › Description (người dùng chốt 2026-12-15, thay Hero lead) |
| `<head>` – meta description | (chưa có) | `<meta name="description">` = đúng câu Meta › Description ở dòng trên | ✅ Meta |
| Intro – đồng hồ chân thẻ | giờ JST | Giờ Hồ Chí Minh (UTC+7) | ✅ Q4 |
| Worldspan | Tokyo | Ho Chi Minh City (VN) · Shizuoka (JP) · Fukuoka (JP) | ✅ Q2 |
| Contact – dòng 1 | Phone / Copy number | Không hiện số điện thoại; đổi dòng này thành LinkedIn → https://www.linkedin.com/in/stepduong/ | ✅ Q1 |
| Contact – E-mail | Email Me | duongnhattinh95@gmail.com | ✅ Contact |
| Contact – Other | My Resume | Download CV (PDF) | ✅ · ⚠️ file PDF chưa có trong repo, chưa gắn link |
| Contact – mạng xã hội | in / Instagram / X | Chỉ giữ icon LinkedIn | ✅ · bỏ Instagram, X |
| Statistic | Mileage 1000k | 9+ yrs experience · 15 team (11 Dev + 4 QA) · -87% AWS cost · 12× pipeline · 7,000+ users | ✅ Stat sheet |
| Currently at | Fullstack Developer / Company placeholder | Team Lead · Care Connect Vietnam (since Jan 2024), logo chữ "C" | ✅ Experience 05 |
| Moodboard – wordmark | stepduong | stepduong (giữ) | ✅ |
| Moodboard – câu tag | "Love crafting, but crave creating even more." | Enterprise systems for Japanese customers. | ✅ og-image |
| Moodboard – chips | Frontend, Backend, API, Database, DevOps, UI/UX | Leadership · Architecture · AWS · .NET · Angular · Database | ✅ Skills |
| Radar – 5 trục (điểm /5) | Frontend, Backend, Data, DevOps, Design | Leadership 5 · Architecture 5 · Database 5 · Cloud (AWS) 4 · Backend (.NET) 4 | ✅ Q3: lọc từ Skills cho role TL/SA, điểm BA tự đánh giá theo ủy quyền của người dùng |
| Clients (dải chạy) | Client A–D | Care Connect Vietnam · Care Connect Japan · FPT Information System · Freelance (Macau) | ✅ Q5 · không ghi tên khách hàng |
| Mode switch, dock | — | Giữ nguyên | — |

## Quyết định (người dùng chốt 2026-12-15)
- Q1: không hiện số điện thoại. Q2: Ho Chi Minh City, Shizuoka, Fukuoka.
- Q3: radar như bảng trên. Q4: giờ Hồ Chí Minh. Q5: ghi công ty đã làm. Q6: chỉ EN; JA/VI làm sau.
- Câu giới thiệu ô Intro lấy từ Meta › Description của CONTENT.md.

## Tiêu chí nghiệm thu
1. Mọi ô hiển thị đúng chữ ở cột "Nội dung chốt"; không còn placeholder (Step Duong, Fullstack Developer, Client A–D, Tokyo, Mileage, câu tag cũ).
2. Không có số điện thoại ở bất kỳ đâu trên trang, kể cả HTML ẩn.
3. Radar đúng 5 trục và điểm như bảng; nhãn không bị cắt ở 360px.
4. Đồng hồ chạy theo giờ UTC+7.
5. Không còn link Instagram, X; link LinkedIn mở tab mới.
6. Bố cục, hover, sáng/tối ở 360px và 768px vẫn đạt như PR #1.
7. Ô Intro hiện đúng câu Meta › Description, không bị tràn ở 360px; `<head>` có `<meta name="description">` cùng nội dung.

## Ngoài phạm vi bản này
- Experience chi tiết, 6 dự án M-01…M-06, Highlights, Certifications, Education, Languages: để dành cho trang "Project" sau.
- Bản JA/VI.
- Nút trong trang vẫn chưa có hành động (giữ spec hiện tại) cho tới khi có quyết định riêng.
