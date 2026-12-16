// Topic 24: Binary Tree Search (二元樹搜尋法 / Tìm kiếm cây nhị phân) — Source: section 9-4, tr.519–521
export const topic = {
  slug: 'binary-tree-search',
  module: 'searching',
  title: { zh: '二元樹搜尋法', vi: 'Tìm kiếm cây nhị phân' },
  sourceSection: '9-4',
  pages: [519, 521],
  incomplete: true,
  incompleteNote: {
    zh: '教材原檔提及建樹細部說明位於第 6-5 節（掃描檔未含），本課已依第 9-4 節原範例完整呈現建樹與搜尋步驟。',
    vi: 'Sách gốc dẫn chiếu cách dựng cây chi tiết ở mục 6-5 (không có trong file scan); bài này đã trình bày đủ quy trình dựng cây BST và tìm kiếm theo đúng ví dụ mục 9-4.'
  },

  summary: {
    zh: '先建立滿足「左子樹 ≤ 樹根 ≤ 右子樹」的二元搜尋樹（BST），搜尋效率介於循序與二分之間，且插入刪除只需改少數指標。',
    vi: 'Xây dựng Cây tìm kiếm nhị phân (BST) thỏa «trái ≤ gốc ≤ phải»; hiệu suất nằm giữa tuần tự và nhị phân, chèn/xóa chỉ cần đổi ít con trỏ.'
  },

  definition: [
    {
      zh: '二元樹搜尋法（Binary Tree Search）先將資料依序建立成一棵「二元搜尋樹（Binary Search Tree, BST）」，使樹中每個節點都滿足不變條件：**左子樹的值 ≤ 樹根的值 ≤ 右子樹的值**。',
      vi: 'Tìm kiếm cây nhị phân (Binary Tree Search) trước hết dựng dữ liệu thành Cây tìm kiếm nhị phân (BST) thỏa mãn bất biến tại mọi nút: **cây con trái ≤ gốc ≤ cây con phải**.'
    },
    {
      zh: '搜尋目標鍵值時，從樹根出發比較：相等即成功；若鍵值大於節點值就捨棄左子樹、往右子樹走；若小於節點值就捨棄右子樹、往左子樹走，直到找到或遇見 NULL 失敗。',
      vi: 'Khi tìm khóa: so với nút gốc, bằng nhau thì xong; lớn hơn thì bỏ cây con trái đi sang phải; nhỏ hơn thì bỏ cây con phải đi sang trái cho đến khi thấy hoặc gặp NULL.'
    }
  ],

  traits: [
    {
      zh: '效能定位（必考）：二元樹搜尋法的效率介於「循序搜尋法」與「二分搜尋法」之間。',
      vi: 'Vị trí hiệu suất (hay thi): nằm giữa Tìm kiếm tuần tự và Tìm kiếm nhị phân.'
    },
    {
      zh: '動態維護優勢：因為採鏈結指標表示，插入與刪除資料時只需更改少數指標，不必像有序陣列搬移大量元素。',
      vi: 'Ưu điểm động: chèn và xóa nút chỉ cần đổi ít con trỏ, không phải dịch chuyển cả mảng.'
    },
    {
      zh: '時間複雜度：平均 O(log₂n)、最佳 O(1)；但若輸入資料已排序導致建出斜曲二元樹，最壞情況會退化為 O(n)。',
      vi: 'Độ phức tạp thời gian: trung bình `O(log₂n)`, tốt nhất `O(1)`; trường hợp xấu nhất (cây lệch hẳn một bên) là `O(n)`.'
    }
  ],

  visualIntro: {
    zh: '重現教材 tr.521 範例：以 `A = [5, 7, 9, 2, 1, 4]` 依序建立二元搜尋樹，搜尋 `9` 或 `4`（皆為 3 次比較），或自行輸入數列與搜尋目標！',
    vi: 'Mô phỏng ví dụ trang 521 với mảng `A = [5, 7, 9, 2, 1, 4]`: thử tìm `9` hoặc `4` (đều mất 3 lần so sánh), hoặc nhập mảng và khóa bất kỳ.'
  },

  sim: {
    type: 'bst-search',
    defaultValues: [5, 7, 9, 2, 1, 4],
    defaultKey: 9
  },

  codeExamples: [
    {
      title: { zh: 'C 語言範例：二元搜尋樹（BST）搜尋函式', vi: 'Ví dụ C: Hàm tìm kiếm trên Cây tìm kiếm nhị phân (BST)' },
      language: 'c',
      code:
`BNode *bst_search(BNode *root, int key) {
    BNode *cur = root;
    while (cur != NULL) {                /* [1] */
        if (key == cur->val) return cur; /* [2] */
        if (key < cur->val) cur = cur->left;  /* [3] */
        else cur = cur->right;                /* [4] */
    }
    return NULL;
}`,
      annotations: [
        { marker: '[1]', zh: '從樹根往下追蹤，遇見 NULL 代表找不到。', vi: 'Đi từ gốc xuống, gặp NULL nghĩa là không tồn tại.' },
        { marker: '[2]', zh: '鍵值等於目前節點，搜尋成功回傳該節點指標。', vi: 'Khớp khóa ở nút hiện tại → tìm thấy.' },
        { marker: '[3]', zh: '鍵值較小，依 BST 性質只可能在左子樹。', vi: 'Khóa nhỏ hơn → chắc chắn chỉ nằm ở cây con trái.' },
        { marker: '[4]', zh: '鍵值較大，依 BST 性質只可能在右子樹。', vi: 'Khóa lớn hơn → chắc chắn chỉ nằm ở cây con phải.' }
      ]
    }
  ],

  comparison: {
    title: { zh: '二元搜尋樹 vs 排序陣列（二分搜尋）取捨', vi: 'So sánh Cây tìm kiếm nhị phân (BST) vs Mảng đã sắp (Tìm nhị phân)' },
    headers: [
      { zh: '比較面向', vi: 'Tiêu chí' },
      { zh: '二元搜尋樹（BST）', vi: 'Cây tìm kiếm nhị phân (BST)' },
      { zh: '排序陣列 + 二分搜尋', vi: 'Mảng đã sắp + Tìm nhị phân' }
    ],
    rows: [
      [{ zh: '插入／刪除資料', vi: 'Chèn / xóa dữ liệu' }, { zh: '只需更改少數指標（平均 O(log n)）', vi: 'Chỉ đổi ít con trỏ (trung bình O(log n))' }, { zh: '須搬移大量陣列元素（O(n)）', vi: 'Phải dịch chuyển nhiều phần tử (O(n))' }],
      [{ zh: '最壞搜尋時間', vi: 'Tìm kiếm xấu nhất' }, { zh: 'O(n)（退化為斜曲樹）', vi: 'O(n) (khi cây bị lệch)' }, { zh: '恆為 O(log₂n)', vi: 'Luôn ổn định O(log₂n)' }],
      [{ zh: '額外記憶體', vi: 'Bộ nhớ phụ' }, { zh: '每節點多兩個左右指標', vi: 'Mỗi nút thêm 2 con trỏ trái/phải' }, { zh: '無指標開銷', vi: 'Không tốn bộ nhớ con trỏ' }]
    ]
  },

  complexity: [
    {
      operation: { zh: 'BST 搜尋（最佳 / 平均 / 最壞）', vi: 'Tìm trên BST (Tốt nhất / Trung bình / Xấu nhất)' },
      time: 'O(1) / O(log₂n) / O(n)', space: 'O(1)',
      note: { zh: '搭配 AVL 或紅黑樹自動平衡即可保證最壞 O(log n)', vi: 'Kết hợp cân bằng tự động (AVL / Red-Black) sẽ đảm bảo xấu nhất O(log n)' }
    }
  ],

  applications: [
    {
      title: { zh: 'C++ `std::map` / `std::set` 與資料庫索引（B-Tree）', vi: 'Cấu trúc `std::map`/`std::set` & Chỉ mục cơ sở dữ liệu' },
      zh: '以平衡搜尋樹同時支援動態新增、刪除與高速範圍查詢。',
      vi: 'Hỗ trợ đồng thời thêm, xóa động và tìm kiếm theo khoảng giá trị với tốc độ logarit.'
    },
    {
      title: { zh: '符號表（Symbol Table）', vi: 'Bảng ký hiệu trong trình biên dịch' },
      zh: '編譯器在解析程式碼時動態註冊變數名稱並快速查詢型態資訊。',
      vi: 'Trình biên dịch lưu và tra cứu nhanh tên biến, kiểu dữ liệu trong quá trình biên dịch.'
    }
  ]
};
