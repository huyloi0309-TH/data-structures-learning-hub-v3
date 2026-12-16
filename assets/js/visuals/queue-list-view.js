// Visual renderers for Chapter 4 (Queue: linear + circular) and Chapter 5 (List, Array Shift, Memory Fit, Linked List).
import { el, bi } from '../shared/dom.js';
import { t, applyLang } from '../shared/lang.js';
import { createStepEngine } from './engine.js';
import { traceLinearQueue, traceCircularQueue } from '../structures/queue.js';
import { traceArrayInsert, traceMemoryFit, traceLinkedList } from '../structures/linked-list.js';

/** Interactive Queue Simulator (linear or circular): user can Enqueue, Dequeue, or run Random/Preset sequence. */
export function mountQueueSim(host, config = {}) {
  const circular = config.mode === 'circular';
  const capacity = config.capacity ?? (circular ? 6 : 6);
  const ops = (config.defaultOps || [
    { type: 'enqueue', val: 'A' }, { type: 'enqueue', val: 'B' }, { type: 'enqueue', val: 'C' },
    { type: 'dequeue' }, { type: 'enqueue', val: 'D' }, { type: 'dequeue' }
  ]).slice();

  const valIn = el('input', { type: 'text', class: 'sim-input sim-input-num', value: 'E', maxlength: 4, 'aria-label': 'value' });
  const enqBtn = el('button', { type: 'button', class: 'btn' }, '+ Enqueue');
  const deqBtn = el('button', { type: 'button', class: 'btn btn-secondary' }, '− Dequeue');
  const randBtn = el('button', { type: 'button', class: 'btn btn-secondary' }, bi(t('sim.random'), true));
  const clearBtn = el('button', { type: 'button', class: 'btn btn-secondary' }, bi(t('sim.reset'), true));

  const box = el('div', { class: 'sim-box' },
    el('div', { class: 'sim-controls-row' }, valIn, enqBtn, deqBtn, randBtn, clearBtn)
  );
  host.replaceChildren(box);

  const engine = createStepEngine(box, (stage, step) => {
    const row = el('div', { class: 'cell-row' });
    step.data.forEach((v, i) => {
      const ptrs = [];
      if (step.front === i) ptrs.push('F');
      if (step.rear === i) ptrs.push('R');
      let cls = 'cell-box';
      if (v !== null) cls += ' is-filled';
      if (step.highlightIdx === i) cls += step.tone === 'error' ? ' is-error' : step.tone === 'highlight' ? ' is-highlight' : ' is-active';
      row.append(el('div', { class: cls },
        el('span', { class: 'cell-idx' }, `[${i}]`),
        el('span', {}, v === null ? '—' : String(v)),
        el('span', { class: 'cell-ptr' }, ptrs.join('/') || '\u00A0')
      ));
    });
    stage.append(
      row,
      el('p', { class: 'lesson-pages' },
        `Front = ${step.front}  ·  Rear = ${step.rear}  ·  `,
        step.front === step.rear ? 'IsEmpty = true' : 'IsEmpty = false')
    );
  });

  function rebuild() {
    const trace = circular ? traceCircularQueue(ops, capacity) : traceLinearQueue(ops, capacity);
    engine.setSteps(trace.steps);
  }
  enqBtn.addEventListener('click', () => {
    const v = valIn.value.trim() || 'X';
    ops.push({ type: 'enqueue', val: v });
    valIn.value = String.fromCharCode(65 + (ops.length % 26));
    rebuild();
  });
  deqBtn.addEventListener('click', () => { ops.push({ type: 'dequeue' }); rebuild(); });
  clearBtn.addEventListener('click', () => { ops.length = 0; rebuild(); });
  randBtn.addEventListener('click', () => {
    ops.length = 0;
    const pool = ['10', '20', '30', '40', '50', '60'];
    for (let i = 0; i < 6; i++) {
      if (i > 1 && Math.random() < 0.35) ops.push({ type: 'dequeue' });
      else ops.push({ type: 'enqueue', val: pool[i] });
    }
    rebuild();
  });
  rebuild();
  applyLang();
  return engine;
}

/** Ordered Array Insertion Simulator (shifting right cost vs linked list). */
export function mountArrayShiftSim(host, config = {}) {
  const arrIn = el('input', { type: 'text', class: 'sim-input sim-input-wide', value: (config.defaultArr || [1, 4, 10, 15, 30]).join(', '), 'aria-label': 'array' });
  const valIn = el('input', { type: 'number', class: 'sim-input sim-input-num', value: config.defaultVal ?? 12, 'aria-label': 'insert value' });
  const runBtn = el('button', { type: 'button', class: 'btn' }, bi(t('sim.run'), true));
  const randBtn = el('button', { type: 'button', class: 'btn btn-secondary' }, bi(t('sim.random'), true));

  const box = el('div', { class: 'sim-box' },
    el('div', { class: 'sim-controls-row' },
      el('label', {}, 'A = ', arrIn), el('label', {}, '+ ', valIn), runBtn, randBtn)
  );
  host.replaceChildren(box);

  const engine = createStepEngine(box, (stage, step) => {
    const row = el('div', { class: 'cell-row' });
    step.cells.forEach((v, i) => {
      let cls = 'cell-box';
      if (v !== null) cls += ' is-filled';
      if (step.active === i) cls += ' is-active';
      else if (step.highlight?.includes(i)) cls += ' is-highlight';
      row.append(el('div', { class: cls },
        el('span', { class: 'cell-idx' }, `A[${i}]`),
        el('span', {}, v === null ? '□' : String(v))
      ));
    });
    stage.append(row);
  });

  function run() {
    const nums = arrIn.value.split(/[,\s]+/).map(Number).filter(Number.isFinite).slice(0, 8);
    const arr = nums.length ? nums : [1, 4, 10, 15, 30];
    const val = Number.isFinite(Number(valIn.value)) ? Number(valIn.value) : 12;
    engine.setSteps(traceArrayInsert(arr, val).steps);
  }
  runBtn.addEventListener('click', run);
  randBtn.addEventListener('click', () => {
    const arr = Array.from({ length: 5 }, () => 1 + Math.floor(Math.random() * 50)).sort((a, b) => a - b);
    arrIn.value = arr.join(', ');
    valIn.value = String(1 + Math.floor(Math.random() * 50));
    run();
  });
  run();
  applyLang();
  return engine;
}

/** Dynamic Memory Allocation Fit Simulator (First Fit / Best Fit / Worst Fit). */
export function mountMemoryFitSim(host, config = {}) {
  const blocksIn = el('input', { type: 'text', class: 'sim-input sim-input-wide', value: (config.defaultBlocks || [120, 50, 200, 80, 150]).join(', '), 'aria-label': 'blocks' });
  const reqIn = el('input', { type: 'number', class: 'sim-input sim-input-num', min: 1, max: 999, value: config.defaultReq ?? 70, 'aria-label': 'request KB' });
  const stratSel = el('select', { class: 'sim-input', 'aria-label': 'strategy' },
    el('option', { value: 'best-fit' }, 'Best Fit · 最適法'),
    el('option', { value: 'first-fit' }, 'First Fit · 先適法'),
    el('option', { value: 'worst-fit' }, 'Worst Fit · 最不適法')
  );
  const runBtn = el('button', { type: 'button', class: 'btn' }, bi(t('sim.run'), true));
  const randBtn = el('button', { type: 'button', class: 'btn btn-secondary' }, bi(t('sim.random'), true));

  const box = el('div', { class: 'sim-box' },
    el('div', { class: 'sim-controls-row' },
      el('label', {}, 'KB: ', blocksIn), el('label', {}, 'Req: ', reqIn), stratSel, runBtn, randBtn)
  );
  host.replaceChildren(box);

  const engine = createStepEngine(box, (stage, step) => {
    const row = el('div', { class: 'cell-row' });
    step.blocks.forEach((b, i) => {
      let cls = 'cell-box is-filled';
      if (step.active === i) cls += ' is-active';
      else if (step.highlight === i) cls += ' is-highlight';
      row.append(el('div', { class: cls },
        el('span', { class: 'cell-idx' }, b.id),
        el('span', {}, `${b.size} KB`),
        el('span', { class: 'cell-ptr' }, b.used ? `-${b.used} = ${b.size - b.used} KB` : 'Free')
      ));
    });
    stage.append(row);
  });

  function run() {
    const blocks = blocksIn.value.split(/[,\s]+/).map(Number).filter(n => Number.isFinite(n) && n > 0).slice(0, 7);
    const req = Math.max(1, Number(reqIn.value) || 70);
    engine.setSteps(traceMemoryFit(blocks.length ? blocks : [120, 50, 200, 80, 150], req, stratSel.value).steps);
  }
  runBtn.addEventListener('click', run);
  stratSel.addEventListener('change', run);
  randBtn.addEventListener('click', () => {
    blocksIn.value = Array.from({ length: 5 }, () => 30 + Math.floor(Math.random() * 200)).join(', ');
    reqIn.value = String(20 + Math.floor(Math.random() * 120));
    run();
  });
  run();
  applyLang();
  return engine;
}

/** Singly Linked List Interactive Simulator. */
export function mountLinkedListSim(host, config = {}) {
  const initial = (config.defaultNodes || ['春', '夏', '秋', '冬']).slice();
  const ops = (config.defaultOps || [{ type: 'insertHead', val: 'NEW' }, { type: 'search', val: '秋' }, { type: 'deleteHead' }]).slice();

  const valIn = el('input', { type: 'text', class: 'sim-input sim-input-num', value: '99', maxlength: 5, 'aria-label': 'node value' });
  const addHeadBtn = el('button', { type: 'button', class: 'btn' }, '+ Head');
  const addTailBtn = el('button', { type: 'button', class: 'btn btn-secondary' }, '+ Tail');
  const delHeadBtn = el('button', { type: 'button', class: 'btn btn-secondary' }, '− Head');
  const searchBtn = el('button', { type: 'button', class: 'btn btn-secondary' }, '🔍 Search');
  const randBtn = el('button', { type: 'button', class: 'btn btn-secondary' }, bi(t('sim.random'), true));

  const box = el('div', { class: 'sim-box' },
    el('div', { class: 'sim-controls-row' }, valIn, addHeadBtn, addTailBtn, delHeadBtn, searchBtn, randBtn)
  );
  host.replaceChildren(box);

  const engine = createStepEngine(box, (stage, step) => {
    const row = el('div', { class: 'll-row' }, el('strong', {}, 'Head →'));
    if (!step.nodes.length) {
      row.append(el('span', { class: 'badge' }, 'NULL'));
    } else {
      step.nodes.forEach((val, i) => {
        const cls = `ll-node${step.activeIdx === i ? ' is-active' : step.highlightIdx === i ? ' is-highlight' : ''}`;
        row.append(
          el('div', { class: cls },
            el('span', { class: 'll-data' }, String(val)),
            el('span', { class: 'll-next' }, i === step.nodes.length - 1 ? 'NULL' : 'Link')
          ),
          i < step.nodes.length - 1 ? el('span', { class: 'll-arrow' }, '→') : null
        );
      });
    }
    stage.append(row);
  });

  function rebuild() {
    engine.setSteps(traceLinkedList(initial, ops).steps);
  }
  addHeadBtn.addEventListener('click', () => { ops.push({ type: 'insertHead', val: valIn.value.trim() || 'X' }); rebuild(); });
  addTailBtn.addEventListener('click', () => { ops.push({ type: 'insertTail', val: valIn.value.trim() || 'X' }); rebuild(); });
  delHeadBtn.addEventListener('click', () => { ops.push({ type: 'deleteHead' }); rebuild(); });
  searchBtn.addEventListener('click', () => { ops.push({ type: 'search', val: valIn.value.trim() || String(initial[0]) }); rebuild(); });
  randBtn.addEventListener('click', () => {
    ops.length = 0;
    const v1 = String(10 + Math.floor(Math.random() * 89));
    const v2 = String(10 + Math.floor(Math.random() * 89));
    ops.push({ type: 'insertHead', val: v1 }, { type: 'insertTail', val: v2 }, { type: 'search', val: v2 }, { type: 'deleteHead' });
    rebuild();
  });
  rebuild();
  applyLang();
  return engine;
}
