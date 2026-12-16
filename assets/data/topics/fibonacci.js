// Topic 4: Fibonacci Sequence (費氏數列 / Dãy Fibonacci) — Source: section 3-6.2, tr.221–224
export const topic = {
  slug: 'fibonacci',
  module: 'recursion',
  title: { zh: '費氏數列', vi: 'Dãy Fibonacci' },
  sourceSection: '3-6.2',
  pages: [221, 224],
  incomplete: false,
  incompleteNote: null,

  summary: {
    zh: '每一項等於前兩項之和的雙分支遞迴數列，能清楚展示呼叫樹展開與重複子問題現象。',
    vi: 'Dãy số mà mỗi số hạng bằng tổng hai số đứng liền trước — ví dụ điển hình của cây lời gọi đệ quy hai nhánh và bài toán con trùng lặp.'
  },

  definition: [
    {
      zh: '費氏數列（Fibonacci Sequence）由兩個起始項開始：第 0 項 Fib(0) = 0，第 1 項 Fib(1) = 1；從第 2 項起，每一項都等於它前面兩項相加：Fib(n) = Fib(n−1) + Fib(n−2)（n ≥ 2）。',
      vi: 'Dãy Fibonacci bắt đầu bằng hai số hạng cơ sở: số hạng thứ 0 là Fib(0) = 0, số hạng thứ 1 là Fib(1) = 1; từ số hạng thứ 2 trở đi, mỗi số bằng tổng hai số đứng ngay trước nó: Fib(n) = Fib(n−1) + Fib(n−2) với n ≥ 2.'
    },
    {
      zh: '前幾項數值依序為：0, 1, 1, 2, 3, 5, 8, 13, 21, 34, …（特別注意教材從第 0 項 = 0 起算，因此第 7 項為 13、第 8 項為 21）。',
      vi: 'Các giá trị đầu tiên lần lượt là: 0, 1, 1, 2, 3, 5, 8, 13, 21, 34, … (lưu ý giáo trình đánh chỉ số từ thứ 0 = 0, nên số hạng thứ 7 là 13 và thứ 8 là 21).'
    }
  ],

  traits: [
    {
      zh: '兩個終止條件：因為遞迴式同時往前看兩項（n−1 與 n−2），所以必須同時定義 `n == 0` 與 `n == 1` 兩個基底值才不會越界。',
      vi: 'Cần hai điều kiện dừng: vì công thức lùi về cả `n - 1` lẫn `n - 2`, hàm bắt buộc phải định nghĩa cả hai mốc cơ sở `n == 0` và `n == 1`.'
    },
    {
      zh: '雙分支呼叫樹（Binary Call Tree）：每次呼叫 `Fib(n)`（n ≥ 2）會分裂成左右兩個子呼叫，執行時系統依然藉由堆疊（Stack）以深度優先順序逐支計算。',
      vi: 'Cây lời gọi hai nhánh: mỗi `Fib(n)` (n ≥ 2) tách thành 2 lời gọi con trái và phải; khi chạy, hệ thống dùng Ngăn xếp (Stack) duyệt theo chiều sâu từng nhánh.'
    },
    {
      zh: '大量重複計算：例如計算 `Fib(5)` 時，`Fib(3)` 會被重算 2 次、`Fib(2)` 被重算 3 次，導致純遞迴時間呈指數級 O(2ⁿ) 成長。',
      vi: 'Tính lặp lại nhiều bài toán con: ví dụ khi tính `Fib(5)`, `Fib(3)` bị tính lại 2 lần và `Fib(2)` bị tính tới 3 lần, khiến đệ quy thuần túy tốn thời gian mũ O(2ⁿ).'
    }
  ],

  visualIntro: {
    zh: '輸入 n（0 到 6），觀察 `Fib(n)` 的二元呼叫樹如何依序展開、哪些節點被重複計算（標示高亮），以及最終總呼叫次數。',
    vi: 'Nhập n (từ 0 đến 6) để quan sát cây lời gọi nhị phân của `Fib(n)` bung ra theo từng bước, các nút bị tính trùng lặp (được tô nổi bật) và tổng số lần hàm được gọi.'
  },

  sim: {
    type: 'fib-tree',
    defaultInput: { n: 5 },
    limits: { min: 0, max: 6 }
  },

  codeExamples: [
    {
      title: { zh: 'C 語言範例：遞迴求費氏數列第 n 項', vi: 'Ví dụ C: Tính số hạng Fibonacci thứ n bằng đệ quy' },
      language: 'c',
      code:
`int fib(int n) {
    if (n == 0) return 0;          /* [1] */
    if (n == 1) return 1;          /* [2] */
    return fib(n - 1) + fib(n - 2);/* [3] */
}`,
      annotations: [
        {
          marker: '[1]',
          zh: '第一個終止條件：第 0 項定義為 0。',
          vi: 'Điều kiện dừng thứ nhất: số hạng thứ 0 bằng 0.'
        },
        {
          marker: '[2]',
          zh: '第二個終止條件：第 1 項定義為 1。',
          vi: 'Điều kiện dừng thứ hai: số hạng thứ 1 bằng 1.'
        },
        {
          marker: '[3]',
          zh: '雙分支遞迴：先遞迴算完左支 `fib(n - 1)`，再算右支 `fib(n - 2)`，最後相加回傳。',
          vi: 'Đệ quy 2 nhánh: tính xong nhánh trái `fib(n - 1)`, tiếp tục tính nhánh phải `fib(n - 2)`, rồi cộng hai kết quả trả về.'
        }
      ]
    }
  ],

  comparison: {
    title: { zh: '費氏數列前 9 項數值與純遞迴呼叫次數對照表', vi: 'Bảng giá trị 9 số hạng đầu và số lần gọi hàm đệ quy thuần' },
    headers: [
      { zh: '項次 n', vi: 'Chỉ số n' },
      { zh: 'Fib(n) 數值', vi: 'Giá trị Fib(n)' },
      { zh: '純遞迴呼叫次數', vi: 'Số lần gọi fib()' },
      { zh: '備註', vi: 'Ghi chú' }
    ],
    rows: [
      [
        { zh: 'n = 0, 1', vi: 'n = 0, 1' },
        { zh: '0, 1', vi: '0, 1' },
        { zh: '1 次', vi: '1 lần' },
        { zh: '直接命中終止條件', vi: 'Chạm ngay điều kiện dừng' }
      ],
      [
        { zh: 'n = 2, 3, 4', vi: 'n = 2, 3, 4' },
        { zh: '1, 2, 3', vi: '1, 2, 3' },
        { zh: '3, 5, 9 次', vi: '3, 5, 9 lần' },
        { zh: '呼叫次數滿足 C(n) = 2·Fib(n+1) − 1', vi: 'Số lần gọi tuân theo C(n) = 2·Fib(n+1) − 1' }
      ],
      [
        { zh: 'n = 5, 6', vi: 'n = 5, 6' },
        { zh: '5, 8', vi: '5, 8' },
        { zh: '15, 25 次', vi: '15, 25 lần' },
        { zh: '重複子呼叫開始明顯增加', vi: 'Các nhánh tính trùng lặp tăng rõ rệt' }
      ],
      [
        { zh: 'n = 7, 8', vi: 'n = 7, 8' },
        { zh: '13, 21', vi: '13, 21' },
        { zh: '41, 67 次', vi: '41, 67 lần' },
        { zh: '教材常考項次（Fib(7)=13, Fib(8)=21）', vi: 'Hai mốc thường gặp trong đề thi (Fib(7)=13, Fib(8)=21)' }
      ]
    ]
  },

  complexity: [
    {
      operation: { zh: '純遞迴 fib(n)', vi: 'Đệ quy thuần fib(n)' },
      time: 'O(2ⁿ)',
      space: 'O(n)',
      note: { zh: '呼叫樹節點數呈指數成長，但同一時刻堆疊最大深度僅為 n', vi: 'Số nút cây lời gọi tăng hàm mũ, nhưng độ sâu ngăn xếp tối đa tại một thời điểm chỉ là n' }
    },
    {
      operation: { zh: '迴圈／陣列填表法', vi: 'Vòng lặp / Quy hoạch động lưu mảng' },
      time: 'O(n)',
      space: 'O(1) ~ O(n)',
      note: { zh: '由第 0、1 項往後算，每項只算一次', vi: 'Tính xuôi từ thứ 0, 1 trở lên, mỗi số hạng chỉ cộng đúng 1 lần' }
    }
  ],

  applications: [
    {
      title: { zh: '費氏搜尋法（Fibonacci Search）', vi: 'Thuật toán Tìm kiếm Fibonacci (Fibonacci Search)' },
      zh: '利用費氏數列分割已排序陣列，僅用加減法即可縮小搜尋區間（將於第 9 章搜尋提及）。',
      vi: 'Dùng các số Fibonacci để chia đoạn mảng đã sắp xếp chỉ bằng phép cộng trừ thay vì phép chia đôi.'
    },
    {
      title: { zh: '爬樓梯與動態規劃入門', vi: 'Bài toán bước cầu thang & nhập môn Quy hoạch động' },
      zh: '每次可走 1 階或 2 階，走到第 n 階的方法數正是費氏數列關係。',
      vi: 'Mỗi bước đi 1 hoặc 2 bậc thang, số cách lên bậc thứ n tuân theo đúng công thức truy hồi Fibonacci.'
    },
    {
      title: { zh: '黃金比例與自然界螺旋排列', vi: 'Tỉ lệ vàng và cấu trúc tự nhiên' },
      zh: '相鄰兩項比值 Fib(n)/Fib(n−1) 會趨近黃金比例 φ ≈ 1.618，常見於向日葵種子與松果排列。',
      vi: 'Tỉ số hai số liên tiếp Fib(n)/Fib(n−1) hội tụ về tỉ lệ vàng φ ≈ 1,618 xuất hiện trong hoa hướng dương, vỏ ốc.'
    }
  ]
};
