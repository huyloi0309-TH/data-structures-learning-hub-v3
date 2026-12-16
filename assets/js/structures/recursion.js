// Pure Recursion algorithms (no DOM): generate step-by-step execution snapshots
// for factorial, sum(1..n), Fibonacci call tree, and textbook Euclidean GCD.

/** Factorial call stack trace: n! = n * (n-1)!, base n <= 1 => 1. */
export function traceFactorial(nInput) {
  const n = Math.max(0, Math.min(8, Math.floor(Number(nInput) || 0)));
  const steps = [];
  const stack = [];
  let calls = 0;
  let muls = 0;

  function solve(k) {
    calls++;
    const expr = k <= 1 ? '1' : `${k} × fact(${k - 1})`;
    stack.push({ label: `fact(${k})`, expr, state: 'active' });
    steps.push({
      stack: stack.map(f => ({ ...f })),
      calls, muls, result: null, tone: 'active',
      caption: k <= 1
        ? { zh: `呼叫 fact(${k})：命中終止條件 (n <= 1)，準備直接回傳 1。`, vi: `Gọi fact(${k}): chạm điều kiện dừng (n <= 1), chuẩn bị trả về 1.` }
        : { zh: `呼叫 fact(${k})：壓入堆疊，等待 fact(${k - 1}) 算完再乘以 ${k}。`, vi: `Gọi fact(${k}): đẩy khung vào ngăn xếp, chờ fact(${k - 1}) rồi nhân với ${k}.` }
    });

    if (k <= 1) {
      stack[stack.length - 1].state = 'returning';
      stack[stack.length - 1].ret = 1;
      steps.push({
        stack: stack.map(f => ({ ...f })),
        calls, muls, result: 1, tone: 'done',
        caption: { zh: `fact(${k}) 回傳 1，彈出堆疊。`, vi: `fact(${k}) trả về 1 và rút khung khỏi ngăn xếp.` }
      });
      stack.pop();
      return 1;
    }

    const sub = solve(k - 1);
    muls++;
    const val = k * sub;
    stack[stack.length - 1].state = 'returning';
    stack[stack.length - 1].expr = `${k} × ${sub} = ${val}`;
    stack[stack.length - 1].ret = val;
    steps.push({
      stack: stack.map(f => ({ ...f })),
      calls, muls, result: val, tone: 'done',
      caption: { zh: `回到 fact(${k})：計算 ${k} × ${sub} = ${val} 並向上回傳。`, vi: `Quay về fact(${k}): tính ${k} × ${sub} = ${val} và trả ngược lên tầng trên.` }
    });
    stack.pop();
    return val;
  }

  const finalValue = solve(n);
  steps.push({
    stack: [], calls, muls, result: finalValue, tone: 'active',
    caption: { zh: `完成！${n}! = ${finalValue}（共呼叫 ${calls} 次、乘法 ${muls} 次）。`, vi: `Hoàn tất! ${n}! = ${finalValue} (tổng ${calls} lần gọi hàm, ${muls} phép nhân).` }
  });
  return { result: finalValue, calls, muls, steps };
}

/** Sum(1..n) call stack trace alongside O(1) iterative comparison. */
export function traceSum(nInput) {
  const n = Math.max(1, Math.min(7, Math.floor(Number(nInput) || 1)));
  const steps = [];
  const stack = [];
  let calls = 0;

  function solve(k) {
    calls++;
    stack.push({ label: `sum(${k})`, expr: k === 1 ? '1' : `${k} + sum(${k - 1})`, state: 'active' });
    steps.push({
      stack: stack.map(f => ({ ...f })),
      iter: { i: n - k + 1, total: ((n - k + 1) * (n + k)) / 2 },
      calls, result: null, tone: 'active',
      caption: k === 1
        ? { zh: `呼叫 sum(1)：觸及終止值 n == 1，直接回傳 1。`, vi: `Gọi sum(1): chạm điều kiện dừng n == 1, trả về 1.` }
        : { zh: `呼叫 sum(${k})：壓入堆疊等待 sum(${k - 1})；堆疊已佔用 ${stack.length} 層。`, vi: `Gọi sum(${k}): đẩy vào ngăn xếp chờ sum(${k - 1}); ngăn xếp đang chiếm ${stack.length} tầng.` }
    });

    if (k === 1) {
      stack[stack.length - 1].state = 'returning';
      stack[stack.length - 1].ret = 1;
      steps.push({
        stack: stack.map(f => ({ ...f })),
        iter: { i: n, total: (n * (n + 1)) / 2 },
        calls, result: 1, tone: 'done',
        caption: { zh: `sum(1) 回傳 1，開始由下往上逐層相加。`, vi: `sum(1) trả về 1, bắt đầu cộng dồn ngược lên.` }
      });
      stack.pop();
      return 1;
    }

    const sub = solve(k - 1);
    const val = k + sub;
    stack[stack.length - 1].state = 'returning';
    stack[stack.length - 1].expr = `${k} + ${sub} = ${val}`;
    stack[stack.length - 1].ret = val;
    steps.push({
      stack: stack.map(f => ({ ...f })),
      iter: { i: n, total: (n * (n + 1)) / 2 },
      calls, result: val, tone: 'done',
      caption: { zh: `回到 sum(${k})：${k} + ${sub} = ${val}，彈出堆疊。`, vi: `Quay về sum(${k}): ${k} + ${sub} = ${val}, rút khỏi ngăn xếp.` }
    });
    stack.pop();
    return val;
  }

  const finalValue = solve(n);
  steps.push({
    stack: [], iter: { i: n, total: finalValue }, calls, result: finalValue, tone: 'active',
    caption: { zh: `完成！sum(${n}) = ${finalValue}（遞迴需 O(${n}) 堆疊空間，迴圈僅需 O(1)）。`, vi: `Hoàn tất! sum(${n}) = ${finalValue} (đệ quy tốn O(${n}) ngăn xếp, vòng lặp chỉ tốn O(1)).` }
  });
  return { result: finalValue, calls, steps };
}

/** Fibonacci call tree trace (n = 0..6): records nodes, edges, active node, and duplicate counts. */
export function traceFibonacci(nInput) {
  const n = Math.max(0, Math.min(6, Math.floor(Number(nInput) || 0)));
  const nodes = [];
  const edges = [];
  const steps = [];
  const seenCounts = {};

  function build(k, parentId, depth) {
    const id = nodes.length;
    seenCounts[k] = (seenCounts[k] || 0) + 1;
    const dup = seenCounts[k] > 1;
    const node = { id, k, depth, parentId, val: null, state: 'active', dup, children: [] };
    nodes.push(node);
    if (parentId !== null) {
      edges.push({ from: parentId, to: id });
      nodes[parentId].children.push(id);
    }

    steps.push({
      nodes: nodes.map(x => ({ ...x })),
      edges: edges.slice(),
      activeId: id,
      counts: { ...seenCounts },
      tone: dup ? 'highlight' : 'active',
      caption: dup
        ? { zh: `呼叫 Fib(${k})：注意！這是第 ${seenCounts[k]} 次重複計算 Fib(${k})。`, vi: `Gọi Fib(${k}): chú ý! Đây là lần thứ ${seenCounts[k]} tính lặp lại Fib(${k}).` }
        : { zh: `呼叫 Fib(${k})（目前累計 ${nodes.length} 次呼叫）。`, vi: `Gọi Fib(${k}) (tổng cộng ${nodes.length} lần gọi).` }
    });

    if (k <= 1) {
      node.val = k;
      node.state = 'done';
      steps.push({
        nodes: nodes.map(x => ({ ...x })),
        edges: edges.slice(),
        activeId: id,
        counts: { ...seenCounts },
        tone: 'done',
        caption: { zh: `Fib(${k}) 命中終止條件，回傳 ${k}。`, vi: `Fib(${k}) chạm điều kiện dừng, trả về ${k}.` }
      });
      return k;
    }

    const left = build(k - 1, id, depth + 1);
    const right = build(k - 2, id, depth + 1);
    node.val = left + right;
    node.state = 'done';
    steps.push({
      nodes: nodes.map(x => ({ ...x })),
      edges: edges.slice(),
      activeId: id,
      counts: { ...seenCounts },
      tone: 'done',
      caption: { zh: `Fib(${k}) = ${left} + ${right} = ${node.val}，回傳結果。`, vi: `Fib(${k}) = ${left} + ${right} = ${node.val}, trả kết quả lên trên.` }
    });
    return node.val;
  }

  const finalValue = build(n, null, 0);
  steps.push({
    nodes: nodes.map(x => ({ ...x })),
    edges: edges.slice(),
    activeId: 0,
    counts: { ...seenCounts },
    tone: 'active',
    caption: { zh: `完成！Fib(${n}) = ${finalValue}，總共呼叫函數 ${nodes.length} 次。`, vi: `Hoàn tất! Fib(${n}) = ${finalValue}, tổng cộng gọi hàm ${nodes.length} lần.` }
  });
  return { result: finalValue, calls: nodes.length, steps };
}

/** Textbook Euclidean GCD (section 3-6.3, tr.225): c = a % b; if (c == 0) return b; else return GCD(b, c); */
export function traceGcd(aInput, bInput) {
  const a0 = Math.max(1, Math.min(9999, Math.floor(Number(aInput) || 18)));
  const b0 = Math.max(1, Math.min(9999, Math.floor(Number(bInput) || 15)));
  const rows = [];
  const steps = [];

  function solve(a, b) {
    const callNo = rows.length + 1;
    const q = Math.floor(a / b);
    const c = a % b;
    const row = { callNo, a, b, q, c, done: c === 0 };
    rows.push(row);
    steps.push({
      rows: rows.map(r => ({ ...r })),
      activeIdx: rows.length - 1,
      result: c === 0 ? b : null,
      tone: c === 0 ? 'done' : 'highlight',
      caption: c === 0
        ? { zh: `第 ${callNo} 次呼叫 GCD(${a}, ${b})：${a} % ${b} = 0，餘數為 0 → 立即回傳 ${b} 結束！`, vi: `Lần gọi #${callNo} GCD(${a}, ${b}): ${a} % ${b} = 0 (chia hết) → trả về ngay ${b} và dừng!` }
        : { zh: `第 ${callNo} 次呼叫 GCD(${a}, ${b})：${a} = ${b} × ${q} + ${c}（餘 ${c} ≠ 0），遞迴呼叫 GCD(${b}, ${c})。`, vi: `Lần gọi #${callNo} GCD(${a}, ${b}): ${a} = ${b} × ${q} + ${c} (dư ${c} ≠ 0), gọi tiếp GCD(${b}, ${c}).` }
    });
    if (c === 0) return b;
    return solve(b, c);
  }

  const finalValue = solve(a0, b0);
  steps.push({
    rows: rows.map(r => ({ ...r })),
    activeIdx: rows.length - 1,
    result: finalValue,
    tone: 'active',
    caption: { zh: `完成！GCD(${a0}, ${b0}) = ${finalValue}，依教材程式共呼叫 ${rows.length} 次。`, vi: `Hoàn tất! GCD(${a0}, ${b0}) = ${finalValue}, theo mã chuẩn giáo trình gọi tổng cộng ${rows.length} lần.` }
  });
  return { result: finalValue, calls: rows.length, steps };
}
