// Visual renderers for Chapter 6 (Tree, Tree Representation, Binary Tree) and Chapter 9-4 (BST Search).
import { el, bi } from '../shared/dom.js';
import { t, applyLang } from '../shared/lang.js';
import { createStepEngine } from './engine.js';
import { traceTreeAnatomy, traceTreeLinkWaste, traceBinaryTraversal, traceBstSearch } from '../structures/binary-tree.js';

const SVG_NS = 'http://www.w3.org/2000/svg';
function svgEl(tag, attrs = {}, text = '') {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
  if (text !== '') node.textContent = text;
  return node;
}

/** Helper: draw a binary tree (root with .left/.right/.id/.val) as responsive SVG. */
function drawBinarySvg(root, activeId, highlightIds = new Set()) {
  if (!root) return el('p', {}, 'Empty tree');
  const nodes = [];
  const edges = [];
  let xSlot = 0;
  function layout(node, depth) {
    if (!node) return;
    layout(node.left, depth + 1);
    const cur = { id: node.id, val: node.val, x: xSlot++, y: depth };
    nodes.push(cur);
    if (node.left) edges.push({ from: node.id, to: node.left.id });
    if (node.right) edges.push({ from: node.id, to: node.right.id });
    layout(node.right, depth + 1);
  }
  layout(root, 0);
  const byId = new Map(nodes.map(n => [n.id, n]));
  const maxX = Math.max(1, xSlot - 1);
  const maxY = Math.max(1, ...nodes.map(n => n.y));
  const width = Math.max(340, (maxX + 1) * 56);
  const height = Math.max(150, (maxY + 1) * 62 + 24);
  const sx = x => 34 + x * ((width - 68) / Math.max(1, maxX));
  const sy = y => 32 + y * 58;

  const svg = svgEl('svg', { class: 'tree-svg', viewBox: `0 0 ${width} ${height}`, role: 'img', 'aria-label': 'Binary Tree' });
  for (const e of edges) {
    const a = byId.get(e.from);
    const b = byId.get(e.to);
    const active = highlightIds.has(e.from) && highlightIds.has(e.to);
    svg.append(svgEl('line', { class: `tree-edge${active ? ' is-active' : ''}`, x1: sx(a.x), y1: sy(a.y), x2: sx(b.x), y2: sy(b.y) }));
  }
  for (const n of nodes) {
    const cls = n.id === activeId
      ? 'tree-node-circle is-active'
      : highlightIds.has(n.id) ? 'tree-node-circle is-done' : 'tree-node-circle';
    svg.append(svgEl('circle', { class: cls, cx: sx(n.x), cy: sy(n.y), r: 19 }));
    svg.append(svgEl('text', { class: 'tree-node-text', x: sx(n.x), y: sy(n.y) }, String(n.val)));
  }
  return svg;
}

/** 1. General Tree Terminology Explorer (Figure 6-1 or Exam Q5 tree). */
export function mountTreeAnatomySim(host) {
  const presets = {
    fig61: { A: ['B', 'C', 'D'], B: ['E', 'F'], C: ['G'], D: ['H', 'I', 'J'], E: ['K'], F: [], G: [], H: [], I: [], J: ['L'], K: [], L: [] },
    q5: { A: ['B', 'C'], B: ['D'], D: ['H'], H: [], C: ['E', 'F', 'G'], E: [], F: [], G: [] }
  };
  const sel = el('select', { class: 'sim-input', 'aria-label': 'preset tree' },
    el('option', { value: 'fig61' }, '圖 6-1（A–L, 高 4）· Hình 6-1'),
    el('option', { value: 'q5' }, '考題第 5 題（4 樹葉）· Cây câu 5')
  );
  const randBtn = el('button', { type: 'button', class: 'btn btn-secondary' }, bi(t('sim.random'), true));
  const box = el('div', { class: 'sim-box' }, el('div', { class: 'sim-controls-row' }, sel, randBtn));
  host.replaceChildren(box);

  const engine = createStepEngine(box, (stage, step) => {
    const adj = step.adj;
    let leafX = 0;
    const coords = new Map();
    function layout(u, depth) {
      const kids = adj[u] || [];
      let x;
      if (!kids.length) x = leafX++;
      else {
        const xs = kids.map(v => layout(v, depth + 1));
        x = (xs[0] + xs[xs.length - 1]) / 2;
      }
      coords.set(u, { x, y: depth });
      return x;
    }
    layout(step.root, 0);
    const maxX = Math.max(1, leafX - 1);
    const maxY = Math.max(1, ...[...coords.values()].map(c => c.y));
    const width = Math.max(360, (maxX + 1) * 58);
    const height = Math.max(170, (maxY + 1) * 62 + 24);
    const sx = x => 34 + x * ((width - 68) / Math.max(1, maxX));
    const sy = y => 32 + y * 58;

    const svg = svgEl('svg', { class: 'tree-svg', viewBox: `0 0 ${width} ${height}`, role: 'img', 'aria-label': 'General Tree' });
    for (const [u, kids] of Object.entries(adj)) {
      const a = coords.get(u);
      for (const v of kids) {
        const b = coords.get(v);
        if (a && b) svg.append(svgEl('line', { class: 'tree-edge', x1: sx(a.x), y1: sy(a.y), x2: sx(b.x), y2: sy(b.y) }));
      }
    }
    for (const [u, c] of coords.entries()) {
      const cls = step.active.includes(u)
        ? 'tree-node-circle is-active'
        : step.highlight.includes(u) ? 'tree-node-circle is-highlight' : 'tree-node-circle';
      svg.append(svgEl('circle', { class: cls, cx: sx(c.x), cy: sy(c.y), r: 18 }));
      svg.append(svgEl('text', { class: 'tree-node-text', x: sx(c.x), y: sy(c.y) }, u));
      svg.append(svgEl('text', { class: 'tree-node-sub', x: sx(c.x), y: sy(c.y) + 28 }, `L${step.levels[u]}`));
    }
    stage.append(svg);
  });

  function run() { engine.setSteps(traceTreeAnatomy(presets[sel.value]).steps); }
  sel.addEventListener('change', run);
  randBtn.addEventListener('click', () => { sel.value = sel.value === 'fig61' ? 'q5' : 'fig61'; run(); });
  run();
  applyLang();
  return engine;
}

/** 2. Tree Representation Link-Waste Visualizer (n nodes, degree k). */
export function mountTreeWasteSim(host) {
  const inN = el('input', { type: 'number', class: 'sim-input sim-input-num', min: 2, max: 20, value: 6, 'aria-label': 'n' });
  const inK = el('input', { type: 'number', class: 'sim-input sim-input-num', min: 2, max: 6, value: 3, 'aria-label': 'k' });
  const runBtn = el('button', { type: 'button', class: 'btn' }, bi(t('sim.run'), true));
  const randBtn = el('button', { type: 'button', class: 'btn btn-secondary' }, bi(t('sim.random'), true));
  const box = el('div', { class: 'sim-box' },
    el('div', { class: 'sim-controls-row' }, el('label', {}, 'n = ', inN), el('label', {}, 'k = ', inK), runBtn, randBtn)
  );
  host.replaceChildren(box);

  const engine = createStepEngine(box, (stage, step) => {
    const row = el('div', { class: 'cell-row' });
    for (let i = 0; i < step.total; i++) {
      let cls = 'cell-box';
      let label = 'Link';
      if (step.phase >= 2 && i < step.used) { cls += ' is-active'; label = 'Used'; }
      else if (step.phase >= 3 && i >= step.used) { cls += ' is-error'; label = 'NULL'; }
      row.append(el('div', { class: cls }, el('span', { class: 'cell-idx' }, `#${i + 1}`), el('span', {}, label)));
    }
    stage.append(
      el('p', { class: 'lesson-pages' }, `Total = ${step.n}×${step.k} = ${step.total}  ·  Used = ${step.used}  ·  Wasted = ${step.wasted}`),
      row
    );
  });

  function run() { engine.setSteps(traceTreeLinkWaste(inN.value, inK.value).steps); }
  runBtn.addEventListener('click', run);
  randBtn.addEventListener('click', () => {
    inN.value = String(4 + Math.floor(Math.random() * 6));
    inK.value = String(2 + Math.floor(Math.random() * 3));
    run();
  });
  run();
  applyLang();
  return engine;
}

/** 3. Binary Tree Builder & Traversal (Preorder / Inorder / Postorder). */
export function mountBinaryTreeSim(host, config = {}) {
  const valsIn = el('input', { type: 'text', class: 'sim-input sim-input-wide', value: (config.defaultValues || [5, 2, 7, 1, 4, 9]).join(', '), 'aria-label': 'values' });
  const orderSel = el('select', { class: 'sim-input', 'aria-label': 'traversal order' },
    el('option', { value: 'preorder' }, '前序 Preorder (根左右)'),
    el('option', { value: 'inorder', selected: true }, '中序 Inorder (左根右)'),
    el('option', { value: 'postorder' }, '後序 Postorder (左右根)')
  );
  const runBtn = el('button', { type: 'button', class: 'btn' }, bi(t('sim.run'), true));
  const randBtn = el('button', { type: 'button', class: 'btn btn-secondary' }, bi(t('sim.random'), true));
  const box = el('div', { class: 'sim-box' },
    el('div', { class: 'sim-controls-row' }, valsIn, orderSel, runBtn, randBtn)
  );
  host.replaceChildren(box);

  const engine = createStepEngine(box, (stage, step) => {
    stage.append(
      drawBinarySvg(step.root, step.activeId, new Set()),
      el('p', { class: 'lesson-pages' },
        `n=${step.stats.n}, n₀=${step.stats.n0}, n₂=${step.stats.n2} (n₀=n₂+1)  ·  `,
        `Visited: [${step.visited.join(', ')}]`)
    );
  });

  function run() {
    const vals = valsIn.value.split(/[,\s]+/).map(Number).filter(Number.isFinite).slice(0, 9);
    engine.setSteps(traceBinaryTraversal(vals.length ? vals : [5, 2, 7, 1, 4, 9], orderSel.value).steps);
  }
  runBtn.addEventListener('click', run);
  orderSel.addEventListener('change', run);
  randBtn.addEventListener('click', () => {
    const set = new Set();
    while (set.size < 6) set.add(1 + Math.floor(Math.random() * 30));
    valsIn.value = [...set].join(', ');
    run();
  });
  run();
  applyLang();
  return engine;
}

/** 4. Binary Search Tree Search Simulator (matches Chapter 9-4 example A = [5, 7, 9, 2, 1, 4]). */
export function mountBstSearchSim(host, config = {}) {
  const valsIn = el('input', { type: 'text', class: 'sim-input sim-input-wide', value: (config.defaultValues || [5, 7, 9, 2, 1, 4]).join(', '), 'aria-label': 'BST values' });
  const keyIn = el('input', { type: 'number', class: 'sim-input sim-input-num', value: config.defaultKey ?? 9, 'aria-label': 'search key' });
  const runBtn = el('button', { type: 'button', class: 'btn' }, bi(t('sim.run'), true));
  const randBtn = el('button', { type: 'button', class: 'btn btn-secondary' }, bi(t('sim.random'), true));
  const box = el('div', { class: 'sim-box' },
    el('div', { class: 'sim-controls-row' },
      el('label', {}, 'A = ', valsIn), el('label', {}, 'Key = ', keyIn), runBtn, randBtn)
  );
  host.replaceChildren(box);

  const engine = createStepEngine(box, (stage, step) => {
    stage.append(
      drawBinarySvg(step.root, step.activeId, new Set(step.path)),
      el('p', { class: 'lesson-pages' }, `Comparisons: ${step.comparisons}`)
    );
  });

  function run() {
    const vals = valsIn.value.split(/[,\s]+/).map(Number).filter(Number.isFinite).slice(0, 9);
    const key = Number.isFinite(Number(keyIn.value)) ? Number(keyIn.value) : 9;
    engine.setSteps(traceBstSearch(vals.length ? vals : [5, 7, 9, 2, 1, 4], key).steps);
  }
  runBtn.addEventListener('click', run);
  randBtn.addEventListener('click', () => {
    const set = new Set();
    while (set.size < 6) set.add(1 + Math.floor(Math.random() * 40));
    const arr = [...set];
    valsIn.value = arr.join(', ');
    keyIn.value = String(arr[Math.floor(Math.random() * arr.length)]);
    run();
  });
  run();
  applyLang();
  return engine;
}
