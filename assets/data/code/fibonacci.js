// Code Lab — Fibonacci Sequence (section 3-6.2, tr.221-224)
export const codeTopic = {
  id: 'fibonacci',
  topicId: 'fibonacci',
  chapter: 'recursion',
  title: { zh: '費氏數列 Fib(n)', vi: 'Dãy Fibonacci Fib(n)' },
  source: 'book',
  lines: [
    { n: 1, code: 'int Fib(int n) {', note: { zh: '宣告費氏數列遞迴函數 Fib。', vi: 'Khai báo hàm đệ quy Fib(n).' } },
    { n: 2, code: '    if (n == 0) return 0;', note: { zh: '第一終止條件：第 0 項為 0。', vi: 'Điều kiện dừng 1: số hạng thứ 0 bằng 0.' } },
    { n: 3, code: '    if (n == 1) return 1;', note: { zh: '第二終止條件：第 1 項為 1。', vi: 'Điều kiện dừng 2: số hạng thứ 1 bằng 1.' } },
    { n: 4, code: '    return Fib(n - 1) + Fib(n - 2);', note: { zh: '雙分支遞迴：前兩項之和。', vi: 'Đệ quy hai nhánh: tổng hai số hạng liền trước.' } },
    { n: 5, code: '}', note: { zh: '結束 Fib 函數。', vi: 'Kết thúc hàm Fib.' } }
  ],
  exercises: [
    {
      id: 'fib-ex1', level: 1, hidden: [2],
      answers: [['if (n == 0) return 0;', 'if (n <= 0) return 0;', 'if(n==0) return 0;']],
      hint: { zh: '教材定義 Fib(0) 應回傳多少？', vi: 'Theo giáo trình, Fib(0) trả về giá trị nào?' },
      explanation: { zh: '第 0 項定義為 0，必須有 if (n == 0) return 0;。', vi: 'Số hạng thứ 0 là 0 nên cần `if (n == 0) return 0;`.' },
      commonMistakes: [{ zh: '誤把 Fib(0) 寫成回傳 1。', vi: 'Nhầm Fib(0) trả về 1.' }]
    },
    {
      id: 'fib-ex2', level: 1, hidden: [4],
      answers: [['return Fib(n - 1) + Fib(n - 2);', 'return Fib(n - 2) + Fib(n - 1);', 'else return Fib(n - 1) + Fib(n - 2);']],
      hint: { zh: '某數為前兩數之和：呼叫 Fib(n-1) 與 Fib(n-2)。', vi: 'Mỗi số bằng tổng 2 số trước: gọi Fib(n - 1) và Fib(n - 2).' },
      explanation: { zh: '當 n >= 2 時回傳 Fib(n - 1) + Fib(n - 2)。', vi: 'Với n >= 2 trả về `Fib(n - 1) + Fib(n - 2)`.' },
      commonMistakes: [{ zh: '只呼叫一次遞迴或漏掉 return。', vi: 'Thiếu một nhánh hoặc quên `return`.' }]
    },
    {
      id: 'fib-ex3', level: 2, hidden: [2, 3],
      answers: [
        ['if (n == 0) return 0;', 'if (n <= 0) return 0;'],
        ['if (n == 1) return 1;', 'else if (n == 1) return 1;']
      ],
      hint: { zh: '補齊費氏數列的兩個終止條件（n=0 與 n=1）。', vi: 'Điền đủ 2 điều kiện dừng cơ sở của Fibonacci (n=0 và n=1).' },
      explanation: { zh: '因為往回看 n−1 與 n−2 兩項，必須同時定義 n=0 與 n=1 的基底值。', vi: 'Vì gọi lùi 2 bước nên bắt buộc có cả hai mốc dừng `n == 0` và `n == 1`.' },
      commonMistakes: [{ zh: '只寫一個終止條件，導致 n=2 呼叫 Fib(0) 時出錯。', vi: 'Chỉ viết 1 mốc dừng khiến `Fib(2)` gọi tới `Fib(0)` bị lặp vô hạn.' }]
    },
    {
      id: 'fib-ex4', level: 2, hidden: [3, 4],
      answers: [
        ['if (n == 1) return 1;', 'else if (n == 1) return 1;'],
        ['return Fib(n - 1) + Fib(n - 2);', 'return Fib(n - 2) + Fib(n - 1);']
      ],
      hint: { zh: '補上 n=1 的終止條件與 n>=2 的遞迴求和式。', vi: 'Điền điều kiện dừng n == 1 và công thức cộng hai nhánh đệ quy.' },
      explanation: { zh: '第 3 行回傳 1，第 4 行計算 Fib(n - 1) + Fib(n - 2)。', vi: 'Dòng 3 trả 1, dòng 4 trả `Fib(n - 1) + Fib(n - 2)`.' },
      commonMistakes: [{ zh: '寫成 `if (n == 1)` 後未加 return。', vi: 'Viết thiếu `return` ở mốc `n == 1`.' }]
    },
    {
      id: 'fib-ex5', level: 3, hidden: [2, 3, 4],
      answers: [
        ['if (n == 0) return 0;', 'if (n <= 0) return 0;'],
        ['if (n == 1) return 1;', 'else if (n == 1) return 1;'],
        ['return Fib(n - 1) + Fib(n - 2);', 'return Fib(n - 2) + Fib(n - 1);']
      ],
      hint: { zh: '完整寫出 Fib(n) 的函數主體（兩個基底 + 雙分支遞迴）。', vi: 'Viết toàn bộ thân hàm Fib(n): 2 mốc dừng và công thức đệ quy.' },
      explanation: { zh: '也可精簡為 `if (n <= 1) return n;`，但教材標準寫法分開寫出 n==0 與 n==1。', vi: 'Có thể gộp nhưng chuẩn giáo trình tách rõ `n == 0` và `n == 1` rồi trả `Fib(n-1) + Fib(n-2)`.' },
      commonMistakes: [{ zh: '將條件比較 `==` 寫成賦值 `=`。', vi: 'Viết nhầm `=` thay vì `==`.' }]
    }
  ],
  trace: {
    input: 'Fib(4)',
    steps: [
      { zh: 'Fib(4) = Fib(3) + Fib(2)', vi: 'Fib(4) = Fib(3) + Fib(2)' },
      { zh: 'Fib(3) = Fib(2) + Fib(1) = (1 + 0) + 1 = 2', vi: 'Fib(3) = Fib(2) + Fib(1) = (1 + 0) + 1 = 2' },
      { zh: 'Fib(2) = Fib(1) + Fib(0) = 1 + 0 = 1', vi: 'Fib(2) = Fib(1) + Fib(0) = 1 + 0 = 1' },
      { zh: 'Fib(4) = 2 + 1 = 3', vi: 'Fib(4) = 2 + 1 = 3' }
    ]
  }
};
