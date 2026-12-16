// Topic 5: Greatest Common Divisor (最大公因數 / Ước chung lớn nhất (UCLN)) — Source: section 3-6.3, tr.224–226
export const topic = {
  slug: 'gcd',
  module: 'recursion',
  title: { zh: '最大公因數', vi: 'Ước chung lớn nhất (UCLN)' },
  sourceSection: '3-6.3',
  pages: [224, 226],
  incomplete: false,
  incompleteNote: null,

  summary: {
    zh: '利用歐幾里德輾轉相除法 GCD(a, b) = GCD(b, a % b)，在對數級次數內快速求出兩整數的最大公因數。',
    vi: 'Áp dụng thuật toán chia liên tiếp Euclid GCD(a, b) = GCD(b, a % b) để tìm UCLN của hai số nguyên chỉ sau vài lần gọi đệ quy.'
  },

  definition: [
    {
      zh: '兩個正整數 A 與 B 的最大公因數（Greatest Common Divisor，簡稱 GCD）是能同時整除 A 與 B 的最大正整數。',
      vi: 'Ước chung lớn nhất (Greatest Common Divisor — GCD / UCLN) của hai số nguyên dương A và B là số nguyên dương lớn nhất mà cả A và B đều chia hết.'
    },
    {
      zh: '歐幾里德演算法（又稱輾轉相除法）指出：將 A 除以 B 取餘數 C = A % B；若 C = 0，則除數 B 就是最大公因數；否則 GCD(A, B) 等於 GCD(B, A % B)。',
      vi: 'Thuật toán Euclid (phép chia liên tiếp) dựa trên tính chất: lấy A chia B được số dư C = A % B; nếu C = 0 thì số chia B chính là UCLN, ngược lại ta quy về tìm GCD(B, A % B).'
    }
  ],

  traits: [
    {
      zh: '教材終止條件細節（必考）：教材寫法先計算 `c = a % b`，若 `c == 0` 當場回傳 `b`，不再多呼叫一次 `GCD(b, 0)`；因此 `GCD(18, 15)` 總共只呼叫 2 次、`GCD(55, 32)` 呼叫 6 次。',
      vi: 'Chi tiết điều kiện dừng của giáo trình (rất hay thi): sách tính `c = a % b` trước rồi kiểm tra `if (c == 0) return b;` ngay tại chỗ chứ không gọi thêm `GCD(b, 0)`. Nhờ đó `GCD(18, 15)` chỉ gọi hàm **2 lần** và `GCD(55, 32)` gọi **6 lần**.'
    },
    {
      zh: '尾端遞迴（Tail Recursion）：`return GCD(b, c);` 是函數的最後一個動作，回傳時不必再做額外運算，結果直接一路傳回最外層。',
      vi: 'Đệ quy đuôi (Tail Recursion): lệnh `return GCD(b, c);` nằm ở cuối hàm, khi quay về không cần nhân hay cộng thêm gì mà truyền thẳng kết quả ra ngoài cùng.'
    },
    {
      zh: '收斂極快：每次取餘數都會讓數值大幅縮小（至少每兩步減半），即使輸入上百萬也只需數十次呼叫。',
      vi: 'Hội tụ cực nhanh: phép chia lấy dư làm giá trị giảm ít nhất một nửa sau mỗi 2 bước, nên dù số lớn hàng triệu cũng chỉ tốn vài chục lần gọi.'
    }
  ],

  visualIntro: {
    zh: '輸入兩個正整數 a 與 b，觀察每一次輾轉相除的「被除數 ÷ 除數 = 商 … 餘數」、參數交棒（除數變被除數、餘數變除數），以及累計呼叫次數。',
    vi: 'Nhập hai số nguyên dương a và b để theo dõi từng bước chia lấy dư `a ÷ b = thương (dư c)`, cách đổi vai trò `(b, c)` cho lần gọi kế tiếp và tổng số lần gọi hàm `GCD()`.'
  },

  sim: {
    type: 'gcd-steps',
    defaultInput: { a: 55, b: 32 },
    limits: { min: 1, max: 9999 }
  },

  codeExamples: [
    {
      title: { zh: 'C 語言範例：教材版輾轉相除遞迴函數（tr.225）', vi: 'Ví dụ C: Hàm đệ quy GCD theo chuẩn giáo trình (tr.225)' },
      language: 'c',
      code:
`int GCD(int a, int b) {
    int c = a % b;             /* [1] */
    if (c == 0) {
        return b;              /* [2] */
    } else {
        return GCD(b, c);      /* [3] */
    }
}`,
      annotations: [
        {
          marker: '[1]',
          zh: '先求 a 除以 b 的餘數 c（若 a < b，例如 15 % 18 = 15，下一輪會自動交換成 GCD(18, 15)）。',
          vi: 'Tính số dư c của phép chia a cho b (nếu a < b thì lần gọi kế tiếp sẽ tự động đảo lại thứ tự lớn – nhỏ).'
        },
        {
          marker: '[2]',
          zh: '終止條件：餘數為 0 代表整除，當前的除數 b 即為最大公因數。',
          vi: 'Điều kiện dừng: số dư bằng 0 nghĩa là chia hết, trả về ngay số chia cuối cùng b.'
        },
        {
          marker: '[3]',
          zh: '遞迴步驟：把原本的除數 b 當作新被除數、餘數 c 當作新除數繼續相除。',
          vi: 'Bước đệ quy: chuyển số chia b thành số bị chia mới và số dư c thành số chia mới.'
        }
      ]
    }
  ],

  comparison: {
    title: { zh: '兩種常見 GCD 遞迴終止寫法的呼叫次數差異', vi: 'Sự khác nhau về số lần gọi giữa 2 cách viết điều kiện dừng GCD' },
    headers: [
      { zh: '寫法版本', vi: 'Phiên bản cài đặt' },
      { zh: '終止判斷位置', vi: 'Vị trí kiểm tra dừng' },
      { zh: 'GCD(18, 15) 呼叫次數', vi: 'Số lần gọi GCD(18, 15)' },
      { zh: 'GCD(55, 32) 呼叫次數', vi: 'Số lần gọi GCD(55, 32)' }
    ],
    rows: [
      [
        { zh: '教材版（本網站採用）', vi: 'Bản giáo trình (áp dụng khi thi)' },
        { zh: '`c = a % b; if (c == 0) return b;`', vi: '`c = a % b; if (c == 0) return b;`' },
        { zh: '2 次：`(18,15) → (15,3)`', vi: '2 lần: `(18,15) → (15,3)`' },
        { zh: '6 次：最後於 `(4,1)` 結束', vi: '6 lần: dừng ngay tại `(4,1)`' }
      ],
      [
        { zh: 'b == 0 基底版', vi: 'Bản kiểm tra `b == 0`' },
        { zh: '`if (b == 0) return a; return GCD(b, a%b);`', vi: '`if (b == 0) return a; return GCD(b, a%b);`' },
        { zh: '3 次：多一次 `(3,0)`', vi: '3 lần: gọi thêm `(3,0)`' },
        { zh: '7 次：多一次 `(1,0)`', vi: '7 lần: gọi thêm `(1,0)`' }
      ]
    ]
  },

  complexity: [
    {
      operation: { zh: '輾轉相除法 GCD(a, b)', vi: 'Thuật toán Euclid GCD(a, b)' },
      time: 'O(log(min(a, b)))',
      space: 'O(log(min(a, b)))',
      note: { zh: '最壞情況發生在相鄰費氏數（如 55 與 34），呼叫深度仍為對數級', vi: 'Trường hợp xấu nhất rơi vào hai số Fibonacci liên tiếp nhưng số bước vẫn chỉ cỡ logarit' }
    }
  ],

  applications: [
    {
      title: { zh: '分數約分與最簡分數', vi: 'Rút gọn phân số tối giản' },
      zh: '將分子與分母同除以 GCD(分子, 分母)，即可在一步內化為最簡分數。',
      vi: 'Chia cả tử số và mẫu số cho GCD(tử, mẫu) để đưa phân số về dạng tối giản.'
    },
    {
      title: { zh: '求最小公倍數（LCM）與週期同步', vi: 'Tính Bội chung nhỏ nhất (BCNN) & đồng bộ chu kỳ' },
      zh: '利用公式 LCM(a, b) = (a / GCD(a, b)) × b 計算兩個週期事件何時同時發生。',
      vi: 'Dùng hệ thức BCNN(a, b) = (a / GCD(a, b)) × b để tính chu kỳ gặp nhau của các tiến trình.'
    },
    {
      title: { zh: 'RSA 公開金鑰密碼學', vi: 'Mật mã học khóa công khai RSA' },
      zh: '檢查公鑰指數 e 是否與 φ(N) 互質（即 GCD(e, φ(N)) == 1），並求模反元素。',
      vi: 'Kiểm tra hai số nguyên tố cùng nhau (GCD = 1) và tìm nghịch đảo modulo khi tạo khóa mã hóa RSA.'
    }
  ]
};
