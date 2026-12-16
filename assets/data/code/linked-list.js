// Code Lab — Singly Linked List (AI supplemental standard C implementation; book missing tr.276-283)
export const codeTopic = {
  id: 'linked-list',
  topicId: 'linked-list',
  chapter: 'list',
  title: { zh: '單向鏈結串列（走訪與頭尾插入）', vi: 'Danh sách liên kết đơn (Duyệt & Chèn đầu/cuối)' },
  source: 'ai',
  lines: [
    { n: 1, code: 'typedef struct Node { int data; struct Node *next; } Node;', note: { zh: '單向鏈結節點：資料欄 + 指向下一節點的 next 指標。', vi: 'Nút liên kết đơn: trường data và con trỏ next.' } },
    { n: 2, code: 'Node *insert_head(Node *head, int val) {', note: { zh: '在串列最前端插入新節點（O(1)）。', vi: 'Chèn nút mới vào đầu danh sách (O(1)).' } },
    { n: 3, code: '    Node *p = (Node *)malloc(sizeof(Node));', note: { zh: '配置新節點空間。', vi: 'Cấp phát bộ nhớ cho nút mới.' } },
    { n: 4, code: '    p->data = val;', note: { zh: '存入資料值。', vi: 'Gán giá trị vào nút.' } },
    { n: 5, code: '    p->next = head;', note: { zh: '將新節點的 next 接上原本的頭節點。', vi: 'Nối p->next trỏ vào nút đầu hiện tại (head).' } },
    { n: 6, code: '    return p;', note: { zh: '新節點 p 成為新的 head。', vi: 'Trả về p làm head mới.' } },
    { n: 7, code: '}', note: { zh: '結束 insert_head。', vi: 'Kết thúc insert_head.' } },
    { n: 8, code: 'int count_nodes(Node *head) {', note: { zh: '從頭走訪並計算串列節點個數（O(n)）。', vi: 'Duyệt từ đầu để đếm số nút (O(n)).' } },
    { n: 9, code: '    int cnt = 0;', note: { zh: '初始化計數器。', vi: 'Khởi tạo biến đếm cnt = 0.' } },
    { n: 10, code: '    for (Node *cur = head; cur != NULL; cur = cur->next) cnt++;', note: { zh: '順著 cur->next 逐一前進直到 NULL。', vi: 'Di chuyển cur = cur->next cho đến khi gặp NULL.' } },
    { n: 11, code: '    return cnt;', note: { zh: '回傳節點總數。', vi: 'Trả về tổng số nút.' } },
    { n: 12, code: '}', note: { zh: '結束 count_nodes。', vi: 'Kết thúc count_nodes.' } }
  ],
  exercises: [
    {
      id: 'll-ex1', level: 1, hidden: [5],
      answers: [['p->next = head;']],
      hint: { zh: '新節點 p 的指標應該指向誰才不會斷鏈？', vi: 'Con trỏ `p->next` phải nối vào đâu trước khi trả về `p`?' },
      explanation: { zh: 'p->next = head 把原本整條串列接在新節點後面。', vi: '`p->next = head;` nối toàn bộ danh sách cũ vào sau nút mới `p`.' },
      commonMistakes: [{ zh: '設成 `p->next = NULL` 會遺失原本的串列。', vi: 'Đặt `p->next = NULL` làm mất hết các nút cũ.' }]
    },
    {
      id: 'll-ex2', level: 1, hidden: [6],
      answers: [['return p;']],
      hint: { zh: '前端插入後，新的頭指標是哪個節點？', vi: 'Sau khi chèn đầu, nút nào trở thành `head` mới?' },
      explanation: { zh: '回傳 p 讓呼叫端更新 head = insert_head(head, val)。', vi: 'Trả về `p` để cập nhật `head` mới.' },
      commonMistakes: [{ zh: '誤回傳 head（新節點未被接上）。', vi: 'Trả nhầm `head` cũ.' }]
    },
    {
      id: 'll-ex3', level: 1, hidden: [10],
      answers: [['for (Node *cur = head; cur != NULL; cur = cur->next) cnt++;', 'for (Node *cur = head; cur; cur = cur->next) cnt++;']],
      hint: { zh: '鏈結串列走訪迴圈：從 head 開始，終止條件 cur != NULL，步進 cur = cur->next。', vi: 'Vòng lặp duyệt từ `head`, điều kiện `cur != NULL`, bước nhảy `cur = cur->next`.' },
      explanation: { zh: '鏈結串列不能寫 cur++，必須順著指標 cur = cur->next 前進。', vi: 'Phải đi theo con trỏ `cur = cur->next` chứ không dùng `cur++` như mảng.' },
      commonMistakes: [{ zh: '誤寫成 `cur++`（指標算術錯跳到垃圾位址）。', vi: 'Viết nhầm `cur++` thay vì `cur = cur->next`.' }]
    },
    {
      id: 'll-ex4', level: 2, hidden: [4, 5],
      answers: [
        ['p->data = val;'],
        ['p->next = head;']
      ],
      hint: { zh: '填入新節點 p 的資料與鏈結設定。', vi: 'Điền hai lệnh thiết lập `data` và `next` cho nút mới `p`.' },
      explanation: { zh: '先存資料 val，再將 p->next 指向舊 head。', vi: 'Gán `p->data = val;` rồi nối `p->next = head;`.' },
      commonMistakes: [{ zh: '把 `p->next = head` 寫成 `head = p->next`。', vi: 'Viết ngược thành `head = p->next`.' }]
    },
    {
      id: 'll-ex5', level: 3, hidden: [5, 6, 10],
      answers: [
        ['p->next = head;'],
        ['return p;'],
        ['for (Node *cur = head; cur != NULL; cur = cur->next) cnt++;', 'for (Node *cur = head; cur; cur = cur->next) cnt++;']
      ],
      hint: { zh: '完成前端插入接鏈（5–6）與串列走訪計數（10）。', vi: 'Hoàn thành nối đầu danh sách (5–6) và vòng lặp duyệt (10).' },
      explanation: { zh: '掌握鏈結串列最重要的兩個動作：改指標插頭與順指標走訪。', vi: 'Hai thao tác cốt lõi của danh sách liên kết: đổi con trỏ đầu và duyệt theo `next`.' },
      commonMistakes: [{ zh: '在走訪迴圈中誤用 `cur++`。', vi: 'Dùng `cur++` trong vòng lặp duyệt.' }]
    }
  ],
  trace: {
    input: 'head = NULL; head = insert_head(head, 20); head = insert_head(head, 10);',
    steps: [
      { zh: 'insert_head(NULL, 20) → [20] -> NULL', vi: 'insert_head(NULL, 20) → [20] -> NULL' },
      { zh: 'insert_head([20], 10) → [10] -> [20] -> NULL', vi: 'insert_head([20], 10) → [10] -> [20] -> NULL' },
      { zh: 'count_nodes(head) 走訪 10 → 20 → NULL，回傳 2', vi: 'count_nodes(head) duyệt 10 → 20 → NULL, trả về 2' }
    ]
  }
};
