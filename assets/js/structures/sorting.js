// Pure Sorting algorithms (no DOM): Bubble, Selection, Insertion, Quick Sort,
// plus a Stability demo (3 vs 3*) matching textbook section 8-1.

/** Bubble Sort (ascending), recording comparisons, swaps, and done tail. */
export function traceBubbleSort(input) {
  const a = input.slice();
  const n = a.length;
  let comparisons = 0, swaps = 0;
  const done = [];
  const steps = [{
    arr: a.slice(), compare: [], active: [], done: [], comparisons, swaps, tone: 'active',
    caption: { zh: `初始陣列 [${a.join(', ')}]，開始氣泡排序（共需 ${Math.max(0, n - 1)} 輪）。`, vi: `Mảng ban đầu [${a.join(', ')}], bắt đầu Sắp xếp nổi bọt (${Math.max(0, n - 1)} vòng).` }
  }];

  for (let i = n - 1; i >= 1; i--) {
    for (let j = 0; j < i; j++) {
      comparisons++;
      const doSwap = a[j] > a[j + 1];
      steps.push({
        arr: a.slice(), compare: [j, j + 1], active: [], done: done.slice(), comparisons, swaps, tone: 'highlight',
        caption: doSwap
          ? { zh: `比較 A[${j}]=${a[j]} > A[${j + 1}]=${a[j + 1]} → 交換兩者。`, vi: `So A[${j}]=${a[j]} > A[${j + 1}]=${a[j + 1]} → Hoán đổi.` }
          : { zh: `比較 A[${j}]=${a[j]} ≤ A[${j + 1}]=${a[j + 1]} → 不交換。`, vi: `So A[${j}]=${a[j]} ≤ A[${j + 1}]=${a[j + 1]} → Giữ nguyên.` }
      });
      if (doSwap) {
        [a[j], a[j + 1]] = [a[j + 1], a[j]];
        swaps++;
        steps.push({
          arr: a.slice(), compare: [], active: [j, j + 1], done: done.slice(), comparisons, swaps, tone: 'active',
          caption: { zh: `交換完成：[${a.join(', ')}]。`, vi: `Sau hoán đổi: [${a.join(', ')}].` }
        });
      }
    }
    done.push(i);
  }
  if (n > 0) done.push(0);
  steps.push({
    arr: a.slice(), compare: [], active: [], done: done.slice(), comparisons, swaps, tone: 'done',
    caption: { zh: `氣泡排序完成！共比較 ${comparisons} 次、交換 ${swaps} 次。`, vi: `Sắp xếp nổi bọt xong! Tổng ${comparisons} lần so sánh, ${swaps} lần hoán đổi.` }
  });
  return { sorted: a, comparisons, swaps, steps };
}

/** Selection Sort (ascending), recording min-index scans and single swap per pass. */
export function traceSelectionSort(input) {
  const a = input.slice();
  const n = a.length;
  let comparisons = 0, swaps = 0;
  const done = [];
  const steps = [{
    arr: a.slice(), compare: [], active: [], done: [], comparisons, swaps, tone: 'active',
    caption: { zh: `初始陣列 [${a.join(', ')}]，開始選擇排序（每輪只交換一次）。`, vi: `Mảng ban đầu [${a.join(', ')}], bắt đầu Sắp xếp chọn (mỗi vòng chỉ hoán đổi 1 lần).` }
  }];

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    for (let j = i + 1; j < n; j++) {
      comparisons++;
      if (a[j] < a[minIdx]) minIdx = j;
      steps.push({
        arr: a.slice(), compare: [j, minIdx], active: [i], done: done.slice(), comparisons, swaps, tone: 'highlight',
        caption: { zh: `第 ${i + 1} 輪：掃描 A[${j}]=${a[j]}，目前最小值位於索引 ${minIdx} (${a[minIdx]})。`, vi: `Vòng ${i + 1}: xét A[${j}]=${a[j]}, nhỏ nhất hiện tại ở chỉ số ${minIdx} (${a[minIdx]}).` }
      });
    }
    if (minIdx !== i) {
      [a[i], a[minIdx]] = [a[minIdx], a[i]];
      swaps++;
    }
    done.push(i);
    steps.push({
      arr: a.slice(), compare: [], active: [i, minIdx], done: done.slice(), comparisons, swaps, tone: 'active',
      caption: { zh: `第 ${i + 1} 輪結束：將最小值 ${a[i]} 放到索引 ${i} → [${a.join(', ')}]。`, vi: `Hết vòng ${i + 1}: đưa min ${a[i]} về vị trí ${i} → [${a.join(', ')}].` }
    });
  }
  if (n > 0) done.push(n - 1);
  steps.push({
    arr: a.slice(), compare: [], active: [], done: done.slice(), comparisons, swaps, tone: 'done',
    caption: { zh: `選擇排序完成！固定比較 ${comparisons} 次，僅交換 ${swaps} 次。`, vi: `Sắp xếp chọn xong! Tổng ${comparisons} lần so sánh, chỉ ${swaps} lần hoán đổi.` }
  });
  return { sorted: a, comparisons, swaps, steps };
}

/** Insertion Sort (ascending), like inserting playing cards into a sorted hand. */
export function traceInsertionSort(input) {
  const a = input.slice();
  const n = a.length;
  let comparisons = 0, swaps = 0;
  const steps = [{
    arr: a.slice(), compare: [], active: [0], done: [0], comparisons, swaps, tone: 'active',
    caption: { zh: `初始陣列 [${a.join(', ')}]，視 A[0]=${a[0]} 為已排序區。`, vi: `Mảng ban đầu [${a.join(', ')}], xem A[0]=${a[0]} là phần đã sắp xếp.` }
  }];

  for (let i = 1; i < n; i++) {
    const temp = a[i];
    let j = i - 1;
    steps.push({
      arr: a.slice(), compare: [i], active: [i], done: Array.from({ length: i }, (_, k) => k), comparisons, swaps, tone: 'highlight',
      caption: { zh: `第 ${i} 輪：取出關鍵值 Temp = ${temp}，準備插入左側已排序區。`, vi: `Lượt ${i}: rút Temp = ${temp}, chuẩn bị chèn vào đoạn đã sắp bên trái.` }
    });
    while (j >= 0) {
      comparisons++;
      if (temp < a[j]) {
        a[j + 1] = a[j];
        swaps++;
        j--;
        steps.push({
          arr: a.slice(), compare: [j + 1], active: [j + 2], done: Array.from({ length: i }, (_, k) => k), comparisons, swaps, tone: 'highlight',
          caption: { zh: `${temp} < ${a[j + 2]}，將 ${a[j + 2]} 右移一格。`, vi: `${temp} < ${a[j + 2]}, dịch ${a[j + 2]} sang phải một ô.` }
        });
      } else {
        break;
      }
    }
    a[j + 1] = temp;
    steps.push({
      arr: a.slice(), compare: [], active: [j + 1], done: Array.from({ length: i + 1 }, (_, k) => k), comparisons, swaps, tone: 'active',
      caption: { zh: `將 ${temp} 插入索引 ${j + 1} → 前 ${i + 1} 個元素已排好：[${a.slice(0, i + 1).join(', ')}]。`, vi: `Chèn ${temp} vào vị trí ${j + 1} → ${i + 1} phần tử đầu đã sắp: [${a.slice(0, i + 1).join(', ')}].` }
    });
  }
  steps.push({
    arr: a.slice(), compare: [], active: [], done: Array.from({ length: n }, (_, k) => k), comparisons, swaps, tone: 'done',
    caption: { zh: `插入排序完成！共比較 ${comparisons} 次、右移 ${swaps} 次。`, vi: `Sắp xếp chèn xong! Tổng ${comparisons} lần so sánh, ${swaps} lần dịch phải.` }
  });
  return { sorted: a, comparisons, swaps, steps };
}

/** Quick Sort (first element as pivot, matching textbook section 8-5). */
export function traceQuickSort(input) {
  const a = input.slice();
  const n = a.length;
  const doneSet = new Set();
  let comparisons = 0, swaps = 0;
  const steps = [{
    arr: a.slice(), compare: [], active: [], done: [], comparisons, swaps, tone: 'active',
    caption: { zh: `初始陣列 [${a.join(', ')}]，取區間第一個元素作基準值（Pivot）進行快速排序。`, vi: `Mảng ban đầu [${a.join(', ')}], chọn phần tử đầu đoạn làm Pivot để phân hoạch Quick Sort.` }
  }];

  function qsort(lo, hi) {
    if (lo > hi) return;
    if (lo === hi) {
      doneSet.add(lo);
      return;
    }
    const pivot = a[lo];
    let i = lo + 1;
    let j = hi;
    steps.push({
      arr: a.slice(), compare: [], active: [lo], done: [...doneSet], comparisons, swaps, tone: 'highlight',
      caption: { zh: `處理區間 [${lo}..${hi}]：選定 Pivot = ${pivot}（索引 ${lo}）。`, vi: `Xét đoạn [${lo}..${hi}]: chọn Pivot = ${pivot} (vị trí ${lo}).` }
    });
    while (i <= j) {
      while (i <= hi && a[i] <= pivot) { comparisons++; i++; }
      while (j > lo && a[j] >= pivot) { comparisons++; j--; }
      if (i < j) {
        [a[i], a[j]] = [a[j], a[i]];
        swaps++;
        steps.push({
          arr: a.slice(), compare: [i, j], active: [lo], done: [...doneSet], comparisons, swaps, tone: 'highlight',
          caption: { zh: `交換 A[${i}]=${a[i]} 與 A[${j}]=${a[j]}，使小於 Pivot 在左、大於在右。`, vi: `Hoán đổi A[${i}]=${a[i]} và A[${j}]=${a[j]} để nhỏ hơn Pivot sang trái, lớn hơn sang phải.` }
        });
      }
    }
    if (j !== lo) {
      [a[lo], a[j]] = [a[j], a[lo]];
      swaps++;
    }
    doneSet.add(j);
    steps.push({
      arr: a.slice(), compare: [], active: [j], done: [...doneSet], comparisons, swaps, tone: 'active',
      caption: { zh: `分區完成！Pivot ${pivot} 就定位於索引 ${j} → [${a.join(', ')}]。`, vi: `Phân hoạch xong! Pivot ${pivot} vào đúng vị trí ${j} → [${a.join(', ')}].` }
    });
    qsort(lo, j - 1);
    qsort(j + 1, hi);
  }

  qsort(0, n - 1);
  steps.push({
    arr: a.slice(), compare: [], active: [], done: Array.from({ length: n }, (_, k) => k), comparisons, swaps, tone: 'done',
    caption: { zh: `快速排序完成！結果 [${a.join(', ')}]。`, vi: `Sắp xếp nhanh xong! Kết quả [${a.join(', ')}].` }
  });
  return { sorted: a, comparisons, swaps, steps };
}

/** Stability overview demo: [3, 5, 19, 1, 3*, 10] showing Stable vs Unstable relative order. */
export function traceStabilityDemo() {
  return {
    steps: [
      {
        cells: ['3', '5', '19', '1', '3*', '10'], highlight: [0, 4], active: null, tone: 'active',
        caption: { zh: '排序前有兩個相同鍵值：第一個是 3（索引 0），第二個標記為 3*（索引 4）。', vi: 'Trước khi sắp xếp có hai khóa bằng nhau: 3 đứng trước (vị trí 0), 3* đứng sau (vị trí 4).' }
      },
      {
        cells: ['1', '3', '3*', '5', '10', '19'], highlight: [1, 2], active: 1, tone: 'done',
        caption: { zh: '穩定排序（如氣泡、插入、合併）：排序後 3 仍在 3* 之前，相對位置不變！', vi: 'Sắp xếp ỔN ĐỊNH (Nổi bọt, Chèn, Trộn): sau sắp xếp 3 vẫn đứng trước 3*, giữ nguyên thứ tự tương đối.' }
      },
      {
        cells: ['1', '3*', '3', '5', '10', '19'], highlight: [1, 2], active: 1, tone: 'error',
        caption: { zh: '不穩定排序（如選擇、快速、堆積）：3* 跑到 3 之前，相對位置被改變！', vi: 'Sắp xếp KHÔNG ỔN ĐỊNH (Chọn, Nhanh, Heap): 3* bị đảo lên trước 3.' }
      }
    ]
  };
}
