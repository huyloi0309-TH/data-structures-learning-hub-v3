# Lỗi và nghi vấn trong file nguồn

Phát hiện khi đọc `CauTrucDuLieu_TracNghiem_KhaiNiem.docx`. Cách xử lý được ghi lại ở đây và trong lời giải của từng câu.

## 1. Cả file

- **Không có đáp án.** Đáp án do AI tạo (xem `AGENTS.md`, mục "Answers and explanations").
- **Thiếu trang scan:** tr.214–215, 234–237, 276–283. Một số bài chỉ có một phần nội dung.

## 2. Câu hỏi bị mờ (đánh dấu ⚠ trong file) & câu cần xem lại

- **4 câu `confidence: "low"` (`needsReview: true`):**
  - `rec-009` (lỗi in tên hàm `f` vs `fact`)
  - `que-001` và `que-002` (Chương 4, trang 240 mờ `⚠`)
  - `tre-015` (Chương 6, trộn quy ước chiều cao gốc 0/1)
- **1 câu `confidence: "medium"` (`needsReview: true`):**
  - `lst-001` (Chương 5, tr.265 — có cách hiểu khác là Hàng đợi nhưng giữ đáp án A Danh sách vì khách xuống tàu không theo thứ tự FIFO)
- **Đã đối chiếu bản scan trang 522, nâng lên `high` và bỏ `needsReview`:**
  - `sch-034` (A — `O(n)`) và `sch-036` (C — `3` lần so sánh)

## 3. Lỗi trong đề

| Câu | Vấn đề | Cách đọc đã chọn |
|---|---|---|
| `rec-009` | Đề ghi `fact(4)` nhưng hàm tên `f`, và thân hàm gọi `fact(n-1)` (hàm chưa khai báo) | Đọc như hàm đệ quy tự gọi chính nó: `f(n) = 2*f(n-1)+8`, `f(0)=1`, tính `f(4)` |
| `rec-015` | Dòng "(D) Không đáp án nào đúng" nằm tách riêng ở phần dịch | Gộp vào phương án D |
| `lst-003` | Ghi chú nguồn "[tr.265 & 268 (lặp lại)]" nằm lẫn trong số trang | Lấy trang 265 |
| `que-013` | Phương án (A) là "E" nhưng hàng đợi chỉ có A–D | Giữ nguyên đề, xử lý khi viết lời giải |

## 4. Câu thiếu bản dịch tiếng Việt của các phương án

Bản dịch bị bỏ vì phương án giống câu trước hoặc là số. Các câu sau có phương án chữ Hán nhưng chưa có tiếng Việt, AI sẽ tự dịch khi làm module tương ứng:

`rec-007`, `rec-008` (D), `que-001`, `lst-008`, `lst-013`, `srt-002`, `srt-004`, `srt-009`, `srt-010`, `srt-018`, `sch-003`, `sch-012`, `sch-016`, `sch-025`, `sch-026`, `sch-028`, `sch-031`
