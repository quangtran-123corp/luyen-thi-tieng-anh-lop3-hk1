# Luyện thi tiếng Anh lớp 3 - Học kỳ 1

App luyện thi chạy trong trình duyệt, không cần mạng. Đây là một file duy nhất: `luyen-thi-tieng-anh-lop3-hk1.html`.

- 10 bộ đề, mỗi bộ 20 câu: Nghe 6, Từ vựng và ngữ pháp 8, Đọc hiểu 6.
- Nội dung bám đề cương: Unit 1 Professor Inkspot's Telescope, Unit 2 Chinese Dragons, Ngữ pháp (từ loại, thì quá khứ, and / but, dấu câu).
- Các chế độ: Làm theo bộ (Luyện tập, Thi thử), Luyện theo Unit, Đề ngẫu nhiên, Ôn câu sai, Góc phụ huynh.

## Cấu trúc

| Đường dẫn | Nội dung |
|---|---|
| `luyen-thi-tieng-anh-lop3-hk1.html` | App hoàn chỉnh |
| `src/data.js` | Ngân hàng câu hỏi |
| `src/app.html` | Giao diện và logic app |
| `src/check.js` | Script kiểm tra đề |
| `src/build.js` | Kiểm tra rồi ghép thành file app |
| `*.pdf` | Đề cương gốc |

## Sửa câu hỏi

Sửa câu trong `src/data.js`, rồi chạy:

```
node src/build.js
```
