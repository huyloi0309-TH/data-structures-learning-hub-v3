// Topic 20: Quick Sort (快速排序法 / Sắp xếp nhanh) — Source: section 8-5, tr.453
export const topic = {
  slug: 'quick-sort',
  module: 'sorting',
  title: { zh: '快速排序法', vi: 'Sắp xếp nhanh' },
  sourceSection: '8-5',
  pages: [453, 453],
  incomplete: true,
  incompleteNote: {
    zh: '教材原掃描檔第 8-5 節僅收錄第一輪分割範例，本課已補充完整遞迴演算法、C 程式碼與互動視覺模擬。',
    vi: 'File scan gốc mục 8-5 chỉ có vòng phân hoạch đầu tiên; bài này đã bổ sung đầy đủ thuật toán đệ quy, mã C và mô phỏng tương tác trọn vẹn.'
  },

  summary: {
    zh: '採「分治與分割交換」策略：選定基準值（Pivot）將小者置左、大者置右，再遞迴排序左右兩半；平均速度最快 O(n log₂n)。',
    vi: 'Thuật toán chia để trị theo Pivot: đưa phần tử nhỏ hơn sang trái, lớn hơn sang phải rồi đệ quy hai phía; tốc độ trung bình nhanh nhất O(n log₂n).'
  },

  definition: [
    {
      zh: '快速排序法（Quick Sort，又稱分割交換排序）先在區間內挑選一個「基準值（Pivot）」（教材常取區間第一個元素），將所有小於 Pivot 的資料移到左側、大於 Pivot 的移到右側，使 Pivot 一次到位。',
      vi: 'Sắp xếp nhanh (Quick Sort — sắp xếp trao đổi phân hoạch) chọn một giá trị chốt (Pivot, sách thường lấy phần tử đầu), đưa các số nhỏ hơn Pivot sang trái và lớn hơn sang phải sao cho Pivot nằm đúng vị trí cuối cùng.'
    },
    {
      zh: '接著對左半部與右半部遞迴重複相同分割動作，直到子區間剩 0 或 1 筆資料為止。',
      vi: 'Sau đó tiếp tục áp dụng đệ quy tương tự cho hai nửa trái và phải cho đến khi mỗi đoạn chỉ còn 0 hoặc 1 phần tử.'
    }
  ],

  traits: [
    {
      zh: '平均執行最快：平均時間複雜度為 O(n log₂n)，且內迴圈精簡、快取命中率高，是內部排序中平均速度最快的方法。',
      vi: 'Trung bình nhanh nhất trong các thuật toán sắp xếp trong: `O(n log₂n)` với hằng số nhỏ.'
    },
    {
      zh: '最壞退化為 O(n²)（必考）：若原資料已排序且每次都挑到最大／最小值當 Pivot，分割極端不均（1 vs n−1），時間會退化為 O(n²)！',
      vi: 'Trường hợp xấu nhất suy biến thành `O(n²)` (hay thi): nếu mảng đã sắp sẵn và luôn chọn phần tử đầu làm Pivot thì phân hoạch lệch hẳn (0 và n−1).'
    },
    {
      zh: '不穩定且需遞迴堆疊空間：長距離交換導致「不穩定」，遞迴呼叫堆疊額外空間為 O(log n) ~ O(n)。',
      vi: 'Không ổn định (Unstable) và tốn ngăn xếp đệ quy `O(log n) ~ O(n)`.'
    }
  ],

  visualIntro: {
    zh: '以教材 tr.453 範例 `[7, 3, 5, 8, 6, 1]` 逐步執行快速排序：觀察 Pivot（首元素 `7`）如何將數列分區並一步步完成整段遞迴排序！',
    vi: 'Chạy từng bước ví dụ trang 453 `[7, 3, 5, 8, 6, 1]`: xem Pivot (`7`) phân hoạch dãy thành hai nửa nhỏ hơn và lớn hơn rồi đệ quy hoàn tất.'
  },

  sim: { type: 'sort', algo: 'quick', defaultArr: [7, 3, 5, 8, 6, 1] },

  codeExamples: [
    {
      title: { zh: 'C 語言範例：快速排序法（以區間首元素為 Pivot）', vi: 'Ví dụ C: Sắp xếp nhanh (lấy phần tử đầu làm Pivot)' },
      language: 'c',
      code:
`void quick_sort(int A[], int lo, int hi) {
    if (lo >= hi) return;                    /* [1] */
    int pivot = A[lo], i = lo + 1, j = hi;
    while (i <= j) {
        while (i <= hi && A[i] <= pivot) i++;
        while (j > lo && A[j] >= pivot) j--;
        if (i < j) { int t = A[i]; A[i] = A[j]; A[j] = t; } /* [2] */
    }
    int t = A[lo]; A[lo] = A[j]; A[j] = t;   /* [3] */
    quick_sort(A, lo, j - 1);                /* [4] */
    quick_sort(A, j + 1, hi);
}`,
      annotations: [
        { marker: '[1]', zh: '遞迴終止條件：子區間長度 ≤ 1 時不須再排。', vi: 'Điều kiện dừng: đoạn con có ≤ 1 phần tử đã tự sắp xếp.' },
        { marker: '[2]', zh: '將左側大於 pivot 者與右側小於 pivot 者對調。', vi: 'Hoán đổi phần tử lớn hơn pivot bên trái với phần tử nhỏ hơn pivot bên phải.' },
        { marker: '[3]', zh: '將 pivot 換到最終分界索引 `j`，此時左全 ≤ pivot、右全 ≥ pivot。', vi: 'Đưa pivot về đúng ranh giới `j`: bên trái đều ≤ pivot, bên phải đều ≥ pivot.' },
        { marker: '[4]', zh: '遞迴排序左、右兩個獨立子區間。', vi: 'Đệ quy sắp xếp tiếp nửa trái và nửa phải.' }
      ]
    }
  ],

  comparison: {
    title: { zh: '三種 O(n log n) 高速排序法比較', vi: 'So sánh 3 thuật toán nhanh O(n log n)' },
    headers: [
      { zh: '方法', vi: 'Thuật toán' },
      { zh: '平均時間', vi: 'Trung bình' },
      { zh: '最壞時間', vi: 'Xấu nhất' },
      { zh: '穩定性 / 額外空間', vi: 'Ổn định / Bộ nhớ phụ' }
    ],
    rows: [
      [{ zh: '快速排序（Quick）', vi: 'Sắp xếp nhanh' }, { zh: 'O(n log₂n)（實測最快）', vi: 'O(n log₂n) (nhanh nhất)' }, { zh: 'O(n²)', vi: 'O(n²)' }, { zh: '不穩定 / O(log n)~O(n)', vi: 'Không / O(log n)~O(n)' }],
      [{ zh: '合併排序（Merge）', vi: 'Sắp xếp trộn' }, { zh: 'O(n log₂n)', vi: 'O(n log₂n)' }, { zh: 'O(n log₂n)', vi: 'O(n log₂n)' }, { zh: '穩定 / O(n)', vi: 'Ổn định / O(n)' }],
      [{ zh: '堆積排序（Heap）', vi: 'Sắp xếp vun đống' }, { zh: 'O(n log₂n)', vi: 'O(n log₂n)' }, { zh: 'O(n log₂n)', vi: 'O(n log₂n)' }, { zh: '不穩定 / O(1)', vi: 'Không / O(1)' }]
    ]
  },

  complexity: [
    {
      operation: { zh: '快速排序（平均 / 最壞）', vi: 'Sắp xếp nhanh (Trung bình / Xấu nhất)' },
      time: 'O(n log₂n) / O(n²)', space: 'O(log n) ~ O(n)',
      note: { zh: '適合 n 很大；隨機選 Pivot 或三數取中可避免退化', vi: 'Phù hợp n lớn; chọn Pivot ngẫu nhiên hoặc trung vị giúp tránh O(n²)' }
    }
  ],

  applications: [
    {
      title: { zh: 'C 標準函式庫 `qsort()` 與 C++ `std::sort()`', vi: 'Hàm `qsort()` của C và `std::sort()` của C++' },
      zh: '系統內建高速通用排序的核心均建立在快速排序與其改良變體（Introsort）之上。',
      vi: 'Các hàm sắp xếp tiêu chuẩn của C/C++ đều lấy Quick Sort (và biến thể Introsort) làm cốt lõi.'
    },
    {
      title: { zh: '快速選擇演算法（Quickselect 找第 k 小）', vi: 'Thuật toán Quickselect tìm phần tử nhỏ thứ k' },
      zh: '沿用快速排序的分區步驟，每次只遞迴其中一邊，可在平均 O(n) 找出中位數。',
      vi: 'Dùng đúng bước phân hoạch Pivot của Quick Sort để tìm trung vị trong O(n) trung bình.'
    }
  ]
};
