// Pure List & Dynamic Memory logic (no DOM):
// 1) Ordered array insertion (shifting right) vs Linked List pointer insertion
// 2) Dynamic memory allocation strategies (First Fit, Best Fit, Worst Fit)
// 3) Singly Linked List operations (insert head/tail/at, delete, search)

/** Trace inserting `val` into sorted array `arr` (shows right-shifting cost O(n)). */
export function traceArrayInsert(arrInput, val) {
  const arr = arrInput.slice().sort((a, b) => a - b);
  let pos = arr.findIndex(x => x > val);
  if (pos < 0) pos = arr.length;
  const work = [...arr, null];
  const steps = [{
    cells: work.slice(), highlight: [pos], active: null, tone: 'active',
    caption: {
      zh: `欲將 ${val} 插入已排序陣列的索引 ${pos}，必須先把索引 ${pos}..${arr.length - 1} 的元素逐一右移。`,
      vi: `Muốn chèn ${val} vào vị trí ${pos} của mảng có thứ tự, phải dịch toàn bộ phần tử từ chỉ số ${pos}..${arr.length - 1} sang phải.`
    }
  }];
  let shifts = 0;
  for (let i = arr.length - 1; i >= pos; i--) {
    work[i + 1] = work[i];
    work[i] = null;
    shifts++;
    steps.push({
      cells: work.slice(), highlight: [i, i + 1], active: i + 1, tone: 'highlight',
      caption: {
        zh: `右移第 ${shifts} 步：將 A[${i}] (${work[i + 1]}) 搬移到 A[${i + 1}]。`,
        vi: `Dịch phải bước ${shifts}: dời A[${i}] (${work[i + 1]}) sang A[${i + 1}].`
      }
    });
  }
  work[pos] = val;
  steps.push({
    cells: work.slice(), highlight: [], active: pos, tone: 'done',
    caption: {
      zh: `將 ${val} 寫入空出的 A[${pos}]！總共搬移了 ${shifts} 筆資料。`,
      vi: `Ghi ${val} vào ô trống A[${pos}]! Tổng cộng phải dịch chuyển ${shifts} phần tử.`
    }
  });
  return { result: work, shifts, steps };
}

/** Trace Dynamic Memory Allocation (first-fit / best-fit / worst-fit) on free blocks. */
export function traceMemoryFit(blocksInput, request, strategy = 'best-fit') {
  const blocks = blocksInput.map((size, i) => ({ id: `B${i + 1}`, size, used: 0 }));
  const steps = [{
    blocks: blocks.map(b => ({ ...b })), active: null, highlight: null, tone: 'active',
    caption: {
      zh: `需求記憶體：${request} KB，採用策略：${strategy}。掃描可用空間串列。`,
      vi: `Cần cấp phát ${request} KB theo chiến lược ${strategy}. Bắt đầu quét danh sách khối trống.`
    }
  }];

  let chosen = -1;
  for (let i = 0; i < blocks.length; i++) {
    const fits = blocks[i].size >= request;
    let isBetter = false;
    if (fits) {
      if (strategy === 'first-fit' && chosen === -1) isBetter = true;
      else if (strategy === 'best-fit' && (chosen === -1 || blocks[i].size < blocks[chosen].size)) isBetter = true;
      else if (strategy === 'worst-fit' && (chosen === -1 || blocks[i].size > blocks[chosen].size)) isBetter = true;
      if (isBetter) chosen = i;
    }
    steps.push({
      blocks: blocks.map(b => ({ ...b })), active: chosen >= 0 ? chosen : null, highlight: i, tone: fits ? 'highlight' : 'active',
      caption: fits
        ? { zh: `檢查 ${blocks[i].id} (${blocks[i].size} KB) ≥ ${request} KB${isBetter ? ' → 目前最佳候選！' : '（可容納）。'}`, vi: `Xét ${blocks[i].id} (${blocks[i].size} KB) ≥ ${request} KB${isBetter ? ' → ứng viên phù hợp nhất hiện tại!' : ' (đủ chứa).'}` }
        : { zh: `檢查 ${blocks[i].id} (${blocks[i].size} KB) < ${request} KB，空間不足跳過。`, vi: `Xét ${blocks[i].id} (${blocks[i].size} KB) < ${request} KB, không đủ nên bỏ qua.` }
    });
    if (strategy === 'first-fit' && chosen !== -1) break;
  }

  if (chosen === -1) {
    steps.push({
      blocks: blocks.map(b => ({ ...b })), active: null, highlight: null, tone: 'error',
      caption: { zh: `配置失敗：沒有任何可用區塊大於等於 ${request} KB。`, vi: `Cấp phát thất bại: không có khối trống nào đủ ${request} KB.` }
    });
    return { chosen: -1, steps };
  }

  blocks[chosen].used = request;
  steps.push({
    blocks: blocks.map(b => ({ ...b })), active: chosen, highlight: null, tone: 'done',
    caption: {
      zh: `配置成功！選擇 ${blocks[chosen].id} (${blocks[chosen].size} KB)，剩餘閒置 ${blocks[chosen].size - request} KB。`,
      vi: `Cấp phát thành công vào ${blocks[chosen].id} (${blocks[chosen].size} KB), phần dư còn lại ${blocks[chosen].size - request} KB.`
    }
  });
  return { chosen, remaining: blocks[chosen].size - request, steps };
}

/** Trace operations on a Singly Linked List (insertHead, insertTail, deleteHead, search). */
export function traceLinkedList(initial, ops) {
  const list = initial.slice();
  const steps = [{
    nodes: list.slice(), activeIdx: null, highlightIdx: null, tone: 'active',
    caption: {
      zh: `初始單向鏈結串列（Head → ${list.length ? list[0] : 'NULL'}），共 ${list.length} 個節點。`,
      vi: `Danh sách liên kết đơn ban đầu (Head → ${list.length ? list[0] : 'NULL'}), gồm ${list.length} nút.`
    }
  }];

  for (const op of ops) {
    if (op.type === 'insertHead') {
      list.unshift(op.val);
      steps.push({
        nodes: list.slice(), activeIdx: 0, highlightIdx: 1 < list.length ? 1 : null, tone: 'active',
        caption: {
          zh: `前端插入 ${op.val}：新節點指標指向舊 Head，再把 Head 改指到 ${op.val}（僅改指標，O(1)）。`,
          vi: `Chèn đầu ${op.val}: trỏ Link của nút mới vào Head cũ, rồi cập nhật Head sang ${op.val} (chỉ đổi con trỏ, O(1)).`
        }
      });
    } else if (op.type === 'insertTail') {
      list.push(op.val);
      steps.push({
        nodes: list.slice(), activeIdx: list.length - 1, highlightIdx: list.length - 2, tone: 'active',
        caption: {
          zh: `尾端插入 ${op.val}：走訪至尾節點後，將尾節點 Link 指向 ${op.val}，新尾指向 NULL。`,
          vi: `Chèn cuối ${op.val}: duyệt đến nút cuối, nối Link sang ${op.val} và trỏ cuối về NULL.`
        }
      });
    } else if (op.type === 'deleteHead') {
      if (!list.length) {
        steps.push({
          nodes: [], activeIdx: null, highlightIdx: null, tone: 'error',
          caption: { zh: '刪除失敗：鏈結串列已為空（Head == NULL）。', vi: 'Xóa thất bại: danh sách liên kết đang rỗng (Head == NULL).' }
        });
      } else {
        const removed = list.shift();
        steps.push({
          nodes: list.slice(), activeIdx: list.length ? 0 : null, highlightIdx: null, tone: 'highlight',
          caption: {
            zh: `刪除頭節點 ${removed}：只要讓 Head 直接指向下一個節點（O(1)），不須搬移其他節點。`,
            vi: `Xóa nút đầu ${removed}: chỉ cần cho con trỏ Head nhảy sang nút thứ hai (O(1)), không phải dời nút nào.`
          }
        });
      }
    } else if (op.type === 'search') {
      let found = -1;
      for (let i = 0; i < list.length; i++) {
        const hit = String(list[i]) === String(op.val);
        if (hit) found = i;
        steps.push({
          nodes: list.slice(), activeIdx: hit ? i : null, highlightIdx: i, tone: hit ? 'done' : 'highlight',
          caption: hit
            ? { zh: `搜尋 ${op.val}：走訪到第 ${i + 1} 個節點，比對成功！`, vi: `Tìm ${op.val}: duyệt tới nút thứ ${i + 1}, khớp giá trị!` }
            : { zh: `搜尋 ${op.val}：比對第 ${i + 1} 個節點 (${list[i]}) 不符，順指標往下一節點。`, vi: `Tìm ${op.val}: nút thứ ${i + 1} (${list[i]}) chưa khớp, đi theo con trỏ Next.` }
        });
        if (hit) break;
      }
      if (found === -1) {
        steps.push({
          nodes: list.slice(), activeIdx: null, highlightIdx: null, tone: 'error',
          caption: { zh: `已走到 NULL，串列中找不到 ${op.val}。`, vi: `Đã đi tới NULL, không tìm thấy ${op.val} trong danh sách.` }
        });
      }
    }
  }
  return { result: list, steps };
}
