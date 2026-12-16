// Topic 23: Binary Search (二分搜尋法 / Tìm kiếm nhị phân) — Source: section 9-3, tr.509–516
export const topic = {
  slug: 'binary-search',
  module: 'searching',
  title: { zh: '二分搜尋法', vi: 'Tìm kiếm nhị phân' },
  sourceSection: '9-3',
  pages: [509, 516],
  incomplete: false,
  incompleteNote: null,

  summary: {
    zh: '在「已排序」資料上從中間元素開始比對，每一步將搜尋範圍折半，最多只需 ⌊log₂N⌋ + 1 次比較。',
    vi: 'Bắt đầu so sánh từ phần tử ở giữa trên dãy «đã sắp xếp», mỗi bước giảm một nửa phạm vi tìm, tối đa ⌊log₂N⌋ + 1 lần so sánh.'
  },

  definition: [
    {
      zh: '二分搜尋法（Binary Search）要求資料「必須事先排序」（遞增或遞減皆可）。每次取目前區間 `[L, H]` 的中央索引 `M = ⌊(L + H) / 2⌋`，將鍵值與 `A[M]` 比較：相等即找到；若鍵值較大就只找右半 `[M+1, H]`；較小就只找左半 `[L, M−1]`。',
      vi: 'Tìm kiếm nhị phân (Binary Search) đòi hỏi dữ liệu «phải được sắp xếp trước». Mỗi bước tính chỉ số giữa `M = ⌊(L + H) / 2⌋` và so khóa với `A[M]`: nếu bằng nhau là thấy; nếu lớn hơn thì tìm nửa sau `[M+1, H]`, nhỏ hơn thì tìm nửa trước `[L, M−1]`.'
    },
    {
      zh: '若不斷折半直到 `L > H`（搜尋區間為空）仍未找到，便立即停止並回傳 −1（判定資料不存在），絕不會無限搜尋。',
      vi: 'Khi thu hẹp đến lúc `L > H` (khoảng rỗng) mà chưa thấy thì dừng ngay và trả về −1 (khẳng định không tồn tại), không bao giờ lặp vô hạn.'
    }
  ],

  traits: [
    {
      zh: '最多比較次數公式（必考）：`⌊log₂N⌋ + 1` 次（9 筆→4 次、144 筆→8 次、1000 筆→10 次、1024 筆→11 次）。',
      vi: 'Công thức số lần so sánh tối đa (cực hay thi): `⌊log₂N⌋ + 1` lần (N=9 → 4; N=144 → 8; N=1000 → 10; N=1024 → 11).'
    },
    {
      zh: '平均比較次數公式（教材表 9-1）：`(⌊log₂N⌋ + 2) / 2` 次，時間複雜度為 O(log₂n)。',
      vi: 'Công thức trung bình (Bảng 9-1): `(⌊log₂N⌋ + 2) / 2` lần, độ phức tạp thời gian `O(log₂n)`.'
    },
    {
      zh: '適用前提：必須是已排序且支援隨機索引的結構（如陣列），不適用於一般鏈結串列或未排序資料。',
      vi: 'Điều kiện áp dụng: dữ liệu đã sắp xếp và truy cập ngẫu nhiên được (mảng), không dùng trực tiếp trên dữ liệu lộn xộn.'
    }
  ],

  visualIntro: {
    zh: '重現教材 tr.512 範例：在已排序陣列 `[1, 8, 15, 24, 33, 45, 76, 88, 99]` 中搜尋 `88`（3 次找到），也可輸入 `14` 在 `[1, 3, 5, 7, 9, 11, 13, 15, 17]` 驗證 3 次判定不存在！',
    vi: 'Mô phỏng ví dụ trang 512 tìm `88` trong `[1, 8, 15, 24, 33, 45, 76, 88, 99]` (chỉ 3 lần so sánh). Bạn có thể nhập dãy và số bất kỳ để quan sát L, M, H thu hẹp từng bước.'
  },

  sim: {
    type: 'search',
    mode: 'binary',
    defaultArr: [1, 8, 15, 24, 33, 45, 76, 88, 99],
    defaultKey: 88
  },

  codeExamples: [
    {
      title: { zh: 'C 語言範例：二分搜尋法（迴圈版與遞迴思維一致，tr.513）', vi: 'Ví dụ C: Thuật toán Tìm kiếm nhị phân (tr.513)' },
      language: 'c',
      code:
`int binary_search(int A[], int n, int key) {
    int L = 0, H = n - 1;
    while (L <= H) {                      /* [1] */
        int M = (L + H) / 2;              /* [2] */
        if (A[M] == key) return M;        /* [3] */
        if (key > A[M]) L = M + 1;        /* [4] */
        else H = M - 1;
    }
    return -1;                            /* [5] */
}`,
      annotations: [
        { marker: '[1]', zh: '只要搜尋區間 `[L, H]` 非空就繼續折半。', vi: 'Tiếp tục chia đôi chừng nào đoạn `[L, H]` chưa rỗng.' },
        { marker: '[2]', zh: '取中央索引 `M = ⌊(L + H) / 2⌋`。', vi: 'Tính vị trí giữa `M = ⌊(L + H) / 2⌋`.' },
        { marker: '[3]', zh: '鍵值等於中間元素，直接回傳索引 M。', vi: 'Khớp phần tử giữa thì trả về M ngay.' },
        { marker: '[4]', zh: '目標較大則縮小到右半 `[M+1, H]`；較小則縮小到左半 `[L, M−1]`。', vi: 'Lớn hơn thì bỏ nửa trái (`L = M + 1`), nhỏ hơn thì bỏ nửa phải (`H = M − 1`).' },
        { marker: '[5]', zh: '當 `L > H` 跳出迴圈，確定目標不存在並回傳 −1。', vi: 'Khi `L > H` kết luận không tồn tại và trả −1.' }
      ]
    }
  ],

  comparison: {
    title: { zh: '循序搜尋 vs 二分搜尋完整對照表（教材 tr.516）', vi: 'So sánh Tìm tuần tự và Tìm nhị phân (tr.516)' },
    headers: [
      { zh: '項目', vi: 'Tiêu chí' },
      { zh: '循序搜尋（線性）', vi: 'Tìm tuần tự' },
      { zh: '二分搜尋', vi: 'Tìm nhị phân' }
    ],
    rows: [
      [{ zh: '起始位置', vi: 'Vị trí bắt đầu' }, { zh: '第 1 筆資料', vi: 'Phần tử đầu tiên' }, { zh: '中間元素 M', vi: 'Phần tử giữa M' }],
      [{ zh: '需事先排序？', vi: 'Cần sắp xếp trước?' }, { zh: '不需要', vi: 'Không cần' }, { zh: '必須已排序', vi: 'Bắt buộc' }],
      [{ zh: '最多比較次數', vi: 'Tối đa' }, { zh: 'N 次', vi: 'N lần' }, { zh: '⌊log₂N⌋ + 1 次', vi: '⌊log₂N⌋ + 1 lần' }],
      [{ zh: '平均比較次數', vi: 'Trung bình' }, { zh: '(N + 1) / 2 次', vi: '(N + 1) / 2 lần' }, { zh: '(⌊log₂N⌋ + 2) / 2 次', vi: '(⌊log₂N⌋ + 2) / 2 lần' }]
    ]
  },

  complexity: [
    {
      operation: { zh: '二分搜尋（最佳 / 平均 / 最壞）', vi: 'Tìm nhị phân (Tốt nhất / Trung bình / Xấu nhất)' },
      time: 'O(1) / O(log₂n) / O(log₂n)', space: 'O(1)',
      note: { zh: '迴圈版空間 O(1)；遞迴版呼叫堆疊空間 O(log₂n)', vi: 'Bản vòng lặp tốn O(1) bộ nhớ; bản đệ quy tốn O(log₂n) Stack' }
    }
  ],

  applications: [
    {
      title: { zh: '字典、電話簿與版本紀錄除錯（git bisect）', vi: 'Tra từ điển & tìm lỗi commit (`git bisect`)' },
      zh: '利用有序性每次排除一半範圍，在數千筆紀錄中十餘步內精準定位。',
      vi: 'Giảm nửa phạm vi sau mỗi bước giúp định vị lỗi trong hàng nghìn commit chỉ sau ~10 bước.'
    },
    {
      title: { zh: '標準函式庫高速查找（`bsearch` / `bisect`）', vi: 'Hàm tìm kiếm chuẩn trong C / Python' },
      zh: '靜態排序表（如錯誤碼對照表、稅率級距表）皆以二分搜尋實現 O(log n) 查詢。',
      vi: 'Các bảng tra cứu đã sắp xếp (bảng mã, khung giá) dùng tìm nhị phân để truy vấn cực nhanh.'
    }
  ]
};
