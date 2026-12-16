// Pure Searching algorithms (no DOM): Sequential (Linear) Search & Binary Search (M = floor((L+H)/2)).

/** Sequential Search: scan index 0..n-1 until key is found or end reached. */
export function traceSequentialSearch(arr, key) {
  let comparisons = 0;
  let foundIdx = -1;
  const steps = [{
    arr: arr.slice(), active: null, low: 0, high: arr.length - 1, mid: null, comparisons: 0, tone: 'active',
    caption: { zh: `循序搜尋目標 ${key}：資料無須排序，直接從索引 0 開始逐一比對。`, vi: `Tìm kiếm tuần tự khóa ${key}: không cần sắp xếp, duyệt từ chỉ số 0.` }
  }];

  for (let i = 0; i < arr.length; i++) {
    comparisons++;
    if (arr[i] === key) {
      foundIdx = i;
      steps.push({
        arr: arr.slice(), active: i, low: 0, high: arr.length - 1, mid: i, comparisons, tone: 'done',
        caption: { zh: `第 ${comparisons} 次比較：A[${i}] = ${arr[i]} == ${key} → 找到目標！`, vi: `Lần so sánh #${comparisons}: A[${i}] = ${arr[i]} == ${key} → Tìm thấy!` }
      });
      break;
    }
    steps.push({
      arr: arr.slice(), active: i, low: i + 1, high: arr.length - 1, mid: null, comparisons, tone: 'highlight',
      caption: { zh: `第 ${comparisons} 次比較：A[${i}] = ${arr[i]} ≠ ${key}，繼續檢查下一筆。`, vi: `Lần so sánh #${comparisons}: A[${i}] = ${arr[i]} ≠ ${key}, tiếp tục phần tử kế.` }
    });
  }
  if (foundIdx === -1) {
    steps.push({
      arr: arr.slice(), active: null, low: arr.length, high: arr.length - 1, mid: null, comparisons, tone: 'error',
      caption: { zh: `已掃描全部 ${comparisons} 筆資料，找不到 ${key}（回傳 −1）。`, vi: `Đã duyệt hết ${comparisons} phần tử, không tìm thấy ${key} (trả về −1).` }
    });
  }
  return { foundIdx, comparisons, steps };
}

/** Binary Search (ascending sorted input, textbook M = floor((L+H)/2)). */
export function traceBinarySearch(input, key) {
  const arr = input.slice().sort((a, b) => a - b);
  let low = 0, high = arr.length - 1;
  let comparisons = 0;
  let foundIdx = -1;
  const maxAllowed = arr.length ? Math.floor(Math.log2(arr.length)) + 1 : 0;

  const steps = [{
    arr: arr.slice(), active: null, low, high, mid: null, comparisons: 0, tone: 'active',
    caption: {
      zh: `已排序陣列 [${arr.join(', ')}]，搜尋 ${key}（L=${low}, H=${high}，最多比較 ⌊log₂${arr.length}⌋+1 = ${maxAllowed} 次）。`,
      vi: `Mảng đã sắp [${arr.join(', ')}], tìm ${key} (L=${low}, H=${high}, tối đa ⌊log₂${arr.length}⌋+1 = ${maxAllowed} lần so sánh).`
    }
  }];

  while (low <= high) {
    comparisons++;
    const mid = Math.floor((low + high) / 2);
    if (arr[mid] === key) {
      foundIdx = mid;
      steps.push({
        arr: arr.slice(), active: mid, low, high, mid, comparisons, tone: 'done',
        caption: {
          zh: `第 ${comparisons} 次：L=${low}, H=${high} → M=${mid}，A[${mid}]=${arr[mid]} == ${key} → 找到！`,
          vi: `Lần #${comparisons}: L=${low}, H=${high} → M=${mid}, A[${mid}]=${arr[mid]} == ${key} → Tìm thấy!`
        }
      });
      break;
    } else if (key > arr[mid]) {
      const nextLow = mid + 1;
      steps.push({
        arr: arr.slice(), active: mid, low, high, mid, comparisons, tone: 'highlight',
        caption: {
          zh: `第 ${comparisons} 次：M=${mid} (A[${mid}]=${arr[mid]})，因 ${key} > ${arr[mid]} → 改設 L = ${nextLow}（只搜右半）。`,
          vi: `Lần #${comparisons}: M=${mid} (A[${mid}]=${arr[mid]}), do ${key} > ${arr[mid]} → đặt L = ${nextLow} (tìm nửa phải).`
        }
      });
      low = nextLow;
    } else {
      const nextHigh = mid - 1;
      steps.push({
        arr: arr.slice(), active: mid, low, high, mid, comparisons, tone: 'highlight',
        caption: {
          zh: `第 ${comparisons} 次：M=${mid} (A[${mid}]=${arr[mid]})，因 ${key} < ${arr[mid]} → 改設 H = ${nextHigh}（只搜左半）。`,
          vi: `Lần #${comparisons}: M=${mid} (A[${mid}]=${arr[mid]}), do ${key} < ${arr[mid]} → đặt H = ${nextHigh} (tìm nửa trái).`
        }
      });
      high = nextHigh;
    }
  }

  if (foundIdx === -1) {
    steps.push({
      arr: arr.slice(), active: null, low, high, mid: null, comparisons, tone: 'error',
      caption: {
        zh: `L=${low} > H=${high} 搜尋範圍為空，判定 ${key} 不存在（共比較 ${comparisons} 次）。`,
        vi: `L=${low} > H=${high} (phạm vi rỗng), kết luận ${key} không tồn tại sau ${comparisons} lần so sánh.`
      }
    });
  }
  return { foundIdx, comparisons, steps };
}
