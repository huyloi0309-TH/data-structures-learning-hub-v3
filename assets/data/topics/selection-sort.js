// Topic 18: Selection Sort (選擇排序法 / Sắp xếp chọn) — Source: section 8-3, tr.440–444
export const topic = {
  slug: 'selection-sort',
  module: 'sorting',
  title: { zh: '選擇排序法', vi: 'Sắp xếp chọn' },
  sourceSection: '8-3',
  pages: [440, 444],
  incomplete: false,
  incompleteNote: null,

  summary: {
    zh: '每輪掃描未排序區找出最小（或最大）值的索引，只在輪末交換一次，固定需要 n−1 輪與 n(n−1)/2 次比較。',
    vi: 'Mỗi vòng tìm chỉ số phần tử nhỏ nhất (hoặc lớn nhất) rồi mới hoán đổi đúng 1 lần ở cuối vòng; cố định n−1 vòng và n(n−1)/2 lần so sánh.'
  },

  definition: [
    {
      zh: '選擇排序法（Selection Sort）改善氣泡排序頻繁交換的缺點：在第 i 輪掃描未排序區時「只記錄最小值（或最大值）的索引位置」，整輪比較結束後才與第 i 個元素交換一次。',
      vi: 'Sắp xếp chọn (Selection Sort) khắc phục việc đổi chỗ quá nhiều của nổi bọt: mỗi vòng chỉ ghi nhớ vị trí phần tử nhỏ nhất (hoặc lớn nhất), đợi quét xong cả vòng mới hoán đổi đúng 1 lần về đầu đoạn chưa sắp.'
    },
    {
      zh: '排列 n 筆資料一律需要 n − 1 輪循環（例如 10 筆要 9 輪、30 筆要 29 輪），總比較次數恆為 n(n − 1) / 2（例如 5 筆資料固定比較 10 次）。',
      vi: 'Sắp xếp `n` phần tử luôn cần đúng `n − 1` vòng lặp (10 phần tử → 9 vòng; 30 phần tử → 29 vòng) và tổng số lần so sánh cố định bằng `n(n − 1) / 2` (5 phần tử → 10 lần).'
    }
  ],

  traits: [
    {
      zh: '交換次數最少：整個排序過程最多只交換 n − 1 次，適合搬移單筆資料成本高的場合。',
      vi: 'Ít phép hoán đổi nhất: cả quá trình chỉ đổi chỗ tối đa `n − 1` lần.'
    },
    {
      zh: '不穩定排序（Unstable）：長距離交換可能把相同的鍵值跨過原順序，故選擇排序不穩定。',
      vi: 'Không ổn định (Unstable): việc hoán đổi xa có thể làm đảo thứ tự tương đối của các phần tử bằng nhau.'
    },
    {
      zh: '比較次數不受資料順序影響：最佳、平均、最壞情況時間複雜度全部都是 O(n²)。',
      vi: 'Không phụ thuộc dữ liệu vào: cả tốt nhất, trung bình và xấu nhất đều tốn `n(n − 1)/2` lần so sánh = O(n²).'
    }
  ],

  visualIntro: {
    zh: '以教材範例 `[9, 7, 3, 1, 5]` 逐步追蹤選擇排序：觀察每輪如何鎖定最小元素索引並僅在輪末與目標位交換一次。',
    vi: 'Theo dõi ví dụ `[9, 7, 3, 1, 5]` của giáo trình: mỗi vòng tìm phần tử nhỏ nhất rồi đổi chỗ một lần duy nhất về đầu đoạn chưa sắp.'
  },

  sim: { type: 'sort', algo: 'selection', defaultArr: [9, 7, 3, 1, 5] },

  codeExamples: [
    {
      title: { zh: 'C 語言範例：選擇排序法（教材 tr.442 修正索引邊界）', vi: 'Ví dụ C: Thuật toán Sắp xếp chọn (tr.442)' },
      language: 'c',
      code:
`void selection_sort(int A[], int n) {
    for (int i = 0; i < n - 1; i++) {        /* [1] */
        int minIdx = i;                      /* [2] */
        for (int j = i + 1; j < n; j++) {    /* [3] */
            if (A[j] < A[minIdx]) minIdx = j;
        }
        int temp = A[i]; A[i] = A[minIdx]; A[minIdx] = temp; /* [4] */
    }
}`,
      annotations: [
        { marker: '[1]', zh: '共跑 n − 1 輪循環，每輪決定位置 i 的最終元素。', vi: 'Chạy n − 1 vòng lặp, mỗi vòng chốt xong phần tử tại vị trí i.' },
        { marker: '[2]', zh: '先假設未排序區首個元素 i 就是目前最小值。', vi: 'Giả sử phần tử đầu đoạn `i` đang là nhỏ nhất.' },
        { marker: '[3]', zh: '只更新索引 `minIdx`，過程中不交換任何資料。', vi: 'Chỉ cập nhật chỉ số `minIdx`, chưa hoán đổi trong lúc quét.' },
        { marker: '[4]', zh: '整輪結束後才把最小值與 A[i] 交換一次。', vi: 'Kết thúc vòng mới hoán đổi A[i] với A[minIdx] đúng một lần.' }
      ]
    }
  ],

  comparison: {
    title: { zh: '選擇排序 vs 氣泡排序關鍵差異', vi: 'So sánh Sắp xếp chọn và Sắp xếp nổi bọt' },
    headers: [
      { zh: '項目', vi: 'Tiêu chí' },
      { zh: '選擇排序（Selection）', vi: 'Sắp xếp chọn' },
      { zh: '氣泡排序（Bubble）', vi: 'Sắp xếp nổi bọt' }
    ],
    rows: [
      [{ zh: '最多交換次數', vi: 'Số lần hoán đổi tối đa' }, { zh: 'n − 1 次（少）', vi: 'n − 1 lần (ít)' }, { zh: 'n(n − 1)/2 次（多）', vi: 'n(n − 1)/2 lần (nhiều)' }],
      [{ zh: '穩定性', vi: 'Tính ổn định' }, { zh: '不穩定', vi: 'Không ổn định' }, { zh: '穩定', vi: 'Ổn định' }],
      [{ zh: '排序循環輪數', vi: 'Số vòng lặp ngoài' }, { zh: '固定 n − 1 輪', vi: 'Cố định n − 1 vòng' }, { zh: '最多 n − 1 輪', vi: 'Tối đa n − 1 vòng' }]
    ]
  },

  complexity: [
    {
      operation: { zh: '選擇排序 Selection Sort', vi: 'Sắp xếp chọn' },
      time: 'O(n²)', space: 'O(1)',
      note: { zh: '不穩定排序，固定 n(n−1)/2 次比較、最多 n−1 次交換', vi: 'Không ổn định, cố định n(n−1)/2 so sánh, tối đa n−1 hoán đổi' }
    }
  ],

  applications: [
    {
      title: { zh: '寫入記憶體成本昂貴的裝置（如快閃記憶體）', vi: 'Thiết bị có chi phí ghi bộ nhớ cao (Flash / EEPROM)' },
      zh: '因總交換寫入次數僅 O(n)，可大幅減少對儲存媒體的寫入磨損。',
      vi: 'Số lần ghi hoán đổi chỉ O(n), giúp giảm hao mòn bộ nhớ khi lưu trữ bản ghi lớn.'
    },
    {
      title: { zh: '僅需找出前 k 名（Top-k 排名）', vi: 'Chỉ cần lấy Top-k phần tử lớn/nhỏ nhất' },
      zh: '只需執行前 k 輪選擇排序即可取得前 k 名，不必排完所有資料。',
      vi: 'Chỉ cần chạy đúng k vòng đầu tiên là tìm xong k người đứng đầu.'
    }
  ]
};
