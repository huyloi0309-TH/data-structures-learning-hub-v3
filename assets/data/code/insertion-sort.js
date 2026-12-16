// Code Lab — Insertion Sort (section 8-4, tr.448)
export const codeTopic = {
  id: 'insertion-sort',
  topicId: 'insertion-sort',
  chapter: 'sorting',
  title: { zh: '插入排序法 InSort()', vi: 'Sắp xếp chèn InSort()' },
  source: 'book',
  lines: [
    { n: 1, code: 'void InSort(int A[], int n) {', note: { zh: '插入排序法：逐一將 A[i] 插入左側已排序區。', vi: 'Sắp xếp chèn: lần lượt chèn A[i] vào đoạn đã sắp bên trái.' } },
    { n: 2, code: '    for (int i = 1; i < n; i++) {', note: { zh: 'A[0] 已視為有序，從索引 1 開始執行 n - 1 輪。', vi: 'Coi A[0] đã sắp, chạy n - 1 lượt từ chỉ số 1.' } },
    { n: 3, code: '        int Temp = A[i];', note: { zh: '取出欲插入的元素暫存於 Temp。', vi: 'Rút phần tử cần chèn lưu vào Temp.' } },
    { n: 4, code: '        int j = i - 1;', note: { zh: '從已排序區的最右端 i - 1 開始往左比較。', vi: 'Bắt đầu so ngược từ cuối đoạn đã sắp (j = i - 1).' } },
    { n: 5, code: '        while (j >= 0 && Temp < A[j]) {', note: { zh: '若未到頭且 Temp 小於 A[j]，將較大者右移。', vi: 'Chừng nào j >= 0 và Temp < A[j] thì dịch phải.' } },
    { n: 6, code: '            A[j + 1] = A[j];', note: { zh: '把 A[j] 往右推一格。', vi: 'Dịch phần tử A[j] sang phải 1 ô.' } },
    { n: 7, code: '            j--;', note: { zh: '指標左移一格繼續比對。', vi: 'Giảm j đi 1 để xét tiếp.' } },
    { n: 8, code: '        }', note: { zh: '結束右移 while 迴圈。', vi: 'Kết thúc vòng lặp while.' } },
    { n: 9, code: '        A[j + 1] = Temp;', note: { zh: '將 Temp 放入正確的插入位置 A[j + 1]。', vi: 'Đặt Temp vào đúng vị trí A[j + 1].' } },
    { n: 10, code: '    }', note: { zh: '結束外層輪數迴圈。', vi: 'Kết thúc vòng for.' } },
    { n: 11, code: '}', note: { zh: '結束 InSort。', vi: 'Kết thúc hàm InSort.' } }
  ],
  exercises: [
    {
      id: 'ins-ex1', level: 1, hidden: [5],
      answers: [['while (j >= 0 && Temp < A[j]) {', 'while (j >= 0 && A[j] > Temp) {']],
      hint: { zh: '什麼時候要把 A[j] 往右移？注意索引不可小於 0。', vi: 'Điều kiện vừa giữ `j >= 0` vừa kiểm tra `Temp < A[j]`.' },
      explanation: { zh: 'j >= 0 防止讀取 A[-1]，Temp < A[j] 確保只在嚴格大於時移動（維持穩定性）。', vi: '`j >= 0` tránh vượt biên trái và `Temp < A[j]` giữ tính ổn định.' },
      commonMistakes: [{ zh: '寫成 `Temp <= A[j]` 會破壞穩定排序。', vi: 'Dùng `<=` làm đảo vị trí các khóa bằng nhau.' }]
    },
    {
      id: 'ins-ex2', level: 1, hidden: [9],
      answers: [['A[j + 1] = Temp;', 'A[j+1] = Temp;']],
      hint: { zh: 'while 停下來後，Temp 要放進 A[j] 還是 A[j + 1]？', vi: 'Khi vòng while dừng, chèn `Temp` vào `A[j]` hay `A[j + 1]`?' },
      explanation: { zh: '因每次移動後 j 都多減了 1，所以空出來的位置是 j + 1。', vi: 'Vì `j` đã giảm thêm 1 ở bước cuối nên vị trí trống chính là `j + 1`.' },
      commonMistakes: [{ zh: '寫成 `A[j] = Temp;`（會蓋掉不該蓋的元素或在 j=-1 時越界）。', vi: 'Viết `A[j] = Temp;` bị lệch 1 ô và tràn nếu `j == -1`.' }]
    },
    {
      id: 'ins-ex3', level: 2, hidden: [3, 4],
      answers: [
        ['int Temp = A[i];'],
        ['int j = i - 1;']
      ],
      hint: { zh: '取出當前牌 A[i] 並設定比較起點 j。', vi: 'Lưu phần tử cần chèn `Temp = A[i]` và đặt `j = i - 1`.' },
      explanation: { zh: 'Temp 保存 A[i] 避免右移時被 A[i-1] 覆蓋；j 從 i - 1 開始往左掃描。', vi: '`Temp` giữ giá trị khỏi bị ghi đè khi dịch `A[i-1]` sang `A[i]`.' },
      commonMistakes: [{ zh: '將 j 設成 `i` 導致自己跟自己比。', vi: 'Đặt `j = i` sẽ so sánh dư một bước.' }]
    },
    {
      id: 'ins-ex4', level: 2, hidden: [6, 7],
      answers: [
        ['A[j + 1] = A[j];'],
        ['j--;', 'j = j - 1;']
      ],
      hint: { zh: '在 while 迴圈內將較大元素右移一格並更新 j。', vi: 'Bên trong while: dịch `A[j]` sang phải một ô rồi giảm `j`.' },
      explanation: { zh: 'A[j + 1] = A[j] 騰出空間，j-- 繼續往左檢查。', vi: 'Dịch phải `A[j + 1] = A[j]` rồi giảm `j--`.' },
      commonMistakes: [{ zh: '忘記 `j--;` 造成無窮迴圈。', vi: 'Quên `j--` gây vòng lặp vô tận.' }]
    },
    {
      id: 'ins-ex5', level: 3, hidden: [5, 6, 9],
      answers: [
        ['while (j >= 0 && Temp < A[j]) {', 'while (j >= 0 && A[j] > Temp) {'],
        ['A[j + 1] = A[j];'],
        ['A[j + 1] = Temp;']
      ],
      hint: { zh: '完成插入排序的核心：判斷條件（5）、右移（6）、定位放入 Temp（9）。', vi: 'Hoàn thành 3 bước cốt lõi: điều kiện while (5), dịch phải (6), chèn Temp (9).' },
      explanation: { zh: '如同整理撲克牌，找到空位後一次放入 Temp。', vi: 'Dịch các lá bài lớn hơn sang phải rồi đặt `Temp` vào chỗ trống.' },
      commonMistakes: [{ zh: '最後寫成 `A[j] = Temp` 或忘記 `j >= 0`。', vi: 'Sai chỉ số cuối `A[j + 1]` hoặc thiếu `j >= 0`.' }]
    }
  ],
  trace: {
    input: 'A = [7, 5, 9, 8]',
    steps: [
      { zh: 'i = 1 (Temp=5)：7 右移 → [5, 7, 9, 8]', vi: 'i = 1 (Temp=5): dịch 7 → [5, 7, 9, 8]' },
      { zh: 'i = 2 (Temp=9)：9 ≥ 7 不移動 → [5, 7, 9, 8]', vi: 'i = 2 (Temp=9): giữ nguyên → [5, 7, 9, 8]' },
      { zh: 'i = 3 (Temp=8)：9 右移 → [5, 7, 8, 9]', vi: 'i = 3 (Temp=8): dịch 9 → [5, 7, 8, 9]' }
    ]
  }
};
