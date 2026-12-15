# Báo cáo đáp án Chương 3 — Đệ quy (遞迴)

> Quy trình áp dụng: (1) Giải độc lập lượt 1 từ đề gốc; (2) Chạy code mô phỏng Node.js (`tools/verify-answers.mjs`) cho tất cả câu có công thức/trình tự/mã nguồn; (3) Giải lại độc lập lượt 2 (kiểm tra các biến thể cài đặt ngoài giáo trình) và đối chiếu để chốt đáp án cuối cùng.

## 1. Thống kê tổng quan (19 câu gốc từ giáo trình)

### Phân bố đáp án A / B / C / D (19 câu gốc)

| Đáp án | Số câu | Danh sách câu |
|---|---|---|
| **A** (`0`) | 4 | `rec-011`, `rec-012`, `rec-015`, `rec-018` |
| **B** (`1`) | 8 | `rec-001`, `rec-004`, `rec-007`, `rec-010`, `rec-013`, `rec-014`, `rec-017`, `rec-019` |
| **C** (`2`) | 3 | `rec-002`, `rec-005`, `rec-008` |
| **D** (`3`) | 4 | `rec-003`, `rec-006`, `rec-009`, `rec-016` |
| **Tổng** | **19** | *(Kèm thêm 2 câu AI bổ sung `rec-ai-001`, `rec-ai-002` đều đáp án **B** để `factorial` và `gcd` đủ tối thiểu 3 câu/bài theo mục 6 AGENTS.md)* |

### Phân bố theo mức độ tin cậy (`confidence`)

| Mức độ | Số câu gốc | Danh sách câu | Lý do |
|---|---|---|---|
| `high` | 15 | `rec-001`..`008`, `rec-010`, `rec-011`, `rec-015`..`019` | Lý thuyết chuẩn hoặc công thức toán học duy nhất, hai lượt giải khớp tuyệt đối |
| `medium` | 3 | `rec-012`, `rec-013`, `rec-014` | Phụ thuộc quy ước cài đặt cụ thể của giáo trình (chi tiết ở mục 2) |
| `low` (`needsReview: true`) | 1 | `rec-009` | Đề gốc in nhầm tên hàm giữa `f` và `fact` |

## 2. Các câu hai lượt giải từng có nghi vấn / không khớp và quyết định cuối cùng

Khi giải độc lập lượt 1 (theo kiến thức chuẩn tổng quát) và lượt 2 (đối chiếu sát mã giả trang 210–233 của giáo trình), có **4 câu** xuất hiện khác biệt hoặc đa cách hiểu:

1. **`rec-009` (`int f(int n) { if (n==0) return 1; else return 2*fact(n-1)+8; }`, hỏi `fact(4)`)**
   - **Vấn đề giữa 2 lượt:**
     - *Cách đọc 1 (biên dịch C nghiêm ngặt):* Hàm khai báo tên `f` nhưng thân hàm gọi `fact(n-1)` và câu hỏi gọi `fact(4)`. Nếu hiểu `fact` là hàm giai thừa chuẩn $n!$ thì `f(4) = 2 * 3! + 8 = 20` (không có trong A=10, B=28, C=64, D=136). Nếu hiểu `fact` là hàm ở câu 8 (`3^n`) thì `2 * 27 + 8 = 62` (cũng không có trong A–D).
     - *Cách đọc 2 (lỗi chế bản sách in nhầm tên cùng một hàm đệ quy):* Thống nhất tên hàm là `f(n)` với `f(0) = 1`, `f(n) = 2*f(n-1) + 8`. Chạy code cho ra: `f(1) = 10` (A), `f(2) = 28` (B), `f(3) = 64` (C), `f(4) = 136` (D) — khớp trọn vẹn cả 4 phương án nhiễu lẫn đáp án đúng!
   - **Quyết định cuối:** Chọn **D (`136`)**, ghi rõ giả định đính chính tên hàm trong `explanation` (cả tiếng Trung và tiếng Việt), đặt `confidence: "low"` và `needsReview: true`.

2. **`rec-013` (Số lần gọi `GCD()` khi tìm UCLN của 18 và 15) & `rec-014` (UCLN của 55 và 32)**
   - **Khác biệt giữa 2 lượt:**
     - *Cách cài đặt A (phổ biến trong C hiện đại — dừng khi `b == 0`):* `GCD(a, b) { if (b == 0) return a; return GCD(b, a % b); }`. Chạy Node cho `GCD(18, 15)` ra **3 lần gọi** (`(18,15) → (15,3) → (3,0)`), và `GCD(55, 32)` ra **7 lần gọi**.
     - *Cách cài đặt B (mã giả Phần B trang 225 của chính giáo trình — kiểm tra dư `c == 0` trước khi gọi đệ quy):*
       `c = a % b; if (c == 0) return b; else return GCD(b, c);`
       Chạy Node cho `GCD(18, 15)` ra **2 lần gọi** (`(18,15)` dư 3 → `(15,3)` dư 0 dừng ngay), và `GCD(55, 32)` ra **6 lần gọi** (`(55,32) → (32,23) → (23,9) → (9,5) → (5,4) → (4,1)` dư 0 dừng).
   - **Quyết định cuối:** Vì đề thi trích trực tiếp từ trang 227 ngay sau mã giả trang 225 của sách, phải chấm theo thuật toán của sách: **`rec-013` chọn B (2 lần)** và **`rec-014` chọn B (6 lần)**. Đặt `confidence: "medium"` và giải thích rõ cả hai cách viết điều kiện dừng trong `explanation` để người học không bối rối.

3. **`rec-012` ("Khi tính dãy Fibonacci 0, 1, 1, 2, 3, 5, 8, 13, 21, … thường dùng cấu trúc dữ liệu nào?")**
   - **Khác biệt giữa 2 lượt:**
     - *Góc nhìn quy hoạch động / khử đệ quy:* Lưu bảng giá trị `F[0..n]` thường dùng **Mảng (D)**.
     - *Góc nhìn Chương 3 (Đệ quy) của giáo trình (tr.224):* Toàn bộ mục 3-6.2 cài đặt `Fib(n)` bằng hàm đệ quy `Fib(n-1) + Fib(n-2)`, trong đó hệ thống dùng **Ngăn xếp (A - Stack)** để lưu các khung lời gọi đệ quy chờ cộng kết quả.
   - **Quyết định cuối:** Chọn **A (堆疊 / Ngăn xếp)** đúng ngữ cảnh chương Đệ quy của sách, đặt `confidence: "medium"` và ghi chú thêm trường hợp dùng mảng khi khử đệ quy trong lời giải.

## 3. Các phương án thiếu bản dịch tiếng Việt đã bổ sung

Giữ nguyên 100% văn bản chữ Hán gốc (`zh`), bổ sung đầy đủ trường `vi` cho 11 câu thiếu `viOptions` trong file nguồn:
- `rec-003` (tên ngôn ngữ `C`, `C++`, `PASCAL`, `BASIC`)
- `rec-007` (`Tính n giai thừa`, `Dãy Fibonacci`, `Bài toán Tháp Hà Nội`, `Tất cả đều đúng`)
- `rec-008` (`72`, `24`, `81`, `Không trả về giá trị` cho `沒有值傳回`)
- `rec-009`, `rec-010`, `rec-011`, `rec-016`, `rec-017`, `rec-018`, `rec-019` (số và biểu thức toán học)
- `rec-015` (bổ sung A, B, C bên cạnh D có sẵn)
