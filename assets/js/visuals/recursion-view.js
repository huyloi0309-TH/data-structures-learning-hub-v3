// Visual renderers for Chapter 3 (Recursion): Call Stack (fact / sum), Fibonacci SVG Tree, GCD Steps, and Tower of Hanoi.
import { el, bi } from '../shared/dom.js';
import { t, applyLang } from '../shared/lang.js';
import { createStepEngine } from './engine.js';
import { traceFactorial, traceSum, traceFibonacci, traceGcd } from '../structures/recursion.js';
import { traceHanoi } from '../structures/hanoi.js';

const SVG_NS = 'http://www.w3.org/2000/svg';
function svgEl(tag, attrs = {}, text = '') {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
  if (text !== '') node.textContent = text;
  return node;
}

/** Render Call Stack (fact or sum) with user input n + Random button. */
export function mountCallStackSim(host, config = {}) {
  const mode = config.mode || 'factorial';
  const min = config.limits?.min ?? 1;
  const max = config.limits?.max ?? (mode === 'sum' ? 7 : 8);
  const input = el('input', { type: 'number', class: 'sim-input sim-input-num', min, max, value: config.defaultInput?.n ?? 4, 'aria-label': 'n' });
  const runBtn = el('button', { type: 'button', class: 'btn' }, bi(t('sim.run'), true));
  const randBtn = el('button', { type: 'button', class: 'btn btn-secondary' }, bi(t('sim.random'), true));

  const controls = el('div', { class: 'sim-controls-row' },
    el('label', {}, 'n = ', input), runBtn, randBtn
  );
  const box = el('div', { class: 'sim-box' }, controls);
  host.replaceChildren(box);

  const engine = createStepEngine(box, (stage, step) => {
    const stackCol = el('div', { class: 'stack-col' });
    if (!step.stack.length) {
      stackCol.append(el('p', { class: 'lesson-pages' },
        bi({ zh: '堆疊已空（結果已回傳）', vi: 'Ngăn xếp đã trống (đã trả xong kết quả)' }, true)));
    } else {
      step.stack.forEach((f, idx) => {
        const isTop = idx === step.stack.length - 1;
        const cls = `stack-frame${isTop ? ' is-top' : ''}${f.state === 'returning' ? ' is-returning' : ''}`;
        stackCol.append(el('div', { class: cls },
          el('span', {}, isTop ? `TOP → ${f.label}` : f.label),
          el('span', {}, f.ret != null ? `return ${f.ret}` : f.expr)
        ));
      });
    }

    const infoCard = el('div', { class: 'card' },
      el('p', {}, el('strong', {}, bi({ zh: '呼叫次數', vi: 'Số lần gọi hàm' }, true), ': '), String(step.calls)),
      step.muls != null ? el('p', {}, el('strong', {}, bi({ zh: '乘法次數', vi: 'Số phép nhân' }, true), ': '), String(step.muls)) : null,
      step.result != null ? el('p', {}, el('strong', {}, bi({ zh: '目前回傳值', vi: 'Giá trị trả về' }, true), ': '), String(step.result)) : null,
      step.iter ? el('p', {},
        el('strong', {}, bi({ zh: '對照：迴圈僅用 O(1) 變數', vi: 'Đối chiếu: Vòng lặp chỉ dùng O(1)' }, true)),
        ` → i = ${step.iter.i}, total = ${step.iter.total}`) : null
    );

    stage.append(el('div', { class: 'stack-layout' }, stackCol, infoCard));
  });

  function run() {
    const n = Math.max(min, Math.min(max, Number(input.value) || min));
    input.value = String(n);
    const trace = mode === 'sum' ? traceSum(n) : traceFactorial(n);
    engine.setSteps(trace.steps);
  }
  runBtn.addEventListener('click', run);
  randBtn.addEventListener('click', () => {
    input.value = String(min + Math.floor(Math.random() * (max - min + 1)));
    run();
  });
  run();
  applyLang();
  return engine;
}

/** Render Fibonacci binary call tree in SVG with duplicate highlights. */
export function mountFibTreeSim(host, config = {}) {
  const min = config.limits?.min ?? 0;
  const max = config.limits?.max ?? 6;
  const input = el('input', { type: 'number', class: 'sim-input sim-input-num', min, max, value: config.defaultInput?.n ?? 5, 'aria-label': 'n' });
  const runBtn = el('button', { type: 'button', class: 'btn' }, bi(t('sim.run'), true));
  const randBtn = el('button', { type: 'button', class: 'btn btn-secondary' }, bi(t('sim.random'), true));
  const box = el('div', { class: 'sim-box' },
    el('div', { class: 'sim-controls-row' }, el('label', {}, 'n = ', input), runBtn, randBtn)
  );
  host.replaceChildren(box);

  const engine = createStepEngine(box, (stage, step) => {
    // Assign x coordinates by in-order leaf slot, y by depth
    const byId = new Map(step.nodes.map(n => [n.id, n]));
    let leafX = 0;
    const coords = new Map();
    function layout(id) {
      const n = byId.get(id);
      if (!n) return 0;
      const kids = n.children.filter(c => byId.has(c));
      let x;
      if (!kids.length) {
        x = leafX++;
      } else {
        const xs = kids.map(layout);
        x = (xs[0] + xs[xs.length - 1]) / 2;
      }
      coords.set(id, { x, y: n.depth });
      return x;
    }
    if (step.nodes.length) layout(0);
    const maxX = Math.max(1, leafX - 1);
    const maxY = Math.max(1, ...step.nodes.map(n => n.depth));
    const width = Math.max(360, (maxX + 1) * 58);
    const height = Math.max(160, (maxY + 1) * 64 + 30);
    const sx = x => 36 + x * ((width - 72) / Math.max(1, maxX));
    const sy = y => 34 + y * 58;

    const svg = svgEl('svg', { class: 'tree-svg', viewBox: `0 0 ${width} ${height}`, role: 'img', 'aria-label': 'Fibonacci Call Tree' });
    for (const e of step.edges) {
      const a = coords.get(e.from);
      const b = coords.get(e.to);
      if (!a || !b) continue;
      svg.append(svgEl('line', {
        class: `tree-edge${e.to === step.activeId ? ' is-active' : ''}`,
        x1: sx(a.x), y1: sy(a.y), x2: sx(b.x), y2: sy(b.y)
      }));
    }
    for (const n of step.nodes) {
      const c = coords.get(n.id);
      if (!c) continue;
      const cls = n.id === step.activeId
        ? 'tree-node-circle is-active'
        : n.dup ? 'tree-node-circle is-highlight'
          : n.state === 'done' ? 'tree-node-circle is-done' : 'tree-node-circle';
      svg.append(svgEl('circle', { class: cls, cx: sx(c.x), cy: sy(c.y), r: 19 }));
      svg.append(svgEl('text', { class: 'tree-node-text', x: sx(c.x), y: sy(c.y) }, `F(${n.k})`));
      if (n.val !== null) {
        svg.append(svgEl('text', { class: 'tree-node-sub', x: sx(c.x), y: sy(c.y) + 29 }, `=${n.val}`));
      }
    }
    const countsText = Object.entries(step.counts)
      .sort((a, b) => Number(b[0]) - Number(a[0]))
      .map(([k, cnt]) => `F(${k})×${cnt}`)
      .join('  ·  ');
    stage.append(svg, el('p', { class: 'lesson-pages' }, countsText));
  });

  function run() {
    const n = Math.max(min, Math.min(max, Number(input.value) || 0));
    input.value = String(n);
    engine.setSteps(traceFibonacci(n).steps);
  }
  runBtn.addEventListener('click', run);
  randBtn.addEventListener('click', () => {
    input.value = String(2 + Math.floor(Math.random() * (max - 1)));
    run();
  });
  run();
  applyLang();
  return engine;
}

/** Render Euclidean GCD steps matching textbook tr.225. */
export function mountGcdSim(host, config = {}) {
  const inA = el('input', { type: 'number', class: 'sim-input sim-input-num', min: 1, max: 9999, value: config.defaultInput?.a ?? 55, 'aria-label': 'a' });
  const inB = el('input', { type: 'number', class: 'sim-input sim-input-num', min: 1, max: 9999, value: config.defaultInput?.b ?? 32, 'aria-label': 'b' });
  const runBtn = el('button', { type: 'button', class: 'btn' }, bi(t('sim.run'), true));
  const randBtn = el('button', { type: 'button', class: 'btn btn-secondary' }, bi(t('sim.random'), true));
  const preset1 = el('button', { type: 'button', class: 'btn btn-secondary' }, '18, 15');
  const preset2 = el('button', { type: 'button', class: 'btn btn-secondary' }, '55, 32');

  const box = el('div', { class: 'sim-box' },
    el('div', { class: 'sim-controls-row' },
      el('label', {}, 'a = ', inA), el('label', {}, 'b = ', inB),
      runBtn, randBtn, preset1, preset2)
  );
  host.replaceChildren(box);

  const engine = createStepEngine(box, (stage, step) => {
    const list = el('div', { class: 'gcd-list' });
    step.rows.forEach((r, idx) => {
      const cls = `gcd-row${idx === step.activeIdx ? ' is-active' : ''}${r.done ? ' is-done' : ''}`;
      list.append(el('div', { class: cls },
        el('span', {}, `#${r.callNo}  GCD(${r.a}, ${r.b})`),
        el('span', {}, `${r.a} = ${r.b} × ${r.q} + ${r.c}`),
        el('span', {}, r.done ? `c = 0 → return ${r.b}` : `→ GCD(${r.b}, ${r.c})`)
      ));
    });
    stage.append(list);
  });

  function run() {
    const a = Math.max(1, Math.min(9999, Number(inA.value) || 18));
    const b = Math.max(1, Math.min(9999, Number(inB.value) || 15));
    inA.value = String(a);
    inB.value = String(b);
    engine.setSteps(traceGcd(a, b).steps);
  }
  runBtn.addEventListener('click', run);
  preset1.addEventListener('click', () => { inA.value = '18'; inB.value = '15'; run(); });
  preset2.addEventListener('click', () => { inA.value = '55'; inB.value = '32'; run(); });
  randBtn.addEventListener('click', () => {
    inA.value = String(20 + Math.floor(Math.random() * 180));
    inB.value = String(5 + Math.floor(Math.random() * 80));
    run();
  });
  run();
  applyLang();
  return engine;
}

/** Render Tower of Hanoi 3 pegs with disk move order. */
export function mountHanoiSim(host, config = {}) {
  const input = el('input', { type: 'number', class: 'sim-input sim-input-num', min: 1, max: 5, value: config.defaultInput?.n ?? 3, 'aria-label': 'n' });
  const runBtn = el('button', { type: 'button', class: 'btn' }, bi(t('sim.run'), true));
  const randBtn = el('button', { type: 'button', class: 'btn btn-secondary' }, bi(t('sim.random'), true));
  const box = el('div', { class: 'sim-box' },
    el('div', { class: 'sim-controls-row' },
      el('label', {}, bi({ zh: '圓盤數 n (1–5)', vi: 'Số đĩa n (1–5)' }, true), ' ', input),
      runBtn, randBtn)
  );
  host.replaceChildren(box);

  const engine = createStepEngine(box, (stage, step) => {
    const pegsRow = el('div', { class: 'hanoi-stage' });
    for (const pegName of ['A', 'B', 'C']) {
      const rod = el('div', { class: 'hanoi-rod' });
      for (const size of step.pegs[pegName]) {
        const isMoving = size === step.movingDisk && pegName === step.to;
        rod.append(el('div', { class: `hanoi-disk${isMoving ? ' is-moving' : ''}`, 'data-size': size }, String(size)));
      }
      pegsRow.append(el('div', { class: 'hanoi-peg' }, rod, el('strong', {}, pegName)));
    }
    const seq = step.order.length ? step.order.join(', ') : '—';
    stage.append(
      pegsRow,
      el('p', { class: 'lesson-pages' },
        el('strong', {}, bi({ zh: '已搬移盤號順序', vi: 'Thứ tự đĩa đã chuyển' }, true), ': '), seq)
    );
  });

  function run() {
    const n = Math.max(1, Math.min(5, Number(input.value) || 3));
    input.value = String(n);
    engine.setSteps(traceHanoi(n).steps);
  }
  runBtn.addEventListener('click', run);
  randBtn.addEventListener('click', () => {
    input.value = String(2 + Math.floor(Math.random() * 3));
    run();
  });
  run();
  applyLang();
  return engine;
}
