// Topic 8: Array Queue & Circular Queue (以陣列來製作佇列 / Cài đặt hàng đợi bằng mảng) — Source: section 4-2, tr.248–258
export const topic = {
  slug: 'array-queue',
  module: 'queue',
  title: { zh: '以陣列來製作佇列', vi: 'Cài đặt hàng đợi bằng mảng' },
  sourceSection: '4-2',
  pages: [248, 258],
  incomplete: true,
  incompleteNote: {
    zh: '教材原掃描檔中第 4-3（環狀佇列）、4-4、4-5 節置於書本 QR 碼未收錄；本課已補足線性陣列實作與環狀佇列（N 格存 N−1 筆）關鍵原理。',
    vi: 'Các mục 4-3 (hàng đợi vòng), 4-4, 4-5 trong sách gốc nằm ở mã QR nên file scan chưa có; bài này đã trình bày đủ cài đặt mảng tuyến tính và nguyên lý hàng đợi vòng (N ô chứa tối đa N−1 phần tử).'
  },

  summary: {
    zh: '使用一維陣列 A[0..N−1] 搭配 Front、Rear 指標實作佇列，並透過環狀佇列解決「假滿溢」空間浪費。',
    vi: 'Cài đặt hàng đợi bằng mảng một chiều A[0..N−1] với hai chỉ số Front, Rear và khắc phục hiện tượng «đầy giả» bằng hàng đợi vòng.'
  },

  definition: [
    {
      zh: '使用一維陣列 `Q[N]`（索引 `0..N−1`）實作線性佇列時，初始化 `Front = −1` 與 `Rear = −1`。加入時先將 `Rear` 加 1 再存入；刪除時先將 `Front` 加 1 再取出。',
      vi: 'Khi dùng mảng `Q[N]` (chỉ số `0..N−1`) làm hàng đợi tuyến tính, ta khởi tạo `Front = −1` và `Rear = −1`. Thêm thì tăng `Rear` rồi ghi; xóa thì tăng `Front` rồi lấy ra.'
    },
    {
      zh: '線性陣列佇列的缺點是「假滿溢（False Full）」：即使前端已被刪除空出許多格子，只要 `Rear == N−1` 就會回報已滿。將陣列頭尾相接成「環狀佇列（Circular Queue）」並空留 1 格即可徹底改善。',
      vi: 'Nhược điểm của mảng tuyến tính là «đầy giả»: dù phía đầu đã xóa trống nhiều ô, chỉ cần `Rear == N−1` là đã báo đầy. Nối vòng chỉ số `(i + 1) % N` thành Hàng đợi vòng (chừa trống 1 ô) giúp tái sử dụng toàn bộ mảng.'
    }
  ],

  traits: [
    {
      zh: '線性陣列判斷式（必考）：滿溢條件 `Rear == N − 1`；為空條件 `Front == Rear`（初始空佇列時 `Front = Rear = −1`）。',
      vi: 'Điều kiện chuẩn trên mảng tuyến tính (rất hay thi): Đầy (Full) khi `Rear == N − 1`; Rỗng (Empty) khi `Front == Rear` (khởi tạo ban đầu `Front = Rear = −1`).'
    },
    {
      zh: '環狀佇列容量規則：為區分「全空（Front == Rear）」與「全滿（(Rear+1) % N == Front）」，具 N 格空間的環狀佇列最多存放 N − 1 筆資料（例如 8 格最多存 7 筆）。',
      vi: 'Quy tắc sức chứa hàng đợi vòng: để phân biệt rỗng (`Front == Rear`) và đầy (`(Rear + 1) % N == Front`), mảng vòng `N` ô chứa tối đa `N − 1` phần tử (8 ô chứa tối đa 7 dữ liệu).'
    },
    {
      zh: '避免與堆疊混淆：堆疊用單一指標 `top`（滿 `top = N−1`、空 `top = −1`）；佇列必有 `Front` 與 `Rear` 雙指標。',
      vi: 'Tránh nhầm với Ngăn xếp: Ngăn xếp dùng một chỉ số `top` (`top = N−1` đầy, `top = −1` rỗng), còn Hàng đợi dùng cặp `Front` và `Rear`.'
    }
  ],

  visualIntro: {
    zh: '下面模擬「環狀佇列（6 格，最多存 5 筆）」：嘗試連續 Enqueue、Dequeue 再 Enqueue，觀察 Rear 如何從索引 5 繞回索引 0 重複利用空間。',
    vi: 'Mô phỏng «Hàng đợi vòng» 6 ô (chứa tối đa 5 phần tử): thử thêm – xóa – thêm liên tục để thấy Rear xoay vòng từ chỉ số 5 quay lại 0 tái sử dụng ô trống.'
  },

  sim: {
    type: 'queue',
    mode: 'circular',
    capacity: 6,
    defaultOps: [
      { type: 'enqueue', val: '1' }, { type: 'enqueue', val: '2' }, { type: 'enqueue', val: '3' },
      { type: 'enqueue', val: '4' }, { type: 'dequeue' }, { type: 'dequeue' },
      { type: 'enqueue', val: '5' }, { type: 'enqueue', val: '6' }
    ]
  },

  codeExamples: [
    {
      title: { zh: 'C 語言範例：線性陣列佇列（教材 tr.255 struct 版）', vi: 'Ví dụ C: Hàng đợi mảng tuyến tính bằng struct (tr.255)' },
      language: 'c',
      code:
`#define N 10
typedef struct { int Q[N]; int Front, Rear; } Queue;

int enqueue(Queue *q, int item) {
    if (q->Rear == N - 1) return 0; /* [1] */
    q->Q[++q->Rear] = item;         /* [2] */
    return 1;
}
int dequeue(Queue *q, int *out) {
    if (q->Front == q->Rear) return 0; /* [3] */
    *out = q->Q[++q->Front];           /* [4] */
    return 1;
}`,
      annotations: [
        { marker: '[1]', zh: '滿溢檢查：Rear 抵達陣列最後索引 N−1 時回傳失敗。', vi: 'Kiểm tra đầy: khi Rear chạm chỉ số cuối N−1 thì báo đầy và trả 0.' },
        { marker: '[2]', zh: '先將 Rear 加 1，再把新資料寫入 Q[Rear]。', vi: 'Tăng Rear trước (`++q->Rear`) rồi ghi dữ liệu vào ô đó.' },
        { marker: '[3]', zh: '為空檢查：當 Front 與 Rear 相等（含初始皆為 −1）代表空佇列。', vi: 'Kiểm tra rỗng: khi Front == Rear (bao gồm lúc mới tạo cả hai bằng −1).' },
        { marker: '[4]', zh: '先將 Front 加 1，取出前端資料。', vi: 'Tăng Front lên 1 rồi lấy phần tử đầu ra.' }
      ]
    }
  ],

  comparison: {
    title: { zh: '線性陣列佇列 vs 環狀佇列比較', vi: 'So sánh Hàng đợi mảng tuyến tính và Hàng đợi vòng' },
    headers: [
      { zh: '比較面向', vi: 'Tiêu chí' },
      { zh: '線性陣列佇列', vi: 'Hàng đợi mảng tuyến tính' },
      { zh: '環狀佇列（Circular Queue）', vi: 'Hàng đợi vòng (Circular Queue)' }
    ],
    rows: [
      [
        { zh: '為空條件', vi: 'Điều kiện rỗng' },
        { zh: 'Front == Rear（初始皆 −1）', vi: 'Front == Rear（khởi tạo cùng bằng 0）' },
        { zh: 'Front == Rear', vi: 'Front == Rear' }
      ],
      [
        { zh: '已滿條件', vi: 'Điều kiện đầy' },
        { zh: 'Rear == N − 1（易發生假滿溢）', vi: 'Rear == N − 1 (dễ bị đầy giả)' },
        { zh: '(Rear + 1) % N == Front', vi: '(Rear + 1) % N == Front' }
      ],
      [
        { zh: 'N 格實際可用量', vi: 'Sức chứa với N ô' },
        { zh: '最多累計加入 N 次（無法重用前端空位）', vi: 'Tối đa N lần thêm (không tái dùng ô đầu đã xóa)' },
        { zh: '同時最多存 N − 1 筆，空間可無限循環重用', vi: 'Chứa đồng thời tối đa N − 1 phần tử, tái sử dụng vòng quanh' }
      ]
    ]
  },

  complexity: [
    {
      operation: { zh: 'Enqueue / Dequeue（線性或環狀）', vi: 'Enqueue / Dequeue (tuyến tính hoặc vòng)' },
      time: 'O(1)', space: 'O(N)',
      note: { zh: '預先配置固定大小為 N 的陣列，單次進出皆為常數時間', vi: 'Cấp trước mảng kích thước cố định N; mỗi thao tác thêm/xóa mất O(1)' }
    }
  ],

  applications: [
    {
      title: { zh: '嵌入式系統環狀緩衝區（Ring Buffer）', vi: 'Bộ đệm vòng (Ring Buffer) trong hệ thống nhúng' },
      zh: '音效卡串流與網路封包接收使用固定大小的環狀陣列，避免動態記憶體碎片化。',
      vi: 'Card âm thanh và bộ nhận gói tin mạng dùng hàng đợi vòng cố định để truyền dữ liệu liên tục không tốn cấp phát động.'
    },
    {
      title: { zh: '多工輪轉排程（Round-Robin）', vi: 'Lập lịch xoay vòng Round-Robin' },
      zh: '行程時間片用完後重新 Enqueue 回尾端，循環佇列天然支援固定上限的行程槽。',
      vi: 'Tiến trình hết lượt lại được đưa về cuối hàng đợi để chờ chu kỳ kế tiếp.'
    }
  ]
};
