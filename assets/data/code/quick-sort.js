// Code Lab — Quick Sort (AI supplemental full recursive C implementation; book only had pass 1 at tr.453)
export const codeTopic = {
  id: 'quick-sort',
  topicId: 'quick-sort',
  chapter: 'sorting',
  title: { zh: '快速排序法 QuickSort()', vi: 'Sắp xếp nhanh QuickSort()' },
  source: 'ai',
  lines: [
    { n: 1, code: 'void QuickSort(int A[], int lo, int hi) {', note: { zh: '對區間 [lo..hi] 進行快速排序。', vi: 'Sắp xếp nhanh đoạn mảng [lo..hi].' } },
    { n: 2, code: '    if (lo >= hi) return;', note: { zh: '遞迴終止條件：區間長度 ≤ 1。', vi: 'Điều kiện dừng: đoạn có <= 1 phần tử.' } },
    { n: 3, code: '    int pivot = A[lo], i = lo + 1, j = hi;', note: { zh: '選首元素作 pivot，雙指標 i、j 從兩端夾擊。', vi: 'Chọn phần tử đầu làm pivot, i từ lo+1, j từ hi.' } },
    { n: 4, code: '    while (i <= j) {', note: { zh: '持續調整直到 i 與 j 交錯。', vi: 'Lặp đến khi hai chỉ số i và j vượt qua nhau.' } },
    { n: 5, code: '        while (i <= hi && A[i] <= pivot) i++;', note: { zh: 'i 往右找第一個大於 pivot 的元素。', vi: 'i tiến sang phải tìm phần tử > pivot.' } },
    { n: 6, code: '        while (j > lo && A[j] >= pivot) j--;', note: { zh: 'j 往左找第一個小於 pivot 的元素。', vi: 'j lùi sang trái tìm phần tử < pivot.' } },
    { n: 7, code: '        if (i < j) { int t = A[i]; A[i] = A[j]; A[j] = t; }', note: { zh: '若 i 仍在 j 左側則交換 A[i] 與 A[j]。', vi: 'Nếu i < j thì hoán đổi A[i] và A[j].' } },
    { n: 8, code: '    }', note: { zh: '結束分區 while 迴圈。', vi: 'Kết thúc vòng lặp phân hoạch.' } },
    { n: 9, code: '    int t = A[lo]; A[lo] = A[j]; A[j] = t;', note: { zh: '將 pivot 換到分界點索引 j，pivot 正式就位。', vi: 'Đưa pivot về đúng ranh giới j.' } },
    { n: 10, code: '    QuickSort(A, lo, j - 1);', note: { zh: '遞迴排序左半區間（均 ≤ pivot）。', vi: 'Đệ quy sắp xếp nửa trái [lo..j-1].' } },
    { n: 11, code: '    QuickSort(A, j + 1, hi);', note: { zh: '遞迴排序右半區間（均 ≥ pivot）。', vi: 'Đệ quy sắp xếp nửa phải [j+1..hi].' } },
    { n: 12, code: '}', note: { zh: '結束 QuickSort。', vi: 'Kết thúc hàm QuickSort.' } }
  ],
  exercises: [
    {
      id: 'qs-ex1', level: 1, hidden: [2],
      answers: [['if (lo >= hi) return;', 'if (lo >= hi) { return; }']],
      hint: { zh: '子區間何時不需要再分割？', vi: 'Điều kiện dừng của đệ quy QuickSort khi `lo >= hi`.' },
      explanation: { zh: '當 lo >= hi 時區間最多只有 1 個元素，已自然有序。', vi: 'Khi `lo >= hi`, đoạn chỉ còn 0 hoặc 1 phần tử nên dừng.' },
      commonMistakes: [{ zh: '寫成 `lo == hi` 會漏掉空區間（例如 j == lo 時 j - 1 < lo）導致無窮遞迴。', vi: 'Chỉ viết `lo == hi` sẽ bị tràn ngăn xếp khi `j - 1 < lo`.' }]
    },
    {
      id: 'qs-ex2', level: 1, hidden: [9],
      answers: [['int t = A[lo]; A[lo] = A[j]; A[j] = t;', 'int t = A[j]; A[j] = A[lo]; A[lo] = t;']],
      hint: { zh: '迴圈結束後，把基準值 A[lo] 換到哪個分界位置？', vi: 'Sau khi phân hoạch xong, đổi chỗ pivot `A[lo]` với vị trí nào?' },
      explanation: { zh: '此時 j 指向右側最後一個 ≤ pivot 的位置，故將 A[lo] 與 A[j] 對調。', vi: 'Đổi `A[lo]` với `A[j]` để đặt pivot vào giữa hai nửa.' },
      commonMistakes: [{ zh: '誤把 A[lo] 與 A[i] 交換（A[i] 可能大於 pivot）。', vi: 'Đổi nhầm với `A[i]` làm số lớn hơn pivot nhảy sang trái.' }]
    },
    {
      id: 'qs-ex3', level: 2, hidden: [10, 11],
      answers: [
        ['QuickSort(A, lo, j - 1);'],
        ['QuickSort(A, j + 1, hi);']
      ],
      hint: { zh: 'pivot 已固定於索引 j，請寫出左右兩半的遞迴呼叫。', vi: 'Pivot đã cố định tại `j`, viết 2 lời gọi đệ quy cho hai nửa còn lại.' },
      explanation: { zh: '左半為 [lo, j - 1]、右半為 [j + 1, hi]，兩邊都不必再包含 j。', vi: 'Nửa trái `[lo..j-1]`, nửa phải `[j+1..hi]` (loại trừ `j`).' },
      commonMistakes: [{ zh: '仍把 j 包含進遞迴區間（例如寫成 j 而非 j - 1），可能造成無窮遞迴。', vi: 'Vẫn truyền `j` thay vì `j - 1` dễ gây lặp vô hạn.' }]
    },
    {
      id: 'qs-ex4', level: 2, hidden: [5, 6],
      answers: [
        ['while (i <= hi && A[i] <= pivot) i++;'],
        ['while (j > lo && A[j] >= pivot) j--;']
      ],
      hint: { zh: '寫出指標 i 向右、指標 j 向左移動的掃描條件。', vi: 'Điền hai vòng while dịch `i` sang phải và `j` sang trái.' },
      explanation: { zh: 'i 跳過 ≤ pivot 的元素，j 跳過 ≥ pivot 的元素，且兩者不能越界。', vi: '`i` lướt qua phần tử `<= pivot`, `j` lướt qua phần tử `>= pivot`.' },
      commonMistakes: [{ zh: '漏寫 `i <= hi` 或 `j > lo` 邊界檢查。', vi: 'Quên kiểm tra biên `i <= hi` hoặc `j > lo`.' }]
    },
    {
      id: 'qs-ex5', level: 3, hidden: [2, 9, 10],
      answers: [
        ['if (lo >= hi) return;'],
        ['int t = A[lo]; A[lo] = A[j]; A[j] = t;', 'int t = A[j]; A[j] = A[lo]; A[lo] = t;'],
        ['QuickSort(A, lo, j - 1);']
      ],
      hint: { zh: '完成終止條件（2）、pivot 就位交換（9）與左半遞迴（10）。', vi: 'Hoàn thiện điều kiện dừng (2), đổi chỗ pivot (9) và đệ quy trái (10).' },
      explanation: { zh: '快速排序透過每輪就位一個 pivot，平均在 O(n log₂n) 完成全陣列排序。', vi: 'Đặt đúng chỗ một pivot mỗi lượt rồi chia đôi bài toán.' },
      commonMistakes: [{ zh: '寫成 `lo == hi` 或忘記遞迴排除 j。', vi: 'Sai điều kiện dừng hoặc quên loại `j` khỏi đoạn đệ quy.' }]
    }
  ],
  trace: {
    input: 'A = [7, 3, 5, 8, 6, 1]',
    steps: [
      { zh: 'pivot = 7，i 停在 8 (idx 3)、j 停在 1 (idx 5) → 交換得 [7, 3, 5, 1, 6, 8]', vi: 'pivot=7, đổi 8 và 1 → [7, 3, 5, 1, 6, 8]' },
      { zh: 'i=5, j=4 交錯 → 交換 A[0] 與 A[4] → [6, 3, 5, 1, 7, 8]', vi: 'i=5, j=4 → đổi A[0] và A[4] → [6, 3, 5, 1, 7, 8]' }
    ]
  }
};
