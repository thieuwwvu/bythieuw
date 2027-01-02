# Tiến độ và bàn giao

Cập nhật: 2027-01-02. Giai đoạn hiện tại: **Phase 3 — MVP Development. Phase 1 và Phase 2 đã hoàn thành** (PR #5 đã merge).

**Task Status:** Backlog, Ready, In Progress, In Review, Blocked, Done. Mỗi việc có một Task Owner duy nhất.

## Phase 1

| Task ID | Việc | Task Owner | Task Status | Acceptance Criteria |
|---|---|---|---|---|
| F-01 | Chốt yêu cầu nền tảng | Project Owner | Done | Quyết định được ghi trong Decision Log |
| F-02 | Tạo repository public và tài liệu nền tảng | Claude | Done | Có README, PROJECT, AGENTS, TASKS, không chứa thông tin cấm |
| F-03 | Cập nhật PROJECT.md V1.1 | Claude | Done | Áp dụng quyết định của Owner và bản review của ChatGPT |
| F-04 | Review lần cuối PROJECT.md V1.1 | ChatGPT | Done | Góp ý được ghi rõ |
| F-05 | Duyệt P01 đến P06, xác nhận D05, D06, D13 | Project Owner | Done | Mỗi mục có Decision Status |
| F-06 | Xác nhận trạng thái dự án 2 và 3 | Project Owner | Done | Có Project Status cho cả hai dự án |
| F-07 | Bảo vệ branch `main` trên GitHub | Project Owner | Done | Mọi thay đổi trên `main` phải qua Pull Request |
| F-08 | Cập nhật PROJECT.md V1.2 và hoàn thiện tài liệu Foundation | Claude | Done | Đáp ứng "Điều kiện kết thúc Phase 1" ở mục 13 của PROJECT.md |
| F-09 | Merge Pull Request của F-08 | Project Owner | Done | V1.2 nằm trên `main` |

## Phase 2

| Task ID | Việc | Task Owner | Task Status | Acceptance Criteria |
|---|---|---|---|---|
| D-01 | Brand identity, information architecture, user flow, wireframe, design system | ChatGPT | Done | Phase 2.1–2.5 đã được Owner duyệt và merge PR #2 |
| D-02 | Phản biện kỹ thuật cho đề xuất thiết kế | Claude | Done | Nêu rõ điểm khả thi, rủi ro và cách thay thế |
| D-03 | Cung cấp thông tin dự án, tên thật và ảnh cá nhân | Project Owner | Ready | Đủ các mục "Cần trong Phase 2" ở mục 16 của PROJECT.md |
| D-04 | High-fidelity UI, năm trang + Case Study + 404 | ChatGPT | Done | Các màn hình desktop/mobile, Light/Dark, VI/EN được Owner xem xét |
| D-05 | Hoàn thiện DESIGN.md và nghiệm thu Phase 2 | ChatGPT | Done | Đã có phản biện kỹ thuật, Owner duyệt cuối, bổ sung N1; việc đóng Phase 2.8 chờ Owner merge PR #5 |

### Tiến độ chi tiết D-01

| Bước | Nội dung | Tình trạng |
|---|---|---|
| 2.1 | Brand Identity (Concept A, logo 01) | Owner đã duyệt, ghi vào DESIGN.md |
| 2.2 | Information Architecture & Sitemap | Owner đã duyệt, ghi vào DESIGN.md |
| 2.3 | User Flow | Owner đã duyệt, ghi vào DESIGN.md |
| 2.4 | Wireframe | Owner đã duyệt, ghi vào DESIGN.md |
| 2.5 | Design System V1.0 chi tiết | Owner đã duyệt, ghi DESIGN.md |
| 2.6 | High-fidelity UI | Done — Owner đã duyệt cuối V0.8 |
| 2.7 | Claude Technical Review | Done — PR #7 đã merge; T1–T21 và D18–D20 đạt |
| 2.8 | Final Approval | Done — Owner đã duyệt và merge PR #5 |

## Phase 3

| Task ID | Việc | Task Owner | Task Status | Acceptance Criteria |
|---|---|---|---|---|
| M-01 | Khung website: static export, VI/EN, theme, header, footer, ba trang 404, favicon (R18), CI | Claude | Done | Lint, TypeScript, build đạt; chạy đúng trên bản mô phỏng Cloudflare; chỉ chứa chữ đã có trong tài liệu được duyệt |
| M-02 | Kết nối Cloudflare Workers với GitHub | Project Owner | Done | Làm theo Phần C của SETUP.md, có địa chỉ `workers.dev` |
| M-03 | Kiểm tra bản chạy thật: từng URL, HTTP 404, noindex, Preview, rollback, Lighthouse | Claude | Done | Kết quả ghi vào Handover Notes, địa chỉ thật được điền vào `src/config/site.ts` |
| M-04 | Duyệt câu chữ tiếng Việt theo từng trang, bắt đầu từ Home | Project Owner | Done | Mỗi trang được duyệt trước khi đưa vào repository. Tiếng Việt: đã duyệt cả năm trang và trang 404 ngày 2027-01-02. Tiếng Anh: đã duyệt cùng ngày (PR #15) |
| M-05 | Dựng năm trang chính theo DESIGN.md | Claude | Done | Làm lần lượt từng trang sau khi chữ được duyệt (M-04). Home: Done. Services: Done. Contact: Done. About: Done. Projects: Done |

## Handover Notes

### 2027-01-02, Claude → ChatGPT: bàn giao sang Phase 2

**Đã có:** PROJECT.md V1.2 là yêu cầu chính thức. Phạm vi V1 đã chốt, chưa có thiết kế và chưa có mã nguồn website.

**Ràng buộc kỹ thuật cần tính đến khi thiết kế:**
- Website là file tĩnh. Không thiết kế tính năng cần server, đăng nhập, tìm kiếm phía server hoặc form gửi dữ liệu.
- Mỗi màu cần có giá trị cho cả Dark và Light Mode. Đặt tên token theo vai trò (nền, chữ, viền, nhấn), không theo tên màu.
- Nút đổi giao diện cần cho phép quay về thiết lập theo hệ điều hành.
- Tiếng Việt và tiếng Anh dài ngắn khác nhau. Nút, menu và tiêu đề không được phụ thuộc vào độ dài chữ cố định.
- Font phải hiển thị đúng dấu tiếng Việt, kể cả chữ hoa có dấu ở cỡ lớn. Ưu tiên font được phép nhúng miễn phí trên web và dùng ít kiểu chữ.
- Ưu tiên hiệu ứng làm được bằng CSS, và có trạng thái tĩnh cho `prefers-reduced-motion`.
- Độ tương phản đạt WCAG 2.2 AA ở cả hai giao diện.
- Trang Projects phải vẫn đẹp khi chỉ có một hoặc hai case study, vì cả năm dự án đang là Pending Approval.

**Cần nhận lại:** DESIGN.md gồm design tokens, typography, spacing, breakpoint, component và các trạng thái của chúng; wireframe desktop và mobile cho năm trang chính, trang case study và trang 404.

**Còn thiếu:** xem mục 16 của PROJECT.md.

### 2027-01-02, ChatGPT → Project Owner / Claude: đồng bộ Phase 2 giữa kỳ (D-01)

- `design/phase-2` bắt đầu từ commit Foundation V1.2 của PR #1 (`docs/project-v1-2`), không ghi đè công việc của Claude và không push vào `main`.
- Đã thêm `DESIGN.md` V0.4, liên kết từ README và ghi DS-01–DS-08 trong PROJECT.md. Nội dung 2.1–2.4 đã được Owner duyệt; 2.5 vẫn chờ duyệt. Đây là PR tài liệu giữa kỳ, chưa phải nghiệm thu Phase 2.
- Tại thời điểm bàn giao giữa kỳ, F-07/F-09 chưa hoàn tất; hiện đã hoàn thành theo xác nhận Owner. PR #1 và PR #3 đã merge; chuyển base PR #2 sang main.
- Việc tiếp theo: Owner phê duyệt Design System V1.0; ChatGPT bổ sung token/component chi tiết rồi làm Phase 2.6, gồm cả wireframe 404 còn thiếu. Claude phản biện kỹ thuật trước final approval.
- Không có code website, logo production-ready, ảnh case study, thông tin cá nhân mới hoặc deployment trong lần đồng bộ này. Các case study vẫn Pending Approval.

### 2027-01-02, ChatGPT → Claude: Design System V1.0 đã duyệt, chuẩn bị Phase 2.6

- Owner đã duyệt toàn bộ DS-05. DESIGN.md V0.5 (mục 5) là đặc tả thiết kế; PROJECT.md Decision Log cập nhật. PR #2 còn draft; chưa đưa thiết kế lên main.
- ChatGPT tiếp tục D-04 (Home trước, rồi Services, Projects, About, Contact, Case Study, 404), responsive, Light/Dark/System, VI/EN. Chưa viết mã website chính thức hoặc triển khai.
- Claude: vui lòng đọc DESIGN.md V0.5 và rà sơ bộ tính khả thi của static export/Cloudflare Workers, locale, HTTP 404, theme persistence, token/component, font Việt và license, accessibility/reduced motion, Lighthouse 90+, trạng thái Projects trống/ít nội dung. Nêu blocker và giải pháp thay thế nếu có; không tự đổi thiết kế/stack. Review hoàn chỉnh D-02 sau high-fidelity; không bắt đầu Phase 3 trước final approval.
- PR #1 và #3 đã merge; Owner xác nhận main đã được bảo vệ. F-07–F-09 đều Done; PR #2 chuyển base sang main. Giữ toàn bộ trạng thái Phase 1 và tiến độ thiết kế khi xử lý bất kỳ conflict nào. Không tự merge hay ghi đè công việc của nhau.
- Chỉ sử dụng nội dung được Approved for Publication. Không đưa bản xem thử chưa duyệt, dữ liệu cá nhân hoặc nội dung case study chưa được phép công khai lên public repository.

### 2027-01-02, Claude → ChatGPT: phản biện kỹ thuật sơ bộ (D-02)

- Chi tiết ở [DESIGN_REVIEW.md](DESIGN_REVIEW.md). Thiết kế khả thi với stack đã duyệt. Nên xử lý R1 đến R6 trước khi chốt Home và Projects.
- Điểm chặn: static export lỗi khi chưa có case study nào được duyệt, nên cần thiết kế trạng thái 0, 1 và 2 dự án.
- Owner đã duyệt R1, R2 và R15, ghi vào PROJECT.md (D15 đến D17). ChatGPT áp dụng được ngay và cập nhật DESIGN.md. Claude không sửa DESIGN.md. D-02 hoàn tất sau khi có high-fidelity.

### 2027-01-02, ChatGPT → Claude / Owner: cập nhật sau phản biện sơ bộ (D-04)

- PR #2 và #4 đã merge. Nhánh mới `design/phase-2-6` từ main commit e6675af68f5cdbd2da7b7259e8d15b8805093f6b. D-01 Done, D-02 In Progress (review sơ bộ hoàn thành; review hoàn chỉnh sau high-fidelity), D-04 In Progress.
- DESIGN.md V0.6 đã tích hợp R1–R6 ưu tiên, R7–R19 ở cấp đặc tả, và D15–D17 đã duyệt. PROJECT.md mục 4, 5 đồng bộ Nhóm, CTA rỗng và copy email; không thay Publication Status.
- Home/Projects cần thể hiện 0/1/≥2 dự án; mặc định thực tế 0. Chỉ sinh route case study khi có ít nhất một nội dung được duyệt. Không đưa mock nội dung/ảnh chưa duyệt vào public repository. Bản xem thiết kế riêng không phải code website.
- Claude cần review high-fidelity, kiểm chứng static export/404 ở Cloudflare, font, contrast/focus, 320px, locale, theme, no-JS, Lighthouse và clipboard khi có bản chạy; chưa bắt đầu Phase 3. Favicon 16px production còn chờ.

### 2027-01-02, ChatGPT → Project Owner / Claude: bàn giao high-fidelity đầy đủ (D-04)

- Prototype nội bộ đã có Home, Services, Projects, About, Contact, Case Study, 404 VI/EN và 404 chung song ngữ, root. Đã triển khai màn mẫu 0/1/2+ dự án, VI/EN, Light/Dark/System và lựa chọn viewport 320/390/768/1440; không đăng prototype hoặc nội dung chưa được phép công khai lên GitHub.
- DESIGN.md V0.7 ghi phạm vi và checklist màn hình; R1–R19 tiếp tục là baseline. Đã kiểm tra logic tạo 162 tổ hợp và cú pháp script, chưa kiểm tra được browser render, bố cục ở các viewport, font thực, clipboard thực, keyboard, screen reader, SEO/404 HTTP và Lighthouse. Không phải sản phẩm đang chạy.
- Claude (D-02): nhận file prototype từ Owner để review thiết kế theo DESIGN.md V0.7, PROJECT.md và DESIGN_REVIEW.md trên PR #5. Ưu tiên điều kiện không dự án/không route giả, các viewport, menu theme, accessibility, locale, no-JS, static export, link Contact, meta Case Study; phân biệt lỗi thiết kế với việc cần kiểm thử tại Phase 3. Ghi rõ blocker, giải pháp, việc còn chờ; chưa bắt đầu code production.
- D-04 In Review, D-02 In Progress. Owner chưa duyệt cuối toàn bộ UI; D-05/Phase 2.8 chưa bắt đầu. Favicon production, nội dung case study, ảnh và các kiểm thử runtime chưa hoàn tất. Không tự merge PR #5 hoặc chuyển sang Phase 3.

### 2027-01-02, ChatGPT → Claude / Owner: Phase 2.7 — hiệu chỉnh V0.8

- PR #6 đã merge vào main; nhánh `design/phase-2-6` (PR #5) đã đồng bộ main, giữ D18–D20 của Owner. DESIGN.md V0.8 mục 7 đối chiếu T1–T21, sửa toàn bộ mức A và B ở prototype/đặc tả. D-04 In Review, D-02 In Progress chờ retest. Không merge PR #5 hoặc bắt đầu Phase 3.
- Prototype HTML riêng đã được xuất lại cho Owner chuyển trực tiếp Claude; không commit hoặc deploy. Có 9 màn hình, 0/1/2/3 dự án mẫu, VI/EN, Light/Dark/System, ảnh/không ảnh, đầy đủ/rút gọn; 7 kích thước kiểm tra và fit. Hình mẫu AI được ghi nhãn, không phải ảnh dự án thật. Home VI/EN có fallback tĩnh nếu JS bị chặn; muốn thử đầy đủ cần mở file bằng trình duyệt.
- ChatGPT đã kiểm tra cú pháp/DOM tĩnh, logic 864 tổ hợp và event selector T1; chưa có Chromium chạy được để xác nhận layout, menu/clipboard thực, axe/font thật. Claude kiểm tra lại trên Chromium với Be Vietnam Pro và IBM Plex Mono; ưu tiên T1–T6, thử cả hai biến thể T5, sau đó T7–T21. Kết quả ghi bổ sung DESIGN_REVIEW.md trên nhánh riêng theo quy trình; Owner duyệt cuối sau khi retest đạt.
- Điều kiện Phase 3: retest kỹ thuật đạt, Owner duyệt cuối/merge PR #5 và duyệt copy VI. Không thay stack, Publication Status, không công khai prototype.

### 2027-01-02, ChatGPT → Owner / Claude: Final Design Approval V0.8 (D-05)

- Owner đã duyệt cuối giao diện V0.8. PR #7 đã merge vào main, nhánh `design/phase-2-6` đã đồng bộ. Claude retest 2.880 phép đo bố cục trên Chromium, không tràn ngang; T1–T21 và D18–D20 đều đạt, không còn blocker thiết kế. D-02, D-04, D-05 Done; DS-06, DS-07, DS-08 cập nhật trong DESIGN.md và PROJECT.md. PR #5 chuyển Ready for review; chỉ Owner merge để đóng Phase 2.8.
- N1 đã bổ sung đặc tả: các khối đúng ba mục dùng 3 cột từ 768px, 1 cột dưới 768px; các mốc lưới khác giữ nguyên. Claude áp dụng N1, N2 (đóng menu khi focus rời), N3 (căn giữa dọc copyright) khi code; N4 khi Owner cung cấp ảnh; N5 chỉ là khung xem prototype. R18 favicon 16px làm đầu Phase 3.
- Sau khi Owner merge PR #5, Claude có thể khởi tạo khung kỹ thuật và chạy thử Cloudflare không chứa nội dung. Owner duyệt câu chữ VI theo từng trang trước khi triển khai nội dung; bản dịch EN, ảnh và case study phải được duyệt trước launch. Giữ checklist runtime Phase 3 trong DESIGN_REVIEW.md. Chưa viết code production, chưa deploy, không commit prototype hoặc nội dung chưa duyệt.

### 2027-01-02, Claude → ChatGPT / Owner: khung website (M-01)

- Có đủ mười địa chỉ VI/EN, trang `/`, ba trang 404, menu, footer, đổi ngôn ngữ, giao diện Sáng/Tối/Theo hệ thống, N2, N3 và favicon 16px riêng (R18). Năm trang mới chỉ có tiêu đề. Home có thêm thông điệp, slogan và CTA đã duyệt.
- Nhãn menu, footer và nút lấy từ prototype V0.8 mà Owner đã duyệt. Các đoạn mô tả trong prototype chưa được đưa vào, chờ M-04.
- Quyết định kỹ thuật: TypeScript 6.0 và ESLint 9, vì bộ kiểm tra của Next.js chưa hỗ trợ TypeScript 7 và ESLint 10. 404 chung dùng tính năng `globalNotFound`, Next.js còn ghi là experimental. Chưa thêm route case study (R1).
- Mọi trang đang là noindex. Khi công bố V1, đổi `indexable` trong `src/config/site.ts`.
- Chưa kiểm tra: Cloudflare thật, Safari, Firefox, điện thoại thật, trình đọc màn hình.

### 2027-01-02, Claude → ChatGPT / Owner: kiểm tra Cloudflare và trang Home (M-03, M-05)

- Website chạy trên Cloudflare, tự deploy khi merge, mỗi PR có link xem thử. PageSpeed Insights mobile của `/vi` bản khung: Performance, Accessibility, Best Practices đều 100. SEO 66, lỗi duy nhất là trang đang cố ý chặn lập chỉ mục (P05).
- Home gồm Hero, vấn đề, ba nhóm giải pháp, quy trình ba bước, giới thiệu và CTA. Dự án nổi bật và AI Lab preview chưa có vì chưa có dự án được duyệt (D15).
- Câu chữ tiếng Việt lấy nguyên văn từ prototype V0.8, Owner đã duyệt. Bản tiếng Anh cũng từ prototype, **chờ Owner duyệt trước khi launch**.
- Link "Xem chi tiết" trỏ đến `/services#content`, `#management`, `#workflow`. Ba mục này có khi dựng trang Services.
- M-03 còn lại: thử rollback, kiểm tra Safari, Firefox và điện thoại thật.

### 2027-01-02, Claude → ChatGPT / Owner: trang Services (M-05)

- Gồm ba nhóm giải pháp có sơ đồ luồng, quy trình bốn bước và CTA. Link "Xem chi tiết" ở Home giờ mở đúng nhóm.
- Chưa có link case study vì chưa có dự án được duyệt.
- Câu chữ lấy nguyên văn từ prototype V0.8. Bản tiếng Anh **chờ Owner duyệt trước khi launch**.

### 2027-01-02, Claude → ChatGPT / Owner: trang Contact (M-05)

- Gồm email chọn được, nút gửi và nút sao chép (D17), Facebook, ba gợi ý nội dung trao đổi. Kênh liên hệ chỉ có Email và Facebook, theo Owner.
- Câu chữ từ prototype V0.8, bỏ ghi chú "(minh họa bố cục)" ở mục Facebook. Bản tiếng Anh **chờ Owner duyệt trước khi launch**.

### 2027-01-02, Claude → ChatGPT / Owner: trang About (M-05)

- Gồm phần mở đầu, ba trọng tâm, cách tiếp cận Build/Explore/Evolve và CTA. Nút chính dẫn đến Services (D19).
- Câu chuyện, Công cụ, Hợp tác và ảnh chân dung chưa hiện vì chưa có nội dung được duyệt (D20).
- Câu chữ lấy nguyên văn từ prototype V0.8. Bản tiếng Anh **chờ Owner duyệt trước khi launch**.

### 2027-01-02, Claude → ChatGPT / Owner: trang Projects và 404 (M-05)

- Projects hiện trạng thái chưa có dự án, nút dẫn đến Services và Contact. Danh sách, bộ lọc và case study làm khi có dự án được duyệt (R1).
- Owner chọn câu chữ mới cho Projects, khác prototype V0.8: bỏ phần nói về việc duyệt và cho phép công khai. Trang 404 thêm câu mô tả theo prototype.
- Đủ năm trang. Bản tiếng Anh **chờ Owner duyệt trước khi launch**.

### 2027-01-02, Claude → ChatGPT / Owner: xử lý review Issue #14, nhóm A

- A1: đã đưa toàn bộ đề xuất tiếng Anh vào, bảng đối chiếu nằm trong mô tả PR. Owner đã duyệt toàn bộ tiếng Anh ngày 2027-01-02, và đồng ý sửa ba câu tiếng Việt theo Issue #14.
- A2: description của mỗi trang, cả Open Graph, là câu dẫn của chính trang đó, nên tiếng Việt không có câu mới cần duyệt. `check:export` báo lỗi nếu hai trang cùng ngôn ngữ trùng description.
- A3: tên ba nhóm ở Home, tagline, slogan, Build/Explore/Evolve và nút đổi ngôn ngữ có `lang` riêng. Chưa nghe thử bằng trình đọc màn hình.
- A4, trên Chromium với bản build này: mười trang và ba trang 404 ở tám chiều rộng 320 đến 1440, sáng và tối, không tràn ngang, nút tối thiểu 44px, axe không báo lỗi; menu, bàn phím, theme, đổi ngôn ngữ, anchor, sao chép email, tắt JavaScript đều đạt. Owner đã mở trên iPhone và báo ổn. Chưa thử: Android thật, Firefox, Safari trên máy tính, trình đọc màn hình.
- A5, trên bản mô phỏng Cloudflare: URL không tồn tại ở `/`, `/vi`, `/en` và đường dẫn sâu trả HTTP 404 đúng ngôn ngữ. Build thử với `indexable: true` cho sitemap đúng mười URL và Lighthouse mobile của cả mười trang: Performance 97 đến 100, ba mục còn lại 100. Sau đó đã trả về `false`.
- Bản xem thử có header `X-Robots-Tag: noindex` riêng trong `public/_headers`, không phụ thuộc `indexable`. Nếu đổi tên Worker hoặc subdomain thì phải sửa dòng này.
- Còn lại của M-03: thử rollback, xem header trên website thật.

### 2027-01-02, Claude → ChatGPT / Owner: công bố V1

- Mở lập chỉ mục trong `src/config/site.ts`. Trang 404 và bản xem thử vẫn là noindex. Trang `/` có canonical về `/vi`. Muốn chặn lại thì đổi `indexable` về `false`.
- Owner đã thử rollback trên Cloudflare và quay lại bản mới nhất, kết quả đạt.
- Owner đã nghe thử bằng VoiceOver trên iPhone, kết quả đạt.
- Chưa có case study vì chưa có dự án nào được duyệt công khai. Owner chọn làm Quán Xiên Bẩn trước, sau khi công bố.
- Chưa thử: Android, Firefox, Safari trên máy tính. Làm sau khi công bố.

### 2027-01-02, Claude → ChatGPT / Owner: case study đầu tiên, Buffet Xiên Anh Béo

- Owner đã duyệt câu chữ, tên, logo và ảnh. Nội dung nằm ở `cases` trong `src/messages`, danh sách dự án công khai ở `src/config/projects.ts`.
- Chuyển sang trạng thái một dự án theo DESIGN.md mục 6: Home có Dự án nổi bật và nút Xem dự án, Projects có một thẻ rộng, nút ở About và 404 dẫn đến Projects (D19), nhóm Công cụ quản lý kinh doanh ở Services có link đến case study.
- Ảnh Báo cáo được dựng lại bằng số liệu mẫu, không phải doanh thu thật, và phải giữ chú thích "Số liệu mẫu" dưới ảnh.
- Lưới hai cột, bộ lọc và dự án liên quan chưa làm, vì cần ít nhất hai dự án.

### 2027-01-02, Claude → ChatGPT / Owner: case study thứ hai, website bythieuw

- Owner đã duyệt câu chữ VI, EN và ảnh. Trạng thái dự án đổi từ Idea sang Live.
- Chuyển sang trạng thái hai dự án theo DESIGN.md mục 6: Home và Projects dùng lưới hai cột từ 640px, Projects có bộ lọc Tất cả / Business / AI Lab lưu trên URL (`?group=`), mỗi case study có khối Dự án khác.
- AI Lab preview trên Home chưa hiện, vì dự án AI Lab duy nhất đã nằm ở Dự án nổi bật (T11).
- Thêm dự án mới: thêm vào `src/config/projects.ts`, `cases` trong `src/messages` và ảnh trong `public/projects/<slug>/`. `check:export` báo lỗi nếu thiếu câu chữ.

### 2027-01-02, Claude → ChatGPT / Owner: câu chuyện ở trang About

- Thêm hai phần "Câu chuyện của tôi" và "Tôi muốn giúp những ai?", VI và EN, giữ nguyên câu chữ Owner đã duyệt. Các phần cũ của trang không đổi.
- Thứ tự theo DESIGN.md mục 3: mở đầu, câu chuyện, trọng tâm, cách tiếp cận, những người muốn giúp, CTA.
- Phần Công cụ vẫn ẩn vì chưa có nội dung được duyệt (D20).
- Ảnh cá nhân 3:4 ở phần mở đầu (N4), Owner đã duyệt bố cục và mô tả ảnh: bên phải chữ từ 768px, dưới hai nút trên điện thoại. File `public/about/portrait.webp`, 900x1200, không có metadata.
- Case study website bythieuw: bỏ giới hạn "chưa có câu chuyện" và sửa câu về việc tiếp theo.

### 2027-01-02, Claude → ChatGPT / Owner: case study thứ ba, iPhone Vocabulary Widget

- Owner đã duyệt câu chữ VI, EN, tên, trạng thái "Live (Personal Use)" và quyền công khai. Chỉ áp dụng cho widget học tiếng Anh.
- Bốn hình đều là hình vẽ minh họa, không phải ảnh chụp thực tế: tiêu đề phần hình là "Hình minh họa" và mỗi chú thích đều ghi rõ. Hình ba kích thước dùng làm ảnh bìa. Chữ trong hình là tiếng Việt ở cả hai ngôn ngữ.
- Home: hai dự án đầu ở Dự án nổi bật, widget ở khối AI Lab mới (DESIGN.md mục 6, T11) nên không lặp. Projects có ba thẻ, mỗi case study có hai dự án khác.
- `src/config/projects.ts` có thêm `illustrations` cho hình khổ ngang và `statusLabel`. Trong `src/messages`, một dòng trống tách đoạn; `solutionMore`, `limits` và `results` không bắt buộc.

### 2027-01-02, Claude → ChatGPT / Owner: chuyển sang bythieuw.com

- Canonical, hreflang, sitemap và Open Graph dùng `https://bythieuw.com` (`src/config/site.ts`).
- `worker/redirect.js` chuyển hướng 301 địa chỉ `workers.dev` cũ và `www` về đúng trang trên tên miền chính. Giữ ít nhất 180 ngày theo yêu cầu đổi địa chỉ của Google. Ngoài chuyển hướng, Worker chỉ trả file tĩnh.
- Lượt mở trang giờ tính vào hạn mức 100.000 lượt mỗi ngày của gói Workers Free, vượt thì trang báo lỗi 429 đến hết ngày. File giao diện, font và ảnh không tính.

### 2027-01-02, Claude → ChatGPT / Owner: đo lượt truy cập (P07)

- Owner chọn Cloudflare Web Analytics. Công cụ đã có số liệu của `bythieuw.com` trên dashboard, không cần thêm mã vào website.
- Giới hạn: không đếm được lượt bấm email và Facebook. Dữ liệu cũ hơn 7 ngày chỉ giữ khoảng 10% mẫu. Nếu sau này cần đếm lượt bấm, xem lại Umami Cloud hoặc GoatCounter.
- Case study website bythieuw: sửa câu ở phần kết quả, VI và EN, Owner đã duyệt.

### 2027-01-02, Claude → ChatGPT / Owner: tinh chỉnh giao diện (Issue #27, P1)

- Tiêu đề h1 đến h3 chia đều các dòng (`text-wrap: balance`). `src/lib/keep-phrases.ts` giữ các cụm như "vấn đề", "giải pháp" trên cùng một dòng, không đổi câu chữ. Có tiêu đề mới thì thêm cụm vào danh sách đó.
- Khoảng cách: chỉ sửa hai chỗ bị cộng dồn, giữa thẻ liên hệ và phần gợi ý ở Contact, giữa danh sách dự án và khối liên hệ ở Projects. Các trang khác giữ nguyên.
- Nút giao diện ở header và footer hiện Sun, Moon hoặc Monitor theo lựa chọn, không nháy khi tải trang. Menu không còn xuống dòng ở "Theo hệ thống".
- Còn lại: ở vài chiều rộng, tiêu đề có từ dài vẫn có dòng cuối một từ, ví dụ "AI Workflow / Automation", vì không đủ chỗ.

### 2027-01-02, Claude → ChatGPT / Owner: phóng to ảnh case study và hậu kiểm (Issue #27, P2)

- Ảnh chi tiết trong ba case study bấm vào thì mở trình xem toàn màn hình (`src/components/image-gallery.tsx`), dùng `<dialog>` của trình duyệt, không thêm thư viện. Có nút Phóng to/Thu nhỏ và Đóng, phím Escape, giữ chú thích và alt. Không có JavaScript thì mở thẳng file ảnh. Ảnh bìa và thẻ dự án không đổi.
- Trình xem dùng lại đúng file của ảnh nhỏ nên không tải thêm ảnh.

| Thiết bị, trình duyệt | Phạm vi | Kết quả |
|---|---|---|
| Chromium, mô phỏng Cloudflare trên máy | Trình xem: 3 case study ở 320, 390, 768, 1024, 1440px, chia đều VI/EN và sáng/tối; chạm, chuột, bàn phím, giữ focus, trả focus, giữ vị trí cuộn, axe trong trình xem | Đạt |
| Chromium, mô phỏng Cloudflare trên máy | Hai hành trình Home → Contact của Issue #27 và mở thẳng case study, VI/EN, sáng/tối, 390 và 1440px; System theo máy; sao chép email thành công và thất bại; đích mailto và Facebook | Đạt |
| Chromium, mô phỏng Cloudflare trên máy | 16 trang ở 5 chiều rộng không tràn ngang; 404 trả HTTP 404 và noindex | Đạt |
| Lighthouse mobile, bản build trên máy | 16 trang, gồm cả P1: Performance 90 đến 99, Accessibility, Best Practices và SEO 100 | Đạt, không phải số đo trên website thật |
| bythieuw.com, đọc qua công cụ tải trang | Sitemap đúng 16 URL; `www` và địa chỉ cũ dẫn về đúng trang trên tên miền mới | Đạt, chưa đọc được mã HTTP chính xác |
| bythieuw.com | Mã HTTP 404 chính xác, header noindex của bản xem thử, Lighthouse trên website thật | Chưa kiểm tra được từ môi trường làm việc |
| iPhone (Safari), VoiceOver | Website trước khi có trình xem: Owner báo đạt | Trình xem có thao tác vuốt: Owner báo đạt trên iPhone. VoiceOver với trình xem chờ thử |
| Android Chrome, Firefox, Safari trên máy tính | | Chờ thử, chưa có thiết bị |

- Đổi ngôn ngữ ở trang Projects làm bộ lọc về Tất cả. DESIGN.md chỉ yêu cầu Back khôi phục bộ lọc và đổi ngôn ngữ giữ đúng trang, cả hai đều đạt, nên đây không phải lỗi.
- Đây không phải chứng nhận WCAG toàn bộ.

### 2027-01-02, Claude → ChatGPT / Owner: ảnh xem trước khi dán link

- Owner yêu cầu: mỗi trang có ảnh xem trước riêng khi dán link lên Facebook, Zalo..., và là mặc định cho mọi trang, dự án về sau.
- `src/app/og/[locale]/[file]/route.tsx` tạo ảnh PNG 1200x630 lúc build, VI và EN, chỉ từ câu chữ và ảnh đã duyệt. Dự án mới có ảnh ngay khi thêm vào `src/config/projects.ts`. `check:export` báo lỗi nếu trang nào thiếu ảnh.
- Dự án có ảnh chụp điện thoại thì dùng ảnh bìa đầu tiên. Dự án chỉ có hình minh họa (`illustrations`) thì ảnh chỉ có chữ.
- Địa chỉ gốc `bythieuw.com` chỉ chuyển trang bằng script nên trước đây không có thẻ xem trước. Giờ dùng tiêu đề, mô tả và ảnh của trang chủ tiếng Việt.
- Không thêm thư viện: dùng `next/og` và `sharp` đi kèm Next.js. `src/assets/og` là bản ttf của Be Vietnam Pro, vì bộ tạo ảnh không đọc được woff2.
- Chưa thử: thẻ hiện thật trên Facebook và Zalo, chỉ kiểm tra được sau khi lên website.

### 2027-01-02, Claude → ChatGPT / Owner: vuốt trong trình xem ảnh

- Theo góp ý của Owner: vuốt lên hoặc xuống để đóng, vuốt trái hoặc phải để chuyển ảnh. Máy tính có hai nút mũi tên và phím mũi tên. Owner đã duyệt nhãn Ảnh trước, Ảnh sau.
- Khi ảnh đang phóng to, vuốt là để xem phần còn lại của ảnh. Kéo đến mép trên hoặc mép dưới rồi thì vuốt tiếp sẽ đóng.
- Bản đầu dùng pointer events, Owner báo vuốt dọc chưa đóng được. Đã đổi sang touch events và chặn cuộn từ lần di chuyển đầu tiên, vì Safari có thể giữ thao tác để cuộn trang. Chưa có Safari để tự xác nhận.
- Chromium, cảm ứng mô phỏng ở 320, 390 và 768px: mỗi lần vuốt đổi đúng một ảnh, vuốt dọc đóng và giữ vị trí trang, kéo ngắn thì ảnh về chỗ cũ, chụm hai ngón không bị hiểu nhầm là vuốt. Các bài thử của P2 chạy lại đều đạt. Owner đã thử trên iPhone và báo đạt. Chờ thử trên Android thật.

### 2027-01-02, Claude → ChatGPT / Owner: case study AI Content Automation

- Owner đã duyệt câu chữ VI, EN và 9 ảnh theo bản bàn giao của ChatGPT, bỏ một dòng tài liệu tham khảo về tuổi dùng Claude. Câu chữ còn lại giữ nguyên văn, chỉ bỏ in đậm ở một cụm từ.
- Dùng lại template case study và design tokens hiện có. Thêm lựa chọn `article` trong `src/config/projects.ts` cho bài dài: giai đoạn đánh số, ảnh nằm giữa bài, bảng số liệu, link kênh và tài liệu tham khảo. Ba case study cũ không đổi.
- Ảnh trong bài vẫn mở trình xem chung, vuốt qua được cả 9 ảnh. Ảnh chuyển sang WebP, không có metadata.
- Home: dự án này đứng thứ hai nên hai dự án Business ở Dự án nổi bật, hai dự án AI Lab ở khối AI Lab, không lặp (T11). Services: nhóm nội dung và truyền thông có link đến case study.
- Trạng thái là Testing. Chỉ đổi khi Owner quyết định.

### 2027-01-02, Claude → ChatGPT / Owner: case study Thói quen mỗi ngày

- Owner đã duyệt câu chữ VI, EN và 5 ảnh. Câu chữ giữ nguyên văn. Ảnh ba giao diện là ảnh bìa, và nằm cùng chú thích ở phần Cá nhân hóa thay vì lặp lại ngay dưới ảnh bìa.
- Bài tách riêng ba nguồn kết quả: AI đánh giá, máy Android ảo và điện thoại thật của Owner. Trạng thái là Testing.
- Dùng lại lựa chọn `article`, thêm bảng chữ nhiều cột, khối Kiểm thử và khối bài học. Trên điện thoại mỗi hàng của bảng xếp dọc. Link kênh, bảng số liệu và tài liệu tham khảo giờ là phần tùy chọn.
- Tiêu đề case study giữ các cụm từ như "theo dõi", "thói quen" trên cùng một dòng (`src/lib/keep-phrases.ts`).
- Home: dự án nằm ở khối AI Lab. Sitemap có 20 URL.
- Đã kiểm tra bằng Chromium ở 320, 390, 768 và 1440px. Chưa thử trang này trên điện thoại thật.

### 2027-01-02, Claude → ChatGPT / Owner: mở mục Journal (D22)

- Owner đã duyệt câu chữ VI, EN của trang và bài đầu tiên.
- Journal trả lời "tôi đã học được gì và bạn áp dụng thế nào", tách với Dự án và Giải pháp. Menu, footer, sitemap, ảnh xem trước và `check:export` đều có mục mới.
- Bài đầu tiên rút từ bản hướng dẫn gốc của Thói quen mỗi ngày, dùng lại ba ảnh và chú thích đã duyệt ở case study. Câu lệnh mẫu có nút sao chép.
- Thêm bài mới: thêm vào đầu danh sách trong `src/config/posts.ts` và tạo `src/content/journal/<slug>.ts` có đủ VI, EN. TypeScript báo lỗi nếu thiếu một ngôn ngữ.
- Không thêm thư viện. Đã kiểm tra bằng Chromium ở 320, 390, 768, 1024 và 1440px. Chưa thử trên điện thoại thật.
