// Topic 1: Recursion (遞迴 / Đệ quy) — Source: section 3-4, tr.210–211
export const topic = {
  slug: 'recursion',
  module: 'recursion',
  title: { zh: '遞迴', vi: 'Đệ quy' },
  sourceSection: '3-4',
  pages: [210, 211],
  incomplete: false,
  incompleteNote: null,

  summary: {
    zh: '函數在執行途中再次呼叫自己，藉由把大問題縮小到可直接回答的終止條件來求解。',
    vi: 'Kỹ thuật một hàm tự gọi lại chính nó với đầu vào nhỏ dần cho đến khi chạm điều kiện dừng.'
  },

  definition: [
    {
      zh: '遞迴（Recursion）是指一個副程式（函數）在自己的程式主體內，直接或間接再次呼叫自己本身。',
      vi: 'Đệ quy (Recursion) là kỹ thuật mà một chương trình con (hàm) tự gọi lại chính nó ngay trong phần thân của hàm đó.'
    },
    {
      zh: '為了不讓呼叫無止盡進行下去，每個遞迴函數都必須設定「終止條件（Base Case）」；一旦滿足終止條件便停止往下呼叫，並把結果一層一層回傳。',
      vi: 'Để không rơi vào vòng gọi vô tận, mọi hàm đệ quy bắt buộc phải có "điều kiện dừng" (Base Case); khi chạm mốc này, hàm ngừng gọi tiếp và trả kết quả ngược lên từng tầng.'
    }
  ],

  traits: [
    {
      zh: '自我呼叫：函數內部會以規模更小的參數再次呼叫同一函數。',
      vi: 'Tự gọi chính mình: bên trong thân hàm có lời gọi lại cùng hàm với tham số thu nhỏ hơn.'
    },
    {
      zh: '必備終止條件：缺少終止條件或參數未朝終止條件收斂，會造成無限遞迴並導致系統堆疊溢位（Stack Overflow）。',
      vi: 'Bắt buộc có điều kiện dừng: thiếu mốc dừng hoặc tham số không tiến về mốc dừng sẽ gây đệ quy vô hạn và tràn ngăn xếp (Stack Overflow).'
    },
    {
      zh: '系統堆疊輔助：每次呼叫時，系統會把當前參數與返回位址壓入堆疊（Stack），返回時再依後進先出（LIFO）順序取出。',
      vi: 'Ngăn xếp hệ thống hỗ trợ: mỗi lần gọi, hệ thống đẩy tham số và địa chỉ quay về vào Ngăn xếp (Stack), rồi lấy ra theo thứ tự vào sau ra trước (LIFO) khi trả kết quả.'
    },
    {
      zh: '可讀性與效能取捨：結構精簡好讀，特別適合具自我相似性的問題；但呼叫與返回會消耗額外時間與堆疊記憶體。',
      vi: 'Đánh đổi giữa độ gọn và hiệu năng: mã nguồn ngắn gọn, dễ nhìn với các bài toán tự tương đồng, nhưng tốn thêm thời gian gọi hàm và bộ nhớ ngăn xếp.'
    },
    {
      zh: '語言支援差異：C、C++、Pascal 等語言原生支援遞迴；早期 BASIC、FORTRAN、COBOL 則不支援。',
      vi: 'Khác biệt ngôn ngữ lập trình: C, C++, Pascal hỗ trợ đệ quy; trong khi các ngôn ngữ cổ điển như BASIC, FORTRAN, COBOL đời đầu không hỗ trợ.'
    }
  ],

  visualIntro: {
    zh: '每一次遞迴呼叫都會在「系統堆疊」上疊加一個新的呼叫框（Frame）：先一路往下壓入（遞進），觸底後再由上往下逐一彈出並計算回傳值（回歸）。',
    vi: 'Mỗi lời gọi đệ quy đặt thêm một khung gọi hàm (Stack Frame) lên đỉnh Ngăn xếp hệ thống: quá trình gồm pha đi xuống (đẩy vào ngăn xếp) đến điều kiện dừng và pha quay lên (lấy ra và nhân/cộng kết quả).'
  },

  sim: {
    type: 'call-stack',
    mode: 'countdown-fact',
    defaultInput: { n: 4 },
    limits: { min: 1, max: 7 }
  },

  codeExamples: [
    {
      title: { zh: 'C 語言範例：基本遞迴結構（以階乘為例）', vi: 'Ví dụ ngôn ngữ C: Cấu trúc hàm đệ quy cơ bản' },
      language: 'c',
      code:
`int fact(int n) {
    if (n == 1) {
        return 1;              /* [1] */
    } else {
        return n * fact(n - 1);/* [2] */
    }
}`,
      annotations: [
        {
          marker: '[1]',
          zh: '終止條件（Base Case）：當 n 縮小到 1 時直接回傳 1，不再繼續呼叫。',
          vi: 'Điều kiện dừng (Base Case): khi n giảm xuống bằng 1 thì trả về 1 ngay, không gọi tiếp.'
        },
        {
          marker: '[2]',
          zh: '遞迴呼叫（Recursive Step）：把原問題拆成 n 乘上規模更小的 fact(n - 1)。',
          vi: 'Bước gọi đệ quy (Recursive Step): tách bài toán thành n nhân với bài toán nhỏ hơn fact(n - 1).'
        }
      ]
    }
  ],

  comparison: {
    title: { zh: '支援與不支援遞迴的程式語言對照', vi: 'Đối chiếu ngôn ngữ hỗ trợ và không hỗ trợ đệ quy' },
    headers: [
      { zh: '類別', vi: 'Phân loại' },
      { zh: '代表語言', vi: 'Ngôn ngữ tiêu biểu' },
      { zh: '原因與執行機制', vi: 'Cơ chế bộ nhớ khi gọi hàm' }
    ],
    rows: [
      [
        { zh: '支援遞迴', vi: 'Có hỗ trợ đệ quy' },
        { zh: 'C, C++, Pascal, Java, Python', vi: 'C, C++, Pascal, Java, Python' },
        { zh: '使用動態呼叫堆疊（Call Stack），每次呼叫皆配置獨立的區域變數空間', vi: 'Dùng ngăn xếp lời gọi động (Call Stack), mỗi lần gọi tạo vùng biến cục bộ riêng biệt' }
      ],
      [
        { zh: '不支援遞迴（早期版本）', vi: 'Không hỗ trợ (bản cổ điển)' },
        { zh: '早期 BASIC, FORTRAN 77, COBOL', vi: 'BASIC đời đầu, FORTRAN 77, COBOL' },
        { zh: '副程式變數採用靜態固定位址，再次呼叫自己會覆蓋上一次尚未完成的資料', vi: 'Biến của hàm gắn với địa chỉ tĩnh cố định; tự gọi lại sẽ ghi đè dữ liệu của lần gọi trước' }
      ]
    ]
  },

  complexity: [
    {
      operation: { zh: '單支線性遞迴（深度 n）— 時間', vi: 'Đệ quy tuyến tính 1 nhánh (độ sâu n) — Thời gian' },
      time: 'O(n)',
      space: 'O(n)',
      note: { zh: '共觸發 n 次函數呼叫，系統堆疊同時最多保存 n 個呼叫框', vi: 'Gọi hàm n lần; ngăn xếp hệ thống giữ tối đa n khung gọi hàm cùng lúc' }
    }
  ],

  applications: [
    {
      title: { zh: '數學遞迴定義求解', vi: 'Giải các công thức truy hồi toán học' },
      zh: '直接對應階乘 n!、費氏數列、最大公因數（輾轉相除法）等數學關係式。',
      vi: 'Chuyển trực tiếp công thức toán học như giai thừa n!, dãy Fibonacci, ước chung lớn nhất Euclid thành mã lệnh.'
    },
    {
      title: { zh: '資料夾與檔案樹搜尋', vi: 'Duyệt thư mục máy tính nhiều tầng' },
      zh: '開啟一個資料夾時，對裡面的每個子資料夾重複執行相同的搜尋函數。',
      vi: 'Khi quét một thư mục, chương trình gọi lại chính hàm quét đó cho từng thư mục con bên trong.'
    },
    {
      title: { zh: '分治與回溯問題', vi: 'Bài toán chia để trị và quay lui' },
      zh: '如河內塔搬盤、走迷宮、快速排序（Quick Sort）與二元樹追蹤。',
      vi: 'Ứng dụng cốt lõi trong Tháp Hà Nội, tìm đường mê cung, Sắp xếp nhanh (Quick Sort) và duyệt Cây nhị phân.'
    }
  ]
};
