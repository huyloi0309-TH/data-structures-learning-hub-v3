// Code Lab — Binary Search (iterative + recursive binsearch matching textbook section 9-3, tr.513)
export const codeTopic = {
  id: 'binary-search',
  topicId: 'binary-search',
  chapter: 'searching',
  title: { zh: '二分搜尋法 binsearch()（遞迴與迴圈）', vi: 'Tìm kiếm nhị phân binsearch() (Đệ quy & Lặp)' },
  source: 'book',
  lines: [
    { n: 1, code: 'int binsearch(int A[], int key, int low, int high) {', note: { zh: '遞迴版二分搜尋（假設 A 已由小到大排序）。', vi: 'Tìm nhị phân đệ quy trên mảng A đã sắp tăng dần.' } },
    { n: 2, code: '    if (low <= high) {', note: { zh: '只要區間 [low..high] 尚未為空就繼續折半。', vi: 'Nếu khoảng [low..high] còn phần tử thì tiếp tục tìm.' } },
    { n: 3, code: '        int mid = (low + high) / 2;', note: { zh: '計算中間索引 M = ⌊(low + high) / 2⌋。', vi: 'Tính chỉ số giữa mid = (low + high) / 2.' } },
    { n: 4, code: '        if (key == A[mid]) return mid;', note: { zh: '命中中間值，直接回傳索引 mid。', vi: 'Khớp phần tử giữa thì trả về mid.' } },
    { n: 5, code: '        if (key < A[mid]) return binsearch(A, key, low, mid - 1);', note: { zh: '目標較小，遞迴搜尋左半 [low..mid - 1]。', vi: 'Khóa nhỏ hơn A[mid] → tìm đệ quy nửa trái [low..mid-1].' } },
    { n: 6, code: '        return binsearch(A, key, mid + 1, high);', note: { zh: '目標較大，遞迴搜尋右半 [mid + 1..high]。', vi: 'Khóa lớn hơn A[mid] → tìm đệ quy nửa phải [mid+1..high].' } },
    { n: 7, code: '    }', note: { zh: '結束區間判斷。', vi: 'Kết thúc khối if.' } },
    { n: 8, code: '    return -1;', note: { zh: '當 low > high 代表找不到，回傳 -1。', vi: 'Khi low > high tức không tìm thấy → trả -1.' } },
    { n: 9, code: '}', note: { zh: '結束遞迴版 binsearch。', vi: 'Kết thúc hàm binsearch.' } }
  ],
  exercises: [
    {
      id: 'bin-ex1', level: 1, hidden: [3],
      answers: [['int mid = (low + high) / 2;', 'int mid = low + (high - low) / 2;']],
      hint: { zh: '計算區間 [low, high] 中央索引 mid 的公式。', vi: 'Công thức tính chỉ số giữa `mid` từ `low` và `high`.' },
      explanation: { zh: '整數除法 (low + high) / 2 自動無條件捨去即為 ⌊(L + H) / 2⌋。', vi: 'Phép chia nguyên `(low + high) / 2` cho ra đúng phần nguyên dưới `⌊(L+H)/2⌋`.' },
      commonMistakes: [{ zh: '漏寫括號寫成 `low + high / 2`（先除後加導致算錯）。', vi: 'Quên ngoặc viết `low + high / 2` bị sai thứ tự phép toán.' }]
    },
    {
      id: 'bin-ex2', level: 1, hidden: [5],
      answers: [['if (key < A[mid]) return binsearch(A, key, low, mid - 1);', 'else if (key < A[mid]) return binsearch(A, key, low, mid - 1);']],
      hint: { zh: '當 key 小於中間值 A[mid] 時，新區間的右界應改為多少？', vi: 'Khi `key < A[mid]`, biên phải mới của nửa trái là `mid - 1`.' },
      explanation: { zh: 'A[mid] 已比過不相等，左半只需搜尋 [low, mid - 1]。', vi: 'Đã kiểm tra `A[mid]` rồi nên bỏ qua nó, tìm trên `[low, mid - 1]`.' },
      commonMistakes: [{ zh: '右界仍寫成 `mid`（當區間剩 1~2 格時可能無限遞迴）。', vi: 'Giữ nguyên `mid` thay vì `mid - 1` dễ gây lặp vô hạn.' }]
    },
    {
      id: 'bin-ex3', level: 1, hidden: [6],
      answers: [['return binsearch(A, key, mid + 1, high);', 'else return binsearch(A, key, mid + 1, high);']],
      hint: { zh: '當 key > A[mid] 時，新區間的左界應改為多少？', vi: 'Khi `key > A[mid]`, biên trái mới của nửa phải là `mid + 1`.' },
      explanation: { zh: '縮小至右半區間 [mid + 1, high]。', vi: 'Thu hẹp sang nửa phải `[mid + 1, high]`.' },
      commonMistakes: [{ zh: '左界寫成 `mid` 而未加 1。', vi: 'Viết `mid` thay vì `mid + 1`.' }]
    },
    {
      id: 'bin-ex4', level: 2, hidden: [2, 3],
      answers: [
        ['if (low <= high) {'],
        ['int mid = (low + high) / 2;', 'int mid = low + (high - low) / 2;']
      ],
      hint: { zh: '寫出搜尋繼續條件（low <= high）與計算 mid。', vi: 'Điền điều kiện `low <= high` và công thức tính `mid`.' },
      explanation: { zh: 'low == high 代表區間還有最後 1 個元素，必須包含等號 `<=`。', vi: 'Phải dùng `<=` vì khi `low == high` vẫn còn 1 phần tử cần kiểm tra.' },
      commonMistakes: [{ zh: '寫成 `low < high` 會漏掉區間縮到只剩 1 個元素的情況。', vi: 'Viết `low < high` sẽ bỏ sót trường hợp còn 1 phần tử.' }]
    },
    {
      id: 'bin-ex5', level: 3, hidden: [3, 5, 6],
      answers: [
        ['int mid = (low + high) / 2;', 'int mid = low + (high - low) / 2;'],
        ['if (key < A[mid]) return binsearch(A, key, low, mid - 1);'],
        ['return binsearch(A, key, mid + 1, high);']
      ],
      hint: { zh: '完成二分搜尋三大核心：算 mid（3）、往左折半（5）、往右折半（6）。', vi: 'Hoàn thiện 3 dòng cốt lõi: tính `mid` (3), rẽ trái (5), rẽ phải (6).' },
      explanation: { zh: '每比較一次範圍減半，最多比較 ⌊log₂N⌋ + 1 次。', vi: 'Mỗi bước giảm nửa phạm vi, tối đa `⌊log₂N⌋ + 1` lần so sánh.' },
      commonMistakes: [{ zh: '左右半區間未排除 mid，或忘記加 return。', vi: 'Quên `return` hoặc không trừ/cộng 1 cho `mid`.' }]
    }
  ],
  trace: {
    input: 'A = [1, 8, 15, 24, 33, 45, 76, 88, 99], key = 88',
    steps: [
      { zh: 'L=0, H=8 → mid=4 (33) < 88 → L=5', vi: 'L=0, H=8 → mid=4 (33) < 88 → L=5' },
      { zh: 'L=5, H=8 → mid=6 (76) < 88 → L=7', vi: 'L=5, H=8 → mid=6 (76) < 88 → L=7' },
      { zh: 'L=7, H=8 → mid=7 (88) == 88 → 找到！', vi: 'L=7, H=8 → mid=7 (88) == 88 → Tìm thấy!' }
    ]
  }
};
