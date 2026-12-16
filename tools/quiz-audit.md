# Báo cáo Kiểm toán Dữ liệu Trắc nghiệm (`quiz-audit.md`)

> **Trạng thái Giai đoạn A:** Chỉ kiểm toán và đối chiếu, **chưa chỉnh sửa** bất kỳ dữ liệu trắc nghiệm hay mã nguồn nào. Chờ duyệt trước khi sang Giai đoạn B.

---

## 1. Đối chiếu tổng quan `assets/data/quizzes/*.js` với `raw.txt` / `.docx` gốc

| Chương trong sách | Tiền tố ID | Số câu gốc (`.docx` / `raw.txt`) | Đã sinh trong `assets/data/quizzes/*.js` | Câu gốc đã có `answer` + `explanation` (`zh`+`vi`) | Câu bổ sung `source: "ai"` (tách riêng) | Khoảng trang nguồn |
|---|---|---:|---:|---:|---:|---|
| Chương 3 – Đệ quy (`遞迴`) | `rec-001`..`019` | **19** | **19** (trong 6 file `*-quiz.js`) | **19 / 19** | 2 (`rec-ai-001`, `rec-ai-002`) | `tr.211–233` |
| Chương 4 – Hàng đợi (`佇列`) | `que-001`..`016` | **16** | **0** *(chưa tạo file)* | **0 / 16** | 0 | `tr.240–258` |
| Chương 5 – Danh sách (`串列`) | `lst-001`..`013` | **13** | **0** *(chưa tạo file)* | **0 / 13** | 0 | `tr.265–275` |
| Chương 6 – Cây (`樹狀結構`) | `tre-001`..`021` | **21** | **0** *(chưa tạo file)* | **0 / 21** | 0 | `tr.289–298` |
| Chương 8 – Sắp xếp (`排序`) | `srt-001`..`022` | **22** | **0** *(chưa tạo file)* | **0 / 22** | 0 | `tr.431–453` |
| Chương 9 – Tìm kiếm (`搜尋`) | `sch-001`..`036` | **36** | **0** *(chưa tạo file)* | **0 / 36** | 0 | `tr.503–522` |
| **Tổng cộng** | | **127 câu gốc** | **19 câu gốc** | **19 / 127** (còn thiếu **108 câu**) | **2 câu AI** (không tính vào 127) | |

### Kiểm tra tính toàn vẹn của 127 câu gốc trong `tools/generated/questions.json` (so với `raw.txt` & `.docx`)
- **Đề bài (`question.zh` và `question.vi`):** **127 / 127 câu** có đủ cả câu hỏi chữ Hán gốc và bản dịch tiếng Việt.
- **4 phương án A–D (`zhOptions`):** **127 / 127 câu** có đủ 4 phương án `A, B, C, D` nguyên văn chữ Hán / ký hiệu toán học, không câu nào thiếu phương án.
- **Số trang sách (`page`):** **127 / 127 câu** đều có số trang nguyên (`int`), khớp `[tr.xxx]` trong `.docx` (riêng `lst-003` ghi `[tr.265 & 268 (lặp lại)]` đã trích đúng `page: 265`).
- **Đoạn mã nguồn (`code`):** Chỉ có đúng **2 câu** trong toàn bộ 127 câu có đoạn mã chương trình C/Pseudocode là `rec-008` (`Procedure fact(int n) { if (n==0) return 1; else return 3*fact(n-1); }`) và `rec-009` (`int f(int n) { if (n==0) return 1; else return 2*fact(n-1)+8; }`). Cả hai đều được giữ nguyên văn 100% trong trường `code`. Các câu thao tác chuỗi lệnh ngắn như `que-006`, `que-007`, `que-013` (`Add(A); Delete()...`) nằm trực tiếp trong lời dẫn đề bài đúng như bản in gốc.

---

## 2. Bảng chi tiết các trường còn thiếu theo từng nhóm câu

| Chương / Nhóm câu | Thiếu `topic` (`topicId` trong `topic-map.json`) | Thiếu `answer`, `confidence`, `explanation.zh`, `explanation.vi` | Thiếu bản dịch `vi` cho phương án chứa chữ Hán *(bắt buộc dịch ở GĐ B)* | Phương án là số / ký hiệu / công thức nên `.docx` không lặp lại dòng `vi` *(tự kế thừa hoặc chuẩn hóa)* | Sai `code` / thiếu phương án / sai `topicId` |
|---|---|---|---|---|---|
| **Ch.3 Đệ quy** (`rec-001`..`019`) | **0** (đã gán đủ 19 câu vào 6 bài) | **0** *(Lưu ý rà lại: bổ sung giải thích rõ hơn vì sao từng phương án nhiễu sai cho vài câu ngắn)* | **0** (đã dịch đủ 11 câu ở M1) | **0** | **0** |
| **Ch.4 Hàng đợi** (`que-001`..`016`) | **16 câu** (`que-001`..`016`) | **16 câu** (`que-001`..`016`) | **1 câu:** `que-001` (A–D: `堆疊, 陣列, 鏈狀, 佇列`) | **6 câu:** `que-006, 007, 013, 014, 015, 016` (`BC`, `2 3 4`, `Rear = N−1`...) | **0** |
| **Ch.5 Danh sách** (`lst-001`..`013`) | **13 câu** (`lst-001`..`013`) | **13 câu** (`lst-001`..`013`) | **2 câu:** `lst-008` (A–D trùng câu 3), `lst-013` (A–D: `最不適法, 最適法, 先適法, 以上皆是`) | **0** | **0** |
| **Ch.6 Cây** (`tre-001`..`021`) | **21 câu** (`tre-001`..`021`) | **21 câu** (`tre-001`..`021`) | **0** | **12 câu:** `tre-005, 008..014, 016..018, 020` (số & biểu thức `n×k`, `2^K−1`, `n₀=n₂+1`) | **0** |
| **Ch.8 Sắp xếp** (`srt-001`..`022`) | **22 câu** (`srt-001`..`022`) | **22 câu** (`srt-001`..`022`) | **5 câu:** `srt-002` (thiếu A,B,C; mới có D), `srt-004` (A–D), `srt-009` (A–D), `srt-010` (A–D), `srt-018` (`7 次..9 次` → `7 lần..9 lần`) | **8 câu:** `srt-011..014, 016, 017, 019, 020` (`O(n²)`, dãy số...) | **0** |
| **Ch.9 Tìm kiếm** (`sch-001`..`036`) | **36 câu** (`sch-001`..`036`) | **36 câu** (`sch-001`..`036`) | **7 câu:** `sch-003` (A–D), `sch-012` (A–D), `sch-016` (`1 次..4 次`), `sch-025` (A–D), `sch-026` (`8 次..144 次`), `sch-028` (`3 次..9 次`), `sch-031` (`3 次..6 次`) | **15 câu:** `sch-005..008, 013, 017, 019, 021..023, 027, 030, 032, 034, 036` | **0** |
| **Tổng cộng thiếu** | **108 câu** chưa gán `topicId` | **108 câu** chưa có `answer` / `explanation` / `confidence` | **15 câu** có chữ Hán ở phương án chưa dịch sang tiếng Việt | **41 câu** phương án thuần số/công thức | **0 lỗi cấu trúc** |

### Đề xuất quy hoạch `topicId` cho 108 câu còn lại (theo đúng số trang sách `[tr.xxx]` và nội dung bài học)
- **Hàng đợi (16):** `que-001..012` (`tr.240–248`, khái niệm FIFO/ứng dụng/thao tác cơ bản) → `queue` (12 câu); `que-013..016` (`tr.257–258`, cài đặt mảng `Front`/`Rear` & phối hợp Stack-Queue) → `array-queue` (4 câu).
- **Danh sách (13):** `lst-001` (`tr.265`, khái niệm danh sách tuyến tính) → `list` (1 câu); `lst-002..005, 008` (`tr.265–268`, so sánh trực tiếp Mảng vs Danh sách liên kết) → `array-vs-list` (5 câu); `lst-006, 007` (`tr.268`, đặc tính & ưu/nhược điểm riêng của Linked List) → `linked-list` (2 câu); `lst-009..013` (`tr.273–275`, cấu trúc tĩnh vs động & Worst/Best/First fit) → `dynamic-memory` (5 câu).
- **Cây (21):** `tre-001..006, 015` (`tr.289–290, 297`, gốc/lá/cây con/chiều cao/Hình 6-1/cạnh `n-1`) → `tree` (7 câu); `tre-007..011` (`tr.293`, biểu diễn bằng Linked List & tỉ lệ lãng phí Link) → `tree-representation` (5 câu); `tre-012..014, 016..021` (`tr.297–298`, tính chất cây nhị phân, số nút, Catalan, `n₀ = n₂ + 1`) → `binary-tree` (9 câu).
- **Sắp xếp (22):** `srt-001..010, 015` (phân loại trong/ngoài, ổn định, độ phức tạp tổng quát Bảng 8-1; riêng `srt-005, 009, 010` liên hệ trực tiếp tốc độ trung bình & xấu nhất của Quick Sort) → chia hợp lý: `sorting-overview` (`srt-001..004, 006..008, 015` = 8 câu), `quick-sort` (`srt-005, 009, 010` = 3 câu), `bubble-sort` (`srt-011..014` = 4 câu), `selection-sort` (`srt-016..020` = 5 câu), `insertion-sort` (`srt-021, 022` = 2 câu).
- **Tìm kiếm (36):** `sch-001..004, 009` (`tr.503–509`, tìm kiếm trong/ngoài, khái niệm chung) → `searching-overview` (5 câu); `sch-005..008, 010..015` (`tr.508–518`, tìm tuần tự/tuyến tính) → `sequential-search` (10 câu); `sch-016..032` (`tr.518–519`, tìm nhị phân) → `binary-search` (17 câu); `sch-033..036` (`tr.522`, tìm cây nhị phân BST) → `binary-tree-search` (4 câu).
*(Lưu ý: với 3 bài có < 3 câu gốc là `list` [1 câu], `linked-list` [2 câu], `insertion-sort` [2 câu], ở Giai đoạn D nếu cần đủ 3 câu cho mini-quiz cuối bài học thì mới thêm câu `source: "ai"`, còn ngân hàng **127 câu gốc** luôn giữ nguyên tuyệt đối).*

---

## 3. Hướng xử lý đề xuất cho các câu ⚠ mờ và câu lỗi/đặc thù trong đề gốc

| Mã câu | Loại vấn đề | Hiện trạng trong `.docx` | Hướng xử lý đề xuất ở Giai đoạn B |
|---|---|---|---|
| `que-001` | ⚠ Trang scan mờ | `(A) 堆疊 (B) 陣列 (C) 鏈狀 (D) 佇列 ⚠ trang mờ...` (hỏi cấu trúc nào có tính FIFO) | Đề và 4 phương án đều đọc rõ nghĩa; đáp án chắc chắn là **(D) 佇列 / Hàng đợi**. Giữ `needsReview: true` (do cờ ⚠ của file gốc), đặt `confidence: "low"` (hoặc `"medium"` theo quy ước câu mờ, nhưng để nhất quán với mục B.5 yêu cầu của bạn: **mọi câu mờ/lỗi đề đều đặt `confidence: "low"`, `needsReview: true`** và ghi chú rõ trong `explanation`). |
| `que-002` | ⚠ Trang scan mờ | Hỏi cấu trúc tuyến tính mà thêm và xóa diễn ra ở hai đầu khác nhau `⚠ trang mờ` | Nội dung hoàn toàn rõ ràng: thêm ở Rear, xóa ở Front → **(C) 佇列 / Hàng đợi**. Đặt `needsReview: true`, `confidence: "low"`, ghi chú trang gốc bị mờ trong `explanation` (`zh` + `vi`). |
| `sch-034` | ⚠ Bị cắt mép trang | `對於含 n 筆資料的二元樹,其搜尋一筆資料時,在最…次?` — Phương án: `(A) O(n) (B) O(log₂n) (C) O(n²) (D) O(n³)` | Chữ bị cắt ở giữa là `在最壞情況下時間複雜度為何` (trường hợp xấu nhất khi cây nhị phân bị lệch suy biến thành danh sách liên kết, khớp Phần B trang 43: *"Xấu nhất O(n); trung bình O(log₂n); tốt nhất O(1)"*). Chọn **(A) `O(n)`**, ghi rõ giả định khôi phục chữ bị cắt `最壞情況 (trường hợp xấu nhất)` trong `explanation` (`zh` + `vi`), đặt `confidence: "low"`, `needsReview: true`. |
| `sch-036` | ⚠ Bị cắt mép trang | `假設在陣列 A 中存入 5, 7, 9, 2, 1, 4 等 6 個數值資料,並(建立成二元搜尋樹)…請問利用二元樹搜尋法找尋數值 9,必須比較多少次?` — `(A) 1 (B) 2 (C) 3 (D) 4` | Khớp trực tiếp với ví dụ Phần B trang 43 (`A = 5, 7, 9, 2, 1, 4`): chèn tuần tự tạo BST có gốc `5`, con phải `7`, con phải của 7 là `9`. Tìm `9`: so với `5` (lần 1) → sang phải so với `7` (lần 2) → sang phải so với `9` bằng nhau (lần 3) ⇒ **3 lần so sánh — chọn (C)**. Ghi rõ giả định chèn tuần tự từ trái sang phải theo ví dụ mục 9-4 của sách, đặt `confidence: "low"`, `needsReview: true`. |
| `rec-009` | Lỗi in tên hàm | Khai báo `int f(int n)` nhưng hỏi `fact(4)` và gọi `2*fact(n-1)+8` | Đã xử lý ở M1: giả định cùng một hàm đệ quy `f(n) = 2*f(n-1)+8, f(0)=1` ⇒ `f(4) = 136` **(D)**, `confidence: "low"`, `needsReview: true`, ghi giả định song ngữ. |
| `que-013` | Phương án nhiễu lạ (`E`) & thiếu `()` | Chuỗi lệnh `Add(A); Add(B); Add(C); Delete; Add(D); Delete`, phương án `(A) E (B) D (C) C (D) B` | Không phải lỗi làm sai đáp án: hàng đợi rỗng → thêm A, B, C `[A,B,C]` → Delete lấy `A` còn `[B,C]` → thêm D `[B,C,D]` → Delete cuối lấy ra **`B` — chọn (D)**. Phương án `(A) E` chỉ là phương án nhiễu của đề gốc; giữ nguyên văn `"E"`, giải thích từng bước hàng đợi và vì sao A, B, C sai. (`confidence: "high"`, `needsReview: false`). |
| `tre-004` | Phụ thuộc Hình 6-1 trong sách | Hỏi phát biểu SAI về Hình 6-1 (`(A) A là cha của B (B) Nút E ở mức 1 (C) Chiều cao cây là 4 (D) E và F là anh em`) | Dữ liệu Hình 6-1 đã có nguyên vẹn trong bảng thuật ngữ Phần B trang 31 (`raw.txt` dòng 760–770): gốc `A` ở **mức 1**, `B` ở **mức 2**, con của `B` là `E, F` nên `E` phải ở **mức 3** (không thể ở mức 1, kể cả quy ước gốc mức 0 thì E cũng ở mức 2), chiều cao cây là 4. Vậy **(B) chắc chắn SAI**. Giải thích kèm trích dẫn bảng Hình 6-1 trang 289. |
| `tre-005` | Mô tả hình bằng lời | `請問下圖有多少個樹葉節點? (圖:A 有子 B、C;B→D→H;C 有子 E、F、G)` | Đề đã mô tả đầy đủ cấu trúc cạnh của hình: `A` có con `B, C`; `B` có con `D`, `D` có con `H` (lá 1: `H`); `C` có 3 con `E, F, G` (lá 2, 3, 4: `E, F, G`). Tổng cộng **4 nút lá — chọn (A)**. Mô phỏng bằng cây trong script `verify-tree.mjs`. |
| `lst-003` & `lst-008` | Câu hỏi trùng lặp trong sách | `lst-003` (tr.265) và `lst-008` (tr.268) có cùng nội dung (khác 1 chữ `插入` vs `加入`) | Giữ nguyên cả hai câu để bảo toàn đúng **13 câu Chương 5** và **127 câu gốc** của tài liệu, dịch đầy đủ tiếng Việt cho 4 phương án của `lst-008` thống nhất với `lst-003`. |
| `lst-013` | Tranh chấp thuật ngữ quản lý bộ nhớ (tr.275) | `在動態記憶體管理中,下列何者可以讓記憶體做最有效的運用? (A) 最不適法 Worst fit (B) 最適法 Best fit (C) 先適法 First fit (D) 以上皆是` | Theo đúng giáo trình Đài Loan (Best-fit = `最適法` chọn khối trống nhỏ nhất vừa đủ để phần dư còn lại là ít nhất trên lần cấp phát đó, tránh cắt vụn khối lớn): sẽ kiểm tra kỹ ngữ cảnh sách ở Giai đoạn B và giải thích rõ sự khác biệt giữa Best fit / First fit / Worst fit. |

---

## 4. Xác nhận tách bạch câu bổ sung (`source: "ai"`) khỏi 127 câu gốc

1. Trong `tools/answers.json`, 127 câu gốc nằm trong dictionary `"questions"` (khóa `rec-001`..`sch-036`, xuất ra với `source: "book"`), còn câu AI viết thêm nằm ở mảng riêng `"aiQuestions"` (id có tiền tố `*-ai-*`, xuất ra với `source: "ai"`).
2. Hiện tại có 2 câu AI (`rec-ai-001`, `rec-ai-002`) và **19 câu gốc** Đệ quy (`19 + 2 = 21` câu trong 6 file `*-quiz.js`).
3. Ở Giai đoạn C, D, E:
   - Bộ lọc **"Toàn bộ 127 câu gốc"** và **"Thi thử tổng hợp 127 câu"** chỉ lấy các câu có `source === "book"` (đúng 127 câu).
   - Câu `source === "ai"` chỉ dùng để lấp đầy mini-quiz cuối bài học cho các bài có `< 3` câu gốc (hoặc khi người học bật tùy chọn kèm câu bổ sung), và luôn gắn huy hiệu riêng **`AI 補充題 / Câu bổ sung`**.
