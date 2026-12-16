// Topic 9: List (串列 / Danh sách tuần tự và liên kết) — Source: section 5-1, tr.262–264
export const topic = {
  slug: 'list',
  module: 'list',
  title: { zh: '串列', vi: 'Danh sách (tuần tự và liên kết)' },
  sourceSection: '5-1',
  pages: [262, 264],
  incomplete: false,
  incompleteNote: null,

  summary: {
    zh: '有次序的資料集合，依記憶體儲存方式分為「循序串列（陣列）」與「鏈結串列（指標）」兩大類。',
    vi: 'Tập hợp dữ liệu có thứ tự, chia thành hai loại theo cách tổ chức bộ nhớ: Danh sách tuần tự (mảng) và Danh sách liên kết (con trỏ).'
  },

  definition: [
    {
      zh: '串列（List）是由零個或多個元素組成的「有序資料集合」。與堆疊或佇列受限於端點操作不同，串列允許在開頭、中間或尾端自由讀取、插入與刪除元素。',
      vi: 'Danh sách (List) là tập hợp dữ liệu có thứ tự. Khác với Ngăn xếp hay Hàng đợi bị giới hạn đầu thao tác, danh sách cho phép truy cập, chèn và xóa linh hoạt tại nhiều vị trí.'
    },
    {
      zh: '依底層儲存方式可分為兩大類：① 循序串列（Sequential List）：以連續記憶體（陣列）存放；② 鏈結串列（Linked List）：每個節點含「資料欄」與「指標欄」，分散存放並以指標串起，最後節點指向 NULL。',
      vi: 'Dựa vào cách lưu trong bộ nhớ, danh sách chia làm 2 loại: ① Danh sách tuần tự (lưu liên tiếp như mảng); ② Danh sách liên kết (mỗi nút gồm trường dữ liệu và trường con trỏ, nút cuối trỏ NULL).'
    }
  ],

  traits: [
    {
      zh: '循序串列優缺點：優點是支援隨機讀取且設計單純；缺點是須事先宣告固定空間，且增刪元素須搬移大量資料。',
      vi: 'Danh sách tuần tự (mảng): ưu điểm là đọc ngẫu nhiên nhanh và dễ cài đặt; nhược điểm là kích thước cố định và chèn/xóa phải dịch chuyển nhiều phần tử.'
    },
    {
      zh: '鏈結串列優缺點：優點是記憶體配置彈性、分裂與合併容易；缺點是搜尋耗時（需從頭走訪）且可靠度較低（指標損毀會遺失後續資料）。',
      vi: 'Danh sách liên kết: ưu điểm là cấp phát bộ nhớ linh hoạt, tách/gộp dễ; nhược điểm là tìm kiếm chậm hơn và độ tin cậy thấp (đứt con trỏ sẽ mất dữ liệu phía sau).'
    },
    {
      zh: '生活例子：捷運旅客可從任意車門上下車（串列）；四季名稱「春、夏、秋、冬」既可用陣列 A[0..3] 存，也可用四個鏈結節點串接。',
      vi: 'Ví dụ thực tế: thứ tự hành khách lên xuống tàu điện ngầm thuộc cấu trúc Danh sách; bốn mùa «Xuân, Hạ, Thu, Đông» có thể lưu bằng mảng A[0..3] hoặc 4 nút liên kết.'
    }
  ],

  visualIntro: {
    zh: '以教材的「春、夏、秋、冬」鏈結串列為例，自由新增頭/尾節點、刪除頭節點或搜尋元素，體會指標如何把分散的節點串連起來。',
    vi: 'Lấy ví dụ 4 mùa «Xuân, Hạ, Thu, Đông» trong giáo trình: thử thêm đầu/cuối, xóa đầu hoặc tìm kiếm để quan sát cách con trỏ nối các nút lại với nhau.'
  },

  sim: {
    type: 'linked-list',
    defaultNodes: ['春', '夏', '秋', '冬'],
    defaultOps: [{ type: 'search', val: '秋' }, { type: 'insertHead', val: '年' }, { type: 'deleteHead' }]
  },

  codeExamples: [
    {
      title: { zh: '兩種儲存結構在 C 語言中的宣告對照', vi: 'So sánh khai báo Danh sách tuần tự và Liên kết trong C' },
      language: 'c',
      code:
`/* 1. Sequential List (Array) */
const char *seasons[4] = {"Spring", "Summer", "Autumn", "Winter"}; /* [1] */

/* 2. Linked List Node */
typedef struct Node {
    const char *data;      /* [2] */
    struct Node *next;     /* [3] */
} Node;`,
      annotations: [
        { marker: '[1]', zh: '陣列一次宣告 4 個連續格位，可用 seasons[2] 立即隨機讀取。', vi: 'Mảng cấp sẵn 4 ô nhớ liên tiếp, đọc thẳng seasons[2] trong O(1).' },
        { marker: '[2]', zh: '資料欄（Data）：存放節點本身的內容。', vi: 'Trường dữ liệu (Data): lưu giá trị của nút.' },
        { marker: '[3]', zh: '指標欄（Link / Next）：記錄下一個節點的記憶體位址，尾節點為 NULL。', vi: 'Trường liên kết (Link/Next): lưu địa chỉ nút kế tiếp; nút cuối bằng NULL.' }
      ]
    }
  ],

  comparison: {
    title: { zh: '循序串列 vs 鏈結串列總覽', vi: 'Tổng quan Danh sách tuần tự vs Danh sách liên kết' },
    headers: [
      { zh: '特性', vi: 'Đặc điểm' },
      { zh: '循序串列（陣列）', vi: 'Danh sách tuần tự (Mảng)' },
      { zh: '鏈結串列（指標）', vi: 'Danh sách liên kết (Con trỏ)' }
    ],
    rows: [
      [
        { zh: '記憶體配置', vi: 'Bố trí bộ nhớ' },
        { zh: '連續、固定大小', vi: 'Liên tục, cố định kích thước' },
        { zh: '非連續、動態增減', vi: 'Không liên tục, cấp phát linh hoạt' }
      ],
      [
        { zh: '隨機讀取第 k 筆', vi: 'Đọc ngẫu nhiên phần tử thứ k' },
        { zh: '快：O(1) 直接索引', vi: 'Nhanh: O(1) qua chỉ số' },
        { zh: '慢：O(n) 從頭走訪', vi: 'Chậm: O(n) duyệt từ đầu' }
      ],
      [
        { zh: '可靠度與額外空間', vi: 'Độ tin cậy & bộ nhớ phụ' },
        { zh: '無指標開銷、可靠度高', vi: 'Không tốn bộ nhớ con trỏ, độ tin cậy cao' },
        { zh: '需額外 Link 空間、指標損毀將遺失資料', vi: 'Tốn thêm vùng nhớ Link; đứt con trỏ gây mất dữ liệu' }
      ]
    ]
  },

  complexity: [
    {
      operation: { zh: '依索引讀取第 k 個元素（陣列 / 鏈結）', vi: 'Đọc phần tử thứ k (Mảng / Liên kết)' },
      time: 'O(1) / O(n)', space: 'O(1)',
      note: { zh: '陣列透過位址公式一步到達；鏈結串列須循序走 k 步', vi: 'Mảng tính thẳng địa chỉ; danh sách liên kết phải đi qua k con trỏ' }
    }
  ],

  applications: [
    {
      title: { zh: '音樂播放清單與瀏覽器歷史', vi: 'Danh sách phát nhạc & lịch sử trình duyệt' },
      zh: '隨時在清單中間插入或移除曲目，並依序跳到下一首／上一首。',
      vi: 'Cho phép chèn, xóa bài hát linh hoạt ở giữa danh sách và chuyển bài kế tiếp.'
    },
    {
      title: { zh: '文字編輯器的每一行文字', vi: 'Quản lý các dòng văn bản trong trình soạn thảo' },
      zh: '按 Enter 換行或刪除整行時，只需在串列中插入或摘除一個節點。',
      vi: 'Khi nhấn Enter tách dòng hoặc xóa dòng, danh sách chỉ cần nối lại liên kết giữa các dòng.'
    }
  ]
};
