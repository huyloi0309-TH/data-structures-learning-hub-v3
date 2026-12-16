// Code Lab — Struct Queue (qu.Q, qu.Front, qu.Rear) matching textbook tr.255
export const codeTopic = {
  id: 'array-queue',
  topicId: 'array-queue',
  chapter: 'queue',
  title: { zh: '結構體佇列（struct 版 Enqueue / Dequeue）', vi: 'Hàng đợi dùng struct (qu.Q, qu.Front, qu.Rear)' },
  source: 'book',
  lines: [
    { n: 1, code: '#define NUM 10', note: { zh: '設定結構體陣列容量 NUM。', vi: 'Khai báo hằng kích thước mảng NUM.' } },
    { n: 2, code: 'typedef struct { int Q[NUM]; int Front, Rear; } Queue;', note: { zh: '定義包含陣列 Q 與 Front、Rear 指標的 Queue 結構。', vi: 'Định nghĩa struct Queue gồm mảng Q và hai chỉ số Front, Rear.' } },
    { n: 3, code: 'void Enqueue(Queue *qu, int item) {', note: { zh: '傳入 Queue 指標 qu 與欲加入的值 item。', vi: 'Truyền con trỏ struct Queue *qu và giá trị item.' } },
    { n: 4, code: '    if (qu->Rear == NUM - 1) return;', note: { zh: '滿溢判斷：Rear 達 NUM - 1 則結束。', vi: 'Nếu qu->Rear == NUM - 1 thì đầy, thoát.' } },
    { n: 5, code: '    qu->Q[++qu->Rear] = item;', note: { zh: '前置遞增 ++qu->Rear 後存入 item。', vi: 'Tăng trước ++qu->Rear rồi gán item vào qu->Q[].' } },
    { n: 6, code: '}', note: { zh: '結束 Enqueue。', vi: 'Kết thúc Enqueue.' } },
    { n: 7, code: 'int Dequeue(Queue *qu) {', note: { zh: '從 qu 前端取出元素。', vi: 'Lấy phần tử ở đầu hàng đợi qu.' } },
    { n: 8, code: '    if (qu->Front == qu->Rear) return -1;', note: { zh: '為空判斷：Front == Rear 則回傳 -1。', vi: 'Nếu qu->Front == qu->Rear thì rỗng, trả về -1.' } },
    { n: 9, code: '    return qu->Q[++qu->Front];', note: { zh: '前置遞增 ++qu->Front 並回傳元素。', vi: 'Tăng trước ++qu->Front và trả về phần tử.' } },
    { n: 10, code: '}', note: { zh: '結束 Dequeue。', vi: 'Kết thúc Dequeue.' } }
  ],
  exercises: [
    {
      id: 'aq-ex1', level: 1, hidden: [4],
      answers: [['if (qu->Rear == NUM - 1) return;', 'if (qu->Rear == NUM - 1) { return; }']],
      hint: { zh: '用指標成員運算子 `->` 檢查 qu->Rear 是否已滿。', vi: 'Dùng `qu->Rear` kiểm tra điều kiện đầy `NUM - 1`.' },
      explanation: { zh: '傳指標進函數時，存取結構體成員必須使用 `->`。', vi: 'Khi truyền con trỏ struct `Queue *qu`, phải truy cập trường bằng toán tử `->`.' },
      commonMistakes: [{ zh: '誤用點號 `qu.Rear` 而非 `qu->Rear`。', vi: 'Dùng nhầm dấu chấm `qu.Rear` thay vì `qu->Rear`.' }]
    },
    {
      id: 'aq-ex2', level: 1, hidden: [5],
      answers: [['qu->Q[++qu->Rear] = item;', 'qu->Rear++; qu->Q[qu->Rear] = item;']],
      hint: { zh: '前置遞增 qu->Rear 並存入 item。', vi: 'Dùng tiền tố `++qu->Rear` rồi gán vào `qu->Q[]`.' },
      explanation: { zh: '++qu->Rear 先加 1 再當作 Q 的索引。', vi: 'Toán tử `++` đặt trước để tăng chỉ số rồi mới ghi.' },
      commonMistakes: [{ zh: '寫成後置遞增 `qu->Rear++` 會寫入舊索引（初次會寫到 -1）。', vi: 'Dùng hậu tố `qu->Rear++` sẽ ghi vào vị trí -1 ở lần đầu.' }]
    },
    {
      id: 'aq-ex3', level: 1, hidden: [9],
      answers: [['return qu->Q[++qu->Front];', 'qu->Front++; return qu->Q[qu->Front];']],
      hint: { zh: '前置遞增 qu->Front 並回傳取出值。', vi: 'Tăng trước `++qu->Front` và `return` phần tử tương ứng.' },
      explanation: { zh: '依 FIFO 順序移動 Front 並回傳 qu->Q[qu->Front]。', vi: 'Tăng Front và trả về giá trị đầu hàng đợi.' },
      commonMistakes: [{ zh: '忘記寫 `return` 或誤用 `qu->Rear`。', vi: 'Quên `return` hoặc đọc nhầm `qu->Rear`.' }]
    },
    {
      id: 'aq-ex4', level: 2, hidden: [4, 5],
      answers: [
        ['if (qu->Rear == NUM - 1) return;'],
        ['qu->Q[++qu->Rear] = item;', 'qu->Rear++; qu->Q[qu->Rear] = item;']
      ],
      hint: { zh: '補齊 Enqueue 的滿溢檢查與加入語句。', vi: 'Điền đủ kiểm tra đầy và lệnh thêm phần tử trong Enqueue.' },
      explanation: { zh: '先判斷 qu->Rear == NUM - 1，未滿才執行 ++qu->Rear 寫入。', vi: 'Kiểm tra đầy trước khi tăng Rear và ghi `item`.' },
      commonMistakes: [{ zh: '兩行都寫成 Front 而非 Rear。', vi: 'Nhầm `Front` vào hàm `Enqueue`.' }]
    },
    {
      id: 'aq-ex5', level: 3, hidden: [5, 8, 9],
      answers: [
        ['qu->Q[++qu->Rear] = item;', 'qu->Rear++; qu->Q[qu->Rear] = item;'],
        ['if (qu->Front == qu->Rear) return -1;'],
        ['return qu->Q[++qu->Front];', 'qu->Front++; return qu->Q[qu->Front];']
      ],
      hint: { zh: '完成 Enqueue 寫入（5）與 Dequeue 空檢查及取出（8–9）。', vi: 'Hoàn thiện ghi Enqueue (dòng 5) và kiểm tra rỗng + lấy Dequeue (dòng 8–9).' },
      explanation: { zh: '完整覆蓋 struct 版佇列進出兩端的操作細節。', vi: 'Bao quát cả hai đầu Rear (vào) và Front (ra) của struct Queue.' },
      commonMistakes: [{ zh: '遺漏 `qu->` 前綴或寫成 `Front = -1` 判斷空。', vi: 'Thiếu `qu->` hoặc viết điều kiện rỗng sai.' }]
    }
  ],
  trace: {
    input: 'Enqueue(&qu, 5); Enqueue(&qu, 8); Dequeue(&qu);',
    steps: [
      { zh: '初始 qu.Front = -1, qu.Rear = -1', vi: 'Ban đầu qu.Front = -1, qu.Rear = -1' },
      { zh: 'Enqueue 5 → qu.Rear = 0, qu.Q[0] = 5', vi: 'Enqueue 5 → qu.Rear = 0, qu.Q[0] = 5' },
      { zh: 'Enqueue 8 → qu.Rear = 1, qu.Q[1] = 8', vi: 'Enqueue 8 → qu.Rear = 1, qu.Q[1] = 8' },
      { zh: 'Dequeue → qu.Front = 0 → 回傳 5', vi: 'Dequeue → qu.Front = 0 → trả về 5' }
    ]
  }
};
