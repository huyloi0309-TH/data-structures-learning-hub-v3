// Code Lab — Bubble Sort (section 8-2, tr.433)
export const codeTopic = {
  id: 'bubble-sort',
  topicId: 'bubble-sort',
  chapter: 'sorting',
  title: { zh: '氣泡排序法 BubSort()', vi: 'Sắp xếp nổi bọt BubSort()' },
  source: 'book',
  lines: [
    { n: 1, code: 'void BubSort(int A[], int n) {', note: { zh: '以氣泡排序法將長度 n 的陣列 A 由小到大排序。', vi: 'Sắp xếp mảng A gồm n phần tử tăng dần bằng nổi bọt.' } },
    { n: 2, code: '    for (int i = n - 1; i >= 1; i--) {', note: { zh: '外層迴圈控制 n - 1 輪，每輪確定 A[i] 最大值。', vi: 'Vòng ngoài chạy n - 1 lượt, mỗi lượt chốt phần tử lớn nhất ở A[i].' } },
    { n: 3, code: '        for (int j = 0; j <= i - 1; j++) {', note: { zh: '內層從索引 0 掃描到 i - 1。', vi: 'Vòng trong quét từ 0 đến i - 1.' } },
    { n: 4, code: '            if (A[j] > A[j + 1]) {', note: { zh: '若左邊元素大於右邊相鄰元素則交換。', vi: 'Nếu phần tử trái lớn hơn phần tử kề bên phải thì đổi chỗ.' } },
    { n: 5, code: '                int Temp = A[j];', note: { zh: '暫存 A[j] 以便交換。', vi: 'Lưu tạm A[j] vào biến Temp.' } },
    { n: 6, code: '                A[j] = A[j + 1];', note: { zh: '將較小的 A[j + 1] 移到左邊。', vi: 'Đưa A[j + 1] sang trái.' } },
    { n: 7, code: '                A[j + 1] = Temp;', note: { zh: '將原本的 A[j] 放到右邊 A[j + 1]。', vi: 'Đưa giá trị Temp sang phải A[j + 1].' } },
    { n: 8, code: '            }', note: { zh: '結束交換條件區塊。', vi: 'Kết thúc khối if.' } },
    { n: 9, code: '        }', note: { zh: '結束內層迴圈。', vi: 'Kết thúc vòng trong.' } },
    { n: 10, code: '    }', note: { zh: '結束外層迴圈。', vi: 'Kết thúc vòng ngoài.' } },
    { n: 11, code: '}', note: { zh: '結束 BubSort。', vi: 'Kết thúc hàm BubSort.' } }
  ],
  exercises: [
    {
      id: 'bub-ex1', level: 1, hidden: [2],
      answers: [['for (int i = n - 1; i >= 1; i--) {', 'for (int i = n - 1; i > 0; i--) {']],
      hint: { zh: '外層迴圈從 n - 1 遞減到 1（共 n - 1 輪）。', vi: 'Vòng ngoài giảm i từ `n - 1` về `1` (tổng n - 1 lượt).' },
      explanation: { zh: 'n 個元素只需要 n - 1 輪比較，每輪右界 i 縮減 1。', vi: 'Cần `n - 1` lượt, biên phải `i` giảm dần về `1`.' },
      commonMistakes: [{ zh: '寫成 `i = n` 導致內層 j + 1 存取越界 A[n]。', vi: 'Khởi tạo `i = n` làm `A[j + 1]` bị tràn mảng.' }]
    },
    {
      id: 'bub-ex2', level: 1, hidden: [4],
      answers: [['if (A[j] > A[j + 1]) {', 'if(A[j]>A[j+1]){']],
      hint: { zh: '比較哪兩個相鄰元素決定是否交換？', vi: 'So sánh hai phần tử kề nhau nào để sắp tăng dần?' },
      explanation: { zh: '由小到大排序時，當左 > 右（A[j] > A[j + 1]）就交換。', vi: 'Khi trái lớn hơn phải (`A[j] > A[j + 1]`) thì hoán đổi.' },
      commonMistakes: [{ zh: '誤寫成 `A[j] >= A[j + 1]`（破壞穩定排序）或 `<`（變成降序）。', vi: 'Viết `>=` làm mất tính ổn định, hoặc `<` thành sắp giảm.' }]
    },
    {
      id: 'bub-ex3', level: 2, hidden: [3, 4],
      answers: [
        ['for (int j = 0; j <= i - 1; j++) {', 'for (int j = 0; j < i; j++) {'],
        ['if (A[j] > A[j + 1]) {']
      ],
      hint: { zh: '寫出內層掃描迴圈（j 到 i - 1）與相鄰比較條件。', vi: 'Điền vòng lặp trong (j từ 0 đến i - 1) và điều kiện so sánh cặp kề.' },
      explanation: { zh: 'j 最大到 i - 1 才能安全比較 A[j] 與 A[j + 1]（最大索引 i）。', vi: '`j` chạy tới `i - 1` để `j + 1` không vượt quá `i`.' },
      commonMistakes: [{ zh: '寫成 `j <= i` 會多比且越界。', vi: 'Viết `j <= i` làm vượt biên đoạn chưa sắp.' }]
    },
    {
      id: 'bub-ex4', level: 2, hidden: [5, 7],
      answers: [
        ['int Temp = A[j];'],
        ['A[j + 1] = Temp;']
      ],
      hint: { zh: '使用暫存變數 Temp 完成兩元素交換的首尾兩行。', vi: 'Hoàn thành bước lưu tạm `Temp` (dòng 5) và gán lại (dòng 7).' },
      explanation: { zh: '標準三步驟交換：Temp = A[j]; A[j] = A[j+1]; A[j+1] = Temp;。', vi: 'Quy tắc hoán đổi 3 bước kinh điển qua biến tạm `Temp`.' },
      commonMistakes: [{ zh: '兩行都寫 A[j] 導致資料覆蓋遺失。', vi: 'Gán đè lên `A[j]` làm mất giá trị gốc.' }]
    },
    {
      id: 'bub-ex5', level: 3, hidden: [5, 6, 7],
      answers: [
        ['int Temp = A[j];'],
        ['A[j] = A[j + 1];'],
        ['A[j + 1] = Temp;']
      ],
      hint: { zh: '完整寫出使用 Temp 交換 A[j] 與 A[j + 1] 的三行程式。', vi: 'Viết đủ 3 dòng hoán đổi `A[j]` và `A[j + 1]` dùng biến `Temp`.' },
      explanation: { zh: '依序執行暫存、左移覆寫、右移寫回。', vi: 'Lưu tạm → chép phải sang trái → trả Temp sang phải.' },
      commonMistakes: [{ zh: '中間順序寫錯變成兩格值相同。', vi: 'Đảo thứ tự 3 dòng làm mất một giá trị.' }]
    }
  ],
  trace: {
    input: 'A = [21, 19, 37, 5, 2]',
    steps: [
      { zh: '第 1 次交換：21 > 19 → [19, 21, 37, 5, 2]', vi: 'Lần đổi 1: 21 > 19 → [19, 21, 37, 5, 2]' },
      { zh: '第 1 輪結束：37 沉到最後 → [19, 21, 5, 2, 37]', vi: 'Hết vòng 1: 37 nổi về cuối → [19, 21, 5, 2, 37]' }
    ]
  }
};
