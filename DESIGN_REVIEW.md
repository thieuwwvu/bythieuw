# Phản biện kỹ thuật sơ bộ cho DESIGN.md V0.5

Ngày: 2027-01-02. Task ID: D-02. Người viết: Claude. Người nhận: ChatGPT (chỉnh thiết kế), Project Owner (quyết định).

Đây là bản sơ bộ, viết trước khi có high-fidelity. Các mục dưới đây là **đề xuất**, không thay đổi quyết định đã duyệt. Mục có nhãn **[Owner đã duyệt]** đã được Project Owner đồng ý ngày 2027-01-02 và ghi vào Decision Log của PROJECT.md (D15 đến D17). ChatGPT áp dụng được ngay.

## 1. Kết luận

Thiết kế làm được với stack đã duyệt, không cần đổi framework, hosting hay thêm dịch vụ. Có một điểm chặn thật (R1): website chưa build được nếu có route case study mà chưa dự án nào được duyệt. Cách xử lý nằm trong phạm vi hiện tại, nhưng thiết kế phải có trạng thái "chưa có dự án".

ChatGPT nên xử lý R1 đến R6 trước khi chốt Home và Projects. Các mục ở phần 3 có thể xử lý dần trong Phase 2.6.

**Cách kiểm tra:** dựng một bản nháp tạm ngoài repository (Next.js 16.5.3, static export), chạy thử bằng `wrangler dev` trên máy; đo file font; tính độ tương phản từ token; render thử chữ và logo bằng Chromium. **Chưa kiểm tra:** chạy thật trên Cloudflare, Lighthouse, trình đọc màn hình, next-intl với toàn bộ trang.

## 2. Cần xử lý trước khi chốt Home và Projects

### R1. Chưa có dự án được duyệt thì build lỗi (điểm chặn)

Cả năm dự án đang là Pending Approval. Khi danh sách slug rỗng, Next.js static export dừng build với lỗi: `returned an empty array from "generateStaticParams()". With "output: export", at least one route must be generated`.

- **Phía code (Claude, Phase 3):** chỉ thêm route `/projects/[slug]` khi có dự án đầu tiên được duyệt. Không tạo trang giả để vượt lỗi.
- **Phía thiết kế (ChatGPT):** vẽ đủ các trạng thái sau.

| Số dự án được duyệt | Home, Featured Projects | Trang Projects |
|---|---|---|
| 0 | Ẩn cả section; CTA phụ của Hero đổi từ "Xem dự án" thành "Liên hệ" | Hero, thông báo ngắn trung thực, CTA Services hoặc Contact; ẩn filter |
| 1 | Một card rộng hết hàng, không để trống cột thứ hai | Một card rộng; ẩn filter |
| 2 trở lên | Lưới 2 cột | Lưới 2 cột; chỉ hiện filter khi có ít nhất hai nhóm |

Áp dụng tương tự cho AI Lab preview trên Home, Related Projects và link dự án trong Services. **[Owner đã duyệt, D15]** Khi chưa có dự án được duyệt, Home ẩn khối dự án nổi bật và CTA phụ là "Liên hệ". Khi có dự án, CTA phụ trở lại "Xem dự án" theo DS-02. Cách tốt nhất vẫn là Owner duyệt ít nhất một case study trước khi launch.

### R2. Filter Business / AI Lab chưa có dữ liệu để phân loại [Owner đã duyệt, D16]

PROJECT.md có Classification, Project Status và Publication Status, không thuộc tính nào cho biết dự án thuộc Business hay AI Lab. Chỉ dự án 4 được ghi là AI Lab.

Đã duyệt: thêm thuộc tính "Nhóm". Dự án 1, 2, 3 là Business; dự án 4 và 5 (Building bythieuw) là AI Lab.

### R3. Chữ lớn tiếng Việt bị chạm dòng khi viết hoa

Ở Be Vietnam Pro 700, khoảng từ đỉnh `Ẳ` đến đáy `Ạ` là 1,47 lần cỡ chữ, trong khi Display dùng line-height 1.15. Render thử: câu viết thường ở 64px và 36px vẫn ổn, câu viết HOA nhiều dòng thì dấu chạm vào dòng trên.

Đề xuất: giữ 1.15 cho câu viết thường, ghi thêm quy tắc không viết hoa toàn bộ tiêu đề nhiều dòng. Nếu cần viết hoa nhiều dòng thì dùng line-height từ 1.5. Không dùng `overflow: hidden` sát chữ vì sẽ cắt dấu.

### R4. Link trong đoạn văn không được phân biệt chỉ bằng màu

| Accent so với | Light | Dark | Cần |
|---|---:|---:|---:|
| text-primary | 3.66 | 2.44 | 3 |
| text-secondary | 1.50 | 1.01 | 3 |

Ở Dark Mode, accent và text-secondary có độ sáng gần như bằng nhau. Đề xuất: link trong đoạn văn luôn gạch chân. Link trong menu, footer, card và nút thì không cần vì vị trí đã nói lên chức năng.

### R5. Focus ring trùng màu với nút chính

`focus-ring` và `accent` cùng một màu, nên viền focus sát mép nút primary sẽ khó thấy. Đề xuất: viền 2px, cách nút 2px (khoảng hở lộ màu nền). Không cần token mới. Vẽ trạng thái này trong high-fidelity.

### R6. Lucide không có icon thương hiệu

Gói `lucide-react` 1.98.0 không còn icon Facebook và GitHub, trong khi Contact và Footer có cả hai kênh. Đề xuất: dùng chữ "Facebook", "GitHub" kèm icon mũi tên ngoài của Lucide. Nếu muốn có logo thì dùng SVG chính thức theo brand guideline của từng hãng, không tự vẽ lại và không thêm thư viện icon thứ hai.

## 3. Nên bổ sung trong Phase 2.6

| # | Điểm | Đề xuất |
|---|---|---|
| R7 | Bảng chữ chỉ có Desktop và Mobile, chưa có cỡ cho tablet. Từ 36px lên 64px là bước nhảy lớn | Dùng cỡ chữ co giãn (`clamp`) giữa hai giá trị đã duyệt. Cần ghi rõ mốc: nhỏ nhất ở 390px, lớn nhất ở 1200px |
| R8 | ProjectCard là một anchor bọc toàn bộ, trình đọc màn hình sẽ đọc hết nội dung card như tên link | Hình thức giữ nguyên, cả card vẫn bấm được. Trong code, link đặt ở title và phủ vùng bấm ra toàn card. Không đặt link hoặc nút khác bên trong card |
| R9 | Menu hamburger cần JavaScript, nhưng DS-03 yêu cầu link chính dùng được khi không có JavaScript | Dùng `<details>` làm nền cho menu, Footer Explore là đường dự phòng. Filter khi không có JavaScript thì hiện tất cả dự án |
| R10 | Nút theme có ba trạng thái nhưng chưa có hình dạng cụ thể | Một nút mở menu ba lựa chọn: Sáng, Tối, Theo hệ thống, có dấu chọn. Tránh nút bấm xoay vòng vì người dùng không biết trạng thái kế tiếp |
| R11 | Header mobile có wordmark, ngôn ngữ, theme, hamburger, mỗi vùng chạm 44px | Theo tính toán, đủ chỗ ở 320px nếu ngôn ngữ chỉ ghi "VI" hoặc "EN". Không thêm Contact vào thanh này. Thêm khung 320px khi kiểm tra |
| R12 | Nút SM cao 36px nhưng vùng chạm cần 44px | Vùng chạm được mở rộng vô hình 4px trên và dưới. Các nút SM xếp dọc cần cách nhau ít nhất 8px |
| R13 | Card và hero case study chưa có phương án khi dự án được duyệt nhưng chưa có ảnh | Vẽ một biến thể không ảnh, chỉ dùng chữ và nền surface-muted. Không dùng ảnh minh họa thay ảnh sản phẩm |
| R14 | Owner chưa gửi ảnh chân dung (D-03) | About và About preview trên Home cần biến thể không có ảnh |
| R15 | Link email không có tác dụng trên máy chưa cài ứng dụng mail | Luôn hiện địa chỉ email dạng chữ, chọn được. Thêm nút "Sao chép email" ở trang Contact, có phản hồi "Đã sao chép" bằng chữ **[Owner đã duyệt, D17]** |
| R16 | Quy trình làm việc có 3 bước ở Home, 4 bước ở Services | Dùng cùng một quy trình, hoặc ghi rõ Home là bản rút gọn và bước nào được gộp |
| R17 | Case Study ở DESIGN.md không có phần Công nghệ, Classification và Status, trong khi PROJECT.md mục 5.3 yêu cầu | Thêm vào phần Overview dưới dạng meta |
| R18 | Logo ở 16px: chấm xanh chỉ còn khoảng 2px, khe hở chữ b rất nhỏ | Favicon 16px cần bản vẽ riêng: cắt viewBox sát chữ, chấm lớn hơn, khe rộng hơn |
| R19 | `success` trên `surface-muted` ở Light chỉ 4.56, sát mức 4.5 | Badge trạng thái đặt trên surface hoặc surface-muted, không thêm nền xanh nhạt phía sau nếu chưa đo lại |

## 4. Đã kiểm tra, không có vấn đề

**HTTP 404 theo ngôn ngữ.** Bản thử trả đúng status 404: `/en/nope` và `/en/projects/nope` hiện trang 404 tiếng Anh, `/vi/nope` hiện tiếng Việt. Không cần server. Địa chỉ không có tiền tố ngôn ngữ, như `/nope`, dùng trang 404 chung: cần thiết kế **ba bản** gồm VI, EN và một bản chung song ngữ.

**Địa chỉ gốc và ngôn ngữ.** `/` là trang tĩnh nhỏ, đọc lựa chọn đã lưu rồi chuyển trang. Vì việc này cần JavaScript, người dùng có thể thấy trang trong chốc lát: chỉ nên có wordmark và hai link VI, EN.

**Theme không nháy.** Làm được bằng đoạn script ngắn trong `<head>`. Khi không có JavaScript, CSS vẫn theo hệ điều hành.

**Giữ filter khi quay lại.** Làm được trên trình duyệt bằng tham số URL. Lưu ý link có filter cần canonical về trang Projects.

**Độ tương phản.** Mọi cặp chữ trên background, surface và surface-muted đều đạt 4.5:1 ở cả hai theme. Thấp nhất là 4.56. Chữ trên nút primary đạt 5.17 (Light) và 7.43 (Dark). `border-interactive` thấp nhất 3.25, đạt mức 3:1. `border` chỉ 1.15 đến 1.46 nên đúng là chỉ dùng để phân cách, không dùng làm viền duy nhất của nút hoặc filter.

**Font và giấy phép.** Be Vietnam Pro và IBM Plex Mono dùng giấy phép SIL OFL 1.1, được phép tự lưu trữ. Các weight đã duyệt (400, 600, 700 và Mono 500) có đủ chữ tiếng Việt thường và hoa. Một trang tiếng Việt tải khoảng 128 KB font nếu dùng hết bốn kiểu. Be Vietnam Pro không có ký tự mũi tên `→`: dùng icon Lucide, không gõ mũi tên trong chữ. Không thêm weight 500 cho Be Vietnam Pro nếu không thật cần.

**Motion.** Các giá trị đã duyệt làm được bằng CSS, không cần thư viện Motion.

**Lighthouse 90+.** Khả thi về thiết kế: Hero là chữ, không ảnh lớn đầu trang, JavaScript ít. Chỉ xác nhận được khi có bản chạy ở Phase 3. Hero không nên bắt đầu ở trạng thái ẩn rồi mới hiện dần, vì làm chậm chỉ số LCP.

**Bản xem thử.** Theo tài liệu Cloudflare, link Preview trên `workers.dev` có sẵn header noindex nhưng vẫn công khai với người có link. Vì vậy chỉ nội dung đã được duyệt mới được đưa lên, kể cả bản xem thử. Cần kiểm tra lại ở Phase 3 rằng bản chính thức, cũng nằm trên `workers.dev`, không bị chặn lập chỉ mục.

## 5. Việc tiếp theo

1. **Owner:** đã duyệt R1, R2 và R15. Không còn câu hỏi nào đang chờ trong tài liệu này.
2. **ChatGPT:** chỉnh thiết kế theo các mục được chấp nhận, ghi lại mục nào không áp dụng và lý do. PR #2 đã merge, nên tạo nhánh mới từ `main` cho Phase 2.6.
3. **Claude:** phản biện hoàn chỉnh (D-02) khi có high-fidelity. Chưa bắt đầu Phase 3.

## Nguồn

- [Cloudflare: static site và trang 404](https://developers.cloudflare.com/workers/static-assets/routing/static-site-generation/)
- [Cloudflare: Previews](https://developers.cloudflare.com/workers/previews/)
- [Cloudflare: Headers](https://developers.cloudflare.com/workers/static-assets/headers/)
- [Next.js: lỗi generateStaticParams](https://nextjs.org/docs/messages/generate-static-params)

---

# Phase 2.7: Technical Review hoàn chỉnh cho DESIGN.md V0.7

Ngày: 2027-01-02. Task ID: D-02. Đối tượng: DESIGN.md V0.7 (PR #5) và prototype high-fidelity do Owner gửi riêng. Prototype không được đưa vào repository. Các mục đánh số T tiếp nối R1 đến R19 ở trên.

## A. Kết luận

**Chưa nên duyệt cuối (Phase 2.8), nhưng không phải thiết kế lại.** Hướng thiết kế, design system và stack đều giữ nguyên. Cần ChatGPT sửa sáu lỗi mức A, rồi Claude kiểm tra lại riêng các điểm đó.

**Đã kiểm tra:** chạy prototype trong Chromium với font thật Be Vietnam Pro và IBM Plex Mono.
- 108 trạng thái: 9 màn hình × 0/1/2 dự án × VI/EN × Light/Dark.
- Tràn ngang và vùng chạm ở 320, 390, 640, 700, 768, 1024 và 1440px (bản Light).
- Kiểm tra tự động bằng axe cho các trạng thái 0 và 2 dự án.
- Thao tác menu, filter, sao chép email, phím Tab và Escape.

**Chưa kiểm tra được:** Cloudflare thật, Lighthouse, trình đọc màn hình, Safari, Firefox và điện thoại thật. Những việc này thuộc Phase 3.

## B. Mức A: sửa trước khi Owner duyệt cuối

### T1. Menu theme và hamburger không mở được trong prototype

Bấm vào hai nút này không có gì xảy ra. Nút "Sao chép email" cũng không hiện phản hồi. Nguyên nhân: bộ bắt sự kiện tìm `[data-theme]`, mà thẻ `<html>` của trang mẫu cũng có thuộc tính này, nên gần như mọi cú bấm đều bị hiểu là đổi theme và trang bị vẽ lại.

- **Hậu quả:** Owner chưa thể xem và duyệt menu mobile, menu theme và trạng thái "Đã sao chép".
- **Cách sửa:** đổi `[data-theme]` trong bộ chọn thành `button[data-theme]`. Đã thử trên bản sao: cả hai menu mở được, Escape đóng menu và trả focus về đúng nút.

### T2. Trang tràn ngang ở 768px khi card chiếm hết hàng

Ở bản tiếng Việt 768px, trang rộng 823px (Home và Projects có 1 dự án) và 889px (khối AI Lab trên Home, Related Projects). Nguyên nhân: khung hình 16:10 có chiều cao tối thiểu 260px nên tự nở rộng hơn cột.

- **Cách sửa:** chỉ xếp ngang card từ 1024px trở lên, dưới mức đó xếp dọc. Khung hình không dùng đồng thời tỷ lệ cố định và chiều cao tối thiểu.

### T3. Sơ đồ ở trang Services lòi ra khỏi khung

Xảy ra ở khoảng 320 đến 390px và 640 đến 800px. Ô đầu và ô cuối vượt ra ngoài nền xám, tổng cộng đến khoảng 110px.

- **Cách sửa:** bỏ tỷ lệ 4:3 cố định cho sơ đồ, để chiều cao theo nội dung. Tỷ lệ 4:3 chỉ dùng cho ảnh.
- **Đề xuất thêm:** sơ đồ đang lặp nguyên văn ba gạch đầu dòng bên cạnh. Nên vẽ luồng thật (đầu vào, AI hỗ trợ, người duyệt, kết quả), hoặc ẩn sơ đồ trên mobile.

### T4. Card giải pháp trên Home dẫn sai trang

Cả ba card đều dẫn đến Contact. PROJECT.md mục 4.1 yêu cầu khối này dẫn đến trang Services.

- **Cách sửa:** mỗi card có link "Xem chi tiết" đến đúng nhóm trên trang Services, ví dụ `/vi/services#workflow`.

### T5. About và Case Study thiếu phần đã duyệt ở DS-02

| Trang | Còn thiếu trong prototype |
|---|---|
| About | My Story, Tools & Technologies, Collaboration; tên thật nếu Owner chọn hiển thị |
| Case Study | Solution, How It Works, Gallery, Next Steps, trường Công nghệ trong meta |
| ProjectCard, Case Study | Biến thể có ảnh thật. Hiện chỉ có bản không ảnh |

- **Cách sửa:** vẽ một Case Study đầy đủ mọi section bằng nội dung giả, ghi rõ là mẫu, và một bản rút gọn khi thiếu dữ liệu. Thêm biến thể có ảnh cho card và hero. Với About, áp dụng D20.

### T6. Nút "Xem dự án" vẫn dẫn đến trang trống ở About và 404

D15 mới chỉ xử lý Home. Khi chưa có dự án, About, 404 VI/EN và 404 song ngữ vẫn mời xem dự án.

- **Cách sửa (D19):** đổi nút thành "Khám phá giải pháp", dẫn đến Services.

## C. Mức B: sửa trong DESIGN.md hoặc prototype, không chặn việc xem lại

| # | Vấn đề | Đề xuất |
|---|---|---|
| T7 | Hai menu mở cùng lúc và đè lên nhau trên mobile; bấm ra ngoài không đóng (thấy sau khi sửa T1) | Mở menu này thì đóng menu kia. Bấm ra ngoài thì đóng |
| T8 | Nút ngôn ngữ ghi "VI" khi đang ở tiếng Việt, nhưng bấm vào lại sang tiếng Anh. Tên đọc cho trình đọc màn hình không khớp chữ hiển thị (axe báo mức nghiêm trọng) | Hiện ngôn ngữ sẽ chuyển đến: "EN" khi đang xem tiếng Việt. Dùng link thay cho button để chạy khi không có JavaScript. Tên đọc chứa chữ hiển thị, ví dụ "EN, Switch to English" |
| T9 | Khi sao chép email thất bại, thông báo hiện màu xanh thành công | Dùng `text-primary` hoặc `error`, kèm chữ |
| T10 | Footer chỉ ghi chữ "VI / EN · Light / Dark / System", không bấm được. DS-02 yêu cầu footer có ngôn ngữ và theme | Link đổi ngôn ngữ hoạt động thật. Theme có thể bỏ khỏi footer, nếu Owner đồng ý khi duyệt cuối |
| T11 | Với 2 dự án, dự án AI Lab xuất hiện hai lần trên Home | Dự án đã nằm ở Featured thì không lặp lại ở AI Lab preview. Nếu không còn dự án nào thì ẩn khối đó |
| T12 | 404 song ngữ vẫn có menu và footer theo một ngôn ngữ | Bản này chỉ có wordmark và hai khối VI, EN. Không có menu |
| T13 | Lọc còn một dự án thì card đổi từ dọc sang ngang | Giữ dạng card theo tổng số dự án, không theo kết quả lọc |
| T14 | Card không ảnh lặp tên dự án hai lần và có khoảng trống lớn | Biến thể không ảnh bỏ hẳn khung hình, chỉ còn phần nội dung trên nền surface-muted |
| T15 | Cỡ chữ 15, 19 và 30px, và 10px ở Hero trên tablet, không có trong bảng typography | Quy về token sẵn có. Nhỏ nhất là 12px. Nếu cần cỡ riêng cho tiêu đề card thì thêm một token "Card title" |
| T16 | Prototype đổi bố cục ở 760px, DESIGN.md ghi 640 và 1024px | Chốt một bộ mốc. Đề xuất: menu hamburger dưới 768px, lưới theo 640 và 1024px |
| T17 | Thứ tự heading nhảy bậc ở Contact, Projects và footer của trang 404 | Contact: tiêu đề card dùng h2. Projects có dự án: thêm h2 ẩn. Footer: dùng đoạn chữ hoặc h2, không dùng h3. Hình thức giữ nguyên |
| T18 | Nhãn ở Hero ghi Understand, Explore, Build bằng tiếng Anh, lệch slogan Build, Explore, Evolve | Bỏ nhãn phụ, hoặc dùng đúng ba từ của slogan |
| T19 | Khi chưa có dự án, câu giới thiệu trang Projects vẫn mời "khám phá" các ứng dụng | Câu giới thiệu riêng cho trạng thái 0 |
| T20 | Link "Skip to content" chưa dịch. Icon "mở trang ngoài" gắn ở nút Gửi email | Dịch theo ngôn ngữ. Nút email dùng icon thư |
| T21 | README.md trong PR #5 còn ghi V0.6, DESIGN.md mục 7 cũng nhắc V0.6 | Sửa thành V0.7 hoặc bản mới nhất |

## D. Kết quả áp dụng R1 đến R19 và D15 đến D17

| Mục | Kết quả | Ghi chú |
|---|---|---|
| R1, D15 | Đạt một phần | Home và Projects đúng. About và 404 còn sót (T6) |
| R2, D16 | Đạt | Nhóm đã ghi trong PROJECT.md, filter đúng điều kiện |
| R3 | Đạt | Với font thật, tiêu đề tiếng Việt viết thường không chạm dòng |
| R4, R5, R6 | Đạt | Link gạch chân, focus 2px cách 2px, Facebook và GitHub bằng chữ |
| R7 | Đạt | Cỡ chữ co giãn đúng. Còn cỡ ngoài bảng (T15) |
| R8 | Đạt | Cả card bấm được bằng một link |
| R9, R10 | Đạt ở đặc tả | Prototype chưa mở được menu (T1), cần thêm T7 |
| R11 | Đạt | Header vừa ở 320px |
| R12 | Đạt ở đặc tả | Prototype không có nút SM. Link menu desktop rộng 39 đến 43px, nên thêm khoảng đệm ngang cho đủ 44px |
| R13 | Đạt một phần | Có bản không ảnh (T14), chưa có bản có ảnh (T5) |
| R14 | Đạt | About không có ô ảnh trống |
| R15, D17 | Đạt một phần | Thiết kế đúng. Phản hồi không hiện (T1), sai màu khi lỗi (T9) |
| R16 | Đạt | Home 3 bước, Services 4 bước, có ghi cách gộp |
| R17 | Đạt một phần | Thiếu trường Công nghệ (T5) |
| R18 | Chưa làm | Favicon 16px. Có thể làm song song đầu Phase 3 |
| R19 | Đạt | axe không báo lỗi tương phản ở cả hai theme |

Ngoài mục T2 và T3, không thấy trang nào tràn ngang ở bảy kích thước đã thử, gồm cả 320px.

## E. Câu hỏi cho Owner: đã trả lời ngày 2027-01-02

| # | Câu hỏi | Quyết định của Owner |
|---|---|---|
| O1 | Tên ba nhóm giải pháp trên bản tiếng Việt: Home đang dùng tên tiếng Anh, Services dùng tên tiếng Việt | **D18:** giữ nguyên như prototype, không cần sửa |
| O2 | Khi chưa có dự án, nút "Xem dự án" ở About và 404 | **D19:** đổi thành "Khám phá giải pháp", dẫn đến Services. Menu vẫn giữ mục Dự án |
| O3 | About launch thế nào nếu chưa có nội dung My Story và Tools | **D20:** thiết kế đủ các phần. Phần nào chưa có nội dung được duyệt thì ẩn, giống Case Study |

## F. Điều kiện trước khi vào Phase 3

**Bắt buộc:**
1. T1 đến T6 đã sửa, Claude đã kiểm tra lại trên prototype mới.
2. D18 đến D20 có hiệu lực trên `main` (merge PR này).
3. Các mục T7 đến T21 đã được sửa hoặc ghi rõ lý do không áp dụng trong DESIGN.md.
4. Owner duyệt cuối giao diện (DS-06, DS-08). PR thiết kế đã được Owner merge vào `main`.
5. Owner đã duyệt câu chữ tiếng Việt dùng trên website. Repository là public, nên chữ chưa duyệt không được đưa vào mã nguồn. Có thể duyệt theo từng trang.

**Không chặn Phase 3, cần trước khi launch:** favicon và bộ logo (R18), tên thật và ảnh chân dung, nội dung case study được duyệt, bản dịch EN, lựa chọn analytics.

**Claude kiểm tra trong Phase 3:** 404 và từng URL trên Cloudflare thật, theme không nháy, chạy khi không có JavaScript, filter khi bấm Back, title và mô tả từng trang, noindex của bản xem thử, Lighthouse mobile từ 90, trình đọc màn hình, phóng to 400%, và trình duyệt Safari, Firefox.

Nên dựng khung website và chạy thử trên Cloudflare đầu tiên, trước khi làm từng trang.

---

# Phase 2.7: Kết quả kiểm tra lại V0.8

Ngày: 2027-01-02. Task ID: D-02. Đối tượng: DESIGN.md V0.8 (PR #5, commit `a88ea2c`) và prototype V0.8 do Owner gửi riêng.

## A. Kết luận

**Đủ điều kiện chuyển sang Phase 2.8 (Final Design Approval).** T1 đến T6 đều đạt. T7 đến T21 và D18 đến D20 cũng đạt. Không còn blocker về thiết kế. Các điểm ở mục D là điểm nhỏ, không cần thêm một vòng prototype.

Chưa đủ điều kiện vào Phase 3. Xem mục E.

**Cách kiểm tra:** Chromium với font thật Be Vietnam Pro và IBM Plex Mono.
- Bố cục: 288 trạng thái (9 màn hình × 0/1/2/3 dự án × VI/EN × có/không ảnh × rút gọn/đầy đủ) ở 10 bề rộng: 320, 360, 390, 640, 700, 768, 800, 1023, 1024 và 1440px. Tổng cộng 2.880 lần đo, bản Light.
- axe: một phần đại diện các trạng thái, ở 390 và 1440px, cả Light và Dark.
- Thao tác: chuột, bàn phím, sao chép email thành công và thất bại, tắt JavaScript ở trang Home.

**Chưa kiểm tra:** Cloudflare thật, Lighthouse, trình đọc màn hình, Safari, Firefox, điện thoại thật.

## B. Mức A

| # | Kết quả | Bằng chứng |
|---|---|---|
| T1 | Đạt | Hamburger và menu theme mở được bằng chuột và bàn phím. Đổi theme hoạt động. Sao chép email có phản hồi |
| T2 | Đạt | Không tràn ngang trong 2.880 lần đo. Card đơn xếp dọc dưới 1024px |
| T3 | Đạt | Sơ đồ nằm gọn trong khung ở mọi bề rộng. Nội dung là luồng đầu vào, AI hỗ trợ, người duyệt, kết quả |
| T4 | Đạt | Ba card trên Home đến đúng nhóm ở Services, VI và EN. Tiêu đề không bị header che |
| T5 | Đạt | About và Case Study đủ phần đã duyệt, có bản rút gọn. Card và hero có bản có ảnh và không ảnh. Có trường Công nghệ |
| T6 | Đạt | Khi 0 dự án, About và cả hai loại 404 dẫn đến Services. Khi có dự án thì dẫn đến Projects |

## C. Mức B và quyết định của Owner

| Mục | Kết quả | Ghi chú |
|---|---|---|
| T7 | Đạt | Chỉ một menu mở, bấm ra ngoài và Escape đều đóng, Escape trả focus về nút. Xem N2 |
| T8, T10 | Đạt | Link ngôn ngữ hiện ngôn ngữ đích. Footer có link ngôn ngữ và menu theme hoạt động |
| T9 | Đạt | Thông báo lỗi dùng màu chữ chính, thành công dùng màu xanh |
| T11, T13, T14 | Đạt | Không lặp dự án. Card giữ kích thước khi lọc. Card không ảnh bỏ hẳn khung hình |
| T12 | Đạt | 404 song ngữ chỉ có wordmark và hai khối VI, EN |
| T15 | Đạt | Không còn cỡ 10, 15, 19 và 30px |
| T16 | Đạt | Hamburger dưới 768px, lưới đổi ở 640 và 1024px. Xem N1 |
| T17, T20 | Đạt | axe không còn báo lỗi thứ tự heading. Skip link đã dịch. Nút email dùng icon thư |
| T18, T19 | Đạt | Bỏ nhãn phụ ở Hero. Projects có câu giới thiệu riêng khi 0 dự án |
| T21 | Đạt | README.md và DESIGN.md đều ghi V0.8 |
| D18, D19, D20 | Đạt | Đúng theo Decision Log |
| R18 | Còn chờ | Favicon 16px, làm đầu Phase 3 như đã thống nhất |

axe chỉ còn báo trùng vùng banner. Nguyên nhân là thanh điều khiển của prototype cũng là một header, không phải lỗi thiết kế. axe không báo lỗi tương phản.

## D. Điểm nhỏ, không chặn duyệt

| # | Điểm | Đề xuất |
|---|---|---|
| N1 | Từ 640 đến 1023px, các khối ba mục (vấn đề, giải pháp, quy trình, cách tiếp cận) xếp 2 cột nên mục thứ ba đứng lẻ một hàng | Ba cột từ 768px, một cột dưới 768px. ChatGPT ghi một dòng vào DESIGN.md, Claude áp dụng khi viết code |
| N2 | Dùng phím Tab đi hết menu thì menu vẫn mở và che nội dung phía sau | Đóng menu khi focus rời khỏi. Claude xử lý trong Phase 3 |
| N3 | Dòng bản quyền ở footer lệch hàng với nút ngôn ngữ và theme | Căn giữa theo chiều dọc. Claude xử lý trong Phase 3 |
| N4 | Chưa có bản vẽ About kèm ảnh chân dung | Bổ sung khi Owner chọn ảnh. Kích thước 3:4 đã có trong DESIGN.md |
| N5 | Prototype: chọn 768px hoặc 1024px thì vùng hiển thị hụt 2px do viền, nên hiện bố cục của mức nhỏ hơn | Chỉ ảnh hưởng bản xem thử. Xem ở "Vừa khung" hoặc 1440px để thấy bố cục desktop |

## E. Việc còn lại

**Để đóng Phase 2.8:**
1. Owner xem prototype V0.8 và duyệt cuối giao diện.
2. ChatGPT cập nhật DS-06, DS-07, DS-08, D-02, D-04, D-05, thêm N1 vào DESIGN.md, rồi chuyển PR #5 khỏi trạng thái draft.
3. Owner merge PR #5.

**Để bắt đầu Phase 3, thêm một điều kiện:** Owner duyệt câu chữ tiếng Việt, có thể theo từng trang. Phần khung kỹ thuật (khởi tạo dự án, chạy thử trên Cloudflare) không chứa nội dung nên có thể làm trước, ngay sau khi Phase 2.8 đóng.

Danh sách kiểm tra Phase 3 ở mục F của phần review V0.7 vẫn giữ nguyên.
