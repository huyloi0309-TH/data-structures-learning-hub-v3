// Code Lab — Ordered Array Insertion (shifting right), section 5-2 (tr.265)
export const codeTopic = {
  id: 'array-vs-list',
  topicId: 'array-vs-list',
  chapter: 'list',
  title: { zh: '有序陣列插入（元素右移）', vi: 'Chèn vào mảng có thứ tự (Dịch phải)' },
  source: 'book',
  lines: [
    { n: 1, code: 'void insert_ordered(int A[], int *n, int val) {', note: { zh: '在已遞增排序的陣列 A（長度 *n）中插入 val。', vi: 'Chèn val vào mảng tăng dần A có độ dài *n.' } },
    { n: 2, code: '    int i = *n - 1;', note: { zh: '從最後一個有效元素的索引開始往左比較。', vi: 'Bắt đầu từ chỉ số phần tử cuối cùng (*n - 1).' } },
    { n: 3, code: '    while (i >= 0 && A[i] > val) {', note: { zh: '只要未到頭且 A[i] 比 val 大，就必須讓位。', vi: 'Chừng nào i >= 0 và A[i] > val thì dịch phần tử sang phải.' } },
    { n: 4, code: '        A[i + 1] = A[i];', note: { zh: '將 A[i] 往右搬移一格。', vi: 'Dịch A[i] sang phải một ô (A[i + 1]).' } },
    { n: 5, code: '        i--;', note: { zh: '索引左移一格繼續檢查。', vi: 'Giảm i để xét phần tử trước đó.' } },
    { n: 6, code: '    }', note: { zh: '結束右移迴圈。', vi: 'Kết thúc vòng lặp dịch phải.' } },
    { n: 7, code: '    A[i + 1] = val;', note: { zh: '把 val 放入空出來的 A[i + 1]。', vi: 'Chèn val vào ô trống A[i + 1].' } },
    { n: 8, code: '    (*n)++;', note: { zh: '將陣列元素總數加 1。', vi: 'Tăng số lượng phần tử (*n) lên 1.' } },
    { n: 9, code: '}', note: { zh: '結束函數。', vi: 'Kết thúc hàm.' } }
  ],
  exercises: [
    {
      id: 'avl-ex1', level: 1, hidden: [3],
      answers: [['while (i >= 0 && A[i] > val) {', 'while (i >= 0 && val < A[i]) {']],
      hint: { zh: '迴圈需要同時滿足哪兩個條件？（索引範圍與大小比較）', vi: 'Vòng while cần kiểm tra cả giới hạn chỉ số `i >= 0` và `A[i] > val`.' },
      explanation: { zh: 'i >= 0 防止讀取負索引，A[i] > val 代表此元素應排在 val 之後。', vi: '`i >= 0` tránh vượt biên trái và `A[i] > val` để dịch phần tử lớn hơn sang phải.' },
      commonMistakes: [{ zh: '把 `i >= 0` 寫在 `A[i] > val` 後面，可能造成越界存取 A[-1]。', vi: 'Đặt `i >= 0` ở vế sau dễ đọc nhầm `A[-1]`.' }]
    },
    {
      id: 'avl-ex2', level: 1, hidden: [4],
      answers: [['A[i + 1] = A[i];', 'A[i+1] = A[i];']],
      hint: { zh: '把目前索引 i 的資料搬到右邊一格。', vi: 'Chép giá trị ở vị trí `i` sang vị trí bên phải `i + 1`.' },
      explanation: { zh: '由右往左搬移 A[i + 1] = A[i] 才不會覆蓋掉尚未搬移的資料。', vi: 'Dịch từ phải sang trái (`A[i + 1] = A[i]`) để không ghi đè dữ liệu.' },
      commonMistakes: [{ zh: '寫成 `A[i] = A[i + 1];`（方向相反）。', vi: 'Viết ngược chiều thành `A[i] = A[i + 1];`.' }]
    },
    {
      id: 'avl-ex3', level: 2, hidden: [7, 8],
      answers: [
        ['A[i + 1] = val;', 'A[i+1] = val;'],
        ['(*n)++;', '*n = *n + 1;', '*n += 1;']
      ],
      hint: { zh: '迴圈停下來後，把 val 寫入正確位置並更新陣列長度。', vi: 'Sau khi vòng lặp dừng, chèn `val` vào `A[i + 1]` và tăng `*n`.' },
      explanation: { zh: '停在 A[i] <= val（或 i = -1），故空位恰在 i + 1；最後 (*n)++ 需加括號。', vi: 'Vị trí trống nằm ngay sau `i` tức `i + 1`; tăng `*n` cần ngoặc `(*n)++`.' },
      commonMistakes: [{ zh: '寫成 `*n++`（優先級會先移動指標而非值加 1）。', vi: 'Viết `*n++` sẽ tăng con trỏ thay vì tăng giá trị biến đếm.' }]
    },
    {
      id: 'avl-ex4', level: 2, hidden: [3, 4],
      answers: [
        ['while (i >= 0 && A[i] > val) {', 'while (i >= 0 && val < A[i]) {'],
        ['A[i + 1] = A[i];']
      ],
      hint: { zh: '寫出右移迴圈的條件與搬移指令。', vi: 'Điền điều kiện vòng while và lệnh dịch phần tử sang phải.' },
      explanation: { zh: '每右移一格，就騰出位置讓 val 靠近其正確排序位置。', vi: 'Dịch từng phần tử lớn hơn `val` sang phải 1 ô.' },
      commonMistakes: [{ zh: '忘記大括號 `{` 或寫錯搬移方向。', vi: 'Thiếu `{` hoặc dịch ngược chiều.' }]
    },
    {
      id: 'avl-ex5', level: 3, hidden: [2, 4, 7],
      answers: [
        ['int i = *n - 1;'],
        ['A[i + 1] = A[i];'],
        ['A[i + 1] = val;']
      ],
      hint: { zh: '從尾端出發（2）→ 右移（4）→ 放入 val（7）。', vi: 'Khởi đầu từ cuối (2) → dịch phải (4) → chèn val (7).' },
      explanation: { zh: '體現陣列插入需搬移 O(n) 筆資料的核心成本。', vi: 'Thể hiện đầy đủ cơ chế dịch chuyển O(n) của mảng có thứ tự.' },
      commonMistakes: [{ zh: '起始設 `i = *n` 會讀到未初始化的格位。', vi: 'Đặt `i = *n` sẽ đọc phần tử rác ngoài mảng.' }]
    }
  ],
  trace: {
    input: 'A = [1, 4, 10, 15, 30], val = 12',
    steps: [
      { zh: 'i = 4: 30 > 12 → A[5] = 30', vi: 'i = 4: 30 > 12 → dịch 30 sang A[5]' },
      { zh: 'i = 3: 15 > 12 → A[4] = 15', vi: 'i = 3: 15 > 12 → dịch 15 sang A[4]' },
      { zh: 'i = 2: 10 ≤ 12 停止 → A[3] = 12', vi: 'i = 2: 10 <= 12 dừng → chèn 12 vào A[3]' }
    ]
  }
};
