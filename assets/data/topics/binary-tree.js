// Topic 15: Binary Tree (二元樹 / Cây nhị phân) — Source: section 6-3, tr.294–298
export const topic = {
  slug: 'binary-tree',
  module: 'tree',
  title: { zh: '二元樹', vi: 'Cây nhị phân' },
  sourceSection: '6-3',
  pages: [294, 298],
  incomplete: false,
  incompleteNote: null,

  summary: {
    zh: '每個節點最多有兩個有次序之子樹（左、右子樹）的樹，掌握 2^(i−1)、2^h−1、n₀=n₂+1 與卡塔蘭數等四大公式。',
    vi: 'Loại cây phổ biến nhất mà mỗi nút có tối đa 2 con phân biệt trái/phải; nắm vững 4 công thức: 2^(i−1), 2^h−1, n₀=n₂+1 và số Catalan.'
  },

  definition: [
    {
      zh: '二元樹（Binary Tree）是分支度小於等於 2 的樹狀結構。與一般樹不同，二元樹「可以是空集合」，且左右子樹「嚴格區分順序」（只有左子與只有右子是兩棵不同的二元樹）。',
      vi: 'Cây nhị phân (Binary Tree) là cây có bậc ≤ 2. Khác với cây tổng quát, cây nhị phân «có thể rỗng» và cây con trái/phải «có phân biệt thứ tự».'
    },
    {
      zh: '若一棵二元樹完全沒有右子節點稱為「左斜曲二元樹（Left-skewed）」；完全沒有左子節點則為「右斜曲二元樹（Right-skewed）」，此時高度為 h 的樹恰有最少的 h 個節點。',
      vi: 'Cây nhị phân hoàn toàn không có con phải gọi là cây lệch trái (Left-skewed), không có con trái gọi là cây lệch phải (Right-skewed) — khi đó cây cao h chỉ có tối thiểu h nút.'
    }
  ],

  traits: [
    {
      zh: '階層節點上限：第 i 階度（根為第 1 階）最多有 `2^(i−1)` 個節點（如第 4 階最多 2³ = 8 個）。',
      vi: 'Số nút tối đa ở mức i (gốc ở mức 1): `2^(i−1)` nút (ví dụ mức 4 tối đa 2³ = 8 nút).'
    },
    {
      zh: '高度總節點上限與最小高度：高度 h 的二元樹最多有 `2^h − 1` 個節點（最少 h 個）；反推含 n 個節點的最小高度為 `⌊log₂n⌋ + 1`（如 25 節點高 5、300 節點高 9）。',
      vi: 'Số nút tối đa khi cao h là `2^h − 1` (tối thiểu h nút); suy ra cây có n nút có chiều cao nhỏ nhất là `⌊log₂n⌋ + 1` (25 nút → 5; 300 nút → 9).'
    },
    {
      zh: '葉節點與分支度 2 關係（必考）：任何非空二元樹恆滿足 `n₀ = n₂ + 1`（葉節點比分支度為 2 的節點多 1 個）。',
      vi: 'Quan hệ nút lá và nút bậc 2 (hay thi): trong mọi cây nhị phân không rỗng luôn có `n₀ = n₂ + 1`.'
    },
    {
      zh: '不同形狀總數（Catalan 數）：n 個節點可排出 `b(n) = C(2n, n) / (n + 1)` 種不同二元樹（n=1→1, n=2→2, n=3→5, n=4→14）。',
      vi: 'Số cây nhị phân khác nhau với n nút (số Catalan): `b(n) = C(2n, n) / (n + 1)` (n=3 → 5 cây; n=4 → 14 cây).'
    }
  ],

  visualIntro: {
    zh: '輸入一組數字建立二元樹，選擇「前序 / 中序 / 後序」三種走訪順序逐步觀察，並即時驗證底部顯示的 `n₀ = n₂ + 1` 性質！',
    vi: 'Nhập dãy số bất kỳ để dựng cây nhị phân, chọn kiểu duyệt Tiền / Trung / Hậu thứ tự từng bước và kiểm chứng ngay công thức `n₀ = n₂ + 1`.'
  },

  sim: {
    type: 'binary-tree',
    defaultValues: [5, 2, 7, 1, 4, 9]
  },

  codeExamples: [
    {
      title: { zh: 'C 語言範例：二元樹三種遞迴走訪（前序、中序、後序）', vi: 'Ví dụ C: 3 phép duyệt cây nhị phân (Tiền / Trung / Hậu thứ tự)' },
      language: 'c',
      code:
`typedef struct BNode { int val; struct BNode *left, *right; } BNode;

void preorder(BNode *t)  { if (t) { printf("%d ", t->val); preorder(t->left); preorder(t->right); } } /* [1] */
void inorder(BNode *t)   { if (t) { inorder(t->left); printf("%d ", t->val); inorder(t->right); } }  /* [2] */
void postorder(BNode *t) { if (t) { postorder(t->left); postorder(t->right); printf("%d ", t->val); } } /* [3] */`,
      annotations: [
        { marker: '[1]', zh: '前序（根→左→右）：先輸出樹根，再依序走訪左、右子樹。', vi: 'Tiền thứ tự (Gốc → Trái → Phải): in gốc trước rồi duyệt hai cây con.' },
        { marker: '[2]', zh: '中序（左→根→右）：在二元搜尋樹（BST）上輸出即為由小到大排序結果。', vi: 'Trung thứ tự (Trái → Gốc → Phải): trên BST sẽ cho dãy tăng dần.' },
        { marker: '[3]', zh: '後序（左→右→根）：適合釋放整棵樹記憶體或計算運算式樹。', vi: 'Hậu thứ tự (Trái → Phải → Gốc): phù hợp giải phóng cây hoặc tính biểu thức.' }
      ]
    }
  ],

  comparison: {
    title: { zh: '二元樹 vs 一般樹的三大差異（教材 tr.294）', vi: '3 điểm khác nhau giữa Cây nhị phân và Cây thường (tr.294)' },
    headers: [
      { zh: '比較項目', vi: 'Tiêu chí' },
      { zh: '二元樹（Binary Tree）', vi: 'Cây nhị phân' },
      { zh: '一般樹（General Tree）', vi: 'Cây thường' }
    ],
    rows: [
      [
        { zh: '是否可為空', vi: 'Có thể rỗng không' },
        { zh: '可以為空集合', vi: 'Có thể là tập rỗng' },
        { zh: '不可為空（至少 1 個根）', vi: 'Không thể rỗng (ít nhất 1 gốc)' }
      ],
      [
        { zh: '節點分支度', vi: 'Bậc của nút' },
        { zh: '0 ≤ d ≤ 2', vi: '0 ≤ d ≤ 2' },
        { zh: 'd ≥ 0（無上限）', vi: 'd ≥ 0 (không giới hạn)' }
      ],
      [
        { zh: '子樹順序', vi: 'Thứ tự cây con' },
        { zh: '嚴格區分左右子樹順序', vi: 'Phân biệt rõ cây con trái và phải' },
        { zh: '子樹不區分左右順序', vi: 'Không phân biệt thứ tự trái/phải' }
      ]
    ]
  },

  complexity: [
    {
      operation: { zh: '前／中／後序走訪', vi: 'Duyệt Tiền / Trung / Hậu thứ tự' },
      time: 'O(n)', space: 'O(h)',
      note: { zh: 'h 介於 ⌊log₂n⌋+1（平衡）與 n（斜曲）之間', vi: 'h nằm giữa ⌊log₂n⌋+1 (cây cân bằng) và n (cây lệch)' }
    }
  ],

  applications: [
    {
      title: { zh: '運算式樹（Expression Tree）', vi: 'Cây biểu thức số học' },
      zh: '內部節點存運算子（+, −, ×, ÷），葉節點存運算元，後序走訪即得後序式。',
      vi: 'Nút trong lưu toán tử, nút lá lưu toán hạng giúp trình biên dịch tính giá trị biểu thức.'
    },
    {
      title: { zh: '霍夫曼編碼與二元搜尋樹', vi: 'Mã hóa nén Huffman & Cây tìm kiếm nhị phân (BST)' },
      zh: '霍夫曼樹依字元頻率建立最短前綴碼；BST 則提供對數級搜尋與排序。',
      vi: 'Cây Huffman dùng nén dữ liệu không mất mát; BST dùng tìm kiếm và quản lý khóa hiệu quả.'
    }
  ]
};
