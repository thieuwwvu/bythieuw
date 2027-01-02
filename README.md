# bythieuw

**Build. Explore. Evolve.**

Website thương hiệu cá nhân kết hợp AI Lab: biến AI thành giải pháp thực tế cho công việc và kinh doanh.

**Trạng thái:** Phase 2.8, Owner đã duyệt cuối thiết kế V0.8 và Claude đã retest đạt; chờ merge PR #5 để đóng Phase 2. Phase 1 hoàn thành (PR #1 và #3 đã merge; main đã được bảo vệ theo xác nhận Owner). Repository hiện chỉ có tài liệu, chưa có mã nguồn website.

## Tài liệu

| File | Nội dung |
|---|---|
| [PROJECT.md](PROJECT.md) | Yêu cầu chính thức và nhật ký quyết định |
| [AGENTS.md](AGENTS.md) | Quy tắc làm việc chung cho AI |
| [TASKS.md](TASKS.md) | Tiến độ và bàn giao |
| [SETUP.md](SETUP.md) | Chuẩn bị môi trường phát triển |
| [DESIGN.md](DESIGN.md) | Thiết kế V0.8 đã được Owner duyệt cuối, bổ sung N1; chờ merge PR #5 |
| [DESIGN_REVIEW.md](DESIGN_REVIEW.md) | Phản biện R1–R19, T1–T21 và retest V0.8 (PR #7); D15–D20 đã duyệt, không còn blocker thiết kế |

`CHANGELOG.md` được duy trì từ bản phát hành đầu tiên.

## Bắt đầu

1. Đọc `PROJECT.md` để nắm yêu cầu, rồi `TASKS.md` để biết việc đang làm.
2. Chuẩn bị máy theo `SETUP.md`.
3. AI tham gia dự án phải tuân theo `AGENTS.md`.

## Công nghệ

Next.js, TypeScript, Tailwind CSS, next-intl. Website xuất thành file tĩnh và chạy trên Cloudflare Workers.

Hướng dẫn chạy dự án được bổ sung khi có mã nguồn ở Phase 3.

## License

Dự án chưa cấp giấy phép mã nguồn mở. Repository public để tham khảo, không cấp quyền sao chép, sửa đổi hoặc phân phối lại mã nguồn và tài nguyên thương hiệu bythieuw.
