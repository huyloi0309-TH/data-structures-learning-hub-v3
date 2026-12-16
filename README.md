# Data Structures Learning Hub (繁體中文 + Tiếng Việt)

Trang web tĩnh (HTML/CSS/JS thuần, không framework, không bước build) giúp người mới học **Cấu trúc dữ liệu và Giải thuật** thông qua bài giảng trực quan, minh họa tương tác từng bước và ngân hàng **127 câu trắc nghiệm gốc** từ giáo trình *"Cấu trúc dữ liệu – dùng ngôn ngữ C"*.

Toàn bộ giao diện song ngữ **繁體中文 + Tiếng Việt** (chuyển đổi tức thì giữa `中文 + Việt`, `中文`, `Việt` và lưu lựa chọn trong `localStorage`), hỗ trợ **2 giao diện Sáng / Tối** (`tokens.css` + `theme-init.js`, tự nhận `prefers-color-scheme`) và bản in sạch (`print.css`).

## Tính năng chính

- **6 chương · 24 bài học (`lessons/*.html`):** Đệ quy (6), Hàng đợi (2), Danh sách (4), Cây (3), Sắp xếp (5), Tìm kiếm (4). Mỗi bài gồm: Định nghĩa, Đặc điểm, Minh họa tương tác từng bước (`Back / Next / Auto / Reset`, phím `← / → / Space`), Code C có chú thích từng dòng, Bảng so sánh, Độ phức tạp, Ứng dụng thực tế và Quiz nhỏ cuối bài.
- **Luyện tập & Thi thử (`quiz/index.html`):** Đủ 127 câu gốc có đáp án và lời giải song ngữ (kèm 2 câu bổ sung tách riêng), lọc theo chương / chủ đề / câu sai / câu đánh dấu, 2 chế độ Luyện tập & Thi thử đếm ngược, trộn câu và trộn A–D giữ đúng đáp án, phím tắt `1–4 / A–D / ← / → / Enter`, lưu tiến độ `localStorage`.
- **Chuyên khu Code Lab (`code-lab/index.html`):** 18 chủ đề code C đầy đủ với **90 bài tập điền 1–3 dòng thiếu** (3 chế độ: Học code từng dòng, Điền dòng thiếu + tự chấm biến thể tương đương, Viết tay trên giấy) và trang Thi thử Code Lab (`code-lab/exam.html`).
- **Mạng máy tính (`networks/index.html`):** khu ôn tập độc lập gồm **13 chương · 105 khái niệm · 293 câu trắc nghiệm** (đáp án & phân tích 4 phương án lấy trực tiếp từ file nguồn), kèm trang Ôn nhanh (`networks/review.html`) và Thuật ngữ (`networks/glossary.html`).
- **Thực hành tự do (`playground/index.html`):** Gom toàn bộ 24 mô phỏng trực quan vào một chỗ.
- **Thuật ngữ (`glossary/index.html`):** Tra cứu tức thì thuật ngữ Trung – Việt – Anh.

## Chạy thử trên máy

Do sử dụng ES Modules, cần mở qua máy chủ cục bộ (không mở trực tiếp bằng `file://`):

```bash
python -m http.server 8000
```

Sau đó mở trình duyệt tại `http://localhost:8000`.

## Cấu trúc thư mục

```text
data-structures-learning-hub-v3/
├── index.html                  # Trang chủ + lộ trình & tiến độ thật
├── modules/index.html          # Danh sách 6 chương, 24 bài học
├── lessons/<slug>.html         # 24 trang bài học (sinh từ _template.html)
├── quiz/index.html             # Hệ thống Luyện tập & Thi thử 127 câu
├── code-lab/                   # Code Lab: index.html, topic.html, exam.html
├── networks/                   # Mạng máy tính: index.html, chapter.html, quiz.html, review.html, glossary.html
├── playground/index.html       # Khu thực hành tự do tất cả mô phỏng
├── glossary/index.html         # Bảng thuật ngữ Trung – Việt – Anh
├── assets/
│   ├── css/                    # tokens.css, base.css, layout.css, components.css, print.css, quiz.css, lesson.css, code-lab.css, networks.css
│   ├── data/                   # i18n.js, lessons.js, glossary.js, topics/*.js, quizzes/*.js, code/*.js, networks/*.js
│   ├── img/                    # icons.svg (SVG sprite)
│   └── js/                     # structures/ (thuần logic), visuals/, lesson/, pages/, shared/ (theme.js, c-highlight.js, ...)
├── docs/                       # design-system.md, ui-audit.md, ui-review/ (before & after)
└── tools/                      # Công cụ ngoại tuyến (extract, build, verify, test)
```

## Cách thêm câu hỏi hoặc bài học mới

1. **Thêm / sửa câu hỏi:** chỉnh sửa `tools/answers.json` (và `tools/topic-map.json`), sau đó chạy `python tools/build-data.py` để tự động tái tạo `assets/data/quizzes/*.js` và `assets/data/quizzes/index.js`.
2. **Thêm bài học mới:** khai báo trong `tools/topic-map.json`, tạo file dữ liệu lý thuyết ở `assets/data/topics/<slug>.js`, đăng ký mô phỏng trong `assets/js/lesson/sims.js` (nếu là kiểu mới), rồi chạy `python tools/build-data.py`.
3. **Thêm chủ đề / bài tập Code Lab mới:** tạo file `assets/data/code/<slug>.js` (gồm `lines` với chú thích song ngữ và ít nhất 5 `exercises` đủ `level` 1–3, ghi rõ `source: "book"` hoặc `"ai"`), đăng ký vào `assets/data/code/index.js` và thêm hàm kiểm thử vào `tools/verify-code.mjs`.
4. **Thêm / cập nhật chương Mạng máy tính:** đặt file `.docx` nguồn vào `sources/` (đã gitignore), chạy `python tools/extract-network-docx.py` rồi `python tools/build-network-data.py` để tái tạo `assets/data/networks/index.js` và `chXX.js`.
5. **Kiểm tra trước khi commit:**
   ```bash
   node tools/verify-code.mjs
   node tools/test-codelab.mjs
   node tools/check-data.mjs
   node tools/check-links.mjs
   node tools/test-quiz.mjs
   ```

## Triển khai GitHub Pages

Nhánh `main`, thư mục gốc (`/`). Mọi đường dẫn đều là đường dẫn tương đối.
