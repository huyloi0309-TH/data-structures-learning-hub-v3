// Topic 2: Recursive Function & Pros/Cons (遞迴函數 / Hàm đệ quy và so sánh ưu – nhược điểm) — Source: section 3-5, tr.211–217
export const topic = {
  slug: 'recursive-function',
  module: 'recursion',
  title: { zh: '遞迴函數', vi: 'Hàm đệ quy và so sánh ưu – nhược điểm' },
  sourceSection: '3-5',
  pages: [211, 217],
  incomplete: true,
  incompleteNote: {
    zh: '教材原掃描檔缺少第 214–215 頁，本課已依前後文（第 211–213、216–219 頁）完整補齊遞迴三要件、呼叫追蹤與優缺點比較表。',
    vi: 'Bản scan giáo trình gốc bị thiếu trang 214–215; nội dung bài này đã được tổng hợp đầy đủ từ các trang liền kề (tr.211–213, 216–219) gồm 3 điều kiện hợp lệ, quá trình gọi hàm và bảng đối chiếu đệ quy – vòng lặp.'
  },

  summary: {
    zh: '由上而下把大問題拆成同型小問題，掌握合法遞迴函數的三個必要條件，並權衡遞迴與迴圈的優缺點。',
    vi: 'Chia bài toán lớn từ trên xuống thành bài toán con đồng dạng, nắm vững 3 điều kiện của hàm đệ quy hợp lệ và so sánh với vòng lặp.'
  },

  definition: [
    {
      zh: '當程式被拆分為獨立的函數模組時，若某個函數能透過重複呼叫自己來處理規模逐步縮小的子問題，該函數就稱為「遞迴函數（Recursive Function）」。',
      vi: 'Khi chương trình được chia thành các hàm độc lập, một hàm giải quyết công việc bằng cách lặp lại lời gọi chính nó trên phiên bản dữ liệu thu nhỏ hơn được gọi là "hàm đệ quy" (Recursive Function).'
    },
    {
      zh: '它的核心思維是「由上而下（Top-down）拆解」：先把規模為 n 的問題化約為規模為 n−1 的同類問題，直到遇見最簡單的邊界值再反向組裝答案。',
      vi: 'Tư duy cốt lõi là "chia từ trên xuống" (Top-down): quy bài toán cỡ n về bài toán cùng loại cỡ n − 1, chạm đến giá trị biên đơn giản nhất rồi ghép ngược kết quả trả về.'
    }
  ],

  traits: [
    {
      zh: '合法要件一（邊界與終止值）：必須明確設定起始輸入與結束條件（例如 `if (n == 1) return 1;`），作為停止遞迴的煞車。',
      vi: 'Điều kiện hợp lệ 1 (Giá trị đầu & mốc dừng): phải xác định rõ điều kiện kết thúc (ví dụ `if (n == 1) return 1;`) làm phanh hãm lời gọi.'
    },
    {
      zh: '合法要件二（參數逐步收斂）：每次自我呼叫時參數必須改變並朝終止值靠近（如傳入 `n - 1`），絕不能傳入固定常數或不變的 `n`。',
      vi: 'Điều kiện hợp lệ 2 (Cập nhật tham số hội tụ): mỗi lần gọi lại, tham số phải thay đổi tiến gần về mốc dừng (như `n - 1`), tuyệt đối không giữ nguyên hằng số.'
    },
    {
      zh: '合法要件三（同名自我呼叫）：遞迴語句呼叫的函數名稱與參數型態必須與自身宣告一致。',
      vi: 'Điều kiện hợp lệ 3 (Tự gọi đúng tên hàm): lời gọi đệ quy bên trong phải trùng khớp tên và chữ ký với hàm đã khai báo.'
    },
    {
      zh: '兩階段執行軌跡：以 `Sum(4) = 1+2+3+4` 為例，先「遞進」呼叫 `Sum(4)→Sum(3)→Sum(2)→Sum(1)`，再「回歸」依序傳回 `1 → 3 → 6 → 10`。',
      vi: 'Hai pha thực thi rõ rệt: ví dụ tính `Sum(4) = 1+2+3+4`, hàm đi xuống `Sum(4)→Sum(3)→Sum(2)→Sum(1)`, rồi trả kết quả ngược lên `1 → 3 → 6 → 10`.'
    }
  ],

  visualIntro: {
    zh: '比較連加函數 `Sum(n) = n + Sum(n-1)` 的呼叫堆疊與一般迴圈累加器：觀察遞迴如何把未完成的加法暫存在堆疊框中，直到 `Sum(1)` 回傳後才逐層相加。',
    vi: 'Quan sát ngăn xếp lời gọi của hàm tính tổng `Sum(n) = n + Sum(n-1)`: mỗi tầng phải tạm hoãn phép cộng trên ngăn xếp cho tới khi `Sum(1)` trả về 1 mới cộng dồn ngược lên.'
  },

  sim: {
    type: 'call-stack',
    mode: 'sum',
    defaultInput: { n: 4 },
    limits: { min: 1, max: 7 }
  },

  codeExamples: [
    {
      title: { zh: 'C 語言範例：以遞迴計算連加 1 + 2 + … + n', vi: 'Ví dụ C: Tính tổng 1 + 2 + … + n bằng hàm đệ quy' },
      language: 'c',
      code:
`int sum(int n) {
    if (n == 1) {
        return 1;              /* [1] */
    }
    return n + sum(n - 1);     /* [2] */
}`,
      annotations: [
        {
          marker: '[1]',
          zh: '終止值（要件一）：當 n 等於 1 時，總和就是 1，立即結束遞迴。',
          vi: 'Mốc dừng (điều kiện 1): khi n = 1 thì tổng bằng 1, dừng gọi đệ quy.'
        },
        {
          marker: '[2]',
          zh: '參數收斂與自我呼叫（要件二、三）：參數由 n 遞減為 n-1，呼叫同名函數 sum 並加上當前的 n。',
          vi: 'Cập nhật tham số & tự gọi (điều kiện 2, 3): giảm tham số từ n xuống n - 1, gọi lại hàm sum rồi cộng với n hiện tại.'
        }
      ]
    }
  ],

  comparison: {
    title: { zh: '遞迴（Recursion）與非遞迴／迴圈（Iteration）優缺點比較（教材 tr.216）', vi: 'So sánh ưu – nhược điểm: Đệ quy và Không đệ quy / Vòng lặp (tr.216)' },
    headers: [
      { zh: '比較面向', vi: 'Tiêu chí' },
      { zh: '遞迴（遞迴函數）', vi: 'Đệ quy (Hàm đệ quy)' },
      { zh: '非遞迴（迴圈寫法）', vi: 'Không đệ quy (Vòng lặp)' }
    ],
    rows: [
      [
        { zh: '程式碼長度與表達力', vi: 'Độ gọn & khả năng diễn đạt' },
        { zh: '優：程式碼精簡、邏輯清楚，表達力強，所需區域與暫存變數少', vi: 'Ưu: Mã ngắn gọn, sáng sủa, diễn đạt tự nhiên, cần ít biến cục bộ/biến tạm' },
        { zh: '缺：遇到樹、河內塔等問題時程式碼冗長、需要自行管理許多暫存變數', vi: 'Nhược: Dài dòng và khó viết với bài toán phân nhánh, phải tự quản lý nhiều biến tạm' }
      ],
      [
        { zh: '執行速度', vi: 'Tốc độ thực thi' },
        { zh: '缺：每次呼叫與返回都要壓入／彈出參數與位址，執行較慢', vi: 'Nhược: Tốn thời gian truyền tham số và lưu/khôi phục ngữ cảnh mỗi lần gọi hàm' },
        { zh: '優：直接在迴圈內更新變數，省去函數呼叫開銷，執行速度快', vi: 'Ưu: Chỉ lặp và cập nhật biến tại chỗ, không tốn chi phí gọi hàm nên chạy nhanh hơn' }
      ],
      [
        { zh: '記憶體空間', vi: 'Bộ nhớ khi chạy' },
        { zh: '缺：需額外佔用系統堆疊（Stack）空間，深度過大可能堆疊溢位', vi: 'Nhược: Tốn thêm bộ nhớ Ngăn xếp (Stack) theo độ sâu lời gọi, dễ tràn nếu n quá lớn' },
        { zh: '優：不需要額外的系統堆疊空間，空間固定為 O(1)', vi: 'Ưu: Không tốn thêm bộ nhớ ngăn xếp hệ thống, bộ nhớ phụ cố định O(1)' }
      ]
    ]
  },

  complexity: [
    {
      operation: { zh: '遞迴版 Sum(n)', vi: 'Hàm đệ quy Sum(n)' },
      time: 'O(n)',
      space: 'O(n)',
      note: { zh: 'n 次函數呼叫，佔用 n 層堆疊框', vi: 'n lần gọi hàm, tốn n khung nhớ trên ngăn xếp' }
    },
    {
      operation: { zh: '迴圈版 Sum(n)', vi: 'Vòng lặp Sum(n)' },
      time: 'O(n)',
      space: 'O(1)',
      note: { zh: '迴圈執行 n 次，僅使用固定數量的計數與累加變數', vi: 'Lặp n vòng nhưng chỉ dùng đúng 2 biến đếm và biến tổng cố định' }
    }
  ],

  applications: [
    {
      title: { zh: '將複雜問題快速原型化', vi: 'Viết nhanh lời giải cho bài toán phân rã' },
      zh: '在河內塔、樹與圖的深度優先搜尋中，先用遞迴寫出簡潔正確的邏輯。',
      vi: 'Dùng đệ quy để diễn đạt ngắn gọn, chính xác các thuật toán trên cây, đồ thị hoặc Tháp Hà Nội.'
    },
    {
      title: { zh: '效能瓶頸處改寫為迴圈', vi: 'Khử đệ quy sang vòng lặp khi cần tối ưu tốc độ' },
      zh: '像連加、階乘等單純尾端或線性問題，實務上常改寫為迴圈以節省堆疊記憶體。',
      vi: 'Với bài toán tuyến tính đơn giản (tính tổng, giai thừa), lập trình viên thường chuyển sang vòng lặp để tiết kiệm bộ nhớ Stack.'
    }
  ]
};
