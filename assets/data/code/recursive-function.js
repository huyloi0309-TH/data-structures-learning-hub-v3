// Code Lab — Recursive Sum 1..n (tr.215-219)
export const codeTopic = {
  id: 'recursive-function',
  topicId: 'recursive-function',
  chapter: 'recursion',
  title: { zh: '遞迴連加 Sum(n)', vi: 'Hàm đệ quy tính tổng Sum(n)' },
  source: 'book',
  lines: [
    { n: 1, code: 'int Sum(int n) {', note: { zh: '宣告計算 1 + 2 + … + n 的遞迴函數。', vi: 'Khai báo hàm đệ quy tính tổng 1 + 2 + … + n.' } },
    { n: 2, code: '    if (n <= 1) return 1;', note: { zh: '終止條件：當 n ≤ 1 時回傳 1。', vi: 'Điều kiện dừng: khi n <= 1 thì trả về 1.' } },
    { n: 3, code: '    return n + Sum(n - 1);', note: { zh: '遞迴關係：加上前 n−1 項總和 Sum(n - 1)。', vi: 'Gọi đệ quy: lấy n cộng với Sum(n - 1).' } },
    { n: 4, code: '}', note: { zh: '結束 Sum 函數。', vi: 'Kết thúc hàm Sum.' } }
  ],
  exercises: [
    {
      id: 'sum-ex1', level: 1, hidden: [2],
      answers: [['if (n <= 1) return 1;', 'if (n == 1) return 1;', 'if (n <= 1) { return 1; }']],
      hint: { zh: '當 n 降到 1 時總和是多少？', vi: 'Khi n giảm về 1 thì tổng bằng bao nhiêu?' },
      explanation: { zh: '終止條件 if (n <= 1) return 1; 避免繼續呼叫 0 與負數。', vi: 'Mốc dừng `if (n <= 1) return 1;` ngăn hàm gọi tiếp xuống 0 và số âm.' },
      commonMistakes: [{ zh: '回傳 0 導致 Sum(1) 少算 1。', vi: 'Trả về 0 ở `n == 1` làm tổng bị hụt mất 1.' }]
    },
    {
      id: 'sum-ex2', level: 1, hidden: [3],
      answers: [['return n + Sum(n - 1);', 'else return n + Sum(n - 1);', 'return Sum(n - 1) + n;']],
      hint: { zh: 'Sum(n) 等於目前的 n 加上哪個子呼叫？', vi: 'Sum(n) bằng n cộng với lời gọi đệ quy nào?' },
      explanation: { zh: '每次將參數遞減 1 並加上當前的 n。', vi: 'Giảm tham số đi 1 và cộng thêm giá trị n hiện tại.' },
      commonMistakes: [{ zh: '誤寫成乘號 n * Sum(n - 1)（變成階乘）。', vi: 'Nhầm dấu `+` thành `*` (biến thành giai thừa).' }]
    },
    {
      id: 'sum-ex3', level: 2, hidden: [1, 2],
      answers: [
        ['int Sum(int n) {', 'int Sum(int n){'],
        ['if (n <= 1) return 1;', 'if (n == 1) return 1;']
      ],
      hint: { zh: '補齊函數標頭與終止條件。', vi: 'Điền dòng khai báo hàm và điều kiện dừng.' },
      explanation: { zh: '合法遞迴函數必須有明確名稱與邊界終止條件。', vi: 'Hàm đệ quy hợp lệ cần đúng tên hàm `Sum` và điều kiện dừng.' },
      commonMistakes: [{ zh: '函數名稱大小寫與第 3 行呼叫的 Sum 不一致。', vi: 'Đặt tên hàm khác `Sum` khiến dòng 3 không tự gọi được chính nó.' }]
    },
    {
      id: 'sum-ex4', level: 2, hidden: [2, 3],
      answers: [
        ['if (n <= 1) return 1;', 'if (n == 1) return 1;'],
        ['return n + Sum(n - 1);', 'else return n + Sum(n - 1);', 'return Sum(n - 1) + n;']
      ],
      hint: { zh: '寫出完整函數主體：終止條件 + 遞迴相加。', vi: 'Hoàn thiện thân hàm: điều kiện dừng và phép cộng đệ quy.' },
      explanation: { zh: '第 2 行處理 n=1，第 3 行回傳 n + Sum(n - 1)。', vi: 'Dòng 2 xử lý mốc 1, dòng 3 trả về `n + Sum(n - 1)`.' },
      commonMistakes: [{ zh: '參數寫成 Sum(n) 而未更新為 n - 1。', vi: 'Truyền nguyên `n` không giảm gây tràn ngăn xếp.' }]
    },
    {
      id: 'sum-ex5', level: 3, hidden: [1, 2, 3],
      answers: [
        ['int Sum(int n) {', 'int Sum(int n){'],
        ['if (n <= 1) return 1;', 'if (n == 1) return 1;'],
        ['return n + Sum(n - 1);', 'else return n + Sum(n - 1);', 'return Sum(n - 1) + n;']
      ],
      hint: { zh: '獨立寫出整個遞迴 Sum(n) 函數。', vi: 'Tự viết trọn vẹn hàm đệ quy `Sum(int n)`.' },
      explanation: { zh: '包含標頭、終止條件與遞迴式三部分，符合教材合法遞迴三要件。', vi: 'Gồm đủ khai báo hàm, điều kiện dừng và cập nhật tham số giảm dần.' },
      commonMistakes: [{ zh: '忘記 return 或大小寫不符。', vi: 'Quên `return` hoặc sai chữ hoa `Sum`.' }]
    }
  ],
  trace: {
    input: 'Sum(4)',
    steps: [
      { zh: 'Sum(4) → 4 + Sum(3)', vi: 'Sum(4) → 4 + Sum(3)' },
      { zh: 'Sum(3) → 3 + Sum(2)', vi: 'Sum(3) → 3 + Sum(2)' },
      { zh: 'Sum(2) → 2 + Sum(1)', vi: 'Sum(2) → 2 + Sum(1)' },
      { zh: 'Sum(1) = 1 → 回傳 1 → 3 → 6 → 10', vi: 'Sum(1) = 1 → trả ngược 1 → 3 → 6 → 10' }
    ]
  }
};
