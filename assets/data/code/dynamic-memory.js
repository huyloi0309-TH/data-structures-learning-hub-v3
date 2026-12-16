// Code Lab — Dynamic Memory Allocation with malloc/free & delete head (section 5-3, tr.268-270)
export const codeTopic = {
  id: 'dynamic-memory',
  topicId: 'dynamic-memory',
  chapter: 'list',
  title: { zh: '動態記憶體配置（malloc / free 與刪除頭節點）', vi: 'Cấp phát động (malloc / free & xóa nút đầu)' },
  source: 'book',
  lines: [
    { n: 1, code: 'typedef struct Node { int data; struct Node *next; } Node;', note: { zh: '定義動態串列節點結構：資料欄 + 指標欄。', vi: 'Định nghĩa struct Node gồm trường dữ liệu và con trỏ next.' } },
    { n: 2, code: 'Node *create_node(int val) {', note: { zh: '在執行期動態配置一個新節點。', vi: 'Cấp phát động một nút mới lúc chạy chương trình.' } },
    { n: 3, code: '    Node *p = (Node *)malloc(sizeof(Node));', note: { zh: '向作業系統請求一塊大小為 sizeof(Node) 的記憶體。', vi: 'Gọi malloc(sizeof(Node)) để xin hệ điều hành cấp bộ nhớ.' } },
    { n: 4, code: '    if (p == NULL) return NULL;', note: { zh: '檢查配置是否成功，失敗則回傳 NULL。', vi: 'Kiểm tra nếu cấp phát thất bại (p == NULL) thì trả NULL.' } },
    { n: 5, code: '    p->data = val;', note: { zh: '寫入節點資料欄。', vi: 'Gán giá trị vào trường data của nút.' } },
    { n: 6, code: '    p->next = NULL;', note: { zh: '新節點的指標欄預設指向 NULL。', vi: 'Khởi tạo con trỏ next trỏ NULL.' } },
    { n: 7, code: '    return p;', note: { zh: '回傳配置完成的新節點指標。', vi: 'Trả về con trỏ tới nút mới.' } },
    { n: 8, code: '}', note: { zh: '結束 create_node。', vi: 'Kết thúc hàm create_node.' } },
    { n: 9, code: 'Node *delete_first(Node *head) {', note: { zh: '刪除串列第一個節點並釋放其記憶體。', vi: 'Xóa nút đầu tiên của danh sách và giải phóng bộ nhớ.' } },
    { n: 10, code: '    if (head == NULL) return NULL;', note: { zh: '空串列時直接回傳 NULL。', vi: 'Danh sách rỗng thì trả về NULL.' } },
    { n: 11, code: '    Node *old = head;', note: { zh: '先暫存舊的頭節點位址以便釋放。', vi: 'Lưu tạm địa chỉ nút đầu cũ để lát gọi free().' } },
    { n: 12, code: '    head = head->next;', note: { zh: '讓 Head 改指到第二個節點。', vi: 'Cho Head nhảy sang nút thứ hai (head->next).' } },
    { n: 13, code: '    free(old);', note: { zh: '歸還舊節點的動態記憶體給系統。', vi: 'Giải phóng vùng nhớ nút cũ bằng free(old).' } },
    { n: 14, code: '    return head;', note: { zh: '回傳更新後的頭指標。', vi: 'Trả về con trỏ head mới.' } },
    { n: 15, code: '}', note: { zh: '結束 delete_first。', vi: 'Kết thúc delete_first.' } }
  ],
  exercises: [
    {
      id: 'dm-ex1', level: 1, hidden: [3],
      answers: [['Node *p = (Node *)malloc(sizeof(Node));', 'Node *p = malloc(sizeof(Node));']],
      hint: { zh: '使用 malloc 與 sizeof(Node) 動態配置一塊節點空間。', vi: 'Dùng `malloc(sizeof(Node))` để cấp phát động cho con trỏ `Node *p`.' },
      explanation: { zh: 'malloc 依 Node 結構大小回傳執行期配置的記憶體位址。', vi: '`malloc(sizeof(Node))` cấp đúng số byte cho một nút.' },
      commonMistakes: [{ zh: '寫成 `sizeof(Node *)`（只配置到指標大小而非整個節點）。', vi: 'Viết nhầm `sizeof(Node *)` chỉ cấp đủ 1 con trỏ thay vì cả struct.' }]
    },
    {
      id: 'dm-ex2', level: 1, hidden: [12],
      answers: [['head = head->next;']],
      hint: { zh: '刪除頭節點後，head 應該改指向哪裡？', vi: 'Sau khi bỏ nút đầu, `head` cần trỏ sang đâu?' },
      explanation: { zh: '只要將 head 更新為 head->next，串列便從第二個節點開始。', vi: 'Cập nhật `head = head->next;` để danh sách bắt đầu từ nút thứ hai.' },
      commonMistakes: [{ zh: '在移動 head 之前就先 free(head) 造成讀取已釋放記憶體。', vi: 'Gọi `free(head)` trước khi lấy `head->next`.' }]
    },
    {
      id: 'dm-ex3', level: 2, hidden: [5, 6],
      answers: [
        ['p->data = val;'],
        ['p->next = NULL;']
      ],
      hint: { zh: '設定新節點 p 的資料欄與指標欄初值。', vi: 'Gán `val` cho `p->data` và `NULL` cho `p->next`.' },
      explanation: { zh: '新配置出的記憶體內容未初始化，務必把 p->next 設為 NULL。', vi: 'Vùng nhớ từ `malloc` chưa xóa sạch nên cần đặt `p->next = NULL;`.' },
      commonMistakes: [{ zh: '忘記設 `p->next = NULL` 導致走訪時停不下來。', vi: 'Quên đặt `p->next = NULL` gây lỗi đọc rác khi duyệt.' }]
    },
    {
      id: 'dm-ex4', level: 2, hidden: [11, 13],
      answers: [
        ['Node *old = head;'],
        ['free(old);']
      ],
      hint: { zh: '先記住舊頭節點（11），更新 head 後再釋放它（13）。', vi: 'Lưu tạm nút đầu cũ vào `old` (11), rồi giải phóng `old` (13).' },
      explanation: { zh: '暫存 old 才能在移動 head 之後安全釋放記憶體，避免 Memory Leak。', vi: 'Nhờ lưu `old` mới gọi `free(old)` đúng mà không làm mất `head->next`.' },
      commonMistakes: [{ zh: '漏寫 `free(old);` 造成記憶體洩漏。', vi: 'Quên `free(old);` gây rò rỉ bộ nhớ.' }]
    },
    {
      id: 'dm-ex5', level: 3, hidden: [11, 12, 13],
      answers: [
        ['Node *old = head;'],
        ['head = head->next;'],
        ['free(old);']
      ],
      hint: { zh: '完整寫出刪除串列頭節點的三步驟（暫存 → 移動 head → free）。', vi: 'Viết đủ 3 bước xóa nút đầu: lưu tạm → dời head → giải phóng.' },
      explanation: { zh: '三步驟順序不可顛倒，確保不產生懸空指標或記憶體洩漏。', vi: 'Ba bước theo đúng thứ tự giúp vừa không mất liên kết vừa không rò bộ nhớ.' },
      commonMistakes: [{ zh: '先 free 再取 head->next。', vi: 'Đảo ngược thứ tự `free` và `head = head->next`.' }]
    }
  ],
  trace: {
    input: 'Head -> [10] -> [20] -> NULL; delete_first(Head)',
    steps: [
      { zh: 'old = Head (指向 10)', vi: 'old = Head (trỏ nút 10)' },
      { zh: 'Head = Head->next (指向 20)', vi: 'Head = Head->next (trỏ nút 20)' },
      { zh: 'free(old) 釋放 10，回傳新 Head → [20] -> NULL', vi: 'free(old) giải phóng 10, trả Head mới → [20] -> NULL' }
    ]
  }
};
