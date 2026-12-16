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

---

# Báo cáo đáp án Chương 4 — Hàng đợi (佇列)

> Quy trình áp dụng: (1) Giải độc lập lượt 1; (2) Chạy mô phỏng thật bằng `node tools/verify-queue.mjs` cho 7 câu tính toán/truy vết (`que-005`, `que-006`, `que-007`, `que-013`, `que-014`, `que-015`, `que-016` — 7/7 PASS); (3) Giải lại độc lập lượt 2 và đối chiếu; (4) Rà soát lại riêng nhóm 8 câu đáp án **C** vì phân bố lệch về C (xác nhận toàn bộ 8 câu đều là vị trí đáp án cố định trong sách gốc, không có lỗi chấm).

## 1. Thống kê tổng quan (16 câu gốc — `queue`: 12 câu, `array-queue`: 4 câu; 0 câu AI thêm)

### Phân bố đáp án A / B / C / D (16 câu gốc)

| Đáp án | Số câu | Danh sách câu |
|---|---:|---|
| **A** (`0`) | 1 | `que-010` |
| **B** (`1`) | 2 | `que-008`, `que-009` |
| **C** (`2`) | 8 | `que-002`, `que-003`, `que-004`, `que-006`, `que-007`, `que-012`, `que-014`, `que-015` |
| **D** (`3`) | 5 | `que-001`, `que-005`, `que-011`, `que-013`, `que-016` |
| **Tổng** | **16** | *(Tích lũy 2 chương đã xong: **35 / 127 câu gốc** — A: 5, B: 10, C: 11, D: 9)* |

> **Kiểm tra lệch phân bố:** Đáp án **C** chiếm 8/16 câu (50%) do tác giả sách đặt chữ `佇列` ở phương án (C) trong 3 câu lý thuyết đầu (`que-002`, `que-003`, `que-004`) và kết quả chạy code thật của 4 câu mô phỏng (`que-006 = CD`, `que-007 = 2 3 4`, `que-014 = 3`, `que-015 = Rear = N−1`) cũng rơi đúng vào (C). Đã rà soát lại toàn bộ 8 câu — 100% chính xác.

### Phân bố theo mức độ tin cậy (`confidence`)

| Mức độ | Số câu gốc | Danh sách câu | Lý do |
|---|---:|---|---|
| `high` | 13 | `que-003`..`que-015` | Khái niệm FIFO chuẩn hoặc kết quả mô phỏng Node khớp tuyệt đối 2 lượt |
| `medium` | 1 | `que-016` | Điều kiện rỗng tổng quát là `Front = Rear`, nhưng trong 4 phương án chỉ có `Front = Rear = −1` (rỗng ban đầu) đúng |
| `low` (`needsReview: true`) | 2 | `que-001`, `que-002` | Trang scan gốc tr.240 có dấu cảnh báo `⚠ trang mờ` |

## 2. Các câu hai lượt giải từng có lưu ý / không khớp & câu mờ `⚠`

- **Không có câu nào hai lượt giải bị lệch đáp án.** Hai lượt giải khớp 16/16 câu.
- **Lưu ý 1 (`que-016`):** Lượt 1 ghi nhận điều kiện tổng quát của `IsEmpty` trong hàng đợi mảng là `Front == Rear` (cả khi đã từng thêm rồi xóa hết ở giữa mảng), còn `Front = Rear = -1` là trạng thái rỗng khởi tạo. Tuy nhiên 3 phương án còn lại là `top = N-1` (Stack full), `top = -1` (Stack empty), `Rear = N-1` (Queue full) nên **(D) là phương án đúng duy nhất**. Đặt `confidence: "medium"` và giải thích rõ cả hai điều kiện trong `explanation`.
- **Lưu ý 2 (2 câu mờ `⚠`: `que-001`, `que-002`):** Cả hai câu đều ở trang 240 có dấu `⚠ trang mờ`. Đề và 4 phương án chữ Hán trong file `.docx` đều đã đọc đủ nghĩa (AI không cần suy đoán/khôi phục chữ Hán bị mất). Đặt `confidence: "low"`, `needsReview: true` và ghi rõ đoạn chữ gốc vs phần AI dịch trong `explanation`.
- **Lưu ý 3 (`que-013`):** Phương án `(A) E` là phương án nhiễu của đề gốc dù không có `Add(E)`; mô phỏng khẳng định `Delete` cuối trả ra **`B` (D)**.

## 3. Bản dịch tiếng Việt phương án bổ sung (`viSource: "ai"`)

- **`que-001`:** Giữ nguyên chữ Hán gốc `(A) 堆疊 (B) 陣列 (C) 鏈狀 (D) 佇列`, thêm bản dịch tiếng Việt có gắn `viSource: "ai"` (`Ngăn xếp`, `Mảng`, `Danh sách liên kết (dạng chuỗi móc xích)`, `Hàng đợi`).
- 6 câu thuần ký hiệu/số (`que-006`, `que-007`, `que-013`, `que-014`, `que-015`, `que-016`) giữ nguyên ký hiệu chung cho cả `zh` và `vi`.

---

# Báo cáo gộp 4 chương còn lại (Danh sách, Cây, Sắp xếp, Tìm kiếm) & Tổng kết 127 câu gốc

## 1. Bảng phân bố đáp án & `confidence` toàn bộ 127 câu gốc (`source: "book"`)

| Chương | Số câu gốc | A | B | C | D | `high` | `medium` | `low` (`needsReview`) | Mô phỏng kiểm chứng |
|---|---:|---:|---:|---:|---:|---:|---:|---|---|
| Ch.3 Đệ quy (`rec`) | 19 | 4 | 8 | 3 | 4 | 15 | 3 | 1 (`rec-009`) | `verify-answers.mjs` (13/13 PASS) |
| Ch.4 Hàng đợi (`que`) | 16 | 1 | 2 | 8 | 5 | 13 | 1 | 2 (`que-001`, `que-002`) | `verify-queue.mjs` (7/7 PASS) |
| Ch.5 Danh sách (`lst`) | 13 | 3 | 2 | 3 | 5 | 10 | 3 (`lst-001*`, `lst-009`, `lst-013`) | 0 | — (toàn bộ là câu lý thuyết) |
| Ch.6 Cây (`tre`) | 21 | 5 | 6 | 5 | 5 | 20 | 0 | 1 (`tre-015`) | `verify-tree.mjs` (7/7 PASS) |
| Ch.8 Sắp xếp (`srt`) | 22 | 3 | 5 | 5 | 9 | 22 | 0 | 0 | `verify-sorting.mjs` (7/7 PASS) |
| Ch.9 Tìm kiếm (`sch`) | 36 | 11 | 7 | 7 | 11 | 36 | 0 | 0 | `verify-searching.mjs` (14/14 PASS) |
| **Tổng 127 câu gốc** | **127** | **27** | **30** | **31** | **39** | **116** | **7** | **4 câu `low`** | **48/48 câu tính toán PASS** |

*(Tách riêng: 2 câu bổ sung `source: "ai"` là `rec-ai-001` và `rec-ai-002` không tính vào bảng 127 câu gốc.)*

## 2. Danh sách 4 câu `confidence: "low"` (`needsReview: true`) & câu `medium` cần xem lại
- **4 câu `low` (`needsReview: true`):**
  1. `rec-009` — Đề gốc in nhầm tên hàm `f` và `fact` → giả định cùng 1 hàm `f(n)=2*f(n-1)+8, f(0)=1 ⇒ f(4)=136` (**D**).
  2. `que-001` — Trang 240 mờ `⚠` (chữ Hán gốc giữ nguyên, AI dịch thêm 4 phương án `viSource:"ai"`) → **D** (`佇列`).
  3. `que-002` — Trang 240 mờ `⚠` (chữ gốc đọc rõ) → **C** (`佇列`).
  4. `tre-015` — Lỗi đề gốc trộn quy ước chiều cao cây (cả 4 phương án A–D đều đúng nếu gốc ở mức 1) → tạm chọn **C** theo giả định gốc ở mức 0 (hoặc C thu hẹp về cây nhị phân trong câu hỏi cây tổng quát).
- **1 câu `medium` có `needsReview: true`:**
  - `lst-001` — Giữ đáp án **A** (Danh sách), hạ từ `high` xuống `medium` + `needsReview: true` do có cách hiểu khác là (B) Hàng đợi (đã giải thích lý do loại FIFO trong lời giải).
- **Đã nâng lên `high` & bỏ `needsReview` (đã đối chiếu bản scan trang 522):** `sch-034` (**A**), `sch-036` (**C**).

## 3. Các câu hai lượt giải từng có lưu ý / lệch góc nhìn & quyết định cuối (4 chương mới)
- **`lst-009` (`medium`):** Lượt 1 cân nhắc mảng tĩnh cấp thừa gây lãng phí, nhưng đối chiếu câu 10B và 11A cùng tr.273 thì sách khẳng định cấu trúc động tốn thêm bộ nhớ cho con trỏ và A, C, D đều đúng ⇒ chốt **B**.
- **`lst-013` (`medium`):** Thực tế Best Fit có thể tạo mảnh vụn nhỏ, nhưng theo chuẩn câu hỏi giáo trình Đài Loan thì **B (`最適法` Best Fit)** là đáp án sử dụng bộ nhớ hiệu quả nhất.
- **`tre-015` (`low`, `needsReview: true`):** Lượt 1 thấy cả 4 câu A–D đúng theo quy ước gốc = mức 1; lượt 2 phát hiện chỉ có **(C)** sai nếu quy ước gốc = mức 0 (`2^(h+1)-1`) ⇒ chốt **C** kèm cảnh báo `low`.
- **`sch-027` (`high`):** `1024` phần tử theo công thức `⌊log₂N⌋ + 1 = 11` khớp trực tiếp ví dụ trang 516 của sách ⇒ chốt **D (`11`)**.
- **Rà soát phân bố Ch.8 Sắp xếp (D = 9/22):** Đã kiểm tra lại 9 câu D (`srt-002, 003, 005, 006, 007, 009, 011, 018, 019`): toàn bộ đều khớp tuyệt đối định nghĩa/Bảng 8-1 và công thức `n - 1` (`10-1=9`, `30-1=29`).

## 4. Dịch tiếng Việt bổ sung (`viSource: "ai"`) cho 4 chương mới
Đã gắn `viSource: "ai"` (không sửa chữ Hán gốc) cho toàn bộ 14 câu còn thiếu bản dịch tiếng Việt có chữ Hán: `lst-008`, `lst-013`, `srt-002` (A–C), `srt-004`, `srt-009`, `srt-010`, `srt-018`, `sch-003`, `sch-012`, `sch-016`, `sch-025`, `sch-026`, `sch-028`, `sch-031`.


