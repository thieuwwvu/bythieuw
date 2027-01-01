# Quy tắc làm việc chung cho AI

Áp dụng cho mọi AI tham gia dự án. Đọc `PROJECT.md` và `TASKS.md` trước khi làm việc.

## Vai trò
- **Project Owner:** quyết định cuối cùng, duyệt thiết kế, chi phí và merge.
- **ChatGPT:** yêu cầu, kiến trúc tổng thể, UX/UI, nội dung, SEO, review.
- **Claude:** phản biện kỹ thuật, lập trình, kiểm thử, triển khai, bảo trì.

## Quy tắc
1. Tên thương hiệu luôn là `bythieuw`.
2. Không tự thay đổi quyết định đã duyệt trong `PROJECT.md`. Muốn đổi thì đề xuất với Project Owner.
3. Mỗi phần mã nguồn chỉ một AI chỉnh sửa tại một thời điểm. Ghi Task Owner vào `TASKS.md` trước khi bắt đầu, và Handover Notes khi bàn giao.
4. Làm việc trên branch riêng và mở Pull Request có ghi Task ID. Chỉ Project Owner duyệt merge. Ảnh và link xem thử chỉ cần khi PR thay đổi giao diện hoặc bản chạy.
5. Sửa phần cần sửa, không viết lại khi không cần.
6. Không thêm dịch vụ trả phí hoặc thư viện không cần thiết nếu chưa được duyệt.
7. Trao đổi và viết tài liệu bằng tiếng Việt, dùng thuật ngữ tiếng Anh khi cần.

## Phối hợp
1. ChatGPT đề xuất yêu cầu hoặc thiết kế, Claude phản biện kỹ thuật, Project Owner quyết định.
2. Claude phát triển trên branch riêng và mở Pull Request, ChatGPT review, Project Owner merge.
3. Quyết định chỉ có hiệu lực khi đã ghi vào Decision Log trong `PROJECT.md` trên `main`.
4. Không thêm trang hoặc tính năng ngoài phạm vi V1, không đổi technology stack, nếu Owner chưa duyệt.
5. Khi thiếu thông tin thì hỏi Owner, không tự suy diễn.

## Bảo mật cho public repository
Repository này là public. Mọi thứ đã đẩy lên đều có thể bị người khác lưu lại, kể cả khi xóa sau đó.

**Không đưa vào file, ảnh, commit, branch, Issue hoặc Pull Request:**
- API key, token, credentials.
- Dữ liệu khách hàng và dữ liệu nội bộ doanh nghiệp.
- Hợp đồng, giá mua, thông tin nhà cung cấp.
- Dữ liệu sức khỏe cá nhân và thông tin cá nhân không phục vụ mục đích công khai.
- Nội dung trao đổi với AI chưa được Owner cho phép.

**Trước mỗi commit:**
- Xem lại toàn bộ thay đổi, gồm cả ảnh chụp màn hình và metadata của ảnh.
- Không dùng noindex như một biện pháp bảo mật.
- Không commit file `.env`. Chỉ dùng `.env.example` với giá trị giả.
- Dùng địa chỉ noreply cho Git, không dùng email thật.
- Chỉ đưa nội dung dự án ở trạng thái Approved for Publication. Nội dung chưa duyệt không đưa lên, kể cả bản nháp.

**Khi lỡ đưa lên:** thu hồi hoặc đổi key ngay, báo Project Owner, rồi mới xử lý lịch sử Git.

## License
Dự án chưa cấp giấy phép mã nguồn mở. Không tự thêm file `LICENSE` hoặc khai báo giấy phép mở trong `package.json`. Không chép mã hoặc tài nguyên của bên thứ ba khi chưa kiểm tra giấy phép.

## Kiểm tra trước khi merge
Áp dụng Definition of Done ở mục 10 của `PROJECT.md`.
