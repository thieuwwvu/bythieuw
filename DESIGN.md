# bythieuw — DESIGN.md

Phiên bản: **0.7 — High-fidelity UI đủ màn hình, chờ review hoàn chỉnh**  
Ngày cập nhật: 2027-01-02  
Task ID: D-01, D-04  
Nguồn yêu cầu: [PROJECT.md V1.2](PROJECT.md), [TASKS.md](TASKS.md).  
Phụ trách: ChatGPT (Branding & Design); Claude phản biện kỹ thuật; Project Owner quyết định cuối cùng.

Tài liệu này ghi nhận các quyết định thiết kế đã được Owner phê duyệt và hiệu chỉnh kỹ thuật theo [DESIGN_REVIEW.md](DESIGN_REVIEW.md). D15–D17 đã được Owner duyệt; các chi tiết high-fidelity và phản biện hoàn chỉnh chưa được nghiệm thu. Hiệu lực chính thức sau khi merge theo quy trình dự án. Phase 2.5 (Design System V1.0) đã được Owner duyệt; Phase 2.6 đã có prototype riêng đủ các màn hình, chờ Owner duyệt toàn bộ; Phase 2.7 và Phase 2.8 chưa hoàn tất. Không coi tài liệu này là thiết kế cuối cùng hay mã nguồn triển khai.

## 0. Design Decision Log

| ID | Quyết định | Trạng thái |
|---|---|---|
| DS-01 | Concept A — Monochrome Intelligence; logo 01 — The Signature; Brand Identity V1.0 | Owner đã duyệt |
| DS-02 | Information Architecture & Sitemap, cấu trúc menu, năm trang, case study, bộ lọc Projects | Owner đã duyệt |
| DS-03 | User Flow, bốn nhóm người dùng, CTA, interaction & accessibility principles | Owner đã duyệt |
| DS-04 | Wireframe, layout 1200px, responsive grid, sticky header, motion tối giản | Owner đã duyệt |
| DS-05 | Design System V1.0 chi tiết: component states, spacing tokens, breakpoints, motion, media, icon library | Owner đã duyệt |
| DS-06 | High-fidelity UI | In Review — prototype riêng đủ màn hình; chưa duyệt cuối |
| DS-07 | Claude technical review | Đã có review sơ bộ; bàn giao prototype qua Owner, chờ review hoàn chỉnh |
| DS-08 | Final DESIGN.md và Owner approval | Chưa thực hiện |

Mọi thay đổi phạm vi, hosting hoặc stack cần theo Change Management của PROJECT.md. Các bản hiển thị thử trong giai đoạn thiết kế không phải sản phẩm thật; không đưa nội dung case study chưa được phép công khai vào repo hoặc bản build.

## 1. Phase 2.1 — Brand Identity (đã duyệt)

- Tên: **bythieuw**, luôn viết thường (dấu chấm chỉ là yếu tố đồ họa).
- Tên hiển thị: bythieuw — AI Automation & Digital Solutions.
- Slogan: **Build. Explore. Evolve.**
- Định vị: Personal Brand × AI Lab × Business Automation; ưu tiên giải pháp thực tế cho hộ kinh doanh và doanh nghiệp nhỏ.
- Thông điệp VI: Biến AI thành giải pháp thực tế cho công việc và kinh doanh.
- Thông điệp EN: Turning AI into practical solutions for work and business.
- Tính cách: thông minh, thực tế, hiện đại, dễ hiểu; ưu tiên giá trị sử dụng và minh chứng thay cho tuyên bố phóng đại.
- Cảm hứng Linear, Rauno, Vercel chỉ ở cấp độ khoảng trống, typography, bố cục editorial và tính nhất quán; thiết kế nguyên bản, không sao chép giao diện/asset.

### Logo và nhận diện

**Logo 01 — The Signature:** chữ b cách điệu dạng nét đơn kết hợp dấu chấm xanh. Wordmark chính là bythieuw. với dấu chấm xanh. Sử dụng chữ b cho favicon, avatar, dấu nhận diện sản phẩm. Header/Footer ưu tiên wordmark. Không đổ bóng, 3D hay gradient nhiều màu. Không đổi tên thương hiệu thành bythieuw. trong URL, mã nguồn hoặc văn bản thông thường.

Hình học tham chiếu đã duyệt (chưa phải asset sản xuất): viewBox 0 0 200 100; đường nét chữ b `M76 18 V76 H100 C135 76 135 36 103 36 H89`, stroke-width 11, fill none, stroke-linejoin round; dấu chấm tròn tâm (140,76), bán kính 6. Tinh chỉnh hình học cho asset kích thước nhỏ ở Phase 2.6/2.8; giữ concept đã duyệt, kiểm tra trên nền sáng/tối. R18: tạo biến thể favicon 16px riêng với viewBox sát mark, dot lớn hơn và khe hở chữ b rộng hơn; kiểm tra ở kích thước thật, không chỉ thu nhỏ logo chính. Xuất SVG, PNG, favicon 16/32/48px khi bộ asset hoàn thành. Chưa tạo các file asset trong lần đồng bộ này.

### Color tokens nền tảng (Brand Identity)

| Vai trò | Light | Dark |
|---|---|---|
| Background | #FAFAFA | #101112 |
| Surface | #FFFFFF | #18191B |
| Surface muted | #F4F4F5 | #222326 |
| Text primary | #101112 | #FAFAFA |
| Text secondary | #52525B | #A1A1AA |
| Border (phân cách) | #E4E4E7 | #303136 |
| Accent / Blue dot | #2563EB | #60A5FA |
| Accent hover | #1D4ED8 | #93C5FD |
| Accent foreground | #FFFFFF | #101112 |

Sử dụng semantic tokens theo chức năng. Neutral Gray #71717A chỉ dùng khi độ tương phản phù hợp. Màu xanh làm điểm nhấn cho CTA, liên kết và chi tiết nhận diện; nền đơn sắc, không lạm dụng màu. Tỷ lệ 70/20/10 là tham khảo, không bắt buộc.

### Typography nền tảng

Primary: **Be Vietnam Pro**; secondary: **IBM Plex Mono** cho thông tin kỹ thuật, project index và trạng thái. Ưu tiên font tự lưu trữ sau khi kiểm tra giấy phép và đầy đủ dấu tiếng Việt; tránh tải nhiều weight.

| Vai trò | Desktop | Mobile | Weight |
|---|---:|---:|---:|
| Hero heading | 64px | 36px | 700 |
| H1 | 48px | 32px | 700 |
| H2 | 36px | 26px | 600 |
| H3 | 24px | 22px | 600 |
| Lead | 20px | 18px | 400 |
| Body | 16px | 16px | 400 |
| Caption | 13px | 13px | 400 |
| Technical label | 12px | 12px | 500 |

Bộ tỷ lệ line-height và weight chi tiết được ghi tại DS-05. Không ép câu tiếng Việt hoặc tiếng Anh vào độ dài cố định.

### Signature design, media và voice

- Blue dot; technical grid mờ có chọn lọc, không làm nhiễu nội dung.
- Project Index nhất quán, chỉ dùng khi giúp nhận diện/phân loại dự án; không đánh số trang trí vô nghĩa.
- Nhịp ba từ Build / Explore / Evolve xuyên suốt thương hiệu.
- Ưu tiên ảnh sản phẩm thật được phê duyệt, sơ đồ quy trình dễ hiểu, hình ảnh cá nhân được Owner chọn. Hình minh họa phải ghi rõ là minh họa; không mượn ảnh dashboard của bên khác làm bằng chứng sản phẩm.
- Tiếng Việt trước, sau đó dịch EN; lợi ích kinh doanh trước thuật ngữ công nghệ. Không cam kết kết quả hoặc giá khi chưa đánh giá nhu cầu.
- Không đăng nội dung, hình ảnh hoặc dữ liệu của dự án Pending Approval. Procurement chỉ dùng ví dụ hoàn toàn giả lập đã được duyệt; không đăng dữ liệu nội bộ. Kênh liên hệ và ảnh cá nhân được lựa chọn riêng trước xuất bản.

## 2. Phase 2.2 — Information Architecture & Sitemap (đã duyệt)

Website phục vụ Business (ưu tiên chính), Personal Brand và AI Lab; tỷ trọng định hướng 50/30/20, không phải tỷ lệ diện tích cứng.

| Trang | VI | EN |
|---|---|---|
| Home | /vi | /en |
| Services | /vi/services | /en/services |
| Projects | /vi/projects | /en/projects |
| About | /vi/about | /en/about |
| Contact | /vi/contact | /en/contact |
| Case Study | /vi/projects/[slug] | /en/projects/[slug] |

Static export; chỉ thêm dynamic case-study route vào source khi có ít nhất một case study Approved for Publication (R1). Không sinh slug/trang giả để vượt lỗi static export khi danh sách rỗng. Trang / là trang tĩnh tối giản với wordmark và hai link VI/EN dùng được không JS; mặc định chuyển /vi nếu chưa lưu lựa chọn. URL ngôn ngữ được tôn trọng, chuyển ngôn ngữ giữ đúng trang tương ứng. URL không tồn tại trả HTTP 404 thực, dùng bản VI/EN theo prefix hoặc bản chung song ngữ nếu không có prefix; xem mục 6.

- Desktop navigation: wordmark (Home) → Services → Projects → About → language / theme → Contact CTA. Mobile: wordmark + language/theme, menu hamburger gồm Home, Services, Projects, About, Contact. Chỉ mở tab mới khi có lý do và thông báo cho người dùng.
- Home: Hero → Business Problems → Services preview (3 nhóm) → Featured Projects (chỉ khi có dự án được duyệt) → Working Process → About preview (không cần ảnh) → AI Lab preview (chỉ khi có dự án AI Lab được duyệt) → Contact CTA → Footer. D15: nếu chưa có dự án được duyệt, ẩn Featured Projects, Hero CTA phụ là Liên hệ; nếu có, CTA phụ trở lại Xem dự án.
- Services: Hero → ba nhóm giải pháp riêng (AI Content & Marketing Automation; Business Management Tools; AI Workflow Automation), mỗi nhóm mô tả vấn đề, phạm vi, giá trị tiềm năng, dự án liên quan nếu được phép, CTA → quy trình hợp tác → Contact CTA. Không bảng giá, không gói cố định. Có thể dùng anchor từ Home.
- Projects: Hero → filter All/Business/AI Lab chỉ khi có ≥2 dự án được duyệt thuộc cả hai Nhóm (D16) → gallery hoặc empty state → CTA / Footer. AI Lab nằm trong Projects, không mở trang độc lập. Thiết kế hoạt động khi không có, chỉ có một hoặc hai dự án đã duyệt; không tạo nội dung giả.
- Case Study: Overview (meta: Nhóm, Classification, Project Status, công nghệ khi có thông tin được duyệt) → Problem → Approach → Solution → How It Works → Product Gallery → Results & Learnings → Next Steps → Related Projects & Contact. Ẩn section không đủ dữ liệu; chỉ demo nếu được duyệt.
- About: Hero + hình chân dung được chọn nếu có; biến thể text-only nếu chưa có ảnh → My Story → What I Do → Philosophy → Tools & Technologies → Collaboration → Footer. Phong cách editorial, không phải CV.
- Contact: lời mời trao đổi → Email hiển thị dạng text chọn được, mailto và nút Sao chép email (D17); Facebook dạng chữ + external-link icon → hướng dẫn mô tả nhu cầu, kết quả mong muốn, phạm vi/thời gian dự kiến → Footer. Không form/login.
- Footer: wordmark, tên hiển thị, slogan; Explore (5 trang chính) và Connect (kênh liên hệ theo PROJECT.md, GitHub repo đã công khai); ngôn ngữ, theme, copyright. Không công khai thông tin nhận diện cá nhân không cần thiết.

### Link & CTA matrix

| Trang | CTA chính | CTA phụ |
|---|---|---|
| Home | Khám phá giải pháp → Services | 0 dự án: Liên hệ → Contact; ≥1: Xem dự án → Projects |
| Services | Trao đổi nhu cầu → Contact | Case Study nếu được duyệt |
| Projects | Có dự án: Xem chi tiết → Case Study; 0: Khám phá giải pháp → Services | 0: Liên hệ → Contact; có dự án: Services |
| Case Study | Trao đổi nhu cầu → Contact | Related Projects |
| About | Xem dự án → Projects | Contact |
| Contact | Email (mailto + sao chép email) | Facebook |

## 3. Phase 2.3 — User Flow (đã duyệt)

Bốn nhóm: Business Owner (ưu tiên chính), Potential Partner, AI Explorer, Personal Brand Visitor. Các persona là giả định thiết kế, chưa xác thực bằng nghiên cứu thực tế.

**Customer Journey:** Awareness → Interest → Consideration → Trust → Conversion. Không ép buộc theo đường tuyến tính.

| Nhóm | Hành trình tham chiếu |
|---|---|
| Business Owner | Home → Services → Case Study → Contact → kênh liên hệ |
| Potential Partner | Home/Projects → Case Study → About → Contact |
| AI Explorer | Projects → AI Lab filter → Case Study → Related Projects → quay lại |
| Personal Brand Visitor | Referral/Home → About → Projects → Contact hoặc quay lại |

Nếu chưa có nhu cầu rõ ràng, cho xem Projects trước; nếu đã có nhu cầu thì Services/Contact trực tiếp. Contact luôn truy cập được từ header/menu. Nếu case study chưa có nội dung được công khai, điều hướng về Projects hoặc Contact, không tạo link giả.

### Interaction requirements

- Locale: mặc định VI, EN bổ sung; chuyển đổi đúng trang, lưu lựa chọn; nội dung/links chính vẫn dùng được không JS.
- Theme: lần đầu theo hệ điều hành, lưu lựa chọn; một nút mở menu ba lựa chọn Sáng/Tối/Theo hệ thống, có dấu chọn, không xoay vòng. Script ngắn ở head trước render để tránh nháy; nếu không JS dùng CSS theo prefers-color-scheme.
- Filter: All/Business/AI Lab xử lý trên trình duyệt bằng Nhóm theo D16, không gọi API; khi có cả hai nhóm. Lưu bộ lọc qua query parameter để Back khôi phục; canonical về Projects không query. Không JS: hiện tất cả dự án được duyệt.
- Mobile menu: nền HTML details/summary để link hoạt động không JS; JS chỉ tăng cường Escape, đóng khi chọn link và quản lý focus. Footer Explore là điều hướng dự phòng. Focus không bị sticky header che.
- 404 recovery: có đường về Home/Projects.
- Không popup ép liên hệ, không khan hiếm giả, không cuộn cưỡng chế.

### Measurement

KPI theo PROJECT.md: số lượt liên hệ thật (ghi thủ công), lượt xem Projects/Services, lượt nhấn CTA. Phân biệt Contact page, contact link click và actual inquiry. Event đề xuất: page_view, service_view, project_view, cta_click, contact_click; công cụ analytics hoãn đến Phase 4, không thu thập dữ liệu trong Phase 2.

UX principles: Clarity First, Value First, Evidence First, Low Friction, User Control, Progressive Discovery.

## 4. Phase 2.4 — Wireframe (đã duyệt)

### Layout foundation

Editorial layout kết hợp Bento Grid có chọn lọc. Hero ưu tiên typography căn trái, không dùng ảnh chân dung lớn hay hình robot làm nội dung đầu trang. Max-width 1200px. Đọc case study với nội dung văn bản khoảng 720–800px, visual có thể rộng tới max-width 1200px.

| Thông số | Desktop | Tablet | Mobile |
|---|---:|---:|---:|
| Reference viewport | 1440px | 768px | 390px |
| Grid | 12 cột | 8 cột | 4 cột |
| Gutter | 24px | 20px | 16px |
| Side padding tối thiểu | 48px | 32px | 20px |
| Section spacing | 112px | 80px | 64px |
| Header height | 72px | 64px | 64px |

Điều chỉnh thực tế để không tràn ngang, kể cả khi chữ lớn, phóng to hoặc câu dịch dài; bổ sung kiểm tra viewport 320px. Mobile header chỉ wordmark, VI/EN (nhãn ngắn), theme và hamburger; Contact nằm trong menu, mỗi thao tác có vùng chạm ≥44px. Breakpoint chính xác và spacing token chi tiết xem DS-05.

### Wireframe theo trang (dạng đặc tả cấu trúc; chưa phải high-fidelity)

| Trang | Desktop: cách sắp xếp | Mobile: cách sắp xếp |
|---|---|---|
| Home | Header ngang; hero lớn căn trái + 2 CTA; problems và services 3 cột; featured projects 2 cột; process 3 bước rút gọn; about text + ảnh nếu đã có; AI Lab list nếu có dự án được duyệt; CTA; footer | Header hamburger; hero và CTA tự xuống dòng; problems/services/project một cột; process dọc; about text trước ảnh; AI Lab list; CTA; footer |
| Services | Hero; 3 khối theo chiều dọc, mỗi khối split text/visual và link dự án (nếu được duyệt); process 4 bước ngang; CTA | Khối một cột text trước visual; process 2 cột hoặc dọc; CTA |
| Projects | Hero + filter; gallery 2 cột, project card visual 16:10 hoặc biến thể text-only; số khi hữu ích, title, nhóm, classification, status | Filter có thể wrap; gallery 1 cột; trạng thái và liên kết rõ ràng |
| Case Study | Back link; meta + title + mô tả; hero visual; editorial reading width; problem, approach, solution, how-it-works, gallery, results, next steps; related projects; CTA | Thứ tự tương tự, tất cả một cột; ảnh responsive, không ép chiều cao đoạn chữ |
| About | Hero split text/portrait (3:4) hoặc text-only (không ô ảnh trống); story; what I build; philosophy 3 cột; tools; Projects/Contact CTA | Text trước ảnh; story và philosophy một cột; CTA |
| Contact | Hero cô đọng; 2 contact cards ngang; email chọn được + copy; 3 gợi ý nội dung trao đổi; footer | Contact cards một cột; link dễ chạm; hướng dẫn ngắn; footer |

Trang 404: HTTP 404 thật, wordmark/header, H1 "Không tìm thấy trang" / "Page not found", hướng dẫn ngắn, nút về Home và link Projects theo locale; bản chung không prefix có hai link /vi và /en, hai ngôn ngữ đọc được, không tự suy diễn locale. Desktop theo container, nội dung đọc rộng tối đa 760px; mobile một cột. High-fidelity và kiểm thử HTTP thực tế còn chờ.

### Responsive & interaction

- Sticky header gọn, không che focus, skip link/anchor targets.
- Khu vực thao tác ưu tiên 44 × 44px; keyboard focus rõ ràng, thứ tự đọc hợp lý.
- Card và link có trạng thái tương tác nhìn được, không dùng hover để truyền đạt thông tin duy nhất.
- Mobile CTA tự wrap; footer 2 cột hoặc dọc; 1 cột khi cần.
- Motion tối giản: hover/press/menu/theme có phản hồi nhẹ; hỗ trợ prefers-reduced-motion; không loading screen dài, custom cursor rắc rối, 3D, scroll cưỡng chế. Nội dung phải hiển thị khi không animation/không JS. Hero không bắt đầu từ trạng thái ẩn để tránh làm chậm LCP.

## 5. Phase 2.5 — Design System V1.0 (đã duyệt)

### Semantic color tokens

| Token | Light | Dark |
|---|---|---|
| background | #FAFAFA | #101112 |
| surface | #FFFFFF | #18191B |
| surface-muted | #F4F4F5 | #222326 |
| text-primary | #101112 | #FAFAFA |
| text-secondary | #52525B | #A1A1AA |
| border | #E4E4E7 | #303136 |
| border-interactive | #71717A | #71717A |
| accent / focus-ring | #2563EB | #60A5FA |
| accent-hover | #1D4ED8 | #93C5FD |
| accent-foreground | #FFFFFF | #101112 |
| success | #15803D | #86EFAC |
| warning | #92400E | #FCD34D |
| error | #B91C1C | #FCA5A5 |
| info | #2563EB | #60A5FA |

Màu chức năng chỉ diễn đạt trạng thái, kèm chữ hoặc biểu tượng; không dùng màu đơn độc. Kiểm tra WCAG AA (4.5:1 chữ thường, 3:1 chữ lớn; kiểm tra riêng affordance/focus). Viền phân cách không thay cho viền tương tác. R4: link trong đoạn văn luôn gạch chân ở cả hai theme, kể cả trạng thái hover/focus. Link trong menu/footer/card/nút có affordance từ bố cục, không bắt buộc gạch chân mặc định; vẫn có focus rõ.

### Typography

Be Vietnam Pro (primary), IBM Plex Mono (technical). Claude đã rà sơ bộ SIL OFL 1.1 và glyph tiếng Việt cho bốn weight đã chọn; khi triển khai tự lưu trữ kèm notice giấy phép, kiểm tra file/version thật. Không thêm weight 500 Be Vietnam Pro nếu không cần; dùng Lucide cho ký hiệu mũi tên thay vì ký tự mũi tên không có glyph.

| Vai trò | Desktop / Mobile | Line-height | Weight |
|---|---|---|---|
| Display | 64 / 36px | 1.15 | 700 |
| H1 | 48 / 32px | 1.2 | 700 |
| H2 | 36 / 26px | 1.25 | 600 |
| H3 | 24 / 22px | 1.35 | 600 |
| Lead | 20 / 18px | 1.6 | 400 |
| Body | 16 / 16px | 1.7 | 400 |
| Small | 14 / 14px | 1.5 | 400 |
| Caption | 13 / 13px | 1.5 | 400 |
| Mono | 12 / 12px | 1.5 | 500 |

R3: Display line-height 1.15 chỉ cho câu viết thường/sentence case; không viết HOA toàn bộ tiêu đề nhiều dòng. Nếu thực sự cần uppercase nhiều dòng, line-height ≥1.5 và không dùng overflow hidden sát chữ để tránh cắt dấu tiếng Việt. R7: nội suy cỡ chữ bằng clamp giữa min mobile tại 390px và max desktop tại 1200px; 320–390px giữ min, từ 1200px giữ max. Ví dụ Display 36→64px; sử dụng rem + vw tương đương để hỗ trợ zoom. Không cố định chiều cao theo số dòng, thử bản VI/EN và chữ lớn.

### Spacing, grid, shape

- Scale 4px: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 112, 128px.
- Khoảng icon/text 8; nhóm nút 12; nội dung 16–24; padding card và card gap 24; khoảng heading section 32.
- Mobile <640: 4 cột; tablet 640–1023: 8; desktop ≥1024: 12; wide ≥1440: 12. Gutter 16/20/24; padding tối thiểu 20/32/48; section 64/80/112; header 64/64/72px.
- Container tối đa 1200px; reading width 760px. Không tràn ngang ở viewport nhỏ.
- Radius kỹ thuật 4, nút 8, dropdown/service/project card 12, visual lớn 16px, avatar 50%. Chủ yếu dùng border/surface, shadow chỉ cho menu nổi.

### Components

- Button: primary (accent/foreground, hover accent-hover), secondary (border-interactive), ghost, text link. Default/hover/focus/pressed/disabled; focus thấy rõ với outline 2px màu focus-ring, outline-offset 2px để lộ khoảng nền bao quanh (R5); không cắt outline. Disabled không hành động. SM 36px / padding 12; MD 44 / 20; LG 52 / 24. Vùng chạm thực tế tối thiểu 44×44px; SM mở rộng hit area 4px trên/dưới và khi cần theo chiều ngang, các nút SM xếp dọc cách nhau tối thiểu 8px để không chồng hit area (R12). Anchor khi điều hướng, button khi hành động.
- ServiceCard: icon, tiêu đề, giá trị/mô tả, link. ProjectCard: toàn card bấm được bằng link ở title + vùng bấm phủ card (R8), tên link là title, không có link/nút lồng. Visual 16:10 hoặc text-only trên surface-muted nếu không có ảnh được duyệt (R13); project ID chỉ khi hữu ích, title, Nhóm, classification, status, arrow. Trạng thái Idea neutral, Building info, Testing warning, Live success; chữ + dot. Badge đặt trên surface hoặc surface-muted, không thêm nền màu chưa đo contrast (R19). Publication Status tách riêng và không công khai nội dung Pending Approval.
- Filter: All / Business / AI Lab; dùng thuộc tính Nhóm độc lập theo D16, chỉ hiện khi cả hai nhóm có dự án được duyệt; client state và query, khôi phục khi quay lại; hiện tất cả dự án được duyệt khi không JS. SectionHeading: label kỹ thuật và số chỉ khi hữu ích, title và subtitle tùy nội dung.
- Header sticky 72px desktop, 64px mobile; logo về Home, Services/Projects/About, ngôn ngữ, theme và Contact; menu mobile có bàn phím/Escape, quay về System. Footer theo IA, CTA liên hệ. Không lặp CTA không cần thiết.
- Icons: Lucide, stroke 1.75–2, kích thước 12/16/20/24/32px. R6: liên kết Facebook và GitHub dùng tên bằng chữ + icon ExternalLink; không tự vẽ brand mark hay thêm icon library khác. Nếu muốn logo chính thức sau này, kiểm tra brand guideline và giấy phép trước dùng. Motion: 0/120/180/250/400ms, easing cubic-bezier(.2,.8,.2,1), hover dịch tối đa 3px, ảnh scale tối đa 1.035. Hỗ trợ reduced motion; nội dung không phụ thuộc JS/animation.

### Media

| Asset | Kích thước / tỷ lệ |
|---|---|
| Project thumbnail | 1280×800; 16:10 |
| Case study hero | 1600×900; 16:9 |
| Solution visual | 1200×900; 4:3 |
| Portrait | 900×1200; 3:4 |

SVG logo/sơ đồ; PNG/WebP screenshot; WebP/AVIF photo; PNG/JPEG social; video MP4 tải khi cần. Tối ưu tại build; nội dung thật cần duyệt công khai; procurement chỉ ví dụ giả lập đã duyệt. Không dùng hình minh họa như bằng chứng sản phẩm, không đưa dữ liệu riêng tư lên repo.

### Accessibility & implementation architecture

- WCAG 2.2 AA, Tab/Enter/Escape, focus không bị sticky header che, target 44×44, zoom và responsive text, landmark/heading đúng ngữ nghĩa, accessible name, alt phù hợp, reduced motion. Kiểm tra thực tế cả theme/locale.
- Foundations → Primitives (Button, Link, Icon, Badge, Container) → Composites (ProjectCard, ServiceCard, SectionHeading, ContactCTA) → Templates (Header, Footer, PageLayout, CaseStudyTemplate).
- Cấu trúc định hướng: src/app, src/components/ui, shared, sections, templates, src/styles/tokens.css, globals.css, content, messages, lib, public/brand, images, icons. Claude được đề xuất điều chỉnh tổ chức file trong stack đã duyệt, không tự đổi phạm vi.
- Không dùng gradient/neon/glassmorphism tràn lan, layout mọi thứ thành card, animation phức tạp, chữ nhỏ khó đọc, cam kết kết quả chưa xác thực, hardcode màu lặp lại, hình robot chung chung.
- Đây là đặc tả thiết kế, có review kỹ thuật sơ bộ của Claude; chưa xác minh runtime Cloudflare thật, Lighthouse, screen reader hay toàn bộ WCAG.

## 6. Phase 2.6 — High-fidelity UI: baseline hiệu chỉnh kỹ thuật

### Trạng thái nội dung (R1, R2, D15, D16)

Chỉ đếm dự án ở trạng thái Approved for Publication, không lấy tổng dự án trong tài liệu. Hiện chưa có case study được duyệt, nên **trạng thái 0 là bố cục mặc định thực tế**. Các trạng thái 1 và ≥2 là biến thể thiết kế tương lai, không đồng nghĩa dự án đã được duyệt.

| Số dự án công khai | Home | Projects |
|---|---|---|
| 0 | Bỏ hoàn toàn Featured Projects và AI Lab preview; CTA phụ Hero Liên hệ. Không dành khoảng trắng của section bị bỏ | Hero + thông báo "Chưa có dự án được công bố" / "No projects published yet" + CTA Khám phá giải pháp và Liên hệ; không card/filter |
| 1 | Featured Project chiếm hết hàng (desktop text + visual nếu có; mobile dọc); CTA phụ Xem dự án | 1 card rộng hết hàng; không để cột rỗng, không filter |
| ≥2 | Grid 2 cột desktop/tablet khi đủ chỗ, một cột mobile; CTA Xem dự án | Grid tương tự; filter chỉ hiển thị khi có cả Business và AI Lab; hai trạng thái selected/unselected bằng chữ và viền, không chỉ màu |

- AI Lab preview lọc riêng Nhóm AI Lab đã được duyệt: 0 bỏ cả section; 1 rộng hết hàng; ≥2 lưới/list theo viewport. Services chỉ có link case study nếu có dự án phù hợp đã duyệt. Related Projects loại trừ dự án đang đọc, áp dụng cùng quy tắc 0/1/≥2. Không đưa dự án chưa duyệt lên homepage, sitemap, build hoặc preview công khai.
- Nếu filter theo nhóm trên URL không hợp lệ hoặc nhóm hiện không còn dự án công khai, về All. Không JS hiện toàn bộ dự án được duyệt.
- D16: Nhóm Business / AI Lab là thuộc tính độc lập với Classification, Project Status, Publication Status. Chỉ dùng Nhóm để phân filter; không suy ra từ taxonomy khác.

### Contact (R6, R15, D17)

Email luôn hiển thị bằng text chọn/copy được và link mailto. Nút Sao chép email / Copy email có phản hồi chữ Đã sao chép / Copied, thông báo lịch sự cho screen reader (aria-live); nếu clipboard thất bại, hướng dẫn chọn và sao chép thủ công. Không JS: địa chỉ text vẫn chọn được; không hiện nút copy không hoạt động. Facebook và GitHub dùng chữ + ExternalLink, không dùng logo giả. Không thêm contact form.

### Quy trình thống nhất (R16)

Services trình bày bốn bước: (1) Tiếp nhận nhu cầu, (2) Đánh giá quy trình, (3) Đề xuất hướng giải quyết, (4) Thực hiện và kiểm thử theo phạm vi đã thống nhất. Home rút gọn thành ba bước: Tiếp nhận nhu cầu; Đánh giá và đề xuất (gộp 2+3); Thực hiện và kiểm thử. Không cam kết dịch vụ trọn gói.

### Trạng thái media và lỗi

- R13: ProjectCard và Case Study hero thiếu ảnh được duyệt dùng text-only trên surface-muted, bỏ khung và gallery trống; không dùng mock screenshot như sản phẩm thật.
- R14: About hero và Home About preview dùng typography + nội dung đã được duyệt, không để avatar rỗng, không tạo chân dung giả.
- R17: Case Study Overview có meta Nhóm, Classification, Project Status, công nghệ đã xác nhận; không hiện trường chưa đủ dữ liệu hoặc Publication Status nội bộ.
- Ba mẫu 404: VI, EN và một bản chung song ngữ. Địa chỉ gốc có wordmark và 2 link VI/EN. Kiểm thử 404 và locale thật sẽ do Claude thực hiện ở Phase 3.
- Theme menu 3 lựa chọn có dấu chọn. Trạng thái focus ring 2px + offset 2px cần hiển thị trong bản high-fidelity, kèm link inline gạch chân. Kiểm tra viewport 320/390/768/1440, VI/EN, Light/Dark/System, keyboard và reduced motion.

### Traceability — phản hồi DESIGN_REVIEW.md

| ID | Quyết định thiết kế | Trạng thái |
|---|---|---|
| R1 / D15 | 0/1/≥2 dự án, ẩn section, CTA thích ứng, không route giả | Đã cập nhật baseline; hiện thực hóa/kiểm thử Phase 3 |
| R2 / D16 | Thuộc tính Nhóm và điều kiện filter | Đã áp dụng theo Owner |
| R3 | Sentence case, uppercase nhiều dòng ≥1.5, không cắt dấu | Đã cập nhật |
| R4 | Link trong văn bản gạch chân | Đã cập nhật |
| R5 | Focus outline 2px + offset 2px | Đã cập nhật |
| R6 | Facebook/GitHub text + ExternalLink | Đã cập nhật |
| R7–R12 | Fluid type, accessible card, details, theme menu, 320px, hit target SM | Đã cập nhật đặc tả; kiểm tra khi dựng UI |
| R13–R17 | Không ảnh, About text-only, copy email D17, quy trình, case-study meta | Đã cập nhật; D17 đã duyệt |
| R18 | Favicon 16px riêng, tăng dot/khe | Đã cập nhật yêu cầu; asset và kiểm tra 16px còn chờ |
| R19 | Badge trên surface/surface-muted; không tint chưa đo | Đã cập nhật |

Không bác bỏ đề xuất nào trong R1–R19. Không thêm thư viện hoặc đổi stack. Các kiểm tra Cloudflare, SEO, Lighthouse 90+, screen reader, font file/version, 404 runtime và clipboard thực sẽ thực hiện khi có bản chạy; không coi review sơ bộ là chứng nhận đạt chuẩn. High-fidelity còn cần Owner duyệt các màn hình; không commit mock content/asset chưa được phép công khai.

### High-fidelity UI — tình trạng bàn giao D-04 (V0.7)

Prototype riêng đã có mẫu cho toàn bộ phạm vi thiết kế, không phải mã nguồn website hoặc bản deploy. Mọi nội dung minh họa trong prototype chỉ phục vụ thiết kế, không phải nội dung chính thức. Chủ dự án giữ bản prototype riêng, chia sẻ cho Claude nếu cần review; không commit lên public repository khi chưa có quyền công khai.

| Màn hình | Đặc điểm cần review |
|---|---|
| Home | Hero ưu tiên giá trị cho doanh nghiệp nhỏ/hộ kinh doanh; 3 vấn đề, 3 nhóm giải pháp, quy trình rút gọn, giới thiệu/CTA; 0/1/≥2 dự án |
| Services | 3 khối giải pháp, mô tả/các bước minh họa, CTA trao đổi theo nhu cầu; bốn bước quy trình; liên kết case study chỉ khi phù hợp và có nội dung được duyệt |
| Projects | 0/1/≥2 dự án, filter có điều kiện, card text-only, title link cho toàn card |
| About | Typography và nội dung editorial, dùng phương án không ảnh khi chưa có ảnh được duyệt; không tạo chân dung giả |
| Contact | Email text + mailto + copy và trạng thái phản hồi; Facebook text, không form |
| Case Study | Back Projects, hero/overview text-only nếu thiếu ảnh; meta Nhóm/Classification/Status và công nghệ nếu có xác nhận; vấn đề/cách tiếp cận/kết quả theo dữ liệu duyệt; không invent metric; Related Projects bị loại trừ khi trùng hoặc không có dữ liệu |
| 404 | VI và EN theo locale, bản chung song ngữ không prefix, đường về Home/Projects |
| Root / | Wordmark, hai lựa chọn VI/EN, link hoạt động khi không có JS theo đặc tả triển khai |

Preview có lựa chọn viewport 320/390/768/1440, VI/EN, Light/Dark/System, số lượng dự án mẫu 0/1/2. Mặc định thực tế vẫn là 0 dự án công khai. Chỉ có bản xem thiết kế; địa chỉ email ví dụ, hình ảnh/tên dự án giả lập; không suy diễn dữ liệu, không thay Publication Status.

Kiểm tra logic tạo 162 tổ hợp (9 lựa chọn màn hình bao gồm 404 chung và root × 3 số dự án × 2 locale × 3 theme) và cú pháp script; kiểm tra có điều kiện về empty state, filter, CTA, Case Study, Contact copy và 404. Chưa xác minh render trình duyệt, viewport/zoom, contrast thực tế, screen reader, keyboard, clipboard thực hoặc font Be Vietnam Pro/IBM Plex Mono ở runtime. Prototype có thể dùng font fallback; không phải chứng nhận WCAG hoặc Lighthouse. Asset favicon 16px còn chờ production.

D-04 In Review; chưa ghi nhận Owner phê duyệt cuối toàn bộ màn hình. D-02 tiếp tục review kỹ thuật theo R1–R19; Phase 2.8 và Phase 3 chờ nghiệm thu.

## 7. Các bước tiếp theo và kiểm tra

1. Phase 2.5 đã được Owner duyệt. R1–R19 và D15–D17 đã tích hợp vào đặc tả V0.6; asset production và kiểm thử còn chờ.
2. Phase 2.6: prototype riêng đã đủ Home, Services, Projects, About, Contact, Case Study và 404, có root và 404 chung; chờ Owner/Claude review theo các trạng thái thiết kế.
3. Claude technical review: Next.js static export, locale routes, theme persistence/System, SEO/404, noindex preview, accessibility, CSS motion, responsive ở cả hai ngôn ngữ, performance và xử lý Projects khi ít/không có nội dung công khai.
4. Owner phê duyệt cuối, cập nhật DESIGN.md và Decision Log trước khi merge. Chưa viết mã nguồn website, chưa deploy. Chưa xác minh Lighthouse, font file/license tại build, tương thích hoặc toàn bộ WCAG trong trình duyệt.
5. Phase 3 chỉ bắt đầu khi thiết kế và Foundation được nghiệm thu phù hợp quy trình.

**Quyền công khai:** file này chỉ là đặc tả thiết kế đã được Owner cho phép đồng bộ; không phải quyền công bố case study, bản ghi hội thoại hay dữ liệu riêng tư.
