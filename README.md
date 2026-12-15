# Data Structures Learning Hub (繁體中文 + Tiếng Việt)

Web tĩnh giúp người mới học cấu trúc dữ liệu qua sơ đồ, hoạt ảnh và câu trắc nghiệm. Toàn bộ giao diện song ngữ **繁體中文 + Tiếng Việt** (có nút chuyển: `中文 + Việt`, `中文`, `Việt`).

Nội dung lấy từ file `tools/source/CauTrucDuLieu_TracNghiem_KhaiNiem.docx`: 127 câu trắc nghiệm và 24 chủ đề lý thuyết (giáo trình "Cấu trúc dữ liệu – dùng ngôn ngữ C").

## Chạy thử trên máy

Cần Python để chạy server cục bộ (module ES không chạy khi mở file trực tiếp):

```
python -m http.server 8000
```

Mở `http://localhost:8000`.

## Triển khai

GitHub Pages, nhánh `main`, thư mục gốc. Không có bước build. Mọi đường dẫn đều tương đối.

## Công cụ dữ liệu (chỉ chạy offline, web không cần)

| Lệnh | Việc làm |
|---|---|
| `python tools/extract-docx.py` | Đọc file docx → `tools/generated/` (raw.txt, questions.json, topics.json) và kiểm tra số câu |
| `python tools/build-data.py` | Sinh `assets/data/lessons.js` từ `tools/topic-map.json` |
| `node tools/check-data.mjs` | Kiểm tra dữ liệu song ngữ, đáp án, danh sách bài |
| `node tools/check-links.mjs` | Kiểm tra link, đường dẫn tuyệt đối, style/onclick, URL ngoài |

## Về đáp án

File Word gốc **không có đáp án**. Đáp án và lời giải do AI tạo; các câu tính toán được kiểm tra bằng mô phỏng. Chi tiết quy tắc nằm trong `AGENTS.md`, các lỗi của đề nằm trong `tools/data-issues.md`.

## Tiến độ

Xem bảng "Implementation status" trong `AGENTS.md`.
