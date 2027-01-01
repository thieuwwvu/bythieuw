# bythieuw — DESIGN.md

Phiên bản: **0.4 — Phê duyệt từng phần (Phase 2.1–2.4)**  
Ngày cập nhật: 2027-01-02  
Task ID: D-01  
Nguồn yêu cầu: [PROJECT.md V1.2](PROJECT.md), [TASKS.md](TASKS.md).  
Phụ trách: ChatGPT (Branding & Design); Claude phản biện kỹ thuật; Project Owner quyết định cuối cùng.

Tài liệu này ghi nhận các quyết định thiết kế đã được Owner phê duyệt. Hiệu lực chính thức sau khi merge theo quy trình dự án. Phase 2.5 (Design System chi tiết), Phase 2.6 (High-fidelity UI), Phase 2.7 (technical review), Phase 2.8 (final approval) chưa hoàn tất. Không coi tài liệu này là thiết kế cuối cùng hay mã nguồn triển khai.

## 0. Design Decision Log

| ID | Quyết định | Trạng thái |
|---|---|---|
| DS-01 | Concept A — Monochrome Intelligence; logo 01 — The Signature; Brand Identity V1.0 | Owner đã duyệt |
| DS-02 | Information Architecture & Sitemap, cấu trúc menu, năm trang, case study, bộ lọc Projects | Owner đã duyệt |
| DS-03 | User Flow, bốn nhóm người dùng, CTA, interaction & accessibility principles | Owner đã duyệt |
| DS-04 | Wireframe, layout 1200px, responsive grid, sticky header, motion tối giản | Owner đã duyệt |
| DS-05 | Design System V1.0 chi tiết: component states, spacing tokens, breakpoints, motion, media, icon library | Chờ Owner duyệt |
| DS-06 | High-fidelity UI | Chưa thực hiện |
| DS-07 | Claude technical review | Chưa thực hiện |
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

Hình học tham chiếu đã duyệt (chưa phải asset sản xuất): viewBox 0 0 200 100; đường nét chữ b `M76 18 V76 H100 C135 76 135 36 103 36 H89`, stroke-width 11, fill none, stroke-linejoin round; dấu chấm tròn tâm (140,76), bán kính 6. Tinh chỉnh hình học cho asset kích thước nhỏ ở Phase 2.6/2.8; giữ concept đã duyệt, kiểm tra trên nền sáng/tối. Xuất SVG, PNG, favicon 16/32/48px khi bộ asset hoàn thành. Chưa tạo các file asset trong lần đồng bộ này.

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

Bộ tỷ lệ line-height, quy tắc tracking và weight chi tiết sẽ hoàn thiện trong DS-05. Không ép câu tiếng Việt hoặc tiếng Anh vào độ dài cố định.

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

Static export; chỉ tạo case-study route cho nội dung được duyệt khi build. Trang / mặc định chuyển tới /vi nếu chưa lưu lựa chọn; có liên kết dự phòng không JS. URL ngôn ngữ được tôn trọng, chuyển ngôn ngữ giữ đúng trang tương ứng. Trang không tồn tại trả HTTP 404 thực; phương án wireframe 404 còn cần bổ sung.

- Desktop navigation: wordmark (Home) → Services → Projects → About → language / theme → Contact CTA. Mobile: wordmark + language/theme, menu hamburger gồm Home, Services, Projects, About, Contact. Chỉ mở tab mới khi có lý do và thông báo cho người dùng.
- Home: Hero → Business Problems → Services preview (3 nhóm) → Featured Projects → Working Process → About preview → AI Lab preview → Contact CTA → Footer.
- Services: Hero → ba nhóm giải pháp riêng (AI Content & Marketing Automation; Business Management Tools; AI Workflow Automation), mỗi nhóm mô tả vấn đề, phạm vi, giá trị tiềm năng, dự án liên quan nếu được phép, CTA → quy trình hợp tác → Contact CTA. Không bảng giá, không gói cố định. Có thể dùng anchor từ Home.
- Projects: Hero → All/Business/AI Lab filter (client-side) → gallery → CTA / Footer. AI Lab nằm trong Projects, không mở trang độc lập. Thiết kế hoạt động khi không có, chỉ có một hoặc hai dự án đã duyệt; không tạo nội dung giả.
- Case Study: Overview → Problem → Approach → Solution → How It Works → Product Gallery → Results & Learnings → Next Steps → Related Projects & Contact. Ẩn section không đủ dữ liệu; chỉ demo nếu được duyệt.
- About: Hero + hình chân dung được chọn → My Story → What I Do → Philosophy → Tools & Technologies → Collaboration → Footer. Phong cách editorial, không phải CV.
- Contact: lời mời trao đổi → Email và Facebook theo PROJECT.md → hướng dẫn mô tả nhu cầu, kết quả mong muốn, phạm vi/thời gian dự kiến → Footer. Không form/login.
- Footer: wordmark, tên hiển thị, slogan; Explore (5 trang chính) và Connect (kênh liên hệ theo PROJECT.md, GitHub repo đã công khai); ngôn ngữ, theme, copyright. Không công khai thông tin nhận diện cá nhân không cần thiết.

### Link & CTA matrix

| Trang | CTA chính | CTA phụ |
|---|---|---|
| Home | Khám phá giải pháp → Services | Xem dự án → Projects |
| Services | Trao đổi nhu cầu → Contact | Case Study nếu được duyệt |
| Projects | Xem chi tiết → Case Study | Services |
| Case Study | Trao đổi nhu cầu → Contact | Related Projects |
| About | Xem dự án → Projects | Contact |
| Contact | Email | Facebook |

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
- Theme: lần đầu theo hệ điều hành, lưu lựa chọn đổi theme và có đường quay lại System; tránh nháy màu.
- Filter: All/Business/AI Lab xử lý trên trình duyệt, không gọi API; ưu tiên giữ bộ lọc khi quay lại từ case study.
- Mobile menu: mở/đóng rõ, Escape và điều hướng bàn phím; focus không bị sticky header che.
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

Điều chỉnh thực tế để không tràn ngang, kể cả khi chữ lớn, phóng to hoặc câu dịch dài. Breakpoint chính xác và spacing token chi tiết sẽ duyệt ở DS-05.

### Wireframe theo trang (dạng đặc tả cấu trúc; chưa phải high-fidelity)

| Trang | Desktop: cách sắp xếp | Mobile: cách sắp xếp |
|---|---|---|
| Home | Header ngang; hero lớn căn trái + 2 CTA; problems và services 3 cột; featured projects 2 cột; process 3 bước; about text + ảnh; AI Lab list; CTA; footer | Header hamburger; hero và CTA tự xuống dòng; problems/services/project một cột; process dọc; about text trước ảnh; AI Lab list; CTA; footer |
| Services | Hero; 3 khối theo chiều dọc, mỗi khối split text/visual và link dự án (nếu được duyệt); process 4 bước ngang; CTA | Khối một cột text trước visual; process 2 cột hoặc dọc; CTA |
| Projects | Hero + filter; gallery 2 cột, project card visual 16:9 ở wireframe; số, title, classification, status | Filter có thể wrap; gallery 1 cột; trạng thái và liên kết rõ ràng |
| Case Study | Back link; meta + title + mô tả; hero visual; editorial reading width; problem, approach, solution, how-it-works, gallery, results, next steps; related projects; CTA | Thứ tự tương tự, tất cả một cột; ảnh responsive, không ép chiều cao đoạn chữ |
| About | Hero split text/portrait (3:4); story; what I build; philosophy 3 cột; tools; Projects/Contact CTA | Text trước ảnh; story và philosophy một cột; CTA |
| Contact | Hero cô đọng; 2 contact cards ngang; 3 gợi ý nội dung trao đổi; footer | Contact cards một cột; link dễ chạm; hướng dẫn ngắn; footer |

Trang 404: yêu cầu chức năng đã duyệt (HTTP 404 thật, Home/Projects recovery), wireframe cụ thể desktop/mobile cần bổ sung ở Phase 2.6 và Owner review.

### Responsive & interaction

- Sticky header gọn, không che focus, skip link/anchor targets.
- Khu vực thao tác ưu tiên 44 × 44px; keyboard focus rõ ràng, thứ tự đọc hợp lý.
- Card và link có trạng thái tương tác nhìn được, không dùng hover để truyền đạt thông tin duy nhất.
- Mobile CTA tự wrap; footer 2 cột hoặc dọc; 1 cột khi cần.
- Motion tối giản: hover/press/menu/theme có phản hồi nhẹ; hỗ trợ prefers-reduced-motion; không loading screen dài, custom cursor rắc rối, 3D, scroll cưỡng chế. Nội dung phải hiển thị khi không animation/không JS.

## 5. Phase 2.5 — Design System (chờ duyệt)

Các quyết định đã duyệt tại mục 1 và 4 là baseline. Những thông số chi tiết còn chờ Owner phê duyệt: semantic/functional color tokens, typography line-height, spacing scale và breakpoints, border radius/elevation, button sizes/states, ServiceCard/ProjectCard/Status/Filter, navigation/footer/CTA, icon library, motion durations/easing, asset ratios/formats, accessibility rules và component architecture. Không coi các thông số chưa duyệt là yêu cầu chính thức. Design System chi tiết sẽ được bổ sung sau phê duyệt; không đổi nguyên tắc nền tảng đã duyệt.

## 6. Các bước tiếp theo và kiểm tra

1. Owner duyệt Phase 2.5. Bổ sung đúng giá trị token, component states, font/asset license checks vào tài liệu.
2. Phase 2.6: high-fidelity từ Home, sau đó Services, Projects, About, Contact, Case Study và 404; desktop/mobile, light/dark, VI/EN.
3. Claude technical review: Next.js static export, locale routes, theme persistence/System, SEO/404, noindex preview, accessibility, CSS motion, responsive ở cả hai ngôn ngữ, performance và xử lý Projects khi ít/không có nội dung công khai.
4. Owner phê duyệt cuối, cập nhật DESIGN.md và Decision Log trước khi merge. Chưa viết mã nguồn website, chưa deploy. Chưa xác minh Lighthouse, font/license, tương thích hoặc toàn bộ WCAG trong trình duyệt.
5. Phase 3 chỉ bắt đầu khi thiết kế và Foundation được nghiệm thu phù hợp quy trình.

**Quyền công khai:** file này chỉ là đặc tả thiết kế đã được Owner cho phép đồng bộ; không phải quyền công bố case study, bản ghi hội thoại hay dữ liệu riêng tư.
