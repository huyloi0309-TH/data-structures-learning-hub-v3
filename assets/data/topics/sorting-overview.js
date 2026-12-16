// Topic 16: Sorting Overview (排序 / Sắp xếp – khái niệm chung) — Source: section 8-1, tr.428–430
export const topic = {
  slug: 'sorting-overview',
  module: 'sorting',
  title: { zh: '排序', vi: 'Sắp xếp – khái niệm chung' },
  sourceSection: '8-1',
  pages: [428, 430],
  incomplete: false,
  incompleteNote: null,

  summary: {
    zh: '將資料依指定鍵值次序重新排列；理解內部與外部排序、穩定與不穩定排序，以及八種排序法的複雜度總覽。',
    vi: 'Sắp lại dữ liệu theo thứ tự mong muốn; nắm vững phân loại sắp xếp trong/ngoài, ổn định/không ổn định và bảng so sánh độ phức tạp.'
  },

  definition: [
    {
      zh: '排序（Sorting）是將一組資料依照鍵值大小排成遞增或遞減順序的過程，最基本的兩個動作是「比較（Comparison）」與「交換／移動（Swapping）」。',
      vi: 'Sắp xếp (Sorting) là quá trình xếp lại tập dữ liệu theo thứ tự tăng hoặc giảm dần; hai thao tác cơ bản nhất là «so sánh» và «hoán đổi / dịch chuyển».'
    },
    {
      zh: '依資料量是否能一次放入主記憶體（RAM），分為「內部排序（Internal Sort）」與需借重硬碟等輔助記憶體的「外部排序（External Sort）」。',
      vi: 'Tùy theo dữ liệu có nạp hết vào RAM một lần được hay không, ta chia thành «Sắp xếp trong» (Internal Sort) và «Sắp xếp ngoài» (External Sort, dùng thêm bộ nhớ phụ).'
    }
  ],

  traits: [
    {
      zh: '穩定排序（Stable）：相同鍵值的資料在排序後的相對順序與排序前相同（如氣泡、插入、合併、基數排序）。',
      vi: 'Sắp xếp ổn định (Stable): các phần tử cùng khóa giữ nguyên vị trí tương đối trước và sau khi sắp (Nổi bọt, Chèn, Trộn, Cơ số).'
    },
    {
      zh: '不穩定排序（Unstable）：相同鍵值的相對位置可能對調（如選擇、快速、堆積、謝爾排序）。',
      vi: 'Sắp xếp không ổn định (Unstable): vị trí tương đối các phần tử cùng khóa có thể bị đảo (Chọn, Nhanh, Heap, Shell).'
    },
    {
      zh: '效率分層（表 8-1）：O(n²) 適合小量資料（氣泡、選擇、插入）；O(n log₂n) 適合大量資料（快速、合併、堆積），其中快速排序平均實測最快但最壞退化為 O(n²)。',
      vi: 'Phân tầng tốc độ (Bảng 8-1): nhóm O(n²) hợp dữ liệu nhỏ (Nổi bọt, Chọn, Chèn); nhóm O(n log₂n) hợp dữ liệu lớn (Nhanh, Trộn, Heap), trong đó Quick Sort trung bình nhanh nhất nhưng xấu nhất là O(n²).'
    }
  ],

  visualIntro: {
    zh: '逐步觀察教材經典例子 `[3, 5, 19, 1, 3*, 10]`：看懂「穩定排序」與「不穩定排序」在相同鍵值 `3` 與 `3*` 上的差別。',
    vi: 'Xem trực quan ví dụ kinh điển `[3, 5, 19, 1, 3*, 10]` để phân biệt rõ «Ổn định» (`3` vẫn trước `3*`) và «Không ổn định» (`3*` đảo lên trước `3`).'
  },

  sim: { type: 'stability' },

  codeExamples: [
    {
      title: { zh: '排序演算法核心抽象：比較與交換函式（C 語言）', vi: 'Hai thao tác nền tảng của mọi thuật toán sắp xếp trong C' },
      language: 'c',
      code:
`void swap(int *a, int *b) {
    int temp = *a;             /* [1] */
    *a = *b;
    *b = temp;
}
/* Stable check: swap only when strict > (not >=) */
if (A[j] > A[j + 1]) swap(&A[j], &A[j + 1]); /* [2] */`,
      annotations: [
        { marker: '[1]', zh: '透過暫存變數 temp 交換兩元素的位置。', vi: 'Dùng biến tạm `temp` để hoán đổi giá trị hai phần tử.' },
        { marker: '[2]', zh: '使用嚴格大於 `>`（而非 `>=`）可避免相同鍵值被多餘對調，是維持穩定性的關鍵。', vi: 'Chỉ đổi khi `>` nghiêm ngặt (không đổi khi bằng nhau) giúp bảo toàn tính ổn định.' }
      ]
    }
  ],

  comparison: {
    title: { zh: '教材表 8-1：常見內部排序演算法複雜度與穩定性總表', vi: 'Bảng 8-1: So sánh độ phức tạp và tính ổn định các thuật toán sắp xếp' },
    headers: [
      { zh: '排序法', vi: 'Thuật toán' },
      { zh: '最壞時間', vi: 'Xấu nhất' },
      { zh: '平均時間', vi: 'Trung bình' },
      { zh: '穩定性', vi: 'Ổn định' },
      { zh: '額外空間', vi: 'Bộ nhớ phụ' }
    ],
    rows: [
      [{ zh: '氣泡排序（Bubble）', vi: 'Nổi bọt' }, { zh: 'O(n²)', vi: 'O(n²)' }, { zh: 'O(n²)', vi: 'O(n²)' }, { zh: '穩定', vi: 'Ổn định' }, { zh: 'O(1)', vi: 'O(1)' }],
      [{ zh: '選擇排序（Selection）', vi: 'Chọn' }, { zh: 'O(n²)', vi: 'O(n²)' }, { zh: 'O(n²)', vi: 'O(n²)' }, { zh: '不穩定', vi: 'Không' }, { zh: 'O(1)', vi: 'O(1)' }],
      [{ zh: '插入排序（Insertion）', vi: 'Chèn' }, { zh: 'O(n²)', vi: 'O(n²)' }, { zh: 'O(n²)', vi: 'O(n²)' }, { zh: '穩定', vi: 'Ổn định' }, { zh: 'O(1)', vi: 'O(1)' }],
      [{ zh: '快速排序（Quick）', vi: 'Nhanh' }, { zh: 'O(n²)', vi: 'O(n²)' }, { zh: 'O(n log₂n)', vi: 'O(n log₂n)' }, { zh: '不穩定', vi: 'Không' }, { zh: 'O(log n)~O(n)', vi: 'O(log n)~O(n)' }],
      [{ zh: '堆積排序（Heap）', vi: 'Heap' }, { zh: 'O(n log₂n)', vi: 'O(n log₂n)' }, { zh: 'O(n log₂n)', vi: 'O(n log₂n)' }, { zh: '不穩定', vi: 'Không' }, { zh: 'O(1)', vi: 'O(1)' }],
      [{ zh: '合併排序（Merge）', vi: 'Trộn' }, { zh: 'O(n log₂n)', vi: 'O(n log₂n)' }, { zh: 'O(n log₂n)', vi: 'O(n log₂n)' }, { zh: '穩定', vi: 'Ổn định' }, { zh: 'O(n)', vi: 'O(n)' }]
    ]
  },

  complexity: [
    {
      operation: { zh: '基於比較的排序理論下界', vi: 'Cận dưới lý thuyết của sắp xếp dựa trên so sánh' },
      time: 'Ω(n log n)', space: 'O(1) ~ O(n)',
      note: { zh: '任何只靠兩兩比較的排序法，平均與最壞時間皆無法快於 O(n log n)', vi: 'Mọi thuật toán chỉ dùng phép so sánh không thể nhanh hơn O(n log n) trung bình' }
    }
  ],

  applications: [
    {
      title: { zh: '資料庫查詢與電商商品排序', vi: 'Sắp xếp kết quả tìm kiếm & sản phẩm thương mại điện tử' },
      zh: '依價格、評分、銷量排列清單，並讓後續二分搜尋成為可能。',
      vi: 'Xếp sản phẩm theo giá, đánh giá hoặc chuẩn bị dữ liệu cho tìm kiếm nhị phân.'
    },
    {
      title: { zh: '穩定排序的多鍵值報表（如先依姓名再依班級）', vi: 'Sắp xếp nhiều cột dữ liệu (cần tính ổn định)' },
      zh: '使用穩定排序依次按次鍵、主鍵排序，可保留同主鍵內的原始次序。',
      vi: 'Dùng sắp xếp ổn định giúp giữ nguyên thứ tự theo tiêu chí phụ khi xếp theo tiêu chí chính.'
    }
  ]
};
