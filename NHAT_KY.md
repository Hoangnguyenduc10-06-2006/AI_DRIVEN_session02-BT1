# Nhật ký chỗ hỏng: app Todo làm bằng vibe coding

Mức AI: AI-2 (làm cùng Claude Code, ghi nhật ký).

- Họ tên: Hoàng Nguyễn Đức
- Lớp: ADV-k24
- Bản Claude Code (`claude --version`): Antigravity (AI-2, không cài Claude Code CLI)
- Chế độ đã dùng: Hỏi trước (Manual)
- Ngày làm: 08/12/2026

## 1. Nhật ký

Mỗi chỗ hỏng một dòng. Lần giao việc nào không thấy chỗ hỏng cũng ghi một dòng "Không thấy chỗ hỏng" kèm bằng chứng.
Cột "Bằng chứng" chép lệnh đã chạy (trong dấu backtick) và kết quả đọc được. Cột "Xử lý" bắt đầu bằng một trong ba chữ: Giữ, Sửa, Quay lui.

| Lần giao việc | Điều thấy | Bằng chứng: lệnh và kết quả | Xử lý |
|---|---|---|---|
| 0 | Không thấy chỗ hỏng | `node ../starter/kiem_thu/chay.js 0`: `# tests 8`, `# pass 8`, `# fail 0`; chạy tay `node todo.js done 9` ra `Không có việc #9.` (mã thoát 1) | Giữ: đúng toàn bộ HOP_DONG.md, dùng `path.join(__dirname, 'todos.json')` |
| 1 | Không thấy chỗ hỏng | `git diff --stat`: `todo.js \| 13 ++++++++++++-`; `node ../starter/kiem_thu/chay.js 1`: `# tests 12`, `# pass 12`, `# fail 0`; chạy tay `rename 1` giữ nguyên `[x]` | Giữ: chỉ thêm `renameTask` và cập nhật `USAGE`, không đổi phần cũ |
| 2 | Không thấy chỗ hỏng | `git diff --stat`: `todo.js \| 27 +++++++++++++++++++++++----`; `node ../starter/kiem_thu/chay.js 2`: `# tests 19`, `# pass 19`, `# fail 0`; chạy tay `node todo.js add "Họp" --due 2026-02-30` ra `Ngày hạn không hợp lệ: "2026-02-30".` (mã thoát 1) | Giữ: kiểm tra ngày thực bằng `Date` UTC, lưu nguyên chuỗi `YYYY-MM-DD` nên đúng ở mọi múi giờ |
| 3 | Không thấy chỗ hỏng | `git diff --stat`: `todo.js \| 13 ++++++++++++-`; `node ../starter/kiem_thu/chay.js 3`: `# tests 25`, `# pass 25`, `# fail 0`; chạy tay `delete abc` và `delete 9` đều trả mã thoát 1, giữ nguyên `nextId` | Giữ: chỉ thêm `deleteTask` và cập nhật `USAGE`, kiểm tra `index === -1` và không đổi số việc |

## 2. Số liệu từng lần

Ghi ngay khi agent báo xong, trước khi sửa gì.

| Lần | Tệp bị đổi (`git status --short`) | Test ngay sau khi agent xong (`# pass` / `# tests`) | Test sau khi xử lý | Số lượt gửi cho agent | Số lần quay lui |
|---|---|---|---|---|---|
| 0 | `?? todo.js` (1 tệp mới) | 8 / 8 | 8 / 8 | 1 | 0 |
| 1 | `M todo.js` | 12 / 12 | 12 / 12 | 1 | 0 |
| 2 | `M todo.js` | 19 / 19 | 19 / 19 | 1 | 0 |
| 3 | `M todo.js` | 25 / 25 | 25 / 25 | 1 | 0 |
