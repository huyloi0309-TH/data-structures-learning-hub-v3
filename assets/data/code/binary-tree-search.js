// Code Lab — Binary Search Tree Insert & Search (AI supplemental; book missing section 6-5)
export const codeTopic = {
  id: 'binary-tree-search',
  topicId: 'binary-tree-search',
  chapter: 'searching',
  title: { zh: '二元搜尋樹（建立插入與搜尋）', vi: 'Cây tìm kiếm nhị phân BST (Chèn & Tìm kiếm)' },
  source: 'ai',
  lines: [
    { n: 1, code: 'typedef struct BST { int key; struct BST *left, *right; } BST;', note: { zh: '定義 BST 節點：鍵值 key 與左、右子樹指標。', vi: 'Định nghĩa nút BST gồm khóa key và 2 con trỏ left, right.' } },
    { n: 2, code: 'BST *insert_bst(BST *root, int key) {', note: { zh: '依「左 ≤ 根 ≤ 右」規則插入新鍵值。', vi: 'Chèn khóa mới theo bất biến trái <= gốc <= phải.' } },
    { n: 3, code: '    if (root == NULL) {', note: { zh: '抵達空位置時建立新節點。', vi: 'Gặp vị trí trống NULL thì tạo nút mới.' } },
    { n: 4, code: '        BST *n = (BST *)malloc(sizeof(BST));', note: { zh: '動態配置節點記憶體。', vi: 'Cấp phát bộ nhớ cho nút.' } },
    { n: 5, code: '        n->key = key; n->left = n->right = NULL; return n;', note: { zh: '初始化新葉節點並回傳。', vi: 'Gán key và hai con NULL rồi trả về nút mới.' } },
    { n: 6, code: '    }', note: { zh: '結束空樹分支。', vi: 'Kết thúc khối if.' } },
    { n: 7, code: '    if (key < root->key) root->left = insert_bst(root->left, key);', note: { zh: '較小者插入左子樹。', vi: 'Nhỏ hơn gốc → chèn vào cây con trái.' } },
    { n: 8, code: '    else root->right = insert_bst(root->right, key);', note: { zh: '大於等於者插入右子樹。', vi: 'Lớn hơn hoặc bằng gốc → chèn vào cây con phải.' } },
    { n: 9, code: '    return root;', note: { zh: '回傳目前的樹根指標。', vi: 'Trả về con trỏ root.' } },
    { n: 10, code: '}', note: { zh: '結束 insert_bst。', vi: 'Kết thúc insert_bst.' } },
    { n: 11, code: 'BST *search_bst(BST *root, int key) {', note: { zh: '在 BST 中搜尋指定鍵值 key。', vi: 'Tìm khóa key trên cây BST.' } },
    { n: 12, code: '    if (root == NULL || root->key == key) return root;', note: { zh: '找不到 (NULL) 或剛好命中樹根，直接回傳 root。', vi: 'Gặp NULL (không thấy) hoặc khớp khóa tại root thì trả về root.' } },
    { n: 13, code: '    if (key < root->key) return search_bst(root->left, key);', note: { zh: 'key 較小則捨棄右子樹，往左子樹找。', vi: 'key nhỏ hơn → bỏ cây con phải, tìm bên trái.' } },
    { n: 14, code: '    return search_bst(root->right, key);', note: { zh: 'key 較大則捨棄左子樹，往右子樹找。', vi: 'key lớn hơn → bỏ cây con trái, tìm bên phải.' } },
    { n: 15, code: '}', note: { zh: '結束 search_bst。', vi: 'Kết thúc search_bst.' } }
  ],
  exercises: [
    {
      id: 'bst-ex1', level: 1, hidden: [7],
      answers: [['if (key < root->key) root->left = insert_bst(root->left, key);']],
      hint: { zh: '當新鍵值小於目前節點 root->key 時，應插入哪一側並接回指標？', vi: 'Khi `key < root->key`, chèn đệ quy vào `root->left` và gán lại cho `root->left`.' },
      explanation: { zh: '必須把遞迴回傳的新指標接回 root->left，否則新建的葉節點會斷鏈。', vi: 'Phải gán lại `root->left = insert_bst(...)` để nối nút lá mới vào cây.' },
      commonMistakes: [{ zh: '只呼叫 `insert_bst(root->left, key);` 卻忘記寫 `root->left =`。', vi: 'Gọi hàm mà quên gán lại `root->left =`.' }]
    },
    {
      id: 'bst-ex2', level: 1, hidden: [12],
      answers: [['if (root == NULL || root->key == key) return root;', 'if (!root || root->key == key) return root;']],
      hint: { zh: '搜尋函數何時可直接停止並回傳 root？', vi: 'Hai trường hợp dừng ngay của `search_bst`: cây rỗng hoặc tìm thấy.' },
      explanation: { zh: 'root == NULL 代表失敗、root->key == key 代表成功，兩者都直接回傳 root。', vi: 'Cả hai trường hợp `root == NULL` và `root->key == key` đều trả về `root`.' },
      commonMistakes: [{ zh: '把 `root->key == key` 寫在 `root == NULL` 前面（空指標解參考當機）。', vi: 'Đặt `root->key == key` trước `root == NULL` gây lỗi đọc NULL.' }]
    },
    {
      id: 'bst-ex3', level: 2, hidden: [13, 14],
      answers: [
        ['if (key < root->key) return search_bst(root->left, key);'],
        ['return search_bst(root->right, key);', 'else return search_bst(root->right, key);']
      ],
      hint: { zh: '寫出根據 key 與 root->key 大小決定往左或往右搜尋的兩行。', vi: 'Điền 2 dòng rẽ nhánh tìm trái (`key < root->key`) và tìm phải.' },
      explanation: { zh: '依 BST 性質每次比較排除半邊子樹，平均只需 O(log₂n)。', vi: 'So sánh tại gốc để loại bỏ hẳn một cây con.' },
      commonMistakes: [{ zh: '左右方向寫反，或遞迴呼叫忘記 `return`。', vi: 'Đảo ngược hướng trái/phải hoặc quên `return`.' }]
    },
    {
      id: 'bst-ex4', level: 2, hidden: [7, 8],
      answers: [
        ['if (key < root->key) root->left = insert_bst(root->left, key);'],
        ['else root->right = insert_bst(root->right, key);']
      ],
      hint: { zh: '補齊 BST 插入時的左右子樹遞迴指派。', vi: 'Điền hai nhánh gán lại con trái và con phải khi chèn BST.' },
      explanation: { zh: '小於走左、大於等於走右，維持「左 ≤ 根 ≤ 右」結構。', vi: 'Nhỏ hơn sang trái, lớn hơn hoặc bằng sang phải.' },
      commonMistakes: [{ zh: '忘記 `root->left =` 與 `root->right =` 的賦值。', vi: 'Quên gán lại con trỏ `root->left` / `root->right`.' }]
    },
    {
      id: 'bst-ex5', level: 3, hidden: [12, 13, 14],
      answers: [
        ['if (root == NULL || root->key == key) return root;', 'if (!root || root->key == key) return root;'],
        ['if (key < root->key) return search_bst(root->left, key);'],
        ['return search_bst(root->right, key);', 'else return search_bst(root->right, key);']
      ],
      hint: { zh: '獨立寫出完整的 search_bst 函數主體（三行）。', vi: 'Tự viết trọn vẹn thân hàm `search_bst` (3 dòng).' },
      explanation: { zh: '涵蓋終止條件與左右子樹分歧，是期末考極常見的標準手寫題。', vi: 'Đủ mốc dừng và hai nhánh rẽ trái/phải của BST.' },
      commonMistakes: [{ zh: '比較方向反轉或空指標判斷順序錯置。', vi: 'Sai thứ tự kiểm tra `root == NULL`.' }]
    }
  ],
  trace: {
    input: 'Insert [5, 7, 9, 2, 1, 4], search 9',
    steps: [
      { zh: '比對根 5：9 > 5 → 往右子樹 7', vi: 'So gốc 5: 9 > 5 → sang phải 7' },
      { zh: '比對 7：9 > 7 → 往右子樹 9', vi: 'So 7: 9 > 7 → sang phải 9' },
      { zh: '比對 9：9 == 9 → 找到（共 3 次）', vi: 'So 9: 9 == 9 → tìm thấy (3 lần so sánh)' }
    ]
  }
};
