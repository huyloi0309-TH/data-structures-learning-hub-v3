// Code Lab — Tower of Hanoi (section 3-6.4, tr.227-228)
export const codeTopic = {
  id: 'tower-of-hanoi',
  topicId: 'tower-of-hanoi',
  chapter: 'recursion',
  title: { zh: '河內塔問題 Towers()', vi: 'Tháp Hà Nội Towers()' },
  source: 'book',
  lines: [
    { n: 1, code: 'void Towers(int n, char A, char B, char C) {', note: { zh: 'n 為盤數，A 為來源柱，B 為輔助柱，C 為目標柱。', vi: 'n đĩa, cọc nguồn A, cọc trung gian B, cọc đích C.' } },
    { n: 2, code: '    if (n == 1) {', note: { zh: '終止條件：只剩 1 個最小盤時直接移動。', vi: 'Điều kiện dừng: chỉ còn 1 đĩa thì chuyển thẳng.' } },
    { n: 3, code: '        printf("%c -> %c\\n", A, C);', note: { zh: '將圓盤從 A 搬到 C。', vi: 'In bước chuyển đĩa từ A sang C.' } },
    { n: 4, code: '    } else {', note: { zh: 'n > 1 時拆成三個步驟。', vi: 'Khi n > 1 tách thành 3 bước đệ quy.' } },
    { n: 5, code: '        Towers(n - 1, A, C, B);', note: { zh: '步驟 ①：以 C 為輔助，把上面 n−1 盤從 A 移到 B。', vi: 'Bước ①: chuyển n−1 đĩa trên từ A sang B (mượn C).' } },
    { n: 6, code: '        printf("%c -> %c\\n", A, C);', note: { zh: '步驟 ②：把最大盤從 A 直接移到目標柱 C。', vi: 'Bước ②: chuyển đĩa lớn nhất từ A sang C.' } },
    { n: 7, code: '        Towers(n - 1, B, A, C);', note: { zh: '步驟 ③：以 A 為輔助，把 B 上的 n−1 盤移到 C。', vi: 'Bước ③: chuyển n−1 đĩa từ B sang C (mượn A).' } },
    { n: 8, code: '    }', note: { zh: '結束 else 區塊。', vi: 'Kết thúc khối else.' } },
    { n: 9, code: '}', note: { zh: '結束 Towers 函數。', vi: 'Kết thúc hàm Towers.' } }
  ],
  exercises: [
    {
      id: 'hanoi-ex1', level: 1, hidden: [5],
      answers: [['Towers(n - 1, A, C, B);', 'Towers(n-1, A, C, B);']],
      hint: { zh: '步驟 ① 要把 n−1 個盤子從 A 搬到 B（哪根柱當輔助？）。', vi: 'Bước ① chuyển n−1 đĩa từ A sang B (C làm trung gian): chú ý thứ tự tham số (from, aux, to).' },
      explanation: { zh: '參數順序為 (盤數, 來源, 輔助, 目標)，從 A 到 B 故寫為 Towers(n - 1, A, C, B)。', vi: 'Thứ tự tham số là (n, nguồn, trung gian, đích) nên từ A sang B phải truyền `(n - 1, A, C, B)`.' },
      commonMistakes: [{ zh: '把 B 和 C 寫反成 Towers(n - 1, A, B, C)。', vi: 'Viết nhầm thứ tự thành `(n - 1, A, B, C)`.' }]
    },
    {
      id: 'hanoi-ex2', level: 1, hidden: [7],
      answers: [['Towers(n - 1, B, A, C);', 'Towers(n-1, B, A, C);']],
      hint: { zh: '步驟 ③ 要把暫放於 B 的 n−1 盤搬到 C（A 當輔助）。', vi: 'Bước ③ chuyển n−1 đĩa từ B sang C (A làm trung gian).' },
      explanation: { zh: '來源為 B、輔助為 A、目標為 C，故寫 Towers(n - 1, B, A, C)。', vi: 'Nguồn B, trung gian A, đích C → `Towers(n - 1, B, A, C);`.' },
      commonMistakes: [{ zh: '來源寫成 A 或輔助目標對調。', vi: 'Đặt sai cọc nguồn hoặc đảo A và C.' }]
    },
    {
      id: 'hanoi-ex3', level: 2, hidden: [2, 3],
      answers: [
        ['if (n == 1) {', 'if (n <= 1) {'],
        ['printf("%c -> %c\\n", A, C);', 'printf("%c->%c\\n", A, C);']
      ],
      hint: { zh: '補齊 n == 1 基底情況的判斷與輸出。', vi: 'Điền điều kiện dừng n == 1 và lệnh in bước chuyển A -> C.' },
      explanation: { zh: '僅剩 1 盤時直接印出從來源 A 移至目標 C。', vi: 'Khi n == 1 chỉ cần in trực tiếp `A -> C`.' },
      commonMistakes: [{ zh: '終止條件漏掉大括號 `{` 或寫成 `return;` 卻沒印出移動。', vi: 'Thiếu `{` hoặc quên lệnh `printf`.' }]
    },
    {
      id: 'hanoi-ex4', level: 2, hidden: [5, 7],
      answers: [
        ['Towers(n - 1, A, C, B);', 'Towers(n-1, A, C, B);'],
        ['Towers(n - 1, B, A, C);', 'Towers(n-1, B, A, C);']
      ],
      hint: { zh: '寫出步驟 ①（A→B）與步驟 ③（B→C）兩行遞迴呼叫。', vi: 'Điền hai lời gọi đệ quy bước ① (A→B) và bước ③ (B→C).' },
      explanation: { zh: '前後兩次遞迴各移動 n−1 個盤子，中間移動第 n 號最大盤，總步數 T(n) = 2T(n−1)+1 = 2ⁿ−1。', vi: 'Hai lời gọi đệ quy chuyển `n-1` đĩa kẹp giữa bước chuyển đĩa lớn nhất.' },
      commonMistakes: [{ zh: '兩行都寫成 A, B, C 沒有交換輔助與目標柱。', vi: 'Không hoán đổi vai trò 3 cọc giữa hai lời gọi.' }]
    },
    {
      id: 'hanoi-ex5', level: 3, hidden: [5, 6, 7],
      answers: [
        ['Towers(n - 1, A, C, B);', 'Towers(n-1, A, C, B);'],
        ['printf("%c -> %c\\n", A, C);', 'printf("%c->%c\\n", A, C);'],
        ['Towers(n - 1, B, A, C);', 'Towers(n-1, B, A, C);']
      ],
      hint: { zh: '完整寫出河內塔遞迴拆解的三個步驟。', vi: 'Viết đủ 3 bước chia để trị của Tháp Hà Nội.' },
      explanation: { zh: '① A經C到B → ② A最大盤到C → ③ B經A到C。', vi: '① n−1 đĩa A→B → ② đĩa lớn A→C → ③ n−1 đĩa B→C.' },
      commonMistakes: [{ zh: '順序顛倒（先搬大盤再搬小盤會違反遊戲規則）。', vi: 'Đảo thứ tự 3 bước làm đĩa lớn đè lên đĩa nhỏ.' }]
    }
  ],
  trace: {
    input: 'Towers(2, A, B, C)',
    steps: [
      { zh: '① Towers(1, A, C, B) → 輸出 A -> B（盤 1）', vi: '① Towers(1, A, C, B) → in A -> B (đĩa 1)' },
      { zh: '② 輸出 A -> C（盤 2）', vi: '② in A -> C (đĩa 2)' },
      { zh: '③ Towers(1, B, A, C) → 輸出 B -> C（盤 1），共 3 步', vi: '③ Towers(1, B, A, C) → in B -> C (đĩa 1), tổng 3 bước' }
    ]
  }
};
