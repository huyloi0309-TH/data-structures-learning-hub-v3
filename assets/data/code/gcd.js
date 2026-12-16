// Code Lab — Textbook Euclidean GCD (section 3-6.3, tr.225)
export const codeTopic = {
  id: 'gcd',
  topicId: 'gcd',
  chapter: 'recursion',
  title: { zh: '最大公因數 GCD(a, b)', vi: 'Ước chung lớn nhất GCD(a, b)' },
  source: 'book',
  lines: [
    { n: 1, code: 'int GCD(int a, int b) {', note: { zh: '宣告歐幾里德輾轉相除法遞迴函數。', vi: 'Khai báo hàm đệ quy Euclid tìm UCLN.' } },
    { n: 2, code: '    int c = a % b;', note: { zh: '計算 a 除以 b 的餘數 c。', vi: 'Tính số dư c = a % b.' } },
    { n: 3, code: '    if (c == 0) return b;', note: { zh: '若餘數為 0，除數 b 即為最大公因數（教材於此直接結束）。', vi: 'Nếu dư bằng 0 thì trả ngay số chia b (dừng theo chuẩn sách).' } },
    { n: 4, code: '    else return GCD(b, c);', note: { zh: '否則以除數 b 作新被除數、餘數 c 作新除數繼續遞迴。', vi: 'Ngược lại gọi đệ quy GCD(b, c).' } },
    { n: 5, code: '}', note: { zh: '結束 GCD 函數。', vi: 'Kết thúc hàm GCD.' } }
  ],
  exercises: [
    {
      id: 'gcd-ex1', level: 1, hidden: [2],
      answers: [['int c = a % b;', 'int c=a%b;']],
      hint: { zh: '用取餘數運算子 `%` 求出 a 除以 b 的餘數 c。', vi: 'Dùng toán tử `%` tính phần dư `c` của `a` chia `b`.' },
      explanation: { zh: '輾轉相除法每次先求餘數 c = a % b。', vi: 'Mỗi bước chia Euclid lấy phần dư `c = a % b`.' },
      commonMistakes: [{ zh: '誤用除法 `/` 而非取餘數 `%`。', vi: 'Dùng nhầm phép chia lấy thương `/` thay vì `%`.' }]
    },
    {
      id: 'gcd-ex2', level: 1, hidden: [3],
      answers: [['if (c == 0) return b;', 'if (c == 0) { return b; }', 'if(c==0) return b;']],
      hint: { zh: '當餘數 c 等於 0 時，應該回傳 a、b 還是 c？', vi: 'Khi số dư c == 0 thì trả về a, b hay c?' },
      explanation: { zh: 'c == 0 代表 b 整除 a，故最大公因數為當前的除數 b。', vi: 'c == 0 nghĩa là a chia hết cho b nên UCLN chính là số chia `b`.' },
      commonMistakes: [{ zh: '誤回傳 a 或 0。', vi: 'Trả nhầm `a` hoặc `0` thay vì `b`.' }]
    },
    {
      id: 'gcd-ex3', level: 1, hidden: [4],
      answers: [['else return GCD(b, c);', 'return GCD(b, c);', 'else return GCD(b, a % b);', 'return GCD(b, a % b);']],
      hint: { zh: '寫出餘數不為 0 時的遞迴呼叫。', vi: 'Viết lời gọi đệ quy khi số dư khác 0.' },
      explanation: { zh: '新被除數為原本的 b，新除數為餘數 c。', vi: 'Số chia `b` thành số bị chia mới, số dư `c` thành số chia mới.' },
      commonMistakes: [{ zh: '寫成 GCD(a, c) 忽略了 b。', vi: 'Gọi nhầm `GCD(a, c)` thay vì `GCD(b, c)`.' }]
    },
    {
      id: 'gcd-ex4', level: 2, hidden: [3, 4],
      answers: [
        ['if (c == 0) return b;', 'if (c == 0) { return b; }'],
        ['else return GCD(b, c);', 'return GCD(b, c);', 'else return GCD(b, a % b);']
      ],
      hint: { zh: '補齊終止判斷與遞迴交棒兩行。', vi: 'Điền điều kiện dừng khi c == 0 và bước đệ quy.' },
      explanation: { zh: '餘 0 回傳 b；否則呼叫 GCD(b, c)。', vi: 'Dư 0 trả về `b`, ngược lại gọi `GCD(b, c)`.' },
      commonMistakes: [{ zh: '漏寫 return GCD(b, c); 中的 return。', vi: 'Quên `return` trước `GCD(b, c)`.' }]
    },
    {
      id: 'gcd-ex5', level: 3, hidden: [2, 3, 4],
      answers: [
        ['int c = a % b;'],
        ['if (c == 0) return b;', 'if (c == 0) { return b; }'],
        ['else return GCD(b, c);', 'return GCD(b, c);']
      ],
      hint: { zh: '寫出教材第 225 頁完整的輾轉相除函數主體。', vi: 'Viết trọn vẹn thân hàm Euclid theo chuẩn trang 225 giáo trình.' },
      explanation: { zh: '先求 c = a % b，若 c == 0 回傳 b，否則回傳 GCD(b, c)。', vi: 'Tính `c = a % b`, kiểm tra `c == 0` trả `b`, ngược lại `GCD(b, c)`.' },
      commonMistakes: [{ zh: '寫成 `if (b == 0)` 會改變教材題目中的呼叫次數（18,15 變 3 次而非 2 次）。', vi: 'Dùng `b == 0` sẽ làm số lần gọi hàm khác với đáp án sách.' }]
    }
  ],
  trace: {
    input: 'GCD(18, 15)',
    steps: [
      { zh: '呼叫 #1：GCD(18, 15)，c = 18 % 15 = 3 ≠ 0 → 呼叫 GCD(15, 3)', vi: 'Gọi #1: GCD(18, 15), c = 3 ≠ 0 → gọi GCD(15, 3)' },
      { zh: '呼叫 #2：GCD(15, 3)，c = 15 % 3 = 0 → 回傳 3 結束（共 2 次）', vi: 'Gọi #2: GCD(15, 3), c = 0 → trả 3 và dừng (tổng 2 lần)' }
    ]
  }
};
