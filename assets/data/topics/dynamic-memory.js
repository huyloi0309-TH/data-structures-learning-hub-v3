// Topic 11: Dynamic Memory Allocation (動態記憶體配置 / Cấp phát bộ nhớ động) — Source: section 5-3, tr.268–275
export const topic = {
  slug: 'dynamic-memory',
  module: 'list',
  title: { zh: '動態記憶體配置', vi: 'Cấp phát bộ nhớ động' },
  sourceSection: '5-3',
  pages: [268, 275],
  incomplete: true,
  incompleteNote: {
    zh: '教材原掃描檔中三種配置法（先適法／最適法／最不適法）詳解頁未完整收錄，本課已補充完整策略比較與互動模擬。',
    vi: 'File scan gốc chỉ nhắc tên 3 chiến lược First fit / Best fit / Worst fit mà thiếu trang giải thích chi tiết; bài này đã bổ sung đầy đủ lý thuyết và mô phỏng tương tác.'
  },

  summary: {
    zh: '在程式「執行階段」才向作業系統彈性申請與釋放記憶體，克服靜態結構固定大小的限制。',
    vi: 'Xin cấp và giải phóng vùng nhớ linh hoạt ngay trong «giai đoạn thực thi» thay vì cố định lúc biên dịch, giúp giải quyết bài toán chưa rõ kích thước dữ liệu.'
  },

  definition: [
    {
      zh: '動態記憶體配置（Dynamic Memory Allocation）是指程式在「編譯階段」不預先要求固定空間，而是等到「執行階段」依實際資料量向作業系統請求所需記憶體（如 C 語言的 `malloc` 與 `free`）。',
      vi: 'Cấp phát bộ nhớ động (Dynamic Memory Allocation) là cơ chế không yêu cầu vùng nhớ cố định ở giai đoạn biên dịch, mà đợi đến «giai đoạn thực thi» mới xin hệ điều hành cấp đúng lượng cần dùng (như `malloc` và `free` trong C).'
    },
    {
      zh: '當作業系統手邊有多塊大小不一的可用空閒區塊（Free List）時，需依據配置策略（先適法 First Fit、最適法 Best Fit、最不適法 Worst Fit）決定把哪一塊分給新請求。',
      vi: 'Khi hệ điều hành quản lý danh sách nhiều khối nhớ trống kích thước khác nhau, cần chọn chiến lược phù hợp (First Fit, Best Fit hoặc Worst Fit) để cấp phát cho yêu cầu mới.'
    }
  ],

  traits: [
    {
      zh: '靜態結構 vs 動態結構：靜態（陣列）支援直接存取但插刪需搬大量資料；動態（鏈結串列）插刪合併只需改指標，但多出指標欄位且無法直接隨機存取。',
      vi: 'Cấu trúc tĩnh vs động: Tĩnh (mảng) truy cập trực tiếp nhưng thêm/xóa/gộp phải dịch nhiều dữ liệu; Động (danh sách liên kết) chỉ cần đổi con trỏ nhưng tốn thêm vùng nhớ con trỏ và không truy cập trực tiếp.'
    },
    {
      zh: '先適法（First Fit）：從頭掃描可用空間串列，選取「第一個」大於等於需求大小的區塊，速度最快。',
      vi: 'First Fit (先適法): duyệt từ đầu danh sách trống và lấy ngay khối đầu tiên đủ lớn — tốc độ tìm nhanh nhất.'
    },
    {
      zh: '最適法（Best Fit）：掃描全部可用區塊，挑出「足夠大且體積最小」的一塊，依教材觀點可讓記憶體獲得最有效的運用。',
      vi: 'Best Fit (最適法): duyệt toàn bộ để chọn khối nhỏ nhất nhưng đủ chứa — theo giáo trình là phương pháp giúp dùng bộ nhớ hiệu quả nhất.'
    },
    {
      zh: '最不適法（Worst Fit）：掃描全部可用區塊，刻意挑選「最大的一塊」來配置，避免切出過於零碎的小塊。',
      vi: 'Worst Fit (最不適法): duyệt toàn bộ và chọn khối LỚN NHẤT để cấp phát, nhằm giữ phần dư còn đủ lớn cho lần sau.'
    }
  ],

  visualIntro: {
    zh: '自由輸入可用空閒區塊大小（KB）與需求量，切換「最適法 / 先適法 / 最不適法」三種策略，逐步觀察系統如何掃描並挑選出目標區塊！',
    vi: 'Nhập kích thước các khối nhớ trống (KB) và dung lượng cần xin, chuyển đổi giữa 3 chiến lược Best Fit / First Fit / Worst Fit để xem hệ điều hành chọn khối nào.'
  },

  sim: {
    type: 'memory-fit',
    defaultBlocks: [120, 50, 200, 80, 150],
    defaultReq: 70
  },

  codeExamples: [
    {
      title: { zh: 'C 語言範例：動態配置節點與刪除頭節點（tr.270）', vi: 'Ví dụ C: Cấp phát động nút bằng malloc và xóa nút đầu (tr.270)' },
      language: 'c',
      code:
`Node *node = (Node *)malloc(sizeof(Node)); /* [1] */
node->data = 42;
node->next = head;
head = node;

/* Delete head node */
Node *old = head;
head = head->next;                         /* [2] */
free(old);                                 /* [3] */`,
      annotations: [
        { marker: '[1]', zh: '執行期向作業系統請求一個 Node 大小的記憶體。', vi: 'Xin hệ điều hành cấp một vùng nhớ cỡ Node ngay lúc chương trình chạy.' },
        { marker: '[2]', zh: '刪除頭節點只需讓 Head 指向第二個節點。', vi: 'Xóa nút đầu chỉ cần cho con trỏ Head trỏ thẳng sang nút thứ hai.' },
        { marker: '[3]', zh: '釋放不再使用的記憶體，避免記憶體洩漏（Memory Leak）。', vi: 'Giải phóng vùng nhớ cũ bằng free() để tránh rò rỉ bộ nhớ.' }
      ]
    }
  ],

  comparison: {
    title: { zh: '三種動態記憶體區塊選擇策略對照', vi: 'So sánh 3 chiến lược chọn khối nhớ trống' },
    headers: [
      { zh: '策略名稱', vi: 'Chiến lược' },
      { zh: '挑選規則', vi: 'Quy tắc chọn khối' },
      { zh: '特點（依教材考點）', vi: 'Đặc điểm & trọng tâm thi' }
    ],
    rows: [
      [
        { zh: '先適法（First Fit）', vi: 'First Fit (先適法)' },
        { zh: '第一個 ≥ 需求的區塊', vi: 'Khối đầu tiên ≥ nhu cầu' },
        { zh: '不需掃完整個串列，配置速度快', vi: 'Không cần duyệt hết danh sách, tốc độ nhanh' }
      ],
      [
        { zh: '最適法（Best Fit）', vi: 'Best Fit (最適法)' },
        { zh: '全部區塊中「最小且 ≥ 需求」者', vi: 'Khối nhỏ nhất đủ chứa trong cả danh sách' },
        { zh: '剩餘浪費最少，教材認定最有效運用記憶體', vi: 'Sát nhu cầu nhất, sách coi là dùng bộ nhớ hiệu quả nhất' }
      ],
      [
        { zh: '最不適法（Worst Fit）', vi: 'Worst Fit (最不適法)' },
        { zh: '全部區塊中「最大的一塊」', vi: 'Khối LỚN NHẤT trong toàn bộ danh sách' },
        { zh: '剩餘區塊較大，便於下次再次配置', vi: 'Phần dư còn lại lớn, dễ tái sử dụng cho yêu cầu sau' }
      ]
    ]
  },

  complexity: [
    {
      operation: { zh: 'First / Best / Worst Fit 搜尋空塊', vi: 'Quét danh sách m khối trống' },
      time: 'O(m)', space: 'O(1)',
      note: { zh: 'Best Fit 與 Worst Fit 皆須走訪全部 m 個空塊', vi: 'Best Fit và Worst Fit luôn phải quét hết cả m khối trống' }
    }
  ],

  applications: [
    {
      title: { zh: '以鏈結串列實作不限長度的堆疊與佇列', vi: 'Cài đặt Ngăn xếp / Hàng đợi không giới hạn kích thước' },
      zh: '避免陣列預估容量過小溢位或過大浪費，隨資料增減動態 `malloc`/`free`。',
      vi: 'Khắc phục giới hạn kích thước cố định của mảng bằng cách cấp phát động từng nút.'
    },
    {
      title: { zh: '作業系統行程記憶體管理', vi: 'Quản lý RAM cho tiến trình trong Hệ điều hành' },
      zh: '同時啟動與關閉多個程式時，核心持續維護空閒區塊表並套用配置策略。',
      vi: 'Khi mở/đóng nhiều ứng dụng, hệ điều hành liên tục cấp phát và gom lại các vùng nhớ trống.'
    }
  ]
};
