// Shared Step-by-Step Visual Engine (used by every lesson simulator and Playground).
// Supports Reset, Back, Auto/Pause, Next, speed selection, ←/→/Space keys, and bilingual captions.
import { el, bi } from '../shared/dom.js';
import { t, applyLang } from '../shared/lang.js';

/**
 * Create a reusable step player mounted inside `host`.
 * renderStep(stageEl, step, index, total): draws one step snapshot into stageEl.
 */
export function createStepEngine(host, renderStep) {
  let steps = [];
  let index = 0;
  let timer = null;
  let speedMs = 900;

  const stage = el('div', { class: 'sim-stage', tabindex: '0', 'aria-label': '視覺化模擬區 / Khu vực mô phỏng' });
  const caption = el('div', { class: 'sim-caption', 'aria-live': 'polite' });
  const counter = el('span', { class: 'sim-step-badge' }, '0 / 0');

  const btnReset = el('button', { type: 'button', class: 'btn btn-secondary' }, '⏮ ', bi(t('sim.reset'), true));
  const btnBack = el('button', { type: 'button', class: 'btn btn-secondary' }, '◀ ', bi(t('sim.back'), true));
  const btnPlay = el('button', { type: 'button', class: 'btn' }, '▶ ', bi(t('sim.play'), true));
  const btnNext = el('button', { type: 'button', class: 'btn btn-secondary' }, bi(t('sim.next'), true), ' ▶');

  const speedSel = el('select', { class: 'sim-input', 'aria-label': '速度 / Tốc độ' },
    el('option', { value: '1400' }, '0.7x'),
    el('option', { value: '900', selected: true }, '1x'),
    el('option', { value: '500' }, '1.8x')
  );
  speedSel.addEventListener('change', () => {
    speedMs = Number(speedSel.value);
    if (timer) { stop(); play(); }
  });

  function stop() {
    if (timer) { clearInterval(timer); timer = null; }
    btnPlay.replaceChildren('▶ ', bi(t('sim.play'), true));
    btnPlay.setAttribute('aria-pressed', 'false');
    applyLang();
  }

  function play() {
    if (!steps.length) return;
    if (index >= steps.length - 1) index = 0;
    btnPlay.replaceChildren('⏸ ', bi(t('sim.pause'), true));
    btnPlay.setAttribute('aria-pressed', 'true');
    applyLang();
    render();
    timer = setInterval(() => {
      if (index < steps.length - 1) {
        index++;
        render();
      } else {
        stop();
      }
    }, speedMs);
  }

  function render() {
    if (!steps.length) {
      stage.replaceChildren();
      caption.replaceChildren();
      counter.textContent = '0 / 0';
      btnBack.disabled = true;
      btnNext.disabled = true;
      return;
    }
    const step = steps[index];
    counter.textContent = `${index + 1} / ${steps.length}`;
    btnBack.disabled = index === 0;
    btnNext.disabled = index === steps.length - 1;
    stage.replaceChildren();
    renderStep(stage, step, index, steps.length);
    caption.className = `sim-caption${step.tone ? ` is-${step.tone}` : ''}`;
    caption.replaceChildren(bi(step.caption));
    applyLang();
  }

  btnReset.addEventListener('click', () => { stop(); index = 0; render(); });
  btnBack.addEventListener('click', () => { stop(); if (index > 0) { index--; render(); } });
  btnNext.addEventListener('click', () => { stop(); if (index < steps.length - 1) { index++; render(); } });
  btnPlay.addEventListener('click', () => { if (timer) stop(); else play(); });

  stage.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') { e.preventDefault(); stop(); if (index < steps.length - 1) { index++; render(); } }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); stop(); if (index > 0) { index--; render(); } }
    else if (e.key === ' ') { e.preventDefault(); if (timer) stop(); else play(); }
  });

  const engineBar = el('div', { class: 'sim-engine-bar' },
    el('div', { class: 'quiz-actions' }, btnReset, btnBack, btnPlay, btnNext),
    el('div', { class: 'quiz-actions' },
      el('span', { class: 'lesson-pages' }, bi(t('sim.speed'), true)),
      speedSel,
      counter)
  );

  host.append(stage, caption, engineBar, el('p', { class: 'quiz-shortcuts' }, bi(t('sim.shortcuts'), true)));

  return {
    setSteps(newSteps) {
      stop();
      steps = Array.isArray(newSteps) ? newSteps : [];
      index = 0;
      render();
    },
    destroy: stop
  };
}
