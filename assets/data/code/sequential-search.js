// Code Lab — Sequential Search (section 9-2, tr.505)
export const codeTopic = {
  id: 'sequential-search',
  topicId: 'sequential-search',
  chapter: 'searching',
  title: { zh: '循序搜尋法 sequential_search()', vi: 'Tìm kiếm tuần tự sequential_search()' },
  source: 'book',
  lines: [
    { n: 1, code: 'int sequential_search(int list[], int n, int key) {', note: { zh: '在未排序陣列 list（n 筆）中搜尋目標 key。', vi: 'Tìm khóa key trong mảng list gồm n phần tử.' } },
    { n: 2, code: '    for (int i = 0; i < n; i++) {', note: { zh: '從第 0 筆開始逐一往後比對。', vi: 'Duyệt tuần tự từ chỉ số 0 đến n - 1.' } },
    { n: 3, code: '        if (list[i] == key)', note: { zh: '比較目前元素是否等於 key。', vi: 'Kiểm tra list[i] có bằng key hay không.' } },
    { n: 4, code: '            return i + 1;', note: { zh: '依教材慣例找到即回傳 1-based 位置（i + 1）。', vi: 'Theo sách, tìm thấy trả về vị trí (i + 1).' } },
    { n: 5, code: '    }', note: { zh: '結束循序掃描迴圈。', vi: 'Kết thúc vòng lặp.' } },
    { n: 6, code: '    return -1;', note: { zh: '全部比完皆無符合，回傳 -1 代表失敗。', vi: 'Duyệt hết không thấy thì trả về -1.' } },
    { n: 7, code: '}', note: { zh: '結束 sequential_search。', vi: 'Kết thúc hàm sequential_search.' } }
  ],
  exercises: [
    {
      id: 'seq-ex1', level: 1, hidden: [2],
      answers: [['for (int i = 0; i < n; i++) {', 'for (int i = 0; i < n; i++){']],
      hint: { zh: '從索引 0 掃描到 n - 1 的迴圈寫法。', vi: 'Viết vòng for duyệt `i` từ `0` đến `n - 1`.' },
      explanation: { zh: 'C 語言陣列索引由 0 開始至 n - 1 結束。', vi: 'Chỉ số mảng C chạy từ `0` đến `< n`.' },
      commonMistakes: [{ zh: '寫成 `i <= n` 多讀取一個越界元素。', vi: 'Viết `i <= n` làm đọc tràn mảng.' }]
    },
    {
      id: 'seq-ex2', level: 1, hidden: [3],
      answers: [['if (list[i] == key)', 'if (list[i] == key) {', 'if(list[i]==key)']],
      hint: { zh: '比對陣列第 i 項是否等於搜尋鍵值 key。', vi: 'So sánh `list[i]` với `key` bằng toán tử `==`.' },
      explanation: { zh: '注意使用雙等號 `==` 做相等比較。', vi: 'Dùng `==` để so sánh bằng, không dùng `=`.' },
      commonMistakes: [{ zh: '寫成 `list[i] = key`（賦值永遠為真，除非 key==0）。', vi: 'Viết nhầm `=` thay vì `==`.' }]
    },
    {
      id: 'seq-ex3', level: 1, hidden: [6],
      answers: [['return -1;', 'return(-1);']],
      hint: { zh: '走完整個陣列都沒找到時應該回傳什麼數值？', vi: 'Không tìm thấy phần tử thì hàm trả về giá trị quy ước nào?' },
      explanation: { zh: '搜尋失敗統一回傳 -1。', vi: 'Quy ước tìm thất bại trả về `-1`.' },
      commonMistakes: [{ zh: '寫成 `return 0;`（會與索引位置混淆）。', vi: 'Trả về `0` dễ nhầm với vị trí đầu tiên.' }]
    },
    {
      id: 'seq-ex4', level: 2, hidden: [3, 4],
      answers: [
        ['if (list[i] == key)'],
        ['return i + 1;', 'return i;']
      ],
      hint: { zh: '補齊比對條件與找到後的立即回傳。', vi: 'Điền điều kiện so sánh và lệnh `return` khi tìm thấy.' },
      explanation: { zh: '找到後立即 return 提早結束，不必掃完剩餘資料。', vi: 'Tìm thấy thì `return` ngay để dừng hàm.' },
      commonMistakes: [{ zh: '沒有立即 return，導致回傳最後一次或漏掉回傳。', vi: 'Không `return` ngay khi khớp.' }]
    },
    {
      id: 'seq-ex5', level: 3, hidden: [2, 3, 6],
      answers: [
        ['for (int i = 0; i < n; i++) {'],
        ['if (list[i] == key)'],
        ['return -1;', 'return(-1);']
      ],
      hint: { zh: '寫出循序搜尋的迴圈（2）、比對（3）與失敗回傳（6）。', vi: 'Viết vòng lặp (2), điều kiện so khớp (3) và trả về khi không thấy (6).' },
      explanation: { zh: '不需預先排序，最壞比較 n 次。', vi: 'Không cần sắp xếp trước, xấu nhất so sánh `n` lần.' },
      commonMistakes: [{ zh: '把 `return -1;` 放進 for 迴圈裡面（第一筆不對就立刻失敗）。', vi: 'Đặt nhầm `return -1;` vào trong vòng `for`.' }]
    }
  ],
  trace: {
    input: 'list = [24, 57, 12, 88], key = 12',
    steps: [
      { zh: 'i = 0: 24 != 12', vi: 'i = 0: 24 != 12' },
      { zh: 'i = 1: 57 != 12', vi: 'i = 1: 57 != 12' },
      { zh: 'i = 2: 12 == 12 → 回傳 3（共比較 3 次）', vi: 'i = 2: 12 == 12 → trả 3 (sau 3 lần so sánh)' }
    ]
  }
};
