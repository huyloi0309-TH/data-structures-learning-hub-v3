# Kế hoạch minh họa tương tác Chương 3 — Đệ quy (`visual-plan.md`)

> Trạng thái: **Chờ duyệt (Bước 3 của M1)**. Chưa viết code minh họa ở Bước 4 cho đến khi bạn xác nhận kế hoạch này.

## 1. Kiến trúc tách biệt Logic – Engine điều khiển – Hiển thị (tuân thủ mục 8 AGENTS.md)

```mermaid
flowchart LR
  S["assets/js/structures/\nrecursion.js · hanoi.js\n(Thuần logic, không DOM)"] --> E["assets/js/visuals/engine.js\n(Step Engine dùng chung)"]
  E --> V["assets/js/visuals/\ncall-stack-view.js · fib-tree-view.js\ngcd-view.js · hanoi-view.js"]
  R["assets/js/lesson/renderer.js\n& sims.js"] --> E
```

1. **Tầng Logic thuần (`assets/js/structures/`):**
   - `recursion.js`: chạy thuật toán thật và ghi lại mảng các bước快照 (`steps[]`), gồm trạng thái ngăn xếp lời gọi, dòng code đang chạy, giá trị trả về, và chú thích song ngữ `{ zh, vi }`. Phục vụ `fact(n)`, `sum(n)`, `fib(n)` (cây + ngăn xếp), và `gcd(a, b)` (theo đúng chuẩn `c = a % b; if (c == 0) return b;` của sách).
   - `hanoi.js`: chạy thuật toán `towers(n, 'A', 'B', 'C')`, sinh danh sách trạng thái 3 cọc `pegs: { A, B, C }`, đĩa đang nhấc, chuỗi số hiệu đĩa đã chuyển (`1, 2, 1, ...`) và ngăn xếp lời gọi tương ứng.
   - **Cam kết khớp thuật toán thật:** Kết quả cuối cùng của mảng `steps` được kiểm tra đơn vị bằng Node khớp 100% với hàm toán học (`n!`, `n(n+1)/2`, `Fib(n)`, `GCD(a,b)`, `2ⁿ - 1`).

2. **Bộ điều khiển bước dùng chung (`assets/js/visuals/engine.js`):**
   - Nhận `steps[]` + hàm `renderStep(step, index, total)` từ từng view.
   - Thanh điều khiển thống nhất cho mọi bài:
     - Nút **Reset (`⏮`)**, **Back (`◀`)**, **Auto / Pause (`▶ / ⏸`)**, **Next (`▶|`)**, bộ chọn tốc độ (`0.75x`, `1x`, `1.5x`) và thanh tiến trình bước (`Bước k / N`).
     - Hỗ trợ phím tắt bàn phím **`←` (Back)**, **`→` (Next)**, **`Space` (Auto/Pause)** khi vùng mô phỏng đang được focus, tôn trọng `prefers-reduced-motion`.
     - Hộp chú thích song ngữ `{ zh, vi }` cập nhật trực tiếp theo ngôn ngữ người học đang chọn (`中文 + Việt` / `中文` / `Việt`).

3. **Bảng màu trạng thái nhất quán (lấy từ biến CSS trong `base.css`, không hard-code mã màu):**
   - `--color-active` (xanh lá `#15803d`): khung hàm đang ở đỉnh ngăn xếp (Top of Stack) / đĩa vừa đặt xong / kết quả chốt.
   - `--color-highlight` (vàng hổ phách `#f59e0b`): lời gọi đang xét / đĩa đang di chuyển / nút Fibonacci bị tính lặp lại.
   - `--color-done` (tím `#7c3aed`): khung hàm đã hoàn tất và trả kết quả.
   - `--color-error` (đỏ `#b91c1c`): cảnh báo đầu vào ngoài giới hạn an toàn (ví dụ `n <= 0` hoặc vượt giới hạn hiển thị).

---

## 2. Chi tiết minh họa & ô nhập dữ liệu của từng bài (6 chủ đề)

| # | Slug bài học | Tên chủ đề | Loại Visual (`sim.type`) | Dữ liệu người dùng nhập & Thao tác | Nội dung hiển thị trực quan từng bước |
|---|---|---|---|---|---|
| 1 | `recursion` | 遞迴 / Đệ quy | `call-stack` (`mode: countdown-fact`) | Nhập `n` (`1..7`, mặc định `4`), nút **Chạy mô phỏng** + nút thử nhanh `n=1`, `n=4`, `n=6` | Cột **Call Stack** dựng thẳng đứng (đáy ở dưới, đỉnh `TOP` ở trên). Pha đi xuống: đẩy từng khung `fact(4) → fact(3) → fact(2) → fact(1)` với biểu thức chờ `4 × ?`. Chạm `n == 1` đổi màu xanh lá, rồi pha quay lên彈 (pop) từng khung và điền giá trị thật `1 → 2 → 6 → 24`. |
| 2 | `recursive-function` | 遞迴函數 / Hàm đệ quy & ưu nhược điểm | `call-stack` (`mode: sum`, kèm hộp đối chiếu Vòng lặp) | Nhập `n` (`1..7`, mặc định `4`), nút chuyển nhanh chế độ xem `Sum(n)` đệ quy vs `Sum(n)` vòng lặp | Bên trái vẽ **Ngăn xếp lời gọi `sum(n)`** (`O(n)` khung nhớ: `sum(4)` chờ `4 + sum(3)`…); bên phải hiển thị hộp **Bộ nhớ vòng lặp** chỉ có đúng 2 ô biến cố định `i` và `total` (`O(1)` bộ nhớ) để người học thấy tận mắt bảng so sánh ưu – nhược điểm trang 216. |
| 3 | `factorial` | n 階乘 / n giai thừa (n!) | `call-stack` (`mode: factorial`) | Nhập `n` (`0..8`, mặc định `5`) | Vẽ ngăn xếp lời gọi `fact(n)` đồng thời tô sáng dòng code C đang thực thi (`if (n <= 1)` vs `return n * fact(n-1)`), hiển thị bộ đếm **Tổng số lần gọi hàm** và **Số phép nhân đã thực hiện**, khẳng định mọi phép nhân chỉ xảy ra ở chiều quay về. |
| 4 | `fibonacci` | 費氏數列 / Dãy Fibonacci | `fib-tree` | Nhập `n` (`0..6`, mặc định `5`) | Vẽ **Cây lời gọi nhị phân SVG** của `fib(n)` kết hợp thanh **Stack hiện hành** bên cạnh. Khi duyệt theo chiều sâu (DFS): nút đang tính viền vàng, nút chạm `fib(1)`/`fib(0)` hiện kết quả, và **mọi nút bị tính lặp lại lần thứ 2 trở đi** (như `fib(3)`, `fib(2)`) được gắn nhãn cảnh báo trùng lặp + bảng thống kê số lần mỗi `fib(k)` bị gọi. |
| 5 | `gcd` | 最大公因數 / Ước chung lớn nhất | `gcd-steps` | Nhập hai số nguyên dương `a` và `b` (`1..9999`, mặc định `55` và `32`; có nút mẫu đề thi `18 & 15`, `55 & 32`, `48 & 18`) | Hiển thị từng tầng gọi `GCD(a, b)` kèm thanh chia trực quan `a = b × q + c`, mũi tên nối `b → a mới` và `c → b mới`. Đếm rõ **Lần gọi thứ #1, #2…** theo đúng mã giả trang 225 (`c = a % b; if (c == 0) return b;`) để khớp tuyệt đối đáp án `GCD(18,15) = 2 lần`, `GCD(55,32) = 6 lần`. |
| 6 | `tower-of-hanoi` | 河內塔問題 / Bài toán Tháp Hà Nội | `hanoi` | Chọn số đĩa `n` (`1..5`, mặc định `3`), chọn tốc độ chạy tự động | Vẽ **3 cọc A (Nguồn), B (Trung gian), C (Đích)** với `n` đĩa kích thước và màu phân biệt (ghi số `1..n` trên đĩa). Mỗi bước nhấc 1 đĩa sang cọc mới, cập nhật trực tiếp: ① Bộ đếm `Bước k / (2ⁿ - 1)`, ② Dãy **thứ tự số hiệu đĩa đã chuyển** (`1, 2, 1, 3, 1, 2, 1` — khớp thẳng câu thi 15–19), và ③ Khung lời gọi `towers(k, from, aux, to)` đang kích hoạt bước đó. |

---

## 3. Cấu trúc thống nhất của mỗi trang `lessons/<slug>.html` ở Bước 4

Mỗi trang bài học sẽ được dựng tự động bởi `assets/js/lesson/renderer.js` từ `assets/data/topics/<slug>.js` và `assets/data/quizzes/<slug>-quiz.js`, đảm bảo đủ các mục theo yêu cầu:
1. **Header bài học:** Tên bài song ngữ, huy hiệu chương, trang sách nguồn (`tr.xxx–yyy`), và hộp lưu ý `incompleteNote` (nếu phạm vi trang có trang scan bị thiếu như `recursive-function`, `factorial`).
2. **Định nghĩa (概念定義)** & **Đặc điểm cốt lõi (核心特色)**.
3. **Minh họa tương tác & từng bước (互動圖解與逐步模擬):** ô nhập dữ liệu của người học + khung vẽ + thanh điều khiển `engine.js` (`Back / Next / Auto / Reset`, phím `← / →`, chú thích từng bước song ngữ).
4. **Code mẫu C có chú thích (範例程式碼與解說):** đánh dấu `[1]`, `[2]`... nối với giải thích song ngữ từng dòng quan trọng.
5. **Bảng so sánh / đối chiếu (比較與對照表)** & **Độ phức tạp Thời gian / Không gian (時間與空間複雜度)**.
6. **Ứng dụng thực tế (實際應用):** 2–3 ví dụ cụ thể.
7. **Quiz nhỏ cuối bài (課後隨堂測驗):** tối thiểu 3 câu hỏi của chính chủ đề đó (tích hợp với `shared/quiz.js`), kèm thanh điều hướng **Bài trước / Danh sách bài học / Bài tiếp theo**.
