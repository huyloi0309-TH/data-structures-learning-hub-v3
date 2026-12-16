// Code Lab — Array Queue (Create, IsEmpty, IsFull, Add, Delete) matching textbook section 4-2 (tr.250-254)
export const codeTopic = {
  id: 'queue',
  topicId: 'queue',
  chapter: 'queue',
  title: { zh: '陣列佇列五個基本函式', vi: '5 hàm cơ bản của Hàng đợi mảng' },
  source: 'book',
  lines: [
    { n: 1, code: '#define N 10', note: { zh: '定義佇列最大容量 N。', vi: 'Định nghĩa kích thước tối đa N của hàng đợi.' } },
    { n: 2, code: 'int Queue[N], Front = -1, Rear = -1;', note: { zh: 'Create(Queue)：初始化 Front 與 Rear 皆為 -1 表示空佇列。', vi: 'Create(Queue): khởi tạo Front = Rear = -1 biểu thị hàng đợi rỗng.' } },
    { n: 3, code: 'int IsEmpty() { return Front == Rear; }', note: { zh: '若 Front 與 Rear 相等則回傳真（空）。', vi: 'Nếu Front == Rear thì hàng đợi đang rỗng.' } },
    { n: 4, code: 'int IsFull() { return Rear == N - 1; }', note: { zh: '線性陣列中 Rear 達 N - 1 即視為滿溢。', vi: 'Trong mảng tuyến tính, Rear == N - 1 nghĩa là đầy.' } },
    { n: 5, code: 'void Add(int item) {', note: { zh: 'Enqueue 操作：從尾端加入 item。', vi: 'Thao tác Add/Enqueue: thêm item vào cuối Rear.' } },
    { n: 6, code: '    if (IsFull()) return;', note: { zh: '加入前先檢查是否已滿。', vi: 'Kiểm tra đầy trước khi thêm.' } },
    { n: 7, code: '    Rear = Rear + 1;', note: { zh: '尾端指標往後移動一格。', vi: 'Tăng chỉ số Rear lên 1.' } },
    { n: 8, code: '    Queue[Rear] = item;', note: { zh: '將新元素寫入 Queue[Rear]。', vi: 'Ghi dữ liệu vào vị trí Queue[Rear].' } },
    { n: 9, code: '}', note: { zh: '結束 Add 函數。', vi: 'Kết thúc hàm Add.' } },
    { n: 10, code: 'int Delete() {', note: { zh: 'Dequeue 操作：從前端取出元素。', vi: 'Thao tác Delete/Dequeue: lấy phần tử ở đầu Front.' } },
    { n: 11, code: '    if (IsEmpty()) return -1;', note: { zh: '刪除前先檢查是否為空，空則回傳 -1。', vi: 'Kiểm tra rỗng trước khi xóa; rỗng trả về -1.' } },
    { n: 12, code: '    Front = Front + 1;', note: { zh: '前端指標往前移動一格。', vi: 'Tăng chỉ số Front lên 1.' } },
    { n: 13, code: '    return Queue[Front];', note: { zh: '取出並回傳前端元素。', vi: 'Trả về phần tử tại Queue[Front].' } },
    { n: 14, code: '}', note: { zh: '結束 Delete 函數。', vi: 'Kết thúc hàm Delete.' } }
  ],
  exercises: [
    {
      id: 'que-ex1', level: 1, hidden: [3],
      answers: [['int IsEmpty() { return Front == Rear; }', 'int IsEmpty(){return Front==Rear;}']],
      hint: { zh: '佇列何時為空？比較 Front 與 Rear。', vi: 'Hàng đợi rỗng khi nào? So sánh Front và Rear.' },
      explanation: { zh: '無論剛建立 (-1 == -1) 或全部刪除後，Front == Rear 即代表空佇列。', vi: 'Khi `Front == Rear` thì hàng đợi rỗng.' },
      commonMistakes: [{ zh: '誤寫成 `Front == -1`（刪除後 Front 已大於 -1 但仍可能為空）。', vi: 'Viết `Front == -1` sẽ sai sau khi đã Add rồi Delete hết.' }]
    },
    {
      id: 'que-ex2', level: 1, hidden: [4],
      answers: [['int IsFull() { return Rear == N - 1; }', 'int IsFull(){return Rear==N-1;}']],
      hint: { zh: '陣列索引從 0 到 N - 1，Rear 到哪裡就滿了？', vi: 'Mảng có chỉ số 0..N-1, Rear chạm giá trị nào thì đầy?' },
      explanation: { zh: '線性陣列佇列以 Rear == N - 1 判斷滿溢。', vi: 'Điều kiện đầy của hàng đợi mảng tuyến tính là `Rear == N - 1`.' },
      commonMistakes: [{ zh: '寫成 `Rear == N` 導致陣列越界。', vi: 'Viết `Rear == N` gây tràn mảng.' }]
    },
    {
      id: 'que-ex3', level: 2, hidden: [7, 8],
      answers: [
        ['Rear = Rear + 1;', 'Rear++;', '++Rear;'],
        ['Queue[Rear] = item;']
      ],
      hint: { zh: 'Add 時先移動 Rear 指標，再存入 item。', vi: 'Khi Add: tăng Rear trước rồi mới gán `Queue[Rear] = item;`.' },
      explanation: { zh: '因為 Rear 初始為 -1，必須先加 1 再寫入 Queue[Rear]。', vi: 'Do Rear khởi đầu là -1 nên phải tăng trước rồi mới ghi vào mảng.' },
      commonMistakes: [{ zh: '先寫 Queue[Rear] = item 再 Rear++ 会寫到 Queue[-1]。', vi: 'Ghi trước khi tăng sẽ ghi nhầm vào `Queue[-1]`.' }]
    },
    {
      id: 'que-ex4', level: 2, hidden: [12, 13],
      answers: [
        ['Front = Front + 1;', 'Front++;', '++Front;'],
        ['return Queue[Front];']
      ],
      hint: { zh: 'Delete 時先移動 Front 指標，再回傳該位置資料。', vi: 'Khi Delete: tăng Front lên 1 rồi trả về `Queue[Front]`.' },
      explanation: { zh: 'Front 永遠指向「目前最前元素的前一格」，故先 Front + 1 再讀出。', vi: 'Front luôn đứng trước phần tử đầu 1 ô nên tăng Front trước khi đọc.' },
      commonMistakes: [{ zh: '誤動 Rear 指標或先讀再加 1。', vi: 'Nhầm sang `Rear` hoặc đọc `Queue[Front]` trước khi tăng.' }]
    },
    {
      id: 'que-ex5', level: 3, hidden: [6, 7, 12],
      answers: [
        ['if (IsFull()) return;', 'if (Rear == N - 1) return;'],
        ['Rear = Rear + 1;', 'Rear++;', '++Rear;'],
        ['Front = Front + 1;', 'Front++;', '++Front;']
      ],
      hint: { zh: '檢查滿溢 + 更新 Rear（Add）+ 更新 Front（Delete）。', vi: 'Kiểm tra đầy + tăng Rear (Add) + tăng Front (Delete).' },
      explanation: { zh: 'Add 動 Rear、Delete 動 Front，兩者分別在佇列兩端操作。', vi: 'Add tăng Rear ở cuối, Delete tăng Front ở đầu.' },
      commonMistakes: [{ zh: '把 Add 的 Rear 和 Delete 的 Front 寫反。', vi: 'Đảo nhầm Front và Rear giữa hai hàm.' }]
    }
  ],
  trace: {
    input: 'Add(10); Add(20); Delete();',
    steps: [
      { zh: '初始：Front = -1, Rear = -1', vi: 'Ban đầu: Front = -1, Rear = -1' },
      { zh: 'Add(10)：Rear = 0, Queue[0] = 10', vi: 'Add(10): Rear = 0, Queue[0] = 10' },
      { zh: 'Add(20)：Rear = 1, Queue[1] = 20', vi: 'Add(20): Rear = 1, Queue[1] = 20' },
      { zh: 'Delete()：Front = 0 → 回傳 Queue[0] = 10', vi: 'Delete(): Front = 0 → trả về 10' }
    ]
  }
};
