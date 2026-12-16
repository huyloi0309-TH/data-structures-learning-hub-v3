// Code Lab — Factorial (n! recursive + iterative), matching textbook section 3-6.1 (ch3-6.1.c & tr.216)
export const codeTopic = {
  id: 'factorial',
  topicId: 'factorial',
  chapter: 'recursion',
  title: { zh: 'n 階乘（遞迴與迴圈）', vi: 'n giai thừa (Đệ quy & Vòng lặp)' },
  source: 'book',
  lines: [
    { n: 1, code: 'int fact(int n) {', note: { zh: '宣告遞迴函數 fact，接收整數 n。', vi: 'Khai báo hàm đệ quy fact nhận tham số nguyên n.' } },
    { n: 2, code: '    if (n <= 1) return 1;', note: { zh: '終止條件：當 n ≤ 1（涵蓋 0! 與 1!）時回傳 1。', vi: 'Điều kiện dừng: khi n <= 1 (gồm 0! và 1!) thì trả về 1.' } },
    { n: 3, code: '    else return n * fact(n - 1);', note: { zh: '遞迴呼叫：以 n 乘上規模更小的 fact(n - 1)。', vi: 'Lời gọi đệ quy: trả về n nhân với fact(n - 1).' } },
    { n: 4, code: '}', note: { zh: '結束遞迴版 fact 函數。', vi: 'Kết thúc hàm đệ quy fact.' } },
    { n: 5, code: 'int fact_iter(int n) {', note: { zh: '宣告非遞迴（迴圈）版階乘函數。', vi: 'Khai báo hàm tính giai thừa bằng vòng lặp.' } },
    { n: 6, code: '    int Result = 1;', note: { zh: '初始化累乘結果變數 Result 為 1。', vi: 'Khởi tạo biến tích Result = 1.' } },
    { n: 7, code: '    for (int i = n; i >= 1; i--) Result *= i;', note: { zh: '從 n 倒數至 1 逐次相乘。', vi: 'Vòng lặp giảm i từ n về 1, nhân dồn vào Result.' } },
    { n: 8, code: '    return Result;', note: { zh: '回傳計算完成的階乘值。', vi: 'Trả về kết quả giai thừa.' } },
    { n: 9, code: '}', note: { zh: '結束迴圈版函數。', vi: 'Kết thúc hàm vòng lặp.' } }
  ],
  exercises: [
    {
      id: 'fact-ex1', level: 1, hidden: [2],
      answers: [['if (n <= 1) return 1;', 'if (n == 0 || n == 1) return 1;', 'if (n <= 1) { return 1; }', 'if (n == 1 || n == 0) return 1;']],
      hint: { zh: '寫出階乘遞迴的終止條件（n 為 1 或 ≤ 1）。', vi: 'Viết điều kiện dừng của đệ quy giai thừa khi n <= 1 hoặc n == 1.' },
      explanation: { zh: '階乘必須設定 n <= 1（或 n == 1）作為終止條件，否則會無限呼叫負數。', vi: 'Hàm cần mốc dừng `if (n <= 1) return 1;` để không gọi vô hạn xuống số âm.' },
      commonMistakes: [{ zh: '漏寫 return 或寫成 n = 1（賦值而非比較）。', vi: 'Quên return hoặc viết nhầm `n = 1` thay vì `n == 1`.' }]
    },
    {
      id: 'fact-ex2', level: 1, hidden: [3],
      answers: [['else return n * fact(n - 1);', 'return n * fact(n - 1);', 'else return n*fact(n-1);']],
      hint: { zh: 'n! = n × (n−1)!，請寫出遞迴回傳式。', vi: 'Áp dụng n! = n * fact(n - 1) cho câu lệnh return.' },
      explanation: { zh: '將問題縮小為 n * fact(n - 1)，參數每層遞減 1。', vi: 'Thu nhỏ bài toán bằng `n * fact(n - 1)`, tham số giảm 1 mỗi lần gọi.' },
      commonMistakes: [{ zh: '寫成 fact(n) 導致無窮遞迴，或忘記乘上 n。', vi: 'Gọi `fact(n)` gây lặp vô hạn hoặc quên nhân với `n`.' }]
    },
    {
      id: 'fact-ex3', level: 2, hidden: [2, 3],
      answers: [
        ['if (n <= 1) return 1;', 'if (n == 0 || n == 1) return 1;', 'if (n <= 1) { return 1; }'],
        ['else return n * fact(n - 1);', 'return n * fact(n - 1);']
      ],
      hint: { zh: '補齊遞迴函數的兩個核心：終止條件與自我呼叫。', vi: 'Điền đủ 2 phần lõi: điều kiện dừng và lời gọi đệ quy.' },
      explanation: { zh: '第 2 行處理基底 1，第 3 行將 n 乘上 fact(n - 1) 回傳。', vi: 'Dòng 2 xử lý trường hợp cơ sở, dòng 3 trả về `n * fact(n - 1)`.' },
      commonMistakes: [{ zh: '兩個分支都沒有寫 return。', vi: 'Thiếu từ khóa `return` ở một trong hai nhánh.' }]
    },
    {
      id: 'fact-ex4', level: 2, hidden: [6, 7],
      answers: [
        ['int Result = 1;', 'int Result=1;'],
        ['for (int i = n; i >= 1; i--) Result *= i;', 'for (int i = n; i >= 1; i--) Result = Result * i;', 'for (int i = 1; i <= n; i++) Result *= i;']
      ],
      hint: { zh: '先初始化 Result，再用 for 迴圈從 n 乘到 1。', vi: 'Khởi tạo Result = 1 rồi dùng vòng lặp for nhân từ n về 1.' },
      explanation: { zh: '乘法累加器必須初值為 1（若設 0 結果永遠是 0），迴圈由 n 遞減至 1。', vi: 'Biến tích phải khởi tạo bằng 1, sau đó lặp nhân dồn `Result *= i`.' },
      commonMistakes: [{ zh: 'Result 初始化為 0，或迴圈條件寫成 i > 1（少乘 1 雖不影響結果但 i >= 0 會乘到 0）。', vi: 'Khởi tạo `Result = 0` hoặc viết `i >= 0` khiến kết quả bị nhân với 0.' }]
    },
    {
      id: 'fact-ex5', level: 3, hidden: [2, 3, 7],
      answers: [
        ['if (n <= 1) return 1;', 'if (n == 0 || n == 1) return 1;'],
        ['else return n * fact(n - 1);', 'return n * fact(n - 1);'],
        ['for (int i = n; i >= 1; i--) Result *= i;', 'for (int i = n; i >= 1; i--) Result = Result * i;', 'for (int i = 1; i <= n; i++) Result *= i;']
      ],
      hint: { zh: '同時完成遞迴版（2–3 行）與迴圈版的核心迴圈（7 行）。', vi: 'Hoàn thành cả nhánh đệ quy (dòng 2–3) và vòng lặp (dòng 7).' },
      explanation: { zh: '對照遞迴與非遞迴寫法，確保兩者對任意正整數 n 回傳相同結果。', vi: 'Đối chiếu hai cách cài đặt đệ quy và lặp để cùng cho kết quả n!.' },
      commonMistakes: [{ zh: '在迴圈版誤呼叫 fact(n - 1) 或忘記宣告迴圈變數 i。', vi: 'Quên khai báo `int i` hoặc viết sai điều kiện dừng của `for`.' }]
    }
  ],
  trace: {
    input: 'fact(4)',
    steps: [
      { zh: 'fact(4) → 4 * fact(3)', vi: 'fact(4) → 4 * fact(3)' },
      { zh: 'fact(3) → 3 * fact(2)', vi: 'fact(3) → 3 * fact(2)' },
      { zh: 'fact(2) → 2 * fact(1)', vi: 'fact(2) → 2 * fact(1)' },
      { zh: 'fact(1) == 1 → 回傳 1 → 2 → 6 → 24', vi: 'fact(1) trả 1 → quay lên 2 → 6 → 24' }
    ]
  }
};
