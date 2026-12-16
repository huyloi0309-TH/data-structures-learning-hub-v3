// Code Lab — Selection Sort (section 8-3, tr.442; boundary fixed j < n)
export const codeTopic = {
  id: 'selection-sort',
  topicId: 'selection-sort',
  chapter: 'sorting',
  title: { zh: '選擇排序法 SelSort()', vi: 'Sắp xếp chọn SelSort()' },
  source: 'book',
  lines: [
    { n: 1, code: 'void SelSort(int A[], int n) {', note: { zh: '選擇排序法：每輪只記錄極值索引，輪末交換一次。', vi: 'Sắp xếp chọn: mỗi vòng chỉ ghi nhớ chỉ số Min rồi đổi chỗ 1 lần cuối vòng.' } },
    { n: 2, code: '    for (int i = 0; i < n - 1; i++) {', note: { zh: '外層執行 n - 1 輪排序循環。', vi: 'Vòng ngoài chạy đúng n - 1 lượt.' } },
    { n: 3, code: '        int Min = i;', note: { zh: '先假設索引 i 為本輪最小值位置。', vi: 'Giả sử vị trí i đang là nhỏ nhất (Min = i).' } },
    { n: 4, code: '        for (int j = i + 1; j < n; j++) {', note: { zh: '向後掃描 i + 1 .. n - 1 尋找更小元素。', vi: 'Quét từ i + 1 đến n - 1 tìm phần tử nhỏ hơn.' } },
    { n: 5, code: '            if (A[j] < A[Min]) Min = j;', note: { zh: '發現更小值時只更新索引 Min，不立即交換。', vi: 'Thấy nhỏ hơn thì chỉ cập nhật chỉ số Min = j.' } },
    { n: 6, code: '        }', note: { zh: '結束內層最小值搜尋。', vi: 'Kết thúc tìm Min.' } },
    { n: 7, code: '        int Temp = A[i]; A[i] = A[Min]; A[Min] = Temp;', note: { zh: '整輪結束後才把 A[i] 與 A[Min] 交換一次。', vi: 'Cuối vòng mới hoán đổi A[i] và A[Min] một lần.' } },
    { n: 8, code: '    }', note: { zh: '結束外層循環。', vi: 'Kết thúc vòng ngoài.' } },
    { n: 9, code: '}', note: { zh: '結束 SelSort。', vi: 'Kết thúc hàm SelSort.' } }
  ],
  exercises: [
    {
      id: 'sel-ex1', level: 1, hidden: [3],
      answers: [['int Min = i;', 'int Min=i;']],
      hint: { zh: '每輪開始時，先把最小值索引 Min 設為哪裡？', vi: 'Đầu mỗi vòng, khởi tạo chỉ số `Min` bằng vị trí nào?' },
      explanation: { zh: '設 Min = i 作為本輪未排序區間的初始比較基準。', vi: 'Đặt `Min = i` làm mốc nhỏ nhất ban đầu của đoạn chưa sắp.' },
      commonMistakes: [{ zh: '設成 `Min = 0` 會重複選到已排好的前段最小值。', vi: 'Đặt `Min = 0` sẽ chọn nhầm phần tử đã cố định ở đầu.' }]
    },
    {
      id: 'sel-ex2', level: 1, hidden: [5],
      answers: [['if (A[j] < A[Min]) Min = j;', 'if(A[j]<A[Min]) Min=j;']],
      hint: { zh: '若 A[j] 比 A[Min] 更小，應更新哪個變數？', vi: 'Nếu `A[j] < A[Min]` thì cập nhật chỉ số `Min` thành gì?' },
      explanation: { zh: '選擇排序的精神是「只記索引、最後再換」，因此寫 Min = j。', vi: 'Chỉ cập nhật vị trí `Min = j`, chưa đổi chỗ ngay.' },
      commonMistakes: [{ zh: '誤寫成 `A[Min] = A[j]`（蓋掉數值而非記錄索引）。', vi: 'Gán nhầm giá trị `A[Min] = A[j]` thay vì chỉ số `Min = j`.' }]
    },
    {
      id: 'sel-ex3', level: 2, hidden: [4, 5],
      answers: [
        ['for (int j = i + 1; j < n; j++) {', 'for (int j = i + 1; j <= n - 1; j++) {'],
        ['if (A[j] < A[Min]) Min = j;']
      ],
      hint: { zh: '補齊內層搜尋迴圈與更新 Min 的比較式。', vi: 'Điền vòng lặp quét `j` (từ `i + 1` đến `n - 1`) và câu lệnh cập nhật `Min`.' },
      explanation: { zh: '從 i + 1 往後掃描到 n - 1，記錄最小元素的索引 Min。', vi: 'Quét từ `i + 1` đến `< n` để tìm chỉ số nhỏ nhất.' },
      commonMistakes: [{ zh: '迴圈寫成 `j <= n` 會讀到陣列外 A[n]（原書印刷誤植）。', vi: 'Viết `j <= n` bị tràn ra ngoài mảng.' }]
    },
    {
      id: 'sel-ex4', level: 2, hidden: [3, 7],
      answers: [
        ['int Min = i;'],
        ['int Temp = A[i]; A[i] = A[Min]; A[Min] = Temp;']
      ],
      hint: { zh: '補上設定初始 Min（3）與輪末交換 A[i] 和 A[Min]（7）。', vi: 'Khởi tạo `Min = i` (3) và hoán đổi `A[i]` với `A[Min]` cuối vòng (7).' },
      explanation: { zh: '每輪最多只交換一次，總交換次數僅 O(n)。', vi: 'Mỗi vòng đổi chỗ tối đa 1 lần, giúp giảm số phép ghi.' },
      commonMistakes: [{ zh: '交換時漏掉 Temp 變數。', vi: 'Quên dùng biến tạm `Temp` khi đổi chỗ.' }]
    },
    {
      id: 'sel-ex5', level: 3, hidden: [2, 5, 7],
      answers: [
        ['for (int i = 0; i < n - 1; i++) {'],
        ['if (A[j] < A[Min]) Min = j;'],
        ['int Temp = A[i]; A[i] = A[Min]; A[Min] = Temp;']
      ],
      hint: { zh: '完成外層 n - 1 輪（2）、更新 Min（5）與輪末交換（7）。', vi: 'Hoàn thành vòng ngoài `n - 1` (2), cập nhật `Min` (5) và hoán đổi (7).' },
      explanation: { zh: '完整覆蓋選擇排序的循環數、索引記錄與交換邏輯。', vi: 'Đủ 3 phần: số vòng `n - 1`, ghi nhận `Min` và hoán đổi cuối vòng.' },
      commonMistakes: [{ zh: '外層寫成 `i < n` 多跑一輪無用循環。', vi: 'Viết `i < n` thừa 1 vòng không cần thiết.' }]
    }
  ],
  trace: {
    input: 'A = [9, 7, 3, 1, 5]',
    steps: [
      { zh: '輪 1：Min = 3 (值 1) 與 A[0]=9 交換 → [1, 7, 3, 9, 5]', vi: 'Vòng 1: Min=3 (1) đổi với 9 → [1, 7, 3, 9, 5]' },
      { zh: '輪 2：Min = 2 (值 3) 與 A[1]=7 交換 → [1, 3, 7, 9, 5]', vi: 'Vòng 2: Min=2 (3) đổi với 7 → [1, 3, 7, 9, 5]' }
    ]
  }
};
