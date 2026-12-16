// Pure Tower of Hanoi algorithm (no DOM): generates exact peg states and disk-move order.

/** Trace moving n disks (1..5) from peg A to peg C using peg B as auxiliary. */
export function traceHanoi(nInput) {
  const n = Math.max(1, Math.min(5, Math.floor(Number(nInput) || 3)));
  const pegs = {
    A: Array.from({ length: n }, (_, i) => n - i), // bottom = n, top = 1
    B: [],
    C: []
  };
  const order = [];
  const steps = [{
    pegs: { A: pegs.A.slice(), B: [], C: [] },
    movingDisk: null,
    from: null,
    to: null,
    order: [],
    call: `towers(${n}, A, B, C)`,
    tone: 'active',
    caption: {
      zh: `初始狀態：${n} 個圓盤全部在 A 柱，預計最少需要 2^${n} − 1 = ${(1 << n) - 1} 次搬移。`,
      vi: `Ban đầu: cả ${n} đĩa xếp trên cọc A, cần ít nhất 2^${n} − 1 = ${(1 << n) - 1} lần chuyển.`
    }
  }];

  function move(k, from, aux, to) {
    if (k === 1) {
      const disk = pegs[from].pop();
      pegs[to].push(disk);
      order.push(disk);
      steps.push({
        pegs: { A: pegs.A.slice(), B: pegs.B.slice(), C: pegs.C.slice() },
        movingDisk: disk,
        from,
        to,
        order: order.slice(),
        call: `towers(1, ${from}, ${aux}, ${to})`,
        tone: 'highlight',
        caption: {
          zh: `第 ${order.length} 步：將最小盤 #${disk} 從 ${from} 柱搬到 ${to} 柱。`,
          vi: `Bước ${order.length}: chuyển đĩa #${disk} từ cọc ${from} sang cọc ${to}.`
        }
      });
      return;
    }
    move(k - 1, from, to, aux);
    const disk = pegs[from].pop();
    pegs[to].push(disk);
    order.push(disk);
    steps.push({
      pegs: { A: pegs.A.slice(), B: pegs.B.slice(), C: pegs.C.slice() },
      movingDisk: disk,
      from,
      to,
      order: order.slice(),
      call: `towers(${k}, ${from}, ${aux}, ${to})`,
      tone: 'done',
      caption: {
        zh: `第 ${order.length} 步：搬移第 #${disk} 號盤從 ${from} 柱到 ${to} 柱。`,
        vi: `Bước ${order.length}: chuyển đĩa #${disk} từ cọc ${from} sang cọc ${to}.`
      }
    });
    move(k - 1, aux, from, to);
  }

  move(n, 'A', 'B', 'C');
  steps.push({
    pegs: { A: pegs.A.slice(), B: pegs.B.slice(), C: pegs.C.slice() },
    movingDisk: null,
    from: null,
    to: null,
    order: order.slice(),
    call: 'Done',
    tone: 'active',
    caption: {
      zh: `完成！共搬移 ${order.length} 次（= 2^${n} − 1），盤號順序：${order.join(', ')}。`,
      vi: `Hoàn tất! Tổng ${order.length} lần chuyển (= 2^${n} − 1), thứ tự đĩa: ${order.join(', ')}.`
    }
  });
  return { moves: order.length, order, steps };
}
