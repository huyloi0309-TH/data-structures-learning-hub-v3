// Topic 3: n Factorial (n 階乘 / n giai thừa (n!)) — Source: section 3-6.1, tr.212–219
export const topic = {
  slug: 'factorial',
  module: 'recursion',
  title: { zh: 'n 階乘', vi: 'n giai thừa (n!)' },
  sourceSection: '3-6.1',
  pages: [212, 219],
  incomplete: true,
  incompleteNote: {
    zh: '教材原掃描檔涵蓋範圍 tr.212–219 中缺少第 214–215 頁，階乘定義、遞迴式、C 程式碼與非遞迴迴圈寫法均已完整收錄。',
    vi: 'Khoảng trang nguồn tr.212–219 của bản scan thiếu trang 214–215; công thức định nghĩa, thuật toán đệ quy, mã C và cách viết vòng lặp không đệ quy đều đã có đầy đủ.'
  },

  summary: {
    zh: '最經典的線性遞迴範例：利用 n! = n × (n−1)! 與 1! = 1（或 0! = 1）逐步拆解再相乘回傳。',
    vi: 'Ví dụ đệ quy tuyến tính kinh điển nhất: tách n! = n × (n−1)! cho đến mốc dừng 1! = 1 (hoặc 0! = 1) rồi nhân ngược lên.'
  },

  definition: [
    {
      zh: '正整數 n 的階乘記作 n!，定義為從 1 到 n 所有正整數的連乘積：n! = n × (n−1) × (n−2) × … × 2 × 1，並規定 0! = 1、1! = 1。',
      vi: 'Giai thừa của số nguyên dương n, ký hiệu n!, là tích các số nguyên liên tiếp từ 1 đến n: n! = n × (n−1) × (n−2) × … × 2 × 1, với quy ước toán học 0! = 1 và 1! = 1.'
    },
    {
      zh: '觀察連乘式可發現 5! = 5 × (4 × 3 × 2 × 1) = 5 × 4!，因此階乘天然具備遞迴關係：當 n = 1（或 0）時 f(n) = 1；當 n ≥ 2 時 f(n) = n × f(n−1)。',
      vi: 'Ta nhận thấy 5! = 5 × (4 × 3 × 2 × 1) = 5 × 4!, nên giai thừa mang cấu trúc đệ quy tự nhiên: f(n) = 1 khi n = 1 (hoặc 0), và f(n) = n × f(n−1) khi n ≥ 2.'
    }
  ],

  traits: [
    {
      zh: '單一分支呼叫：每次 `fact(n)` 只會產生一個子呼叫 `fact(n-1)`，呼叫鏈呈一直線，總呼叫次數為 n 次（以 n==1 為終止時）。',
      vi: 'Đệ quy một nhánh (tuyến tính): mỗi lần gọi `fact(n)` chỉ sinh đúng một lời gọi con `fact(n-1)`, tạo thành chuỗi thẳng gồm n lần gọi (khi dừng ở `n == 1`).'
    },
    {
      zh: '先壓棧、後相乘：在遞進階段並沒有真正做乘法，乘法全部發生在觸及終止條件後的「回歸階段」。',
      vi: 'Đẩy vào trước, nhân lúc quay về: ở chiều gọi xuống chưa có phép nhân nào hoàn tất; mọi phép nhân đều diễn ra ở chiều trả kết quả từ dưới lên.'
    },
    {
      zh: '數值成長極快（溢位注意）：12! = 479,001,600 仍可放入 32 位元 `int`，但 13! 就會超過 32 位元有號整數上限。',
      vi: 'Giá trị tăng cực nhanh (lưu ý tràn số): 12! = 479.001.600 còn vừa kiểu `int` 32-bit, nhưng từ 13! trở đi sẽ vượt giới hạn số nguyên 32-bit có dấu.'
    }
  ],

  visualIntro: {
    zh: '輸入 n（1 到 8），逐步觀察 `fact(n)` 如何把每一層的乘數 `n * □` 壓入呼叫堆疊，觸底取得 `1` 後再一層層乘出最終階乘值。',
    vi: 'Nhập n (từ 1 đến 8) để xem từng bước `fact(n)` xếp phép nhân chờ `n * □` vào ngăn xếp lời gọi, chạm mốc `1` rồi nhân ngược từng tầng để ra kết quả n!.'
  },

  sim: {
    type: 'call-stack',
    mode: 'factorial',
    defaultInput: { n: 5 },
    limits: { min: 1, max: 8 }
  },

  codeExamples: [
    {
      title: { zh: '寫法一：遞迴版 C 程式（對應教材 ch3-6.1.c）', vi: 'Cách 1: Hàm C đệ quy (theo ch3-6.1.c trong giáo trình)' },
      language: 'c',
      code:
`int fact(int n) {
    if (n <= 1) {
        return 1;              /* [1] */
    }
    return n * fact(n - 1);    /* [2] */
}`,
      annotations: [
        {
          marker: '[1]',
          zh: '終止條件：`n <= 1` 同時涵蓋 1! = 1 與 0! = 1，防止傳入 0 時無限遞迴。',
          vi: 'Điều kiện dừng: viết `n <= 1` bao quát cả 1! = 1 lẫn 0! = 1, tránh lặp vô hạn khi truyền n = 0.'
        },
        {
          marker: '[2]',
          zh: '遞迴關係式：等待 `fact(n - 1)` 算完回傳後，再乘上本層的 `n`。',
          vi: 'Công thức truy hồi: chờ `fact(n - 1)` trả kết quả về rồi nhân với `n` của tầng hiện tại.'
        }
      ]
    },
    {
      title: { zh: '寫法二：非遞迴（迴圈）版 C 程式（教材 tr.216）', vi: 'Cách 2: Hàm C dùng vòng lặp không đệ quy (tr.216)' },
      language: 'c',
      code:
`int fact_iter(int n) {
    int result = 1;            /* [1] */
    for (int i = n; i >= 1; i--) {
        result *= i;           /* [2] */
    }
    return result;
}`,
      annotations: [
        {
          marker: '[1]',
          zh: '初始化累乘變數為乘法單位元素 1（即使 n=0 也會直接回傳 1）。',
          vi: 'Khởi tạo biến tích bằng 1 (ngay cả khi n = 0 vòng lặp không chạy vẫn trả về đúng 0! = 1).'
        },
        {
          marker: '[2]',
          zh: '從 n 依序遞減乘到 1，不產生任何額外的堆疊呼叫框。',
          vi: 'Nhân dồn i giảm dần từ n về 1 ngay tại chỗ, không tốn thêm bất kỳ khung ngăn xếp nào.'
        }
      ]
    }
  ],

  comparison: {
    title: { zh: '階乘的遞迴寫法與迴圈寫法對照', vi: 'So sánh tính n! bằng Đệ quy và Vòng lặp' },
    headers: [
      { zh: '項目', vi: 'Hạng mục' },
      { zh: '遞迴 fact(n)', vi: 'Đệ quy fact(n)' },
      { zh: '迴圈 fact_iter(n)', vi: 'Vòng lặp fact_iter(n)' }
    ],
    rows: [
      [
        { zh: '乘法發生時機', vi: 'Thời điểm thực hiện phép nhân' },
        { zh: '全部延後到觸底回傳時由 1×2×…×n 乘回', vi: 'Hoãn đến lúc chạm mốc dừng rồi nhân ngược 1×2×…×n khi trả về' },
        { zh: '每輪迴圈立即累乘 n×(n−1)×…×1', vi: 'Nhân dồn ngay ở mỗi vòng lặp từ n×(n−1)×…×1' }
      ],
      [
        { zh: '時間複雜度', vi: 'Độ phức tạp thời gian' },
        { zh: 'O(n)（含 n 次函數呼叫開銷）', vi: 'O(n) (kèm chi phí n lần gọi hàm)' },
        { zh: 'O(n)（無呼叫開銷，常數時間更小）', vi: 'O(n) (không tốn chi phí gọi hàm, hằng số nhỏ hơn)' }
      ],
      [
        { zh: '空間複雜度', vi: 'Độ phức tạp không gian' },
        { zh: 'O(n) 系統堆疊空間', vi: 'O(n) bộ nhớ ngăn xếp hệ thống' },
        { zh: 'O(1) 僅需兩個整數變數', vi: 'O(1) chỉ cần 2 biến số nguyên' }
      ]
    ]
  },

  complexity: [
    {
      operation: { zh: '遞迴計算 fact(n)', vi: 'Tính fact(n) bằng đệ quy' },
      time: 'O(n)',
      space: 'O(n)',
      note: { zh: '執行 n−1 次乘法、建立 n 層堆疊框', vi: 'Thực hiện n − 1 phép nhân, tạo n khung gọi hàm trên Stack' }
    },
    {
      operation: { zh: '迴圈計算 fact_iter(n)', vi: 'Tính fact_iter(n) bằng vòng lặp' },
      time: 'O(n)',
      space: 'O(1)',
      note: { zh: '同樣 n−1 次乘法，但不佔用呼叫堆疊', vi: 'Cùng n − 1 phép nhân nhưng không tốn ngăn xếp lời gọi' }
    }
  ],

  applications: [
    {
      title: { zh: '排列與組合計數', vi: 'Tính chỉnh hợp và tổ hợp trong xác suất thống kê' },
      zh: 'n 個相異物全排列共有 n! 種排法；組合數 C(n, k) = n! / (k!(n−k)!) 亦以階乘為基礎。',
      vi: 'Số hoán vị của n phần tử là n!; công thức tổ hợp C(n, k) = n! / (k!(n−k)!) cũng dựa trực tiếp trên giai thừa.'
    },
    {
      title: { zh: '泰勒級數展開（Taylor Series）', vi: 'Khai triển chuỗi Taylor trong giải tích số' },
      zh: '計算 eˣ = Σ(xⁿ / n!)、sin(x)、cos(x) 的近似值時，分母皆為階乘項。',
      vi: 'Khi tính xấp xỉ hàm mũ eˣ = Σ(xⁿ / n!), sin(x), cos(x) trong máy tính, mẫu số của mỗi số hạng đều là n!.'
    }
  ]
};
