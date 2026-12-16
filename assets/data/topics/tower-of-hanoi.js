// Topic 6: Tower of Hanoi (河內塔問題 / Bài toán Tháp Hà Nội) — Source: section 3-6.4, tr.227–228 (questions up to tr.233)
export const topic = {
  slug: 'tower-of-hanoi',
  module: 'recursion',
  title: { zh: '河內塔問題', vi: 'Bài toán Tháp Hà Nội' },
  sourceSection: '3-6.4',
  pages: [227, 228],
  incomplete: false,
  incompleteNote: null,

  summary: {
    zh: '將 n 個大小不同的圓盤從來源柱搬到目標柱的經典分治遞迴問題，最少需要 2ⁿ − 1 次搬移。',
    vi: 'Bài toán kinh điển chuyển n đĩa từ cọc nguồn sang cọc đích qua cọc trung gian bằng tư duy đệ quy 3 bước, tốn ít nhất 2ⁿ − 1 lần chuyển.'
  },

  definition: [
    {
      zh: '河內塔（Tower of Hanoi）共有三根柱子：來源柱 A、輔助（中間）柱 B、目標柱 C。起始時有 n 個尺寸由上而下遞增的圓盤（編號 1 最小、編號 n 最大）疊在 A 柱上。',
      vi: 'Bài toán Tháp Hà Nội gồm 3 cọc: cọc nguồn A, cọc trung gian B và cọc đích C. Ban đầu có n chiếc đĩa kích thước khác nhau xếp trên cọc A theo thứ tự đĩa nhỏ ở trên, đĩa lớn ở dưới (đánh số từ 1 nhỏ nhất đến n lớn nhất).'
    },
    {
      zh: '目標是在遵守兩條規則的前提下，把全部圓盤搬到 C 柱：① 每次只能移動一個最頂端的圓盤；② 任何時刻大盤都不能壓在小盤上面。',
      vi: 'Mục tiêu là dời toàn bộ n đĩa sang cọc C sao cho thỏa mãn hai luật: ① Mỗi bước chỉ được nhấc 1 đĩa trên cùng của một cọc; ② Không bao giờ được đặt đĩa lớn đè lên đĩa nhỏ hơn.'
    }
  ],

  traits: [
    {
      zh: '三步驟遞迴拆解：要將 n 個盤子從 A 經 B 搬到 C，只需：① 先把上面 n−1 個盤子從 A（經 C）搬到輔助柱 B；② 把最大的第 n 號盤從 A 直接搬到目標柱 C；③ 再把 B 柱上的 n−1 個盤子（經 A）搬到目標柱 C。',
      vi: 'Chiến lược đệ quy 3 bước: để chuyển n đĩa từ A sang C (lấy B làm trung gian): ① Chuyển n−1 đĩa phía trên từ A sang B (dùng C làm trung gian); ② Chuyển đĩa lớn nhất thứ n từ A sang C; ③ Chuyển n−1 đĩa từ B sang C (dùng A làm trung gian).'
    },
    {
      zh: '最少搬移次數公式：設搬移 n 盤需 T(n) 次，由三步驟得 T(n) = 2·T(n−1) + 1 且 T(1) = 1，解得 T(n) = 2ⁿ − 1（例如 2 盤 3 次、3 盤 7 次、5 盤 31 次）。',
      vi: 'Công thức số bước tối thiểu: gọi T(n) là số lần chuyển n đĩa, ta có T(n) = 2·T(n−1) + 1 với T(1) = 1 ⇒ T(n) = 2ⁿ − 1 (ví dụ: 2 đĩa cần 3 bước, 3 đĩa cần 7 bước, 5 đĩa cần 31 bước).'
    },
    {
      zh: '盤號移動序列對稱性：2 盤的搬移盤號順序為 `1, 2, 1`；3 盤為 `1, 2, 1, 3, 1, 2, 1`（前後兩段皆為 n−1 盤的序列，正中央是最大盤 n）。',
      vi: 'Tính đối xứng của thứ tự đĩa di chuyển: với 2 đĩa thứ tự đĩa là `1, 2, 1`; với 3 đĩa là `1, 2, 1, 3, 1, 2, 1` (hai nửa trước – sau chính là dãy của n−1 đĩa, ở chính giữa là đĩa lớn nhất số n).'
    }
  ],

  visualIntro: {
    zh: '選擇圓盤數量 n（1 到 5），親眼觀察三根柱子上的圓盤如何依遞迴三步驟搬移，並即時對照目前步數、搬動盤號序列與 2ⁿ − 1 公式。',
    vi: 'Chọn số đĩa n (từ 1 đến 5) để xem trực quan các đĩa di chuyển giữa 3 cọc A, B, C theo từng bước, đối chiếu dãy số hiệu đĩa được nhấc với công thức 2ⁿ − 1.'
  },

  sim: {
    type: 'hanoi',
    defaultInput: { n: 3 },
    limits: { min: 1, max: 5 }
  },

  codeExamples: [
    {
      title: { zh: 'C 語言範例：河內塔遞迴演算法（對應教材 Towers）', vi: 'Ví dụ C: Thuật toán đệ quy Tháp Hà Nội' },
      language: 'c',
      code:
`void towers(int n, char from, char aux, char to) {
    if (n == 1) {
        printf("Disk 1: %c -> %c\\n", from, to); /* [1] */
        return;
    }
    towers(n - 1, from, to, aux);                /* [2] */
    printf("Disk %d: %c -> %c\\n", n, from, to); /* [3] */
    towers(n - 1, aux, from, to);                /* [4] */
}`,
      annotations: [
        {
          marker: '[1]',
          zh: '終止條件：只剩 1 個圓盤時，直接從來源柱 `from` 搬到目標柱 `to`。',
          vi: 'Điều kiện dừng: khi chỉ có 1 đĩa, chuyển thẳng đĩa 1 từ cọc nguồn `from` sang cọc đích `to`.'
        },
        {
          marker: '[2]',
          zh: '步驟 ①：暫時以 `to` 為輔助，把上面 n−1 個盤子從 `from` 移開到 `aux` 柱。',
          vi: 'Bước ①: mượn `to` làm trung gian để dời n−1 đĩa nhỏ phía trên từ `from` sang cọc phụ `aux`.'
        },
        {
          marker: '[3]',
          zh: '步驟 ②：把露出的最大盤（第 n 號盤）從 `from` 搬到真正的目標柱 `to`。',
          vi: 'Bước ②: chuyển đĩa lớn nhất số n từ `from` sang đúng cọc đích `to`.'
        },
        {
          marker: '[4]',
          zh: '步驟 ③：以 `from` 為輔助，把剛才暫放在 `aux` 的 n−1 個盤子搬到 `to` 柱上。',
          vi: 'Bước ③: mượn `from` làm trung gian để chuyển n−1 đĩa từ `aux` xếp chồng lên trên đĩa n tại cọc đích `to`.'
        }
      ]
    }
  ],

  comparison: {
    title: { zh: '不同圓盤數 n 的最少搬移次數與盤號序列對照', vi: 'Bảng đối chiếu số đĩa n, số lần chuyển 2ⁿ − 1 và thứ tự đĩa' },
    headers: [
      { zh: '圓盤數 n', vi: 'Số đĩa n' },
      { zh: '最少搬移次數 (2ⁿ − 1)', vi: 'Số lần chuyển (2ⁿ − 1)' },
      { zh: '搬移的圓盤編號順序', vi: 'Thứ tự số hiệu đĩa được chuyển' }
    ],
    rows: [
      [
        { zh: 'n = 1', vi: 'n = 1' },
        { zh: '1 次', vi: '1 lần' },
        { zh: '1', vi: '1' }
      ],
      [
        { zh: 'n = 2', vi: 'n = 2' },
        { zh: '3 次', vi: '3 lần' },
        { zh: '1, 2, 1', vi: '1, 2, 1' }
      ],
      [
        { zh: 'n = 3', vi: 'n = 3' },
        { zh: '7 次', vi: '7 lần' },
        { zh: '1, 2, 1, 3, 1, 2, 1', vi: '1, 2, 1, 3, 1, 2, 1' }
      ],
      [
        { zh: 'n = 4, 5', vi: 'n = 4, 5' },
        { zh: '15 次、31 次', vi: '15 lần, 31 lần' },
        { zh: '每增加 1 盤，步數翻倍再加 1', vi: 'Mỗi khi thêm 1 đĩa, số bước gấp đôi rồi cộng 1' }
      ]
    ]
  },

  complexity: [
    {
      operation: { zh: '河內塔搬移 n 個圓盤', vi: 'Chuyển n đĩa Tháp Hà Nội' },
      time: 'O(2ⁿ)',
      space: 'O(n)',
      note: { zh: '搬移步數固定為 2ⁿ − 1（指數時間），但系統呼叫堆疊深度最多只有 n 層', vi: 'Tổng số bước cố định là 2ⁿ − 1 (thời gian mũ), nhưng độ sâu ngăn xếp lời gọi tối đa chỉ là n tầng' }
    }
  ],

  applications: [
    {
      title: { zh: '遞迴與分治演算法教學標竿', vi: 'Hình mẫu kinh điển của tư duy Đệ quy & Chia để trị' },
      zh: '用極少行程式碼解決看似繁瑣的步驟問題，展現遞迴「把 n 化約為 n−1」的威力。',
      vi: 'Chỉ vài dòng mã giải quyết trọn vẹn bài toán nhiều bước phức tạp, minh chứng rõ nhất sức mạnh diễn đạt của đệ quy.'
    },
    {
      title: { zh: '磁帶／備份媒體輪替策略（Hanoi Backup Scheme）', vi: 'Chiến lược xoay vòng bản sao lưu (Hanoi Backup Rotation)' },
      zh: '資料備份系統常依河內塔盤號序列（1, 2, 1, 3, 1, 2, 1…）決定每日覆寫哪一組備份磁帶，兼顧近期與長期備份。',
      vi: 'Hệ thống lưu trữ dùng dãy số hiệu đĩa (1, 2, 1, 3, 1, 2, 1…) để chọn ổ/băng ghi đè mỗi ngày, vừa giữ bản mới vừa bảo toàn bản lưu dài hạn.'
    },
    {
      title: { zh: '格雷碼（Gray Code）位元翻轉對應', vi: 'Liên hệ trực tiếp với Mã Gray (Gray Code)' },
      zh: '河內塔每一步移動的圓盤編號，正好對應二進位格雷碼每次改變的那一個位元位置。',
      vi: 'Số hiệu đĩa di chuyển ở mỗi bước tương ứng chính xác với vị trí bit thay đổi khi đếm tuần tự bằng mã nhị phân Gray.'
    }
  ]
};
