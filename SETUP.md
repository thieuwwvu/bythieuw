# bythieuw: Chuẩn bị môi trường phát triển

Làm lần lượt từ trên xuống. Phần A là tài khoản và quyền truy cập. Phần B giúp bạn chạy website trên máy của mình và có thể làm sau, trước Phase 3.

Mọi công cụ dưới đây đều có bản miễn phí. Nếu trang nào yêu cầu nâng cấp hoặc nhập thẻ, hãy dừng lại và hỏi.

## Phần A: Tài khoản

### Bước 1. Bảo vệ tài khoản GitHub
1. Đăng nhập [github.com](https://github.com).
2. Mở **Settings → Password and authentication**, bật **Two-factor authentication**.
3. Lưu recovery codes ở nơi an toàn, không lưu trong repository.
4. Mở **Settings → Emails**, bật **Keep my email addresses private**. Ghi lại địa chỉ dạng `...@users.noreply.github.com` để dùng ở bước 7.

### Bước 2. Bảo vệ branch `main`
Chỉ chủ repository cần làm.
1. Mở **Settings → Rules → Rulesets → New branch ruleset**.
2. Đặt tên `main`, chọn **Enforcement status: Active**.
3. Ở **Target branches**, thêm **Include default branch**.
4. Tích **Require a pull request before merging**, để số người duyệt là 0, rồi bấm **Create**.

### Bước 3. Cho Claude quyền làm việc với repository
1. Mở [claude.ai/connect-github](https://claude.ai/connect-github) và đăng nhập GitHub.
2. Khi được hỏi phạm vi, chọn **Only select repositories** và chỉ chọn `bythieuw`.

### Bước 4. Tạo tài khoản Cloudflare
1. Đăng ký tại [dash.cloudflare.com](https://dash.cloudflare.com), xác nhận email và bật xác thực hai lớp.
2. Giữ gói Free. Việc kết nối repository nằm ở Phần C.

## Phần B: Cài đặt trên máy (trước Phase 3)

### Bước 5. Cài ba công cụ

| Công cụ | Tải tại | Lưu ý |
|---|---|---|
| Git | [git-scm.com](https://git-scm.com) | Windows: giữ các lựa chọn mặc định |
| Node.js | [nodejs.org](https://nodejs.org) | Chọn bản có chữ **LTS** |
| VS Code | [code.visualstudio.com](https://code.visualstudio.com) | Windows: tích **Add to PATH** |

Trên Windows 10/11, bạn có thể cài bằng PowerShell:

```powershell
winget install Git.Git
winget install OpenJS.NodeJS.LTS
winget install Microsoft.VisualStudioCode
```

Trên macOS, cài Git bằng lệnh `xcode-select --install`, còn Node.js và VS Code tải từ trang web.

Cài xong, **đóng và mở lại** cửa sổ dòng lệnh.

### Bước 6. Kiểm tra
Mở VS Code, chọn **Terminal → New Terminal**, chạy từng dòng:

```bash
git --version
node --version
npm --version
```

Mỗi lệnh phải in ra một số phiên bản. Node.js phải từ 22 trở lên.

### Bước 7. Khai báo tên cho Git
Dùng địa chỉ noreply ở bước 1, để email thật không xuất hiện trong lịch sử công khai:

```bash
git config --global user.name "TEN_HIEN_THI_CUA_BAN"
git config --global user.email "DIA_CHI_NOREPLY_CUA_BAN"
git config --global init.defaultBranch main
```

### Bước 8. Cài extension cho VS Code
Mở mục Extensions (Ctrl+Shift+X, trên macOS là Cmd+Shift+X) và cài: **ESLint**, **Prettier**, **Tailwind CSS IntelliSense**.

### Bước 9. Tải repository về máy
1. Trong VS Code, nhấn Ctrl+Shift+P (macOS: Cmd+Shift+P), chọn **Git: Clone**, rồi **Clone from GitHub**.
2. Đăng nhập và chọn `bythieuw`.
3. Lưu vào thư mục đơn giản như `C:\Projects` hoặc `~/Projects`. Tránh OneDrive, iCloud và đường dẫn có dấu.

## Phần C: Kết nối Cloudflare (Phase 3)

Làm được trên điện thoại. Chỉ làm **sau khi** Pull Request khung website đã merge.

1. Đăng nhập [dash.cloudflare.com](https://dash.cloudflare.com), mở **Workers & Pages**.
2. Chọn **Create application**, rồi chọn **GitHub** và đăng nhập. Khi được hỏi phạm vi, chỉ chọn repository `bythieuw`.
3. Chọn repository `bythieuw` và điền:

| Ô | Giá trị |
|---|---|
| Tên Worker | `bythieuw` (phải đúng tên này, nếu không build sẽ lỗi) |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |

4. Giữ nguyên các ô khác, bấm **Save and Deploy**.
5. Khi xong, Cloudflare hiện một địa chỉ có đuôi `workers.dev`. Gửi địa chỉ đó cho Claude.

Gói Free là đủ. Không cần nhập thẻ và không gửi API token cho ai. Từ đó, mỗi lần merge vào `main` thì website tự cập nhật.

## Lỗi thường gặp

| Hiện tượng | Cách xử lý |
|---|---|
| `node` hoặc `git` "is not recognized" | Đóng hẳn VS Code rồi mở lại. Nếu vẫn lỗi, khởi động lại máy |
| PowerShell báo `npm.ps1 cannot be loaded` | Trong VS Code, bấm mũi tên cạnh dấu **+** ở Terminal và chọn **Git Bash** |
| Không thấy repository khi clone | Kiểm tra VS Code đang đăng nhập đúng tài khoản GitHub |

Nếu gặp lỗi khác, chụp màn hình và gửi kèm số bước. Trước khi gửi, kiểm tra ảnh không lộ mật khẩu hoặc mã khôi phục.
