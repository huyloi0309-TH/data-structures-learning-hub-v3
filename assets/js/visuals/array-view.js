// Visual renderers for Chapter 8 (Sorting: stability demo + 4 algorithms) and Chapter 9 (Searching: sequential & binary).
import { el, bi } from '../shared/dom.js';
import { t, applyLang } from '../shared/lang.js';
import { createStepEngine } from './engine.js';
import { traceBubbleSort, traceSelectionSort, traceInsertionSort, traceQuickSort, traceStabilityDemo } from '../structures/sorting.js';
import { traceSequentialSearch, traceBinarySearch } from '../structures/searching.js';

const SORT_FNS = {
  bubble: traceBubbleSort,
  selection: traceSelectionSort,
  insertion: traceInsertionSort,
  quick: traceQuickSort
};

/** Sorting Bar Chart Visualizer (Bubble / Selection / Insertion / Quick). */
export function mountSortSim(host, config = {}) {
  const algo = config.algo || 'bubble';
  const arrIn = el('input', { type: 'text', class: 'sim-input sim-input-wide', value: (config.defaultArr || [3, 7, 1, 6, 8]).join(', '), 'aria-label': 'array' });
  const runBtn = el('button', { type: 'button', class: 'btn' }, bi(t('sim.run'), true));
  const randBtn = el('button', { type: 'button', class: 'btn btn-secondary' }, bi(t('sim.random'), true));
  const box = el('div', { class: 'sim-box' },
    el('div', { class: 'sim-controls-row' }, el('label', {}, 'A = ', arrIn), runBtn, randBtn)
  );
  host.replaceChildren(box);

  const engine = createStepEngine(box, (stage, step) => {
    const maxVal = Math.max(1, ...step.arr.map(Math.abs));
    const row = el('div', { class: 'bar-row' });
    step.arr.forEach((val, idx) => {
      let cls = 'bar-rect';
      if (step.active.includes(idx)) cls += ' is-active';
      else if (step.compare.includes(idx)) cls += ' is-compare';
      else if (step.done.includes(idx)) cls += ' is-done';
      // Bar height via SVG rect avoids inline style attributes on HTML elements
      const pct = Math.max(12, Math.round((Math.abs(val) / maxVal) * 120));
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('viewBox', '0 0 40 130');
      svg.setAttribute('width', '40');
      svg.setAttribute('height', '130');
      svg.setAttribute('aria-hidden', 'true');
      const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      rect.setAttribute('x', '4');
      rect.setAttribute('y', String(130 - pct));
      rect.setAttribute('width', '32');
      rect.setAttribute('height', String(pct));
      rect.setAttribute('rx', '5');
      rect.setAttribute('class', cls);
      svg.append(rect);
      row.append(el('div', { class: 'bar-col' },
        el('span', { class: 'bar-val' }, String(val)),
        svg,
        el('span', { class: 'cell-idx' }, `[${idx}]`)
      ));
    });
    stage.append(
      row,
      el('p', { class: 'lesson-pages' }, `Comparisons: ${step.comparisons}  ·  Swaps/Shifts: ${step.swaps}`)
    );
  });

  function run() {
    const nums = arrIn.value.split(/[,\s]+/).map(Number).filter(Number.isFinite).slice(0, 10);
    const arr = nums.length >= 2 ? nums : [3, 7, 1, 6, 8];
    const fn = SORT_FNS[algo] || traceBubbleSort;
    engine.setSteps(fn(arr).steps);
  }
  runBtn.addEventListener('click', run);
  randBtn.addEventListener('click', () => {
    arrIn.value = Array.from({ length: 6 }, () => 5 + Math.floor(Math.random() * 90)).join(', ');
    run();
  });
  run();
  applyLang();
  return engine;
}

/** Stability Overview Visualizer (3 vs 3*). */
export function mountStabilitySim(host) {
  const box = el('div', { class: 'sim-box' });
  host.replaceChildren(box);
  const engine = createStepEngine(box, (stage, step) => {
    const row = el('div', { class: 'cell-row' });
    step.cells.forEach((v, i) => {
      let cls = 'cell-box is-filled';
      if (step.highlight.includes(i)) cls += step.tone === 'error' ? ' is-error' : step.tone === 'done' ? ' is-active' : ' is-highlight';
      row.append(el('div', { class: cls }, el('span', { class: 'cell-idx' }, `[${i}]`), el('span', {}, v)));
    });
    stage.append(row);
  });
  engine.setSteps(traceStabilityDemo().steps);
  applyLang();
  return engine;
}

/** Searching Visualizer (Sequential or Binary Search, plus overview side-by-side mode). */
export function mountSearchSim(host, config = {}) {
  const mode = config.mode || 'binary';
  const defaultArr = config.defaultArr || (mode === 'sequential' ? [24, 57, 12, 88, 41, 9, 63] : [1, 8, 15, 24, 33, 45, 76, 88, 99]);
  const arrIn = el('input', { type: 'text', class: 'sim-input sim-input-wide', value: defaultArr.join(', '), 'aria-label': 'array' });
  const keyIn = el('input', { type: 'number', class: 'sim-input sim-input-num', value: config.defaultKey ?? 88, 'aria-label': 'search key' });
  const modeSel = config.allowSwitch
    ? el('select', { class: 'sim-input', 'aria-label': 'search algorithm' },
      el('option', { value: 'sequential' }, '循序搜尋 · Tuần tự'),
      el('option', { value: 'binary', selected: true }, '二分搜尋 · Nhị phân'))
    : null;
  const runBtn = el('button', { type: 'button', class: 'btn' }, bi(t('sim.run'), true));
  const randBtn = el('button', { type: 'button', class: 'btn btn-secondary' }, bi(t('sim.random'), true));

  const box = el('div', { class: 'sim-box' },
    el('div', { class: 'sim-controls-row' },
      el('label', {}, 'A = ', arrIn), el('label', {}, 'Key = ', keyIn), modeSel, runBtn, randBtn)
  );
  host.replaceChildren(box);

  const engine = createStepEngine(box, (stage, step) => {
    const row = el('div', { class: 'cell-row' });
    step.arr.forEach((v, i) => {
      const inRange = i >= step.low && i <= step.high;
      let cls = 'cell-box';
      if (inRange) cls += ' is-filled';
      if (step.mid === i && step.tone === 'done') cls += ' is-active';
      else if (step.active === i) cls += ' is-highlight';
      const ptrs = [];
      if (step.low === i) ptrs.push('L');
      if (step.mid === i) ptrs.push('M');
      if (step.high === i) ptrs.push('H');
      row.append(el('div', { class: cls },
        el('span', { class: 'cell-idx' }, `[${i}]`),
        el('span', {}, String(v)),
        el('span', { class: 'cell-ptr' }, ptrs.join('/') || '\u00A0')
      ));
    });
    stage.append(row, el('p', { class: 'lesson-pages' }, `Comparisons: ${step.comparisons}`));
  });

  function run() {
    const nums = arrIn.value.split(/[,\s]+/).map(Number).filter(Number.isFinite).slice(0, 12);
    const arr = nums.length ? nums : defaultArr;
    const key = Number.isFinite(Number(keyIn.value)) ? Number(keyIn.value) : arr[0];
    const activeMode = modeSel ? modeSel.value : mode;
    const trace = activeMode === 'sequential' ? traceSequentialSearch(arr, key) : traceBinarySearch(arr, key);
    engine.setSteps(trace.steps);
  }
  runBtn.addEventListener('click', run);
  if (modeSel) modeSel.addEventListener('change', run);
  randBtn.addEventListener('click', () => {
    const arr = Array.from({ length: 9 }, () => 1 + Math.floor(Math.random() * 95));
    arrIn.value = arr.join(', ');
    keyIn.value = String(arr[Math.floor(Math.random() * arr.length)]);
    run();
  });
  run();
  applyLang();
  return engine;
}
