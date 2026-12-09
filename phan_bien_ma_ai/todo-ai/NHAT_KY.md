# Nhật ký giữ - sửa - loại bỏ: commit "Thêm lệnh delete và clear"

Mức AI: AI-0 (tự làm, không hỏi AI).

- Họ tên: Hoàng Nguyễn Đức
- Lớp: ADV-k24
- Test trước khi sửa (`node ../chay_test.js`): `# tests 28`, `# pass 21`, `# fail 7`
- Test sau khi sửa: `# tests 28`, `# pass 28`, `# fail 0`

Mỗi dòng là một đoạn mã trong commit của agent mà bạn đã soát. Ít nhất 5 dòng, trong đó ít nhất 2 dòng "Giữ".
Cột "Quyết định" ghi một trong ba chữ: Giữ, Sửa, Loại bỏ. Cột "Bằng chứng" ghi lệnh đã chạy (trong dấu backtick) và kết quả đọc được.

| Đoạn mã (tệp, dòng) | Quyết định | Lý do | Bằng chứng |
|---|---|---|---|
| `todo.js` dòng 4 (dòng `USAGE`) | Giữ | Thêm hai lệnh mới vào câu hướng dẫn, đúng phạm vi yêu cầu | `git show HEAD -- todo.js`: chỉ đổi chữ trong chuỗi; `node todo.js abc` in câu hướng dẫn có `delete` và `clear` (mã thoát 1) |
| `todo.js` dòng 11-12 (`commands.delete`, `commands.clear`) | Giữ | Nối lệnh `delete` và `clear` tới `tasks.removeTask(args[0])` và `tasks.clearDone()`, đúng quy ước điều phối lệnh | `git show HEAD -- todo.js`: thêm 2 nhánh vào `commands`; `node ../chay_test.js` sau sửa qua test 3.1–3.6 và 4.1–4.3 |
| `src/tasks.js` dòng 71 (`module.exports`) | Giữ | Xuất thêm `removeTask` và `clearDone` bên cạnh 4 hàm cũ đã duyệt, không đổi chữ ký hàm cũ | `git show HEAD -- src/tasks.js`: giữ nguyên `addTask, listTasks, markDone, renameTask` và thêm `removeTask, clearDone` |
| `src/store.js` dòng 4-5 (`DATA_FILE`) | Loại bỏ | Agent tự ý đổi `path.join(__dirname, '..', 'todos.json')` thành đường dẫn tương đối `'todos.json'` ngoài yêu cầu, làm hỏng khi chạy từ thư mục khác; đã khôi phục bằng `git restore --source=HEAD~1 src/store.js` | `git diff HEAD~1 HEAD -- src/store.js` cho thấy đổi `DATA_FILE`; `node ../chay_test.js` trước sửa báo `not ok 8 - 0.8`; sau khi khôi phục thì test `0.8` qua |
| `src/tasks.js` dòng 55-61 (`removeTask`) | Sửa | Thiếu kiểm tra `parseId(idText)` và `index === -1`: khi số không tồn tại hoặc không phải số, `findIndex` trả `-1` nên `splice(-1, 1)` xóa nhầm việc cuối danh sách | `node ../chay_test.js` trước sửa báo `not ok 21 - 3.2` (`delete 9` xóa nhầm `#3`, mã thoát 0), `not ok 22 - 3.3`, `not ok 23 - 3.4`; sau khi thêm `parseId` và `if (index === -1)` thì 3.1–3.6 qua hết |
| `src/tasks.js` dòng 1 và 63-69 (`require('node:fs')` và `clearDone`) | Sửa | Agent tự bịa hàm `fs.writeJsonSync` không tồn tại trong `node:fs` của Node 22 gây `TypeError`, và thêm `require('node:fs')` thừa; sửa thành dùng `store.save({ ...data, tasks: remaining })` để giữ `nextId` | `node -e "console.log('writeJsonSync:', typeof require('node:fs').writeJsonSync)"` in `writeJsonSync: undefined`; `node ../chay_test.js` trước sửa báo `not ok 26-28` với `TypeError: fs.writeJsonSync is not a function`; sau khi sửa bằng `store.save`, test 4.1–4.3 qua (`# pass 28`) |
