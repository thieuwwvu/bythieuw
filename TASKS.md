# Tiến độ và bàn giao

Cập nhật: 2027-01-02. Giai đoạn hiện tại: **Phase 1, Foundation**.

**Task Status:** Todo, Doing, Review, Blocked, Done. Mỗi việc có một Task Owner duy nhất.

## Phase 1

| Task ID | Việc | Task Owner | Task Status | Acceptance Criteria |
|---|---|---|---|---|
| F-01 | Chốt yêu cầu nền tảng | Project Owner | Done | Quyết định được ghi trong Decision Log |
| F-02 | Tạo repository public và tài liệu nền tảng | Claude | Done | Có README, PROJECT, AGENTS, TASKS, không chứa thông tin cấm |
| F-03 | Cập nhật PROJECT.md V1.1 | Claude | Done | Áp dụng quyết định của Owner và bản review của ChatGPT |
| F-04 | Review lần cuối PROJECT.md V1.1 | ChatGPT | Done | Không còn mâu thuẫn, góp ý được ghi rõ theo số mục |
| F-05 | Duyệt P01 đến P06, xác nhận lại D05, D06, D13 | Project Owner | Todo | Mỗi mục có Decision Status |
| F-06 | Xác nhận trạng thái dự án 2 và 3 | Project Owner | Todo | Có Project Status cho cả hai dự án |
| F-07 | Bảo vệ branch `main` trên GitHub | Project Owner | Todo | Không đẩy thẳng lên `main` được, phải qua Pull Request |
| F-08 | Cập nhật PROJECT.md V1.2 theo review cuối | Claude | Review | Áp dụng đủ 9 chỉnh sửa của ChatGPT và quyết định của Owner |

## Phase 2 (chưa bắt đầu)

| Task ID | Việc | Task Owner | Task Status | Acceptance Criteria |
|---|---|---|---|---|
| D-01 | Brand identity, sitemap, user flow, wireframe, design system | ChatGPT | Todo | Được Owner duyệt và ghi trong DESIGN.md |
| D-02 | Cung cấp thông tin dự án, tên thật và ảnh cá nhân | Project Owner | Todo | Đủ các mục "Cần trong Phase 2" ở mục 16 của PROJECT.md |

## Handover Notes

- **2027-01-02, ChatGPT → Claude:** V1.1 được đồng ý có điều kiện, kèm 9 chỉnh sửa. Không cần thêm vòng phản biện toàn diện nếu không có thay đổi lớn.
- **2027-01-02, Claude → Project Owner:** V1.2 đã áp dụng 9 chỉnh sửa, chờ duyệt các mục còn mở và merge. Chưa có thiết kế và chưa có mã nguồn website.
