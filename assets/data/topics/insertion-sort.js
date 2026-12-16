// Topic 19: Insertion Sort (插入排序法 / Sắp xếp chèn) — Source: section 8-4, tr.444–451
export const topic = {
  slug: 'insertion-sort',
  module: 'sorting',
  title: { zh: '插入排序法', vi: 'Sắp xếp chèn' },
  sourceSection: '8-4',
  pages: [444, 451],
  incomplete: false,
  incompleteNote: null,

  summary: {
    zh: '如同整理撲克牌般，每次取一筆新資料插入左側已排序區的正確位置；對幾乎排好的資料可達 O(n) 效能且具穩定性。',
    vi: 'Giống cách xếp bài tây: mỗi lượt lấy một phần tử chèn vào đúng chỗ trong phần đã sắp bên trái; ổn định và đạt O(n) khi dữ liệu gần như đã sắp.'
  },

  definition: [
    {
      zh: '插入排序法（Insertion Sort）把陣列分為「左側已排序區」與「右側未排序區」：第 i 輪取出未排序區第一筆元素 `Temp = A[i]`，由右往左與已排序元素比較，將較大者右移，最後把 `Temp` 插入空出的適當位置。',
      vi: 'Sắp xếp chèn (Insertion Sort) chia mảng làm hai phần: phần trái đã sắp và phần phải chưa sắp. Mỗi lượt lấy phần tử kế tiếp `Temp = A[i]`, dịch các phần tử lớn hơn sang phải rồi chèn `Temp` vào đúng chỗ trống.'
    },
    {
      zh: '這個動作在概念上最像「玩撲克牌的分門別類」：每次從牌堆抽一張新牌，插進左手已排好順序的手牌之中。',
      vi: 'Về mặt khái niệm, thuật toán này giống hệt việc «xếp bài tây»: rút từng lá bài mới và chèn vào đúng vị trí trong xấp bài đã xếp trên tay.'
    }
  ],

  traits: [
    {
      zh: '穩定排序（Stable）且原地 O(1)：只向右搬移嚴格大於 Temp 的元素，相同鍵值順序不變。',
      vi: 'Ổn định (Stable) và bộ nhớ phụ O(1): chỉ dịch những phần tử lớn hơn hẳn Temp.'
    },
    {
      zh: '對「部分已排序」資料極快：若資料原本就已排好，每輪只比 1 次即結束，總共僅需 n − 1 次比較（最佳時間 O(n)）。',
      vi: 'Cực nhanh khi dữ liệu «phần lớn đã sắp xếp»: trường hợp tốt nhất chỉ cần `n − 1` lần so sánh = O(n).'
    },
    {
      zh: '最壞情況（完全逆序）：比較與右移次數皆達 n(n−1)/2，複雜度為 O(n²)。',
      vi: 'Trường hợp xấu nhất (xếp ngược hẳn): số lần so sánh là `n(n − 1)/2` = O(n²).'
    }
  ],

  visualIntro: {
    zh: '重現教材 tr.446 範例 `[7, 5, 9, 8, 4, 3]`：逐步觀察每一張「新牌」如何讓左側較大元素右移並插入正確位置。',
    vi: 'Xem ví dụ trang 446 `[7, 5, 9, 8, 4, 3]`: từng lượt rút số mới, dịch các số lớn hơn sang phải và chèn vào đúng vị trí.'
  },

  sim: { type: 'sort', algo: 'insertion', defaultArr: [7, 5, 9, 8, 4, 3] },

  codeExamples: [
    {
      title: { zh: 'C 語言範例：插入排序法（教材 tr.448）', vi: 'Ví dụ C: Thuật toán Sắp xếp chèn (tr.448)' },
      language: 'c',
      code:
`void insertion_sort(int A[], int n) {
    for (int i = 1; i < n; i++) {            /* [1] */
        int temp = A[i];
        int j = i - 1;
        while (j >= 0 && temp < A[j]) {      /* [2] */
            A[j + 1] = A[j];                 /* [3] */
            j--;
        }
        A[j + 1] = temp;                     /* [4] */
    }
}`,
      annotations: [
        { marker: '[1]', zh: 'A[0] 單獨視為已排序，從索引 1 開始執行 n−1 輪插入。', vi: 'Xem A[0] đã sắp sẵn, chạy n − 1 lượt chèn từ chỉ số 1.' },
        { marker: '[2]', zh: '只要未越界且 `temp < A[j]` 就持續往左找插入點。', vi: 'Còn trong mảng và `temp < A[j]` thì tiếp tục lùi về trái.' },
        { marker: '[3]', zh: '把較大的元素 A[j] 往右推一格騰出空間。', vi: 'Dịch phần tử lớn hơn sang phải 1 ô.' },
        { marker: '[4]', zh: '把 temp 放入最終定位的 `A[j + 1]`。', vi: 'Đặt `temp` vào đúng ô trống `A[j + 1]`.' }
      ]
    }
  ],

  comparison: {
    title: { zh: '三種基本 O(n²) 排序法特點比較', vi: 'So sánh 3 thuật toán cơ bản O(n²)' },
    headers: [
      { zh: '方法', vi: 'Phương pháp' },
      { zh: '最佳時間', vi: 'Tốt nhất' },
      { zh: '穩定性', vi: 'Ổn định' },
      { zh: '最適用情境', vi: 'Phù hợp nhất khi' }
    ],
    rows: [
      [{ zh: '插入排序', vi: 'Sắp xếp chèn' }, { zh: 'O(n)', vi: 'O(n)' }, { zh: '穩定', vi: 'Ổn định' }, { zh: '資料量小或大部分已排序', vi: 'Dữ liệu nhỏ hoặc phần lớn đã sắp' }],
      [{ zh: '選擇排序', vi: 'Sắp xếp chọn' }, { zh: 'O(n²)', vi: 'O(n²)' }, { zh: '不穩定', vi: 'Không' }, { zh: '需最少交換次數', vi: 'Cần ít phép hoán đổi nhất' }],
      [{ zh: '氣泡排序', vi: 'Sắp xếp nổi bọt' }, { zh: 'O(n)', vi: 'O(n)' }, { zh: '穩定', vi: 'Ổn định' }, { zh: '教學入門與極小陣列', vi: 'Học nhập môn & mảng rất nhỏ' }]
    ]
  },

  complexity: [
    {
      operation: { zh: '插入排序（最佳 / 最壞）', vi: 'Sắp xếp chèn (Tốt nhất / Xấu nhất)' },
      time: 'O(n) / O(n²)', space: 'O(1)',
      note: { zh: '穩定排序；實務常作為快速排序小區間的子程式', vi: 'Ổn định; thường được dùng kết hợp trong các đoạn nhỏ của Quick/Tim Sort' }
    }
  ],

  applications: [
    {
      title: { zh: '即時串流插入（Online Sorting）', vi: 'Sắp xếp dữ liệu đến liên tục (Online)' },
      zh: '每收到一筆新紀錄就立刻插進既有有序清單，不需重新排序整批資料。',
      vi: 'Mỗi khi có bản ghi mới đến chỉ cần chèn vào danh sách đã sắp mà không cần xếp lại từ đầu.'
    },
    {
      title: { zh: '混合式排序（Timsort / Introsort）底層核心', vi: 'Lõi xử lý đoạn nhỏ trong Timsort (Python / Java)' },
      zh: 'Python 與 Java 內建排序在子陣列長度小於 32 時皆切換至插入排序加速。',
      vi: 'Thư viện chuẩn của Python và Java chuyển sang Insertion Sort cho các đoạn con nhỏ (< 32 phần tử).'
    }
  ]
};
