// Code Lab — Binary Tree (struct BNode, traversals, count nodes/leaves, height) — AI supplemental standard C
export const codeTopic = {
  id: 'binary-tree',
  topicId: 'binary-tree',
  chapter: 'tree',
  title: { zh: '二元樹（走訪、計數與樹高）', vi: 'Cây nhị phân (Duyệt, đếm nút/lá & chiều cao)' },
  source: 'ai',
  lines: [
    { n: 1, code: 'typedef struct BNode { int val; struct BNode *left, *right; } BNode;', note: { zh: '定義二元樹節點：資料與左右子樹指標。', vi: 'Định nghĩa nút cây nhị phân gồm giá trị và 2 con trỏ trái/phải.' } },
    { n: 2, code: 'void inorder(BNode *t) {', note: { zh: '中序走訪：左子樹 → 樹根 → 右子樹。', vi: 'Duyệt trung thứ tự: Trái → Gốc → Phải.' } },
    { n: 3, code: '    if (t == NULL) return;', note: { zh: '空子樹直接返回。', vi: 'Cây con rỗng thì dừng.' } },
    { n: 4, code: '    inorder(t->left);', note: { zh: '先遞迴走訪左子樹。', vi: 'Duyệt đệ quy cây con trái trước.' } },
    { n: 5, code: '    printf("%d ", t->val);', note: { zh: '輸出目前節點值。', vi: 'In giá trị nút hiện tại.' } },
    { n: 6, code: '    inorder(t->right);', note: { zh: '再遞迴走訪右子樹。', vi: 'Duyệt đệ quy cây con phải.' } },
    { n: 7, code: '}', note: { zh: '結束 inorder。', vi: 'Kết thúc inorder.' } },
    { n: 8, code: 'int count_leaves(BNode *t) {', note: { zh: '計算終端節點（樹葉，分支度為 0）個數。', vi: 'Đếm số nút lá (bậc bằng 0).' } },
    { n: 9, code: '    if (t == NULL) return 0;', note: { zh: '空樹有 0 片樹葉。', vi: 'Cây rỗng có 0 nút lá.' } },
    { n: 10, code: '    if (t->left == NULL && t->right == NULL) return 1;', note: { zh: '左右皆空代表此節點為樹葉，回傳 1。', vi: 'Cả hai con đều NULL là nút lá → trả 1.' } },
    { n: 11, code: '    return count_leaves(t->left) + count_leaves(t->right);', note: { zh: '加總左右子樹的樹葉數量。', vi: 'Cộng số nút lá của cây con trái và phải.' } },
    { n: 12, code: '}', note: { zh: '結束 count_leaves。', vi: 'Kết thúc count_leaves.' } },
    { n: 13, code: 'int tree_height(BNode *t) {', note: { zh: '計算二元樹高度（空樹為 0，根為 1）。', vi: 'Tính chiều cao cây nhị phân (rỗng = 0, gốc = 1).' } },
    { n: 14, code: '    if (t == NULL) return 0;', note: { zh: '空節點高度為 0。', vi: 'Nút rỗng cao 0.' } },
    { n: 15, code: '    int lh = tree_height(t->left);', note: { zh: '求左子樹高度。', vi: 'Tính chiều cao cây con trái.' } },
    { n: 16, code: '    int rh = tree_height(t->right);', note: { zh: '求右子樹高度。', vi: 'Tính chiều cao cây con phải.' } },
    { n: 17, code: '    return 1 + (lh > rh ? lh : rh);', note: { zh: '取較深子樹高度加上本層 1。', vi: 'Lấy chiều cao nhánh lớn hơn cộng thêm 1 tầng.' } },
    { n: 18, code: '}', note: { zh: '結束 tree_height。', vi: 'Kết thúc tree_height.' } }
  ],
  exercises: [
    {
      id: 'bt-ex1', level: 1, hidden: [10],
      answers: [['if (t->left == NULL && t->right == NULL) return 1;', 'if (!t->left && !t->right) return 1;']],
      hint: { zh: '如何判斷節點 t 是分支度為 0 的樹葉？', vi: 'Điều kiện nào kiểm tra nút `t` không có cả con trái lẫn con phải?' },
      explanation: { zh: '只有當左指標與右指標同時為 NULL 時，才是樹葉節點。', vi: 'Nút lá phải thỏa mãn đồng thời `t->left == NULL && t->right == NULL`.' },
      commonMistakes: [{ zh: '把 `&&` 寫成 `||`（只要缺一邊子樹就當成葉子是錯的）。', vi: 'Dùng nhầm `||` thay vì `&&` (nút bậc 1 sẽ bị đếm nhầm là lá).' }]
    },
    {
      id: 'bt-ex2', level: 1, hidden: [17],
      answers: [['return 1 + (lh > rh ? lh : rh);', 'return (lh > rh ? lh : rh) + 1;']],
      hint: { zh: '樹高 = 1 加上左右子樹高度的較大值（max）。', vi: 'Chiều cao = 1 cộng giá trị lớn hơn giữa `lh` và `rh`.' },
      explanation: { zh: '根到最深葉節點的最長路徑取決於較高的那側子樹。', vi: 'Chiều cao tính theo nhánh sâu nhất cộng thêm tầng hiện tại (1).' },
      commonMistakes: [{ zh: '誤把左右高度相加 `lh + rh` 而非取最大值。', vi: 'Cộng `lh + rh` thay vì lấy `max(lh, rh)`.' }]
    },
    {
      id: 'bt-ex3', level: 2, hidden: [4, 6],
      answers: [
        ['inorder(t->left);'],
        ['inorder(t->right);']
      ],
      hint: { zh: '中序走訪順序為：左 → 印根 → 右。', vi: 'Trung thứ tự: duyệt trái trước (dòng 4), in gốc, duyệt phải sau (dòng 6).' },
      explanation: { zh: '第 4 行走訪左子樹、第 5 行輸出、第 6 行走訪右子樹。', vi: 'Dòng 4 gọi `inorder(t->left);`, dòng 6 gọi `inorder(t->right);`.' },
      commonMistakes: [{ zh: '順序寫反變成反中序（右→根→左）。', vi: 'Đảo trái và phải làm thứ tự bị ngược.' }]
    },
    {
      id: 'bt-ex4', level: 2, hidden: [9, 11],
      answers: [
        ['if (t == NULL) return 0;', 'if (!t) return 0;'],
        ['return count_leaves(t->left) + count_leaves(t->right);']
      ],
      hint: { zh: '補齊計數葉節點函數的空樹基底與遞迴加總。', vi: 'Điền điều kiện cây rỗng (9) và cộng số lá hai nhánh con (11).' },
      explanation: { zh: '空指標回 0、葉子回 1、內部節點回傳左右樹葉總和。', vi: 'Rỗng trả 0, lá trả 1, nút trong trả tổng lá trái + phải.' },
      commonMistakes: [{ zh: '漏寫空樹檢查導致存取 NULL->left 當機。', vi: 'Quên kiểm tra `t == NULL` gây lỗi truy cập NULL.' }]
    },
    {
      id: 'bt-ex5', level: 3, hidden: [14, 15, 17],
      answers: [
        ['if (t == NULL) return 0;', 'if (!t) return 0;'],
        ['int lh = tree_height(t->left);'],
        ['return 1 + (lh > rh ? lh : rh);', 'return (lh > rh ? lh : rh) + 1;']
      ],
      hint: { zh: '完成求樹高的三個關鍵行：空樹高度 0、左子樹高、回傳 1 + max(lh, rh)。', vi: 'Hoàn thiện hàm chiều cao: mốc rỗng 0 (14), cao trái (15), trả `1 + max(lh, rh)` (17).' },
      explanation: { zh: '遞迴計算兩側子樹高度後取較大值加 1。', vi: 'Tính chiều cao hai cây con rồi lấy nhánh lớn hơn cộng 1.' },
      commonMistakes: [{ zh: '忘記加 1 或寫成 `lh + rh`。', vi: 'Quên `+ 1` hoặc cộng cả hai nhánh.' }]
    }
  ],
  trace: {
    input: 'Tree: 5 -> (2, 7), 2 -> (1, 4)',
    steps: [
      { zh: 'inorder：1 → 2 → 4 → 5 → 7（由小到大）', vi: 'inorder: 1 → 2 → 4 → 5 → 7 (tăng dần)' },
      { zh: 'count_leaves：葉子 {1, 4, 7} 共 3 片', vi: 'count_leaves: 3 lá {1, 4, 7}' },
      { zh: 'tree_height：1 + max(2, 1) = 3', vi: 'tree_height: 1 + max(2, 1) = 3' }
    ]
  }
};
