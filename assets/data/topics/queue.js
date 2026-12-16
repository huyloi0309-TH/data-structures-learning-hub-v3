// Topic 7: Queue (佇列 / Hàng đợi) — Source: section 4-1, tr.238–248
export const topic = {
  slug: 'queue',
  module: 'queue',
  title: { zh: '佇列', vi: 'Hàng đợi (Queue)' },
  sourceSection: '4-1',
  pages: [238, 248],
  incomplete: false,
  incompleteNote: null,

  summary: {
    zh: '遵循「先進先出（FIFO）」的線性資料結構：新資料從尾端（Rear）加入，移除資料則從前端（Front）取出。',
    vi: 'Cấu trúc dữ liệu tuyến tính theo nguyên tắc «vào trước ra trước» (FIFO): thêm ở cuối (Rear) và xóa ở đầu (Front).'
  },

  definition: [
    {
      zh: '佇列（Queue）是一組相同性質元素的有序集合，其核心規則是「先進先出（First-In, First-Out，簡稱 FIFO）」：最先進入佇列的元素會最先被取出服務。',
      vi: 'Hàng đợi (Queue) là một tập hợp có thứ tự các phần tử cùng kiểu, hoạt động theo quy tắc «vào trước ra trước» (FIFO): phần tử đưa vào sớm nhất sẽ được lấy ra xử lý đầu tiên.'
    },
    {
      zh: '與堆疊（所有操作集中在頂端 Top）不同，佇列的兩個主要操作發生在「不同兩端」：新增（Add / Enqueue）發生於尾端 Rear，刪除（Delete / Dequeue）發生於前端 Front。',
      vi: 'Khác với Ngăn xếp (thêm và xóa cùng một đầu Top), hai thao tác chính của Hàng đợi diễn ra ở «hai đầu khác nhau»: thêm (Add / Enqueue) ở cuối Rear và lấy ra (Delete / Dequeue) ở đầu Front.'
    }
  ],

  traits: [
    {
      zh: 'FIFO 先進先出：就像排隊買電影票或搭公車，排在最前面的人先獲得服務，後來者排到隊伍最後面。',
      vi: 'Tính chất FIFO: giống xếp hàng mua vé xem phim hay lên xe buýt — ai đứng đầu được phục vụ trước, người đến sau đứng cuối hàng.'
    },
    {
      zh: '五大基本操作：Create（建立空佇列）、Add / Enqueue（尾端加入）、Delete / Dequeue（前端移除）、IsFull（判斷是否已滿）、IsEmpty（判斷是否為空）。',
      vi: '5 thao tác cơ bản: Create (tạo rỗng), Add/Enqueue (thêm vào Rear), Delete/Dequeue (xóa ở Front), IsFull (kiểm tra đầy), IsEmpty (kiểm tra rỗng).'
    },
    {
      zh: '明確區分堆疊應用：副程式呼叫回歸位址、遞迴、走迷宮回溯屬於堆疊（LIFO）；而工作排程、緩衝區、BFS 廣度優先搜尋屬於佇列（FIFO）。',
      vi: 'Phân biệt rõ với Ngăn xếp: gọi hàm/đệ quy/quay lui mê cung dùng Ngăn xếp (LIFO); còn lập lịch CPU, bộ đệm I/O, duyệt đồ thị BFS dùng Hàng đợi (FIFO).'
    }
  ],

  visualIntro: {
    zh: '點擊 `+ Enqueue` 從尾端（Rear）加入元素，點擊 `− Dequeue` 從前端（Front）移出元素，觀察 Front 與 Rear 兩個指標如何依序前進。',
    vi: 'Nhấn `+ Enqueue` để thêm vào cuối (Rear) và `− Dequeue` để lấy ra từ đầu (Front), quan sát hai con trỏ Front và Rear dịch chuyển đúng quy tắc FIFO.'
  },

  sim: {
    type: 'queue',
    mode: 'linear',
    capacity: 6
  },

  codeExamples: [
    {
      title: { zh: '佇列抽象操作介面（虛擬碼）', vi: 'Giao diện 5 thao tác chuẩn của Hàng đợi (mã giả)' },
      language: 'c',
      code:
`Create(Q);              /* [1] */
Enqueue(Q, 'A');        /* [2] */
Enqueue(Q, 'B');
item = Dequeue(Q);      /* [3] */
if (IsEmpty(Q)) ...     /* [4] */`,
      annotations: [
        { marker: '[1]', zh: '建立空的佇列，初始化 Front 與 Rear 指標。', vi: 'Khởi tạo hàng đợi rỗng với Front và Rear.' },
        { marker: '[2]', zh: '將元素加入尾端（Rear），先加入的 A 位在最前端。', vi: 'Đưa phần tử vào cuối (Rear); A vào trước nên đứng đầu.' },
        { marker: '[3]', zh: '從前端（Front）取出元素，回傳最先進入的 A。', vi: 'Lấy phần tử ở đầu (Front) ra, nhận lại A.' },
        { marker: '[4]', zh: '每次 Dequeue 前應先以 IsEmpty 檢查是否為空，避免下溢錯誤。', vi: 'Luôn kiểm tra IsEmpty trước khi Dequeue để tránh lỗi lấy trên hàng đợi rỗng.' }
      ]
    }
  ],

  comparison: {
    title: { zh: '佇列（Queue）與堆疊（Stack）核心差異對照', vi: 'So sánh Hàng đợi (Queue) và Ngăn xếp (Stack)' },
    headers: [
      { zh: '比較項目', vi: 'Tiêu chí' },
      { zh: '佇列（Queue）', vi: 'Hàng đợi (Queue)' },
      { zh: '堆疊（Stack）', vi: 'Ngăn xếp (Stack)' }
    ],
    rows: [
      [
        { zh: '進出順序', vi: 'Quy tắc vào – ra' },
        { zh: '先進先出（FIFO）', vi: 'Vào trước ra trước (FIFO)' },
        { zh: '後進先出（LIFO）', vi: 'Vào sau ra trước (LIFO)' }
      ],
      [
        { zh: '增刪端點', vi: 'Đầu thêm / xóa' },
        { zh: '不同端（Rear 加入、Front 刪除）', vi: 'Hai đầu khác nhau (thêm ở Rear, xóa ở Front)' },
        { zh: '同一端（皆在 Top 進行 Push/Pop）', vi: 'Cùng một đầu (Push và Pop đều ở đỉnh Top)' }
      ],
      [
        { zh: '典型應用', vi: 'Ứng dụng tiêu biểu' },
        { zh: '作業系統排程、列印佇列、鍵盤緩衝區、BFS', vi: 'Lập lịch CPU, hàng đợi in, bộ đệm bàn phím, duyệt BFS' },
        { zh: '副程式呼叫堆疊、遞迴、河內塔、走迷宮回溯', vi: 'Lưu địa chỉ gọi hàm, đệ quy, Tháp Hà Nội, quay lui mê cung' }
      ]
    ]
  },

  complexity: [
    {
      operation: { zh: 'Enqueue（尾端加入）', vi: 'Enqueue (thêm vào cuối)' },
      time: 'O(1)', space: 'O(1)',
      note: { zh: '直接移動 Rear 指標並寫入', vi: 'Chỉ tăng Rear và ghi 1 phần tử' }
    },
    {
      operation: { zh: 'Dequeue（前端移除）', vi: 'Dequeue (xóa ở đầu)' },
      time: 'O(1)', space: 'O(1)',
      note: { zh: '直接移動 Front 指標並讀出', vi: 'Chỉ tăng Front và đọc 1 phần tử' }
    }
  ],

  applications: [
    {
      title: { zh: '作業系統 CPU 與工作排程', vi: 'Lập lịch CPU & công việc của Hệ điều hành' },
      zh: '多個行程共用 CPU 時，系統以就緒佇列依序分配時間片執行。',
      vi: 'Nhiều tiến trình dùng chung CPU được xếp vào hàng đợi sẵn sàng để cấp phát lượt chạy công bằng.'
    },
    {
      title: { zh: '網路印表機與 I/O 緩衝區', vi: 'Hàng đợi máy in mạng & Bộ đệm bàn phím (I/O Buffer)' },
      zh: '多份列印文件或鍵盤按鍵依到達先後排入佇列，逐筆輸出不漏字。',
      vi: 'Tài liệu gửi in và phím gõ được xếp vào bộ đệm FIFO để xử lý đúng thứ tự gửi tới.'
    },
    {
      title: { zh: '圖形廣度優先搜尋（BFS）', vi: 'Duyệt đồ thị theo chiều rộng (BFS)' },
      zh: '逐層擴展相鄰節點時，利用佇列確保距離起點較近的節點先被拜訪。',
      vi: 'Dùng hàng đợi để thăm hết các nút ở tầng gần trước rồi mới mở rộng sang tầng xa hơn.'
    }
  ]
};
