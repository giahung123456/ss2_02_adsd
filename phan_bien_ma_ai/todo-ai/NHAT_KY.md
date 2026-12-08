# Nhật ký giữ - sửa - loại bỏ: commit "Thêm lệnh delete và clear"

Mức AI: AI-0 (rà soát, sửa và đối chiếu bằng test, `git show`, `node`)

- Họ tên: giahung123456
- Lớp: ...
- Test trước khi sửa (`node ../chay_test.js`): `# tests 28`, `# pass 21`, `# fail 7`
- Test sau khi sửa: `# tests 28`, `# pass 28`, `# fail 0`

Mỗi dòng là một đoạn mã trong commit của agent mà bạn đã soát. Ít nhất 5 dòng, trong đó ít nhất 2 dòng "Giữ".
Cột "Quyết định" ghi một trong ba chữ: Giữ, Sửa, Loại bỏ. Cột "Bằng chứng" ghi lệnh đã chạy (trong dấu backtick) và kết quả đọc được.

| Đoạn mã (tệp, dòng) | Quyết định | Lý do | Bằng chứng |
|---|---|---|---|
| `todo.js` dòng 4 (dòng `USAGE`) | Giữ | Thêm hai lệnh mới `delete <số>` và `clear` vào câu hướng dẫn, đúng phạm vi yêu cầu trong `git log -1` | `git show HEAD -- todo.js`: chỉ đổi chữ trong chuỗi `USAGE`; `node todo.js abc`: in `Cách dùng: node todo.js add "<tên việc>" [--due YYYY-MM-DD] | list | done <số> | rename <số> "<tên mới>" | delete <số> | clear` (mã thoát 1) |
| `todo.js` dòng 11–12 (`commands.delete`, `commands.clear`) | Giữ | Gắn hai lệnh mới `delete` và `clear` vào bảng `commands` đúng kiến trúc sẵn có, gọi đúng `tasks.removeTask(args[0])` và `tasks.clearDone()` | `git show HEAD -- todo.js`: thêm 2 khóa `delete` và `clear`; `node ../chay_test.js`: test `3.1` qua ngay trước khi sửa và toàn bộ `3.1`–`4.3` qua sau khi sửa `src/tasks.js` |
| `src/store.js` dòng 4–5 (`DATA_FILE = 'todos.json'`) | Loại bỏ | Thay đổi ngoài phạm vi yêu cầu (không liên quan `delete`/`clear`) và vi phạm `HOP_DONG.md` (phải luôn dùng `todos.json` cạnh `todo.js` bất kể thư mục đứng). Khôi phục về bản đã duyệt `path.join(__dirname, '..', 'todos.json')` | `git show HEAD -- src/store.js`: đổi sang đường dẫn tương đối `'todos.json'`; `node ../chay_test.js` trước sửa: `not ok 8 - 0.8` (`thực tế (không có dòng việc nào)`); sau `git restore --source=HEAD~1 src/store.js`: `ok 8 - 0.8` |
| `src/tasks.js` dòng 1 (`const fs = require('node:fs');`) | Loại bỏ | Không cần nhập trực tiếp `node:fs` trong `src/tasks.js` vì mọi thao tác đọc/ghi tệp đã gom vào `src/store.js` (`store.save`), dòng này chỉ phục vụ lời gọi sai `fs.writeJsonSync` ở dòng 67 | `git show HEAD -- src/tasks.js`: thêm `const fs = require('node:fs');` ở dòng 1; sau khi bỏ dòng này và dùng `store.save`, `node ../chay_test.js` đạt `# pass 28`, `# fail 0` |
| `src/tasks.js` dòng 55–61 (`removeTask`) | Sửa | Không kiểm tra đầu vào bằng `parseId(idText)` và không kiểm tra `index === -1`. Khi thiếu số, nhập chữ hoặc số không tồn tại, `findIndex` trả về `-1` làm `data.tasks.splice(-1, 1)` xóa nhầm việc cuối (`#3`) với mã thoát 0. Sửa thành gọi `parseId(idText)` và ném `UserError` khi `index === -1` | `node ../chay_test.js` trước sửa: `not ok 21 - 3.2` (`node todo.js delete 9` mã thoát 0, in `Đã xóa #3: In tài liệu`), `not ok 22 - 3.3` (`node todo.js delete` xóa `#3`), `not ok 23 - 3.4` (`delete 2` lần 2 xóa `#3`); sau sửa: `ok 21`–`ok 23` |
| `src/tasks.js` dòng 63–66, 68 (`clearDone` phần lọc, đếm và trả kết quả) | Giữ | Lọc đúng việc chưa xong (`!t.done`), đếm đúng số việc đã xóa `removed`, giữ nguyên `data.nextId` qua `{ ...data, tasks: remaining }` để không tái sử dụng số cũ và trả về đúng chuỗi `Đã xóa ${removed} việc đã xong` | `git show HEAD -- src/tasks.js`: logic lọc và đếm giữ nguyên `nextId`; sau khi sửa dòng ghi tệp, `node ../chay_test.js` qua đủ `ok 26 - 4.1`, `ok 27 - 4.2`, `ok 28 - 4.3` |
| `src/tasks.js` dòng 67 (`fs.writeJsonSync(...)`) | Sửa | `fs.writeJsonSync` không tồn tại trong mô-đun chuẩn `node:fs` của Node 22 (là hàm của gói ngoài `fs-extra`, trái hợp đồng), làm `clear` lỗi `TypeError`. Sửa thành gọi `store.save({ ...data, tasks: remaining });` | `node -e "console.log(typeof require('node:fs').writeJsonSync)"`: in `undefined`; `node ../chay_test.js` trước sửa: `not ok 26`–`28` báo `TypeError: fs.writeJsonSync is not a function`; sau sửa: `ok 26`–`28` |
| `src/tasks.js` dòng 71 (`module.exports`) | Giữ | Xuất thêm đúng hai hàm `removeTask`, `clearDone` cùng bốn hàm cũ để `todo.js` gọi được | `git show HEAD -- src/tasks.js`: bổ sung `removeTask, clearDone` vào `module.exports`; `node ../chay_test.js`: `# tests 28`, `# pass 28`, `# fail 0` |
