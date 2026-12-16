// Topic 13: Tree (樹狀結構 / Cấu trúc cây) — Source: section 6-1, tr.284–290
export const topic = {
  slug: 'tree',
  module: 'tree',
  title: { zh: '樹狀結構', vi: 'Cấu trúc cây' },
  sourceSection: '6-1',
  pages: [284, 290],
  incomplete: false,
  incompleteNote: null,

  summary: {
    zh: '由一個樹根與多個互斥子樹構成的非線性階層結構，無迴圈且 n 個節點恰有 n−1 條邊。',
    vi: 'Cấu trúc phân cấp phi tuyến gồm một nút gốc và các cây con rời nhau, không có chu trình và n nút luôn có đúng n−1 cạnh.'
  },

  definition: [
    {
      zh: '樹狀結構（Tree）是由一個或多個節點組成的非空有限集合，滿足兩條件：① 必須有一個特定節點稱為「根（Root）」；② 其餘節點可劃分為若干個「互斥（互不相交）」的子集合，每個子集合本身又是一棵子樹（Subtree）。',
      vi: 'Cấu trúc cây (Tree) là tập hữu hạn không rỗng các nút thỏa mãn hai điều kiện: ① Có một nút đặc biệt là Gốc (Root); ② Phần còn lại chia thành các tập rời nhau (互斥), mỗi tập là một cây con (Subtree).'
    },
    {
      zh: '樹與一般圖形（Graph）的界線明確：樹中不可存在迴圈（Cycle）、重邊或彼此不相連的孤立區塊，且 n 個節點之間的連線數恆為 n − 1 條。',
      vi: 'Cây không bao giờ có chu trình, cạnh lặp hay thành phần rời rạc; một cây có n nút luôn có đúng n − 1 cạnh nối.'
    }
  ],

  traits: [
    {
      zh: '核心術語（必考）：根（Root，第 1 階）、樹葉／終端節點（Leaf，分支度為 0）、分支度（Degree，子樹數）、階層（Level，根在 1）、高度（Height，從根到葉的最長路徑階層數）、森林（Forest，移除樹根後的多棵互斥子樹）。',
      vi: 'Thuật ngữ cốt lõi (hay thi): Gốc (Root, mức 1), Lá / nút đầu cuối (Leaf, bậc = 0), Bậc (Degree, số cây con), Mức (Level), Chiều cao (Height, đường dài nhất từ gốc đến lá), Rừng (Forest, tập các cây con rời nhau khi bỏ gốc).'
    },
    {
      zh: '父、子與兄弟節點：直屬上層為父節點（Parent），直屬下層為子節點（Children），共享同一父節點者互為兄弟節點（Siblings）。',
      vi: 'Quan hệ nút: nút ngay trên là nút cha (Parent), ngay dưới là nút con (Children), các nút cùng cha là anh em (Siblings).'
    },
    {
      zh: '節點與邊的恆等式：任何含 n 個節點的樹必有恰好 n − 1 條邊。',
      vi: 'Hệ thức bất biến: mọi cây gồm n nút đều có đúng n − 1 cạnh nối.'
    }
  ],

  visualIntro: {
    zh: '逐步瀏覽教材圖 6-1（A–L，高 4）與考題第 5 題（4 片樹葉）的樹狀結構，依序高亮顯示樹根、森林、所有樹葉節點與最深階層。',
    vi: 'Duyệt từng bước Hình 6-1 (cây A–L cao 4) và cây trong câu 5 (4 nút lá) để nhìn trực tiếp Gốc, Rừng, các nút Lá và Chiều cao của cây.'
  },

  sim: { type: 'tree-anatomy' },

  codeExamples: [
    {
      title: { zh: 'C 語言範例：遞迴計算樹的葉節點數與高度（概念）', vi: 'Ví dụ C: Đếm nút lá và tính chiều cao cây bằng đệ quy' },
      language: 'c',
      code:
`int count_leaves(TreeNode *u) {
    if (!u) return 0;
    if (u->child_count == 0) return 1; /* [1] */
    int sum = 0;
    for (int i = 0; i < u->child_count; i++) {
        sum += count_leaves(u->children[i]); /* [2] */
    }
    return sum;
}`,
      annotations: [
        { marker: '[1]', zh: '分支度（child_count）為 0 即為樹葉節點，計數 1。', vi: 'Nút có bậc (số con) bằng 0 là nút lá → trả về 1.' },
        { marker: '[2]', zh: '樹由互斥子樹組成，將所有子樹的葉節點數加總即可。', vi: 'Các cây con rời nhau nên chỉ cần cộng tổng số lá của mọi cây con.' }
      ]
    }
  ],

  comparison: {
    title: { zh: '樹狀結構常見術語速查表（依教材圖 6-1）', vi: 'Bảng tra nhanh thuật ngữ Cây (theo Hình 6-1)' },
    headers: [
      { zh: '術語', vi: 'Thuật ngữ' },
      { zh: '定義', vi: 'Định nghĩa' },
      { zh: '圖 6-1 範例', vi: 'Ví dụ ở Hình 6-1' }
    ],
    rows: [
      [
        { zh: '根（Root）', vi: 'Gốc (Root)' },
        { zh: '沒有父節點的最頂端節點', vi: 'Nút trên cùng, không có cha' },
        { zh: 'A（第 1 階，分支度 3）', vi: 'A (mức 1, bậc 3)' }
      ],
      [
        { zh: '樹葉（Leaf / Terminal）', vi: 'Nút lá (bậc 0)' },
        { zh: '分支度為 0、沒有子節點的節點', vi: 'Nút có bậc bằng 0' },
        { zh: 'K, F, G, H, I, L', vi: 'K, F, G, H, I, L' }
      ],
      [
        { zh: '高度（Height）', vi: 'Chiều cao (Height)' },
        { zh: '從根到最遠葉節點的階層數', vi: 'Mức lớn nhất trong cây' },
        { zh: '高度 = 4（A→B→E→K）', vi: 'Chiều cao = 4 (A→B→E→K)' }
      ]
    ]
  },

  complexity: [
    {
      operation: { zh: '走訪整棵 n 節點的樹', vi: 'Duyệt toàn bộ cây n nút' },
      time: 'O(n)', space: 'O(h)',
      note: { zh: '每個節點與 n−1 條邊各走一次，遞迴堆疊深度為樹高 h', vi: 'Thăm mỗi nút đúng 1 lần; độ sâu ngăn xếp bằng chiều cao h' }
    }
  ],

  applications: [
    {
      title: { zh: '電腦檔案系統目錄樹', vi: 'Cây thư mục hệ điều hành' },
      zh: '根目錄往下展開各層子資料夾與檔案，無迴圈且路徑唯一。',
      vi: 'Thư mục gốc chứa các thư mục con và tệp tin theo cấu trúc phân cấp.'
    },
    {
      title: { zh: '組織架構圖、家族族譜與淘汰賽程', vi: 'Sơ đồ tổ chức, gia phả & lịch thi đấu loại trực tiếp' },
      zh: '校長／祖先為樹根，下層部門或後代依階層展開。',
      vi: 'Giám đốc/tổ tiên làm gốc, các phòng ban hoặc thế hệ phân nhánh dần xuống dưới.'
    }
  ]
};
