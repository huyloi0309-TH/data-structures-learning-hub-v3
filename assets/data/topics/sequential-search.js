// Topic 22: Sequential Search (循序搜尋法 / Tìm kiếm tuần tự) — Source: section 9-2, tr.504–506
export const topic = {
  slug: 'sequential-search',
  module: 'searching',
  title: { zh: '循序搜尋法', vi: 'Tìm kiếm tuần tự' },
  sourceSection: '9-2',
  pages: [504, 506],
  incomplete: false,
  incompleteNote: null,

  summary: {
    zh: '又稱線性搜尋法：從第一筆逐一比對直到找到或掃完，不需事先排序、程式極簡，平均需 (N+1)/2 次比較。',
    vi: 'Còn gọi là Tìm kiếm tuyến tính: duyệt lần lượt từ đầu đến cuối, không cần sắp xếp trước, trung bình cần (N+1)/2 lần so sánh.'
  },

  definition: [
    {
      zh: '循序搜尋法（Sequential Search，又稱線性搜尋法 Linear Search）從陣列第 0 筆資料開始，逐一將每個元素與搜尋鍵值（Key）比對；一旦相等就立刻回傳位置，若掃完所有 N 筆仍無符合則回傳 −1。',
      vi: 'Tìm kiếm tuần tự (Sequential / Linear Search) kiểm tra lần lượt từ phần tử đầu tiên cho tới cuối mảng: gặp khóa khớp thì trả về vị trí ngay, đi hết N phần tử không thấy thì trả −1.'
    },
    {
      zh: '因為不依賴資料的排列順序，無論資料是否已排序都可直接使用，是最簡單通用、但在大資料量下最慢的搜尋法。',
      vi: 'Ưu điểm lớn nhất là KHÔNG cần sắp xếp dữ liệu trước và viết mã rất đơn giản; nhược điểm là tốc độ chậm nhất khi dữ liệu lớn.'
    }
  ],

  traits: [
    {
      zh: '三大次數公式（已知存在於 N 筆資料中）：最少（最佳）`1` 次；平均 `(N + 1) / 2` 次（如 15 筆平均 8 次、45 筆平均 23 次）；最多（最壞）`N` 次（如 1000 筆最多 1000 次）。',
      vi: '3 công thức số lần so sánh (trong N phần tử): Ít nhất `1` lần; Trung bình `(N + 1) / 2` (15 phần tử → 8; 45 phần tử → 23); Tối đa `N` lần (1000 phần tử → 1000).'
    },
    {
      zh: '適用情境：資料量很少、資料未排序（如書架上找某本課本、逐張核對統一發票號碼）或只搜尋一次不值得先排序。',
      vi: 'Phù hợp khi dữ liệu ít, chưa sắp xếp (như dò từng tờ hóa đơn trúng thưởng, tìm một cuốn sách trên giá).'
    }
  ],

  visualIntro: {
    zh: '輸入陣列與搜尋鍵值 Key，逐步觀察循序搜尋如何從索引 0 一格一格向右比對，並計算總比較次數。',
    vi: 'Nhập mảng chưa sắp xếp và khóa Key để xem từng bước duyệt từ chỉ số 0 sang phải và đếm tổng số lần so sánh.'
  },

  sim: {
    type: 'search',
    mode: 'sequential',
    defaultArr: [24, 57, 12, 88, 41, 9, 63],
    defaultKey: 41
  },

  codeExamples: [
    {
      title: { zh: 'C 語言範例：循序搜尋法（教材 tr.505）', vi: 'Ví dụ C: Thuật toán Tìm kiếm tuần tự (tr.505)' },
      language: 'c',
      code:
`int sequential_search(int list[], int n, int key) {
    for (int i = 0; i < n; i++) {     /* [1] */
        if (list[i] == key) {         /* [2] */
            return i;                 /* [3] */
        }
    }
    return -1;                        /* [4] */
}`,
      annotations: [
        { marker: '[1]', zh: '從頭到尾走訪索引 0 到 n−1。', vi: 'Duyệt lần lượt từ chỉ số 0 đến n − 1.' },
        { marker: '[2]', zh: '逐筆比對是否等於目標鍵值 key。', vi: 'So sánh từng phần tử với khóa `key`.' },
        { marker: '[3]', zh: '找到後立即回傳位置（若在索引 0 找到只需 1 次比較）。', vi: 'Tìm thấy thì dừng và trả về ngay (ở đầu mảng chỉ tốn 1 lần).' },
        { marker: '[4]', zh: '掃完 n 筆仍沒找到，回傳 −1 表示不存在。', vi: 'Duyệt hết n phần tử không thấy thì trả về −1.' }
      ]
    }
  ],

  comparison: {
    title: { zh: '循序搜尋優缺點整理', vi: 'Ưu và nhược điểm của Tìm kiếm tuần tự' },
    headers: [
      { zh: '面向', vi: 'Khía cạnh' },
      { zh: '內容', vi: 'Chi tiết' }
    ],
    rows: [
      [{ zh: '優點', vi: 'Ưu điểm' }, { zh: '資料無須事先排序；程式碼極簡單；資料量很少時效能不輸二分搜尋', vi: 'Không cần sắp xếp trước; mã nguồn rất đơn giản; nhanh khi dữ liệu rất ít' }],
      [{ zh: '缺點', vi: 'Nhược điểm' }, { zh: '資料量愈多愈慢（平均 (N+1)/2 次），無法利用已排序特性跳躍', vi: 'Càng nhiều dữ liệu càng chậm (trung bình (N+1)/2), không tận dụng được thứ tự' }]
    ]
  },

  complexity: [
    {
      operation: { zh: '循序搜尋（最佳 / 平均 / 最壞）', vi: 'Tìm tuần tự (Tốt nhất / Trung bình / Xấu nhất)' },
      time: 'O(1) / O(n) / O(n)', space: 'O(1)',
      note: { zh: '最佳 1 次、平均 (N+1)/2 次、最壞 N 次', vi: 'Tốt nhất 1 lần, trung bình (N+1)/2, xấu nhất N lần' }
    }
  ],

  applications: [
    {
      title: { zh: '逐張核對統一發票與考卷清單', vi: 'Dò số hóa đơn trúng thưởng & tìm bài thi trong chồng bài' },
      zh: '未排序紙本資料只能從第一張逐一比對直到找到為止。',
      vi: 'Tài liệu chưa sắp xếp buộc phải kiểm tra lần lượt từng tờ từ trên xuống dưới.'
    },
    {
      title: { zh: '鏈結串列中的節點搜尋', vi: 'Tìm kiếm phần tử trong Danh sách liên kết' },
      zh: '鏈結串列不支援隨機跳躍，搜尋節點只能採用循序走訪。',
      vi: 'Do danh sách liên kết không có chỉ số truy cập trực tiếp nên bắt buộc dùng tìm tuần tự.'
    }
  ]
};
