// Topic 21: Searching Overview (搜尋 / Tìm kiếm – khái niệm chung) — Source: section 9-1, tr.502–503
export const topic = {
  slug: 'searching-overview',
  module: 'searching',
  title: { zh: '搜尋', vi: 'Tìm kiếm – khái niệm chung' },
  sourceSection: '9-1',
  pages: [502, 503],
  incomplete: false,
  incompleteNote: null,

  summary: {
    zh: '在一群資料中找出符合指定鍵值的紀錄；區分內部與外部搜尋，並總覽循序、二分、二元樹三大搜尋法。',
    vi: 'Tìm dữ liệu thỏa khóa cho trước trong tập dữ liệu; phân biệt tìm kiếm trong/ngoài và tổng quan 3 phương pháp: tuần tự, nhị phân và cây nhị phân.'
  },

  definition: [
    {
      zh: '搜尋（Searching）是在一群資料中，依照指定的「鍵值（Key）」找出目標資料所在位置或判斷其是否存在的過程。先將資料排序往往能讓後續搜尋速度大幅躍升。',
      vi: 'Tìm kiếm (Searching) là quá trình tìm dữ liệu thỏa điều kiện khóa (Key) trong tập dữ liệu. Dữ liệu đã được sắp xếp trước giúp tăng tốc đáng kể cho thao tác tìm kiếm sau này.'
    },
    {
      zh: '依資料量與記憶體位置分為：① 內部搜尋（Internal Search）：資料量小，全部載入主記憶體（RAM）中搜尋；② 外部搜尋（External Search）：資料量大無法一次放進主記憶體，須借重外部輔助記憶體分批處理。',
      vi: 'Chia theo bộ nhớ thành: ① Tìm kiếm trong (Internal Search: dữ liệu ít, nạp hết vào RAM); ② Tìm kiếm ngoài (External Search: dữ liệu quá lớn, dùng bộ nhớ phụ xử lý theo lô).'
    }
  ],

  traits: [
    {
      zh: '資料結構四大經典搜尋法：循序搜尋、二分搜尋、二元樹搜尋與雜湊搜尋（不包含「資料庫搜尋」）。',
      vi: '4 phương pháp tìm kiếm chuẩn trong môn Cấu trúc dữ liệu: Tuần tự, Nhị phân, Cây nhị phân và Băm (không gồm «tìm kiếm cơ sở dữ liệu»).'
    },
    {
      zh: '效能排序：在一般資料量下，循序搜尋最慢 O(n)；二元樹搜尋效率介於循序與二分之間；二分搜尋最快 O(log₂n) 但要求事先排序。',
      vi: 'Tương quan tốc độ: Tuần tự chậm nhất O(n); Cây nhị phân nằm giữa Tuần tự và Nhị phân; Nhị phân nhanh O(log₂n) nhưng đòi hỏi mảng đã sắp xếp.'
    }
  ],

  visualIntro: {
    zh: '在同一組資料上自由切換「循序搜尋」與「二分搜尋」，親眼比較兩者找到同一個數字所需的比較次數差距！',
    vi: 'Chuyển đổi qua lại giữa «Tìm tuần tự» và «Tìm nhị phân» trên cùng một mảng dữ liệu để thấy sự chênh lệch số lần so sánh.'
  },

  sim: {
    type: 'search',
    mode: 'binary',
    allowSwitch: true,
    defaultArr: [3, 7, 12, 37, 41, 45, 62, 69, 80],
    defaultKey: 41
  },

  codeExamples: [
    {
      title: { zh: '搜尋回傳慣例（找到回傳索引，找不到回傳 −1）', vi: 'Quy ước trả về của hàm tìm kiếm trong C' },
      language: 'c',
      code:
`int idx = search(A, n, key);   /* [1] */
if (idx != -1) {
    printf("Found at %d\\n", idx); /* [2] */
} else {
    printf("Not found\\n");        /* [3] */
}`,
      annotations: [
        { marker: '[1]', zh: '傳入資料陣列、筆數 n 與搜尋鍵值 key。', vi: 'Truyền mảng A, số lượng n và khóa cần tìm key.' },
        { marker: '[2]', zh: '找到時回傳有效位置索引（≥ 0 或 1-based 位置）。', vi: 'Tìm thấy sẽ trả về vị trí hợp lệ.' },
        { marker: '[3]', zh: '找不到目標時統一回傳 −1 表示失敗。', vi: 'Không tìm thấy thì trả về −1.' }
      ]
    }
  ],

  comparison: {
    title: { zh: '本章三種主要搜尋法總比較', vi: 'Tổng hợp so sánh 3 phương pháp tìm kiếm chính' },
    headers: [
      { zh: '搜尋法', vi: 'Phương pháp' },
      { zh: '需先排序？', vi: 'Cần sắp trước?' },
      { zh: '平均複雜度', vi: 'Trung bình' },
      { zh: '最壞複雜度', vi: 'Xấu nhất' }
    ],
    rows: [
      [{ zh: '循序搜尋（線性搜尋）', vi: 'Tìm kiếm tuần tự (tuyến tính)' }, { zh: '不需要', vi: 'Không cần' }, { zh: 'O(n)', vi: 'O(n)' }, { zh: 'O(n)', vi: 'O(n)' }],
      [{ zh: '二分搜尋', vi: 'Tìm kiếm nhị phân' }, { zh: '必須已排序', vi: 'Bắt buộc sắp trước' }, { zh: 'O(log₂n)', vi: 'O(log₂n)' }, { zh: 'O(log₂n)', vi: 'O(log₂n)' }],
      [{ zh: '二元樹搜尋（BST）', vi: 'Tìm kiếm cây nhị phân (BST)' }, { zh: '建樹維持左≤根≤右', vi: 'Dựng cây BST' }, { zh: 'O(log₂n)', vi: 'O(log₂n)' }, { zh: 'O(n)（斜曲樹）', vi: 'O(n) (cây lệch)' }]
    ]
  },

  complexity: [
    {
      operation: { zh: '循序 vs 二分（N = 1000 筆）', vi: 'Tuần tự vs Nhị phân (N = 1000)' },
      time: '~500 vs ≤10 次', space: 'O(1)',
      note: { zh: '資料愈多，二分搜尋的對數優勢愈壓倒性', vi: 'Dữ liệu càng lớn, tìm nhị phân càng vượt trội rõ rệt' }
    }
  ],

  applications: [
    {
      title: { zh: '聯絡人與商品編號查詢', vi: 'Tra cứu danh bạ & mã sản phẩm' },
      zh: '小量未排序名單直接循序掃描；大量清單則先排序或建索引樹加速查詢。',
      vi: 'Danh sách nhỏ chưa sắp dùng tìm tuần tự; kho dữ liệu lớn dùng tìm nhị phân hoặc cây tìm kiếm.'
    },
    {
      title: { zh: '智慧機器人目標識別', vi: 'Robot nhận diện và gắp vật theo màu chỉ định' },
      zh: '掃描感測清單找出指定顏色與座標的物件並抓取。',
      vi: 'Quét danh sách vật thể cảm biến đọc được để tìm đúng đối tượng mục tiêu.'
    }
  ]
};
