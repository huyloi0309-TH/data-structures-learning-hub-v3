// Topic 10: Array vs List (陣列與串列 / Mảng và danh sách) — Source: section 5-2, tr.265–266
export const topic = {
  slug: 'array-vs-list',
  module: 'list',
  title: { zh: '陣列與串列', vi: 'Mảng và danh sách: có thứ tự / không thứ tự' },
  sourceSection: '5-2',
  pages: [265, 266],
  incomplete: false,
  incompleteNote: null,

  summary: {
    zh: '深入比較「有序（連續）陣列」與「鏈結串列」在插入、刪除、搜尋與找第 k 大資料的效率取捨。',
    vi: 'So sánh trực diện hiệu năng giữa Mảng (danh sách có thứ tự lưu liên tục) và Danh sách liên kết khi chèn, xóa, tìm kiếm và đọc ngẫu nhiên.'
  },

  definition: [
    {
      zh: '依元素在記憶體中的排列方式，教材將串列區分為「有序串列（連續空間，如陣列）」與「無序串列（非連續空間，靠指標相連的鏈結串列）」。',
      vi: 'Theo cách bố trí bộ nhớ, giáo trình phân loại thành «Danh sách có thứ tự» (lưu ở vùng nhớ liên tục như mảng) và «Danh sách không thứ tự» (lưu rải rác không liên tục, nối bằng con trỏ).'
    },
    {
      zh: '在陣列中間插入一筆新資料時，插入點之後的所有元素都必須往右逐一挪動一格；反之，鏈結串列只需更改一兩個指標就能完成插入或刪除，卻失去了隨機存取與二分搜尋的速度優勢。',
      vi: 'Khi chèn vào giữa mảng, mọi phần tử phía sau phải dịch sang phải một ô (tốn O(n)); ngược lại danh sách liên kết chỉ cần đổi con trỏ nhưng không thể đọc ngẫu nhiên hay tìm nhị phân nhanh như mảng.'
    }
  ],

  traits: [
    {
      zh: '陣列強項：隨機讀取 O(1)、找排序數列第 k 大元素 O(1)、對已排序數列可做二分搜尋 O(log n)。',
      vi: 'Điểm mạnh của Mảng: đọc ngẫu nhiên O(1), tìm phần tử lớn thứ k trên dãy đã sắp xếp O(1), hỗ trợ tìm kiếm nhị phân O(log n).'
    },
    {
      zh: '陣列弱項：宣告後不能在執行期任意擴大空間；在中間加入或刪除必須移動大量資料。',
      vi: 'Điểm yếu của Mảng: kích thước cố định sau khi khai báo; thêm/xóa phần tử ở giữa phải dịch chuyển nhiều dữ liệu.'
    },
    {
      zh: '鏈結串列強項與弱項：插入／刪除（已知位置）快於陣列、無須連續空間；但搜尋與隨機讀取任一元素的效率皆不如陣列。',
      vi: 'Danh sách liên kết: chèn/xóa nhanh hơn mảng và không cần vùng nhớ liên tục, nhưng kém mảng ở thao tác tìm kiếm và đọc ngẫu nhiên một phần tử bất kỳ.'
    }
  ],

  visualIntro: {
    zh: '重現教材 tr.265 範例：在已排序陣列 `A = [1, 4, 10, 15, 30]` 中插入 `12`，逐步觀察 `30` 與 `15` 如何依序右移讓出 `A[3]`。你也可以自行輸入陣列與要插入的數值！',
    vi: 'Mô phỏng ví dụ trang 265 giáo trình: chèn `12` vào mảng `[1, 4, 10, 15, 30]` để thấy rõ `30` và `15` phải dịch sang phải nhường chỗ `A[3]`. Bạn có thể nhập dãy số bất kỳ để thử.'
  },

  sim: {
    type: 'array-shift',
    defaultArr: [1, 4, 10, 15, 30],
    defaultVal: 12
  },

  codeExamples: [
    {
      title: { zh: 'C 語言範例：在已排序陣列中插入元素（右移示範）', vi: 'Ví dụ C: Chèn phần tử vào mảng có thứ tự (dịch phải)' },
      language: 'c',
      code:
`void insert_sorted(int A[], int *n, int val) {
    int i = *n - 1;
    while (i >= 0 && A[i] > val) { /* [1] */
        A[i + 1] = A[i];           /* [2] */
        i--;
    }
    A[i + 1] = val;                /* [3] */
    (*n)++;
}`,
      annotations: [
        { marker: '[1]', zh: '從陣列尾端往回尋找插入點：凡是大於 val 的元素都要讓位。', vi: 'Duyệt ngược từ cuối mảng: phần tử nào lớn hơn val đều phải nhường chỗ.' },
        { marker: '[2]', zh: '將元素往右搬移一格，這是陣列插入耗時 O(n) 的主因。', vi: 'Dịch phần tử sang phải 1 ô — đây là nguyên nhân khiến chèn mảng tốn O(n).' },
        { marker: '[3]', zh: '把 val 放入空出的正確索引位置並將長度加 1。', vi: 'Đặt val vào ô trống vừa tạo và tăng kích thước mảng lên 1.' }
      ]
    }
  ],

  comparison: {
    title: { zh: '儲存已排序數列時：陣列 vs 鏈結串列效率決策表（必考）', vi: 'Bảng quyết định: Mảng vs Danh sách liên kết trên dãy đã sắp xếp' },
    headers: [
      { zh: '操作', vi: 'Thao tác' },
      { zh: '陣列（Array）', vi: 'Mảng (Array)' },
      { zh: '鏈結串列（Linked List）', vi: 'Danh sách liên kết' },
      { zh: '較快者', vi: 'Bên nhanh hơn' }
    ],
    rows: [
      [
        { zh: '隨機讀取／找第 k 大資料', vi: 'Đọc ngẫu nhiên / tìm phần tử thứ k' },
        { zh: 'O(1) 直接索引', vi: 'O(1) truy cập trực tiếp' },
        { zh: 'O(n) 從頭數節點', vi: 'O(n) duyệt từ đầu' },
        { zh: '陣列較快', vi: 'Mảng nhanh hơn' }
      ],
      [
        { zh: '搜尋指定資料', vi: 'Tìm kiếm dữ liệu' },
        { zh: 'O(log n) 二分搜尋', vi: 'O(log n) tìm nhị phân' },
        { zh: 'O(n) 循序走訪', vi: 'O(n) duyệt tuần tự' },
        { zh: '陣列較快', vi: 'Mảng nhanh hơn' }
      ],
      [
        { zh: '加入／刪除（已定位）', vi: 'Thêm / xóa (khi đã tới vị trí)' },
        { zh: 'O(n) 需搬移大量元素', vi: 'O(n) phải dịch nhiều phần tử' },
        { zh: 'O(1) 僅更改指標', vi: 'O(1) chỉ đổi con trỏ' },
        { zh: '鏈結串列較快', vi: 'Danh sách liên kết nhanh hơn' }
      ]
    ]
  },

  complexity: [
    {
      operation: { zh: '陣列中間插入 / 刪除', vi: 'Chèn / xóa ở giữa Mảng' },
      time: 'O(n)', space: 'O(1)',
      note: { zh: '平均須搬移 n/2 筆資料', vi: 'Trung bình phải dịch chuyển n/2 phần tử' }
    },
    {
      operation: { zh: '陣列隨機讀取 A[k]', vi: 'Đọc ngẫu nhiên A[k] trên Mảng' },
      time: 'O(1)', space: 'O(1)',
      note: { zh: '基底位址 + k × 元素大小，一步到位', vi: 'Tính trực tiếp địa chỉ ô nhớ trong 1 bước' }
    }
  ],

  applications: [
    {
      title: { zh: '查詢為主的靜態資料表（選陣列）', vi: 'Bảng tra cứu ít thay đổi (chọn Mảng)' },
      zh: '如郵遞區號表、固定像素的影像矩陣，需要高速隨機索引與二分搜尋。',
      vi: 'Như bảng mã bưu điện, ma trận ảnh cần truy cập ngẫu nhiên tốc độ cao.'
    },
    {
      title: { zh: '頻繁插刪的動態清單（選鏈結串列）', vi: 'Danh sách thêm/xóa liên tục (chọn Danh sách liên kết)' },
      zh: '如排隊任務清單、多項式相加運算，經常需要在中間插入或刪除節點。',
      vi: 'Như danh sách tác vụ thay đổi liên tục hoặc cộng đa thức cần chèn/xóa nút thường xuyên.'
    }
  ]
};
