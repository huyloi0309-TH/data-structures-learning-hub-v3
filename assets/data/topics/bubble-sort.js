// Topic 17: Bubble Sort (氣泡排序法 / Sắp xếp nổi bọt) — Source: section 8-2, tr.431–437
export const topic = {
  slug: 'bubble-sort',
  module: 'sorting',
  title: { zh: '氣泡排序法', vi: 'Sắp xếp nổi bọt' },
  sourceSection: '8-2',
  pages: [431, 437],
  incomplete: false,
  incompleteNote: null,

  summary: {
    zh: '重複比較相鄰兩元素並交換逆序對，每輪把目前最大（或最小）元素推向數列尾端，時間複雜度 O(n²)。',
    vi: 'Lần lượt so sánh cặp phần tử kề nhau và hoán đổi nếu sai thứ tự; mỗi vòng đẩy phần tử lớn nhất về cuối dãy, độ phức tạp O(n²).'
  },

  definition: [
    {
      zh: '氣泡排序法（Bubble Sort）從陣列開頭依序比較相鄰的 `A[j]` 與 `A[j+1]`：若要求遞增排序且左 > 右就交換兩者。每跑完一輪，未排序區的最大值會像氣泡一樣浮到最右端就定位。',
      vi: 'Sắp xếp nổi bọt (Bubble Sort) quét từ đầu mảng và so sánh từng cặp kề nhau `A[j]` với `A[j+1]`: nếu trái lớn hơn phải (sắp tăng dần) thì đổi chỗ. Sau mỗi vòng, số lớn nhất sẽ «nổi» về cuối dãy.'
    },
    {
      zh: '排列 n 筆資料總共需要 2 層巢狀迴圈：外層跑 n − 1 輪，內層每輪比較次數依序遞減為 (n−1), (n−2), …, 1，總比較次數固定為 n(n−1)/2。',
      vi: 'Thuật toán dùng 2 tầng vòng lặp lồng nhau: vòng ngoài chạy `n − 1` lượt, vòng trong giảm dần từ `n − 1` xuống `1`, tổng số lần so sánh là `n(n − 1)/2`.'
    }
  ],

  traits: [
    {
      zh: '雙層巢狀迴圈：不論資料筆數是 10 筆還是 1000 筆，氣泡排序程式結構都只需要「2 層」巢狀迴圈。',
      vi: 'Luôn chỉ cần 2 tầng vòng lặp lồng nhau bất kể số lượng phần tử n là bao nhiêu.'
    },
    {
      zh: '穩定且原地排序：僅在嚴格逆序時交換相鄰元素，故為「穩定排序（Stable）」且額外空間為 O(1)。',
      vi: 'Ổn định (Stable) và tại chỗ O(1): chỉ đổi chỗ hai phần tử kề nhau khi thực sự ngược thứ tự.'
    },
    {
      zh: '交換次數多：每遇到逆序對就立刻交換，最壞情況（完全逆序）交換高達 n(n−1)/2 次，適合資料量小的情境。',
      vi: 'Hoán đổi nhiều: gặp cặp ngược thứ tự là đổi ngay nên kém hiệu quả với dữ liệu lớn (phù hợp khi n nhỏ).'
    }
  ],

  visualIntro: {
    zh: '以教材範例 `[3, 7, 1, 6, 8]`（或點擊隨機／自行輸入數列）觀察每一步相鄰比較（黃色）與交換（綠色），以及右側逐漸鎖定的已排序區（紫色）。',
    vi: 'Quan sát ví dụ `[3, 7, 1, 6, 8]` (hoặc nhập dãy bất kỳ): mỗi bước tô vàng cặp đang so sánh, tô xanh khi hoán đổi và tô tím phần đã cố định ở cuối dãy.'
  },

  sim: { type: 'sort', algo: 'bubble', defaultArr: [3, 7, 1, 6, 8] },

  codeExamples: [
    {
      title: { zh: 'C 語言範例：氣泡排序法（教材 tr.433）', vi: 'Ví dụ C: Thuật toán Sắp xếp nổi bọt (tr.433)' },
      language: 'c',
      code:
`void bubble_sort(int A[], int n) {
    for (int i = n - 1; i >= 1; i--) {       /* [1] */
        for (int j = 0; j < i; j++) {        /* [2] */
            if (A[j] > A[j + 1]) {           /* [3] */
                int temp = A[j];
                A[j] = A[j + 1];
                A[j + 1] = temp;
            }
        }
    }
}`,
      annotations: [
        { marker: '[1]', zh: '外層迴圈執行 n−1 輪；每輪結束後 A[i] 即為該輪最大值就定位。', vi: 'Vòng ngoài chạy n − 1 lượt; sau mỗi lượt phần tử lớn nhất nằm cố định tại A[i].' },
        { marker: '[2]', zh: '內層迴圈從 0 掃描到 i−1，逐對比較相鄰元素。', vi: 'Vòng trong quét từ 0 đến i − 1 để so từng cặp kề nhau.' },
        { marker: '[3]', zh: '遞增排序時若左 > 右則交換（若要遞減排序則改為 `<`）。', vi: 'Nếu trái > phải thì đổi chỗ (muốn sắp giảm dần chỉ cần đổi thành `<`).' }
      ]
    }
  ],

  comparison: {
    title: { zh: '氣泡排序在不同輸入資料下的比較與交換次數', vi: 'Số lần so sánh và hoán đổi của Sắp xếp nổi bọt' },
    headers: [
      { zh: '情況', vi: 'Trường hợp' },
      { zh: '比較次數（基本版）', vi: 'Số lần so sánh' },
      { zh: '交換次數', vi: 'Số lần hoán đổi' },
      { zh: '複雜度', vi: 'Độ phức tạp' }
    ],
    rows: [
      [{ zh: '最佳（已排好，加提早終止旗標）', vi: 'Tốt nhất (đã sắp, có cờ dừng sớm)' }, { zh: 'n − 1', vi: 'n − 1' }, { zh: '0', vi: '0' }, { zh: 'O(n)', vi: 'O(n)' }],
      [{ zh: '平均與最壞（完全逆序）', vi: 'Trung bình / Xấu nhất (ngược hẳn)' }, { zh: 'n(n − 1) / 2', vi: 'n(n − 1) / 2' }, { zh: '最壞 n(n − 1) / 2', vi: 'Tối đa n(n − 1) / 2' }, { zh: 'O(n²)', vi: 'O(n²)' }]
    ]
  },

  complexity: [
    {
      operation: { zh: '氣泡排序 Bubble Sort', vi: 'Sắp xếp nổi bọt' },
      time: 'O(n²)', space: 'O(1)',
      note: { zh: '穩定排序，適合少量資料或教學入門', vi: 'Ổn định, bộ nhớ phụ O(1), chỉ hợp với n nhỏ' }
    }
  ],

  applications: [
    {
      title: { zh: '排序演算法教學入門', vi: 'Nhập môn học thuật toán sắp xếp' },
      zh: '邏輯最直觀，容易用來說明雙層迴圈、比較次數與穩定性概念。',
      vi: 'Ý tưởng trực quan nhất để làm quen với vòng lặp lồng nhau và phân tích O(n²).'
    },
    {
      title: { zh: '極小陣列或幾乎已排好資料的輕量檢查', vi: 'Kiểm tra mảng rất nhỏ hoặc gần như đã sắp xếp' },
      zh: '加上 `swapped` 旗標後，對幾乎有序的極小陣列可在 O(n) 內快速確認完成。',
      vi: 'Khi thêm cờ `swapped`, mảng đã sắp sẵn chỉ cần 1 lượt duyệt O(n) là dừng.'
    }
  ]
};
