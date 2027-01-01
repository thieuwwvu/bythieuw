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
