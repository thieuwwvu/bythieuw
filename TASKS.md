# Tiến độ và bàn giao

Cập nhật: 2027-01-02. Giai đoạn hiện tại: **Phase 2, Branding & Design (đang chuẩn bị trên nhánh thiết kế; Phase 1 đang chờ merge và bảo vệ main)**.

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
| F-07 | Bảo vệ branch `main` trên GitHub | Project Owner | Ready | Mọi thay đổi trên `main` phải qua Pull Request |
| F-08 | Cập nhật PROJECT.md V1.2 và hoàn thiện tài liệu Foundation | Claude | In Review | Đáp ứng "Điều kiện kết thúc Phase 1" ở mục 13 của PROJECT.md |
| F-09 | Merge Pull Request của F-08 | Project Owner | Ready | V1.2 nằm trên `main` |

## Phase 2

| Task ID | Việc | Task Owner | Task Status | Acceptance Criteria |
|---|---|---|---|---|
| D-01 | Brand identity, information architecture, user flow, wireframe, design system | ChatGPT | In Progress | Phase 2.1–2.4 đã được Owner duyệt; Phase 2.5 và tài liệu cần hoàn thiện |
| D-02 | Phản biện kỹ thuật cho đề xuất thiết kế | Claude | Backlog | Nêu rõ điểm khả thi, rủi ro và cách thay thế |
| D-03 | Cung cấp thông tin dự án, tên thật và ảnh cá nhân | Project Owner | Backlog | Đủ các mục "Cần trong Phase 2" ở mục 16 của PROJECT.md |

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
