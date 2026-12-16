// Topic 12: Linked List (鏈結串列 / Danh sách liên kết) — Source: section 5-4, tr.275
export const topic = {
  slug: 'linked-list',
  module: 'list',
  title: { zh: '鏈結串列', vi: 'Danh sách liên kết' },
  sourceSection: '5-4',
  pages: [275, 275],
  incomplete: true,
  incompleteNote: {
    zh: '教材原掃描檔缺少第 276–283 頁，僅收錄單向鏈結串列與環狀單向鏈結串列簡介；雙向與環狀雙向鏈結串列已於比較表中補充概覽。',
    vi: 'File scan gốc thiếu trang 276–283 nên chỉ có 2 loại đầu (đơn và đơn vòng); bảng so sánh bên dưới đã bổ sung tóm tắt cả 4 loại danh sách liên kết.'
  },

  summary: {
    zh: '由動態配置的節點（資料欄 + 指標欄）串接而成的非連續線性結構，插入與刪除只需更改指標。',
    vi: 'Cấu trúc tuyến tính không liên tục gồm các nút cấp phát động (dữ liệu + con trỏ liên kết), thêm/xóa nhanh bằng cách cập nhật con trỏ.'
  },

  definition: [
    {
      zh: '鏈結串列（Linked List）由一個或多個動態配置的「節點（Node）」組成；每個節點包含「資料欄（Data）」與「鏈結欄（Link / 指標）」，透過指標將分散在記憶體各處的節點串連成線性順序。',
      vi: 'Danh sách liên kết (Linked List) gồm một hay nhiều nút (Node) được cấp phát động; mỗi nút chứa «trường dữ liệu» (Data) và «trường liên kết» (Link/con trỏ) để nối các nút nằm rải rác trong bộ nhớ thành một chuỗi.'
    },
    {
      zh: '依指標方向與首尾是否相接，鏈結串列基本分為四類：① 單向鏈結串列、② 環狀單向鏈結串列、③ 雙向鏈結串列、④ 環狀雙向鏈結串列。',
      vi: 'Theo chiều con trỏ và việc nối vòng đầu–cuối, danh sách liên kết chia làm 4 loại: ① Đơn, ② Đơn vòng, ③ Kép (hai chiều), ④ Kép vòng.'
    }
  ],

  traits: [
    {
      zh: '非連續記憶體存放：各節點可分散於任何可用記憶體位址，不必像陣列要求一整塊連續空間。',
      vi: 'Không cần vùng nhớ liên tục: các nút có thể nằm ở bất kỳ địa chỉ trống nào trong bộ nhớ.'
    },
    {
      zh: '插入、刪除與合併容易：調整一兩個指標即可完成，完全不需要大量搬移後續元素。',
      vi: 'Chèn, xóa, tách và gộp danh sách thuận tiện: chỉ cần đổi con trỏ, không phải dịch chuyển dữ liệu.'
    },
    {
      zh: '主要限制：必須額外耗用指標空間、隨機存取弱（須從 Head 循序走訪），且指標斷裂會造成資料遺失（可靠度較低）。',
      vi: 'Hạn chế chính: tốn thêm bộ nhớ cho con trỏ, truy cập ngẫu nhiên yếu (phải đi từ Head) và độ tin cậy thấp nếu đứt liên kết.'
    }
  ],

  visualIntro: {
    zh: '親自操作單向鏈結串列：試著在前端插入（`+ Head`）、尾端插入（`+ Tail`）、刪除頭節點（`− Head`）或搜尋目標值（`Search`），觀察指標連結的即時變化。',
    vi: 'Trực tiếp thao tác trên Danh sách liên kết đơn: thêm đầu (`+ Head`), thêm cuối (`+ Tail`), xóa đầu (`− Head`) hoặc tìm kiếm (`Search`) để xem con trỏ Head và Link thay đổi từng bước.'
  },

  sim: {
    type: 'linked-list',
    defaultNodes: ['10', '20', '30'],
    defaultOps: [{ type: 'insertHead', val: '5' }, { type: 'insertTail', val: '40' }, { type: 'search', val: '20' }, { type: 'deleteHead' }]
  },

  codeExamples: [
    {
      title: { zh: 'C 語言範例：單向鏈結串列前端插入與走訪搜尋', vi: 'Ví dụ C: Chèn đầu và duyệt tìm kiếm trên Danh sách liên kết đơn' },
      language: 'c',
      code:
`typedef struct Node { int data; struct Node *next; } Node;

Node *insert_head(Node *head, int val) {
    Node *p = (Node *)malloc(sizeof(Node));
    p->data = val;
    p->next = head;            /* [1] */
    return p;                  /* [2] */
}

Node *search(Node *head, int key) {
    for (Node *cur = head; cur != NULL; cur = cur->next) { /* [3] */
        if (cur->data == key) return cur;
    }
    return NULL;
}`,
      annotations: [
        { marker: '[1]', zh: '新節點的 next 先接上原本的頭節點，避免原本的串列斷鏈遺失。', vi: 'Nối `p->next` vào `head` cũ trước để không làm mất dấu danh sách hiện có.' },
        { marker: '[2]', zh: '回傳新節點 p 作為新的 Head，時間複雜度僅 O(1)。', vi: 'Trả về `p` làm Head mới — chỉ tốn O(1).' },
        { marker: '[3]', zh: '搜尋只能從 Head 順著 `cur->next` 一步步前進直到 NULL，時間為 O(n)。', vi: 'Tìm kiếm phải duyệt tuần tự theo con trỏ `next` cho đến NULL — tốn O(n).' }
      ]
    }
  ],

  comparison: {
    title: { zh: '四種鏈結串列結構比較', vi: 'So sánh 4 loại Danh sách liên kết' },
    headers: [
      { zh: '類型', vi: 'Loại' },
      { zh: '每節點指標數', vi: 'Số con trỏ / nút' },
      { zh: '尾節點指向', vi: 'Nút cuối trỏ tới' },
      { zh: '特點', vi: 'Đặc điểm' }
    ],
    rows: [
      [
        { zh: '單向鏈結串列', vi: 'Liên kết đơn' },
        { zh: '1 個（next）', vi: '1 (next)' },
        { zh: 'NULL', vi: 'NULL' },
        { zh: '最基本省空間，只能單向往後走訪', vi: 'Đơn giản nhất, chỉ duyệt một chiều từ đầu đến cuối' }
      ],
      [
        { zh: '環狀單向鏈結串列', vi: 'Liên kết đơn vòng' },
        { zh: '1 個（next）', vi: '1 (next)' },
        { zh: '指回第一個節點', vi: 'Trỏ ngược về nút đầu' },
        { zh: '從任意節點出發都可走訪完整串列', vi: 'Từ bất kỳ nút nào cũng đi vòng qua hết danh sách' }
      ],
      [
        { zh: '雙向鏈結串列', vi: 'Liên kết kép' },
        { zh: '2 個（prev, next）', vi: '2 (prev, next)' },
        { zh: 'NULL', vi: 'NULL' },
        { zh: '可雙向走訪、刪除指定節點方便，但指標空間加倍', vi: 'Duyệt được hai chiều, xóa nút dễ hơn nhưng tốn gấp đôi con trỏ' }
      ],
      [
        { zh: '環狀雙向鏈結串列', vi: 'Liên kết kép vòng' },
        { zh: '2 個（prev, next）', vi: '2 (prev, next)' },
        { zh: '首尾互指', vi: 'Đầu và cuối trỏ lẫn nhau' },
        { zh: '頭尾雙向存取均為 O(1)，常用於雙端佇列', vi: 'Thao tác đầu/cuối đều O(1), thường dùng cho Deque' }
      ]
    ]
  },

  complexity: [
    {
      operation: { zh: '前端插入 / 刪除（Head）', vi: 'Chèn / xóa ở đầu (Head)' },
      time: 'O(1)', space: 'O(1)',
      note: { zh: '只改 Head 與一個 next 指標', vi: 'Chỉ cập nhật Head và 1 con trỏ next' }
    },
    {
      operation: { zh: '依值搜尋 / 讀第 k 節點', vi: 'Tìm theo giá trị / đọc nút thứ k' },
      time: 'O(n)', space: 'O(1)',
      note: { zh: '無法隨機索引，須從 Head 走訪', vi: 'Không truy cập ngẫu nhiên được, phải duyệt từ Head' }
    }
  ],

  applications: [
    {
      title: { zh: '多項式表示與稀疏矩陣', vi: 'Biểu diễn đa thức & ma trận thưa' },
      zh: '僅為係數非零的項建立節點，大幅節省高次稀疏多項式的記憶體。',
      vi: 'Chỉ tạo nút cho các hạng tử có hệ số khác 0, tiết kiệm bộ nhớ đáng kể.'
    },
    {
      title: { zh: '作業系統空閒記憶體串列（Free List）', vi: 'Danh sách vùng nhớ trống trong Hệ điều hành' },
      zh: '將所有可用區塊串成鏈結串列，配合 First/Best/Worst Fit 動態切分與回收。',
      vi: 'Nối các khối nhớ trống rời rạc thành danh sách để cấp phát và thu hồi linh hoạt.'
    }
  ]
};
