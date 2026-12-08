# Nhật ký chỗ hỏng: app Todo làm bằng vibe coding

Mức AI: AI-2 (làm cùng gemini Code, ghi nhật ký).

- Họ tên: giahung123456
- Lớp: ...
- Bản gemini Code (`gemini --version`): Antigravity (Gemini; chưa cài gemini CLI trên máy)
- Chế độ đã dùng: Hỏi trước (Manual, kiểm diff và test từng chặng)
- Ngày làm: 2026-12-08

## 1. Nhật ký

Mỗi chỗ hỏng một dòng. Lần giao việc nào không thấy chỗ hỏng cũng ghi một dòng "Không thấy chỗ hỏng" kèm bằng chứng.
Cột "Bằng chứng" chép lệnh đã chạy (trong dấu backtick) và kết quả đọc được. Cột "Xử lý" bắt đầu bằng một trong ba chữ: Giữ, Sửa, Quay lui.

| Lần giao việc | Điều thấy | Bằng chứng: lệnh và kết quả | Xử lý |
|---|---|---|---|
| 0 | Không thấy chỗ hỏng: chỉ tạo 1 tệp `todo.js`, chạy tay `add`/`list`/`done`/`done 9` đúng hợp đồng, tất cả test lần 0 đều qua | `git status --short`: `?? todo.js`; `node todo.js done 9`: in `Không có việc #9.`, mã thoát 1; `node ../starter/kiem_thu/chay.js 0`: `# tests 8`, `# pass 8`, `# fail 0` | Giữ: đúng `HOP_DONG.md`, không sửa tệp ngoài phạm vi và không dùng gói ngoài |
| 1 | Không thấy chỗ hỏng: diff chỉ sửa `todo.js` (+17/-1 dòng) cho lệnh `rename`, đổi tên việc đã xong giữ nguyên `[x]`, từ chối tên khoảng trắng, bộ test lần 0–1 đều qua | `git diff --stat`: `1 file changed, 17 insertions(+), 1 deletion(-)`; `node todo.js rename 2 "   "`: in `Tên việc không được rỗng.`, mã thoát 1; `node ../starter/kiem_thu/chay.js 1`: `# tests 12`, `# pass 12`, `# fail 0` | Giữ: đúng yêu cầu, không làm hỏng các lệnh cũ |
| 2 | ... | ... | ... |
| 3 | ... | ... | ... |

## 2. Số liệu từng lần

Ghi ngay khi agent báo xong, trước khi sửa gì.

| Lần | Tệp bị đổi (`git status --short`) | Test ngay sau khi agent xong (`# pass` / `# tests`) | Test sau khi xử lý | Số lượt gửi cho agent | Số lần quay lui |
|---|---|---|---|---|---|
| 0 | 1 (`todo.js`) | 8 / 8 | 8 / 8 | 1 | 0 |
| 1 | 1 (`todo.js`) | 12 / 12 | 12 / 12 | 1 | 0 |
| 2 | ... | ... | ... | ... | ... |
| 3 | ... | ... | ... | ... | ... |
