# bythieuw

**Build. Explore. Evolve.**

Website thương hiệu cá nhân kết hợp AI Lab: biến AI thành giải pháp thực tế cho công việc và kinh doanh.

**Trạng thái:** Phase 3, đang dựng website. Phase 1 và Phase 2 đã hoàn thành. Website chưa công bố và chưa cho công cụ tìm kiếm lập chỉ mục.

## Tài liệu

| File | Nội dung |
|---|---|
| [PROJECT.md](PROJECT.md) | Yêu cầu chính thức và nhật ký quyết định |
| [AGENTS.md](AGENTS.md) | Quy tắc làm việc chung cho AI |
| [TASKS.md](TASKS.md) | Tiến độ và bàn giao |
| [SETUP.md](SETUP.md) | Chuẩn bị môi trường phát triển |
| [DESIGN.md](DESIGN.md) | Thiết kế V0.8 đã được Owner duyệt cuối, bổ sung N1 |
| [DESIGN_REVIEW.md](DESIGN_REVIEW.md) | Phản biện R1–R19, T1–T21 và retest V0.8 (PR #7); D15–D20 đã duyệt, không còn blocker thiết kế |

`CHANGELOG.md` được duy trì từ bản phát hành đầu tiên.

## Bắt đầu

1. Đọc `PROJECT.md` để nắm yêu cầu, rồi `TASKS.md` để biết việc đang làm.
2. Chuẩn bị máy theo `SETUP.md`.
3. AI tham gia dự án phải tuân theo `AGENTS.md`.

## Công nghệ

Next.js, TypeScript, Tailwind CSS, next-intl. Website xuất thành file tĩnh và chạy trên Cloudflare Workers.

## Chạy trên máy

Cần Node.js 22 trở lên.

```bash
npm ci
npm run dev        # mở http://localhost:3000
```

| Lệnh | Việc |
|---|---|
| `npm run lint`, `npm run typecheck` | Kiểm tra mã nguồn |
| `npm run build` | Tạo website tĩnh trong `out/` |
| `npm run check:export` | Kiểm tra bản build: tiêu đề, ngôn ngữ, canonical, hreflang, noindex |
| `npm run preview` | Chạy bản build bằng bộ mô phỏng Cloudflare, gồm cả trang 404 |

## Cấu trúc

| Đường dẫn | Nội dung |
|---|---|
| `src/app` | Các trang |
| `src/components` | Thành phần dùng chung |
| `src/messages` | Chữ hiển thị tiếng Việt và tiếng Anh |
| `src/styles/tokens.css` | Màu và khoảng cách theo DESIGN.md |
| `src/config/site.ts` | Địa chỉ website, công tắc lập chỉ mục, link mạng xã hội |
| `wrangler.jsonc` | Cấu hình Cloudflare |

## License

Dự án chưa cấp giấy phép mã nguồn mở. Repository public để tham khảo, không cấp quyền sao chép, sửa đổi hoặc phân phối lại mã nguồn và tài nguyên thương hiệu bythieuw.
