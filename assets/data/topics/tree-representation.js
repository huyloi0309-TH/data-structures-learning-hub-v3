// Topic 14: Tree Representation (樹狀結構表示法 / Cách biểu diễn cây) — Source: section 6-2, tr.290–293
export const topic = {
  slug: 'tree-representation',
  module: 'tree',
  title: { zh: '樹狀結構表示法', vi: 'Cách biểu diễn cây' },
  sourceSection: '6-2',
  pages: [290, 293],
  incomplete: false,
  incompleteNote: null,

  summary: {
    zh: '分析直接用 k-Link 鏈結串列表示一般樹的空間浪費公式 (k−1)/k，理解為何將一般樹轉為二元樹儲存。',
    vi: 'Phân tích công thức lãng phí con trỏ (k−1)/k khi lưu cây bậc k bằng Linked List và lý do chuyển cây tổng quát sang cây nhị phân.'
  },

  definition: [
    {
      zh: '要在記憶體中儲存一棵分支度為 k、共 n 個節點的一般樹，最直覺的方法是讓每個節點配置「1 個 Data 欄 + k 個 Link 指標欄」，未使用的指標填 NULL。',
      vi: 'Cách trực tiếp để lưu cây bậc k gồm n nút bằng danh sách liên kết là cấp cho mỗi nút «1 trường Data + k trường con trỏ Link»; các con trỏ không dùng trỏ NULL.'
    },
    {
      zh: '然而這種做法會浪費極大量記憶體：總共配置 n×k 個 Link，但全樹實際只用到 n−1 個（對應 n−1 條邊），多達 n×k − (n−1) 個指標都是浪費的 NULL！',
      vi: 'Nhược điểm lớn là lãng phí bộ nhớ nghiêm trọng: tổng số Link là n×k nhưng chỉ có đúng n−1 Link được sử dụng, nên có tới n×k − (n−1) con trỏ trỏ NULL vô ích.'
    }
  ],

  traits: [
    {
      zh: '四大必考公式（tr.293）：總 Link 數 = `n × k`；有效 Link 數 = `n − 1`；浪費 Link 數 = `n × k − (n − 1)`；浪費比例 ≈ `(k − 1) / k`。',
      vi: '4 công thức hay thi (tr.293): Tổng Link = `n × k`; Link có dùng = `n − 1`; Link lãng phí = `n × k − (n − 1)`; Tỉ lệ lãng phí ≈ `(k − 1) / k`.'
    },
    {
      zh: '分支度愈大愈浪費：k = 2 浪費約 1/2（50%）；k = 3 浪費約 2/3（67%）；k = 4 浪費約 3/4（75%）。',
      vi: 'Bậc k càng lớn càng lãng phí: k = 2 lãng phí ~1/2; k = 3 lãng phí ~2/3; k = 4 lãng phí ~3/4.'
    },
    {
      zh: '改善策略：因為 k = 2 時浪費比例最低，實務常將一般樹以「左子右兄法」轉換成二元樹（Binary Tree）再儲存。',
      vi: 'Cách cải thiện: vì k = 2 có tỉ lệ lãng phí thấp nhất, ta thường chuyển cây tổng quát thành cây nhị phân (con trái – anh em phải) rồi mới lưu.'
    }
  ],

  visualIntro: {
    zh: '輸入節點數 n 與分支度 k，逐步計算總 Link 數、已用 Link（綠）與浪費的 NULL Link（紅），直觀驗證 `(k−1)/k` 浪費比例！',
    vi: 'Nhập số nút n và bậc k của cây để tính trực quan tổng số Link, số Link có dùng (xanh lá) và số Link NULL bị lãng phí (đỏ).'
  },

  sim: { type: 'tree-waste' },

  codeExamples: [
    {
      title: { zh: 'C 語言對照：固定 k-Link 節點 vs 二元樹（左子右兄）節點', vi: 'So sánh cấu trúc nút k-Link cố định vs Cây nhị phân trong C' },
      language: 'c',
      code:
`/* Direct k-ary node: wastes ~(k-1)/k links */
typedef struct KNode {
    int data;
    struct KNode *link[4];     /* [1] */
} KNode;

/* Binary representation: only 2 links per node */
typedef struct BNode {
    int data;
    struct BNode *firstChild;  /* [2] */
    struct BNode *nextSibling; /* [3] */
} BNode;`,
      annotations: [
        { marker: '[1]', zh: '當 k = 4 時每個節點固定佔用 4 個指標，約 3/4 的空間為 NULL。', vi: 'Với k = 4, mỗi nút giữ sẵn 4 con trỏ nên khoảng 3/4 bị bỏ trống (NULL).' },
        { marker: '[2]', zh: '左指標指向第一個子節點。', vi: 'Con trỏ trái trỏ tới nút con đầu tiên.' },
        { marker: '[3]', zh: '右指標指向下一個兄弟節點，將任意一般樹壓成 k = 2。', vi: 'Con trỏ phải trỏ tới nút anh em kế tiếp, đưa mọi cây về bậc 2.' }
      ]
    }
  ],

  comparison: {
    title: { zh: '不同分支度 k 的 Link 浪費比例對照表', vi: 'Bảng tỉ lệ lãng phí Link theo bậc k của cây' },
    headers: [
      { zh: '分支度 k', vi: 'Bậc k' },
      { zh: '浪費比例公式 (k−1)/k', vi: 'Tỉ lệ lãng phí (k−1)/k' },
      { zh: '範例（n = 6 節點）', vi: 'Ví dụ (n = 6 nút)' }
    ],
    rows: [
      [
        { zh: 'k = 2（二元樹）', vi: 'k = 2 (Cây nhị phân)' },
        { zh: '約 1/2（50%）', vi: 'Khoảng 1/2 (50%)' },
        { zh: '總 12、用 5、浪費 7', vi: 'Tổng 12, dùng 5, lãng phí 7' }
      ],
      [
        { zh: 'k = 3', vi: 'k = 3' },
        { zh: '約 2/3（67%）', vi: 'Khoảng 2/3 (67%)' },
        { zh: '總 18、用 5、浪費 13', vi: 'Tổng 18, dùng 5, lãng phí 13' }
      ],
      [
        { zh: 'k = 4', vi: 'k = 4' },
        { zh: '約 3/4（75%）', vi: 'Khoảng 3/4 (75%)' },
        { zh: '總 24、用 5、浪費 19', vi: 'Tổng 24, dùng 5, lãng phí 19' }
      ]
    ]
  },

  complexity: [
    {
      operation: { zh: 'k-Link 鏈結表示法空間需求', vi: 'Bộ nhớ biểu diễn k-Link' },
      time: 'O(1)', space: 'O(n · k)',
      note: { zh: '與節點數 n 及最大分支度 k 成正比', vi: 'Tỉ lệ thuận với tích n × k' }
    }
  ],

  applications: [
    {
      title: { zh: '編譯器抽象語法樹（AST）', vi: 'Cây cú pháp trừu tượng (AST) trong trình biên dịch' },
      zh: '節點子數不定，常以「左子右兄」二元指標或動態子陣列儲存以省空間。',
      vi: 'Dùng biểu diễn con trái – anh em phải để lưu cây đa nhánh gọn gàng.'
    },
    {
      title: { zh: 'DOM 網頁節點樹', vi: 'Cây phần tử DOM trong trình duyệt web' },
      zh: '瀏覽器內部即透過 `firstChild` 與 `nextSibling` 鏈結來管理任意數量的子標籤。',
      vi: 'Trình duyệt quản lý các thẻ HTML bằng cặp con trỏ `firstChild` và `nextSibling`.'
    }
  ]
};
