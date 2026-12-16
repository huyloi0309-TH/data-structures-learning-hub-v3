// Verifies all 18 Code Lab C topics by compiling with GCC and running test harnesses,
// plus checking exercise reconstruction and every alternative answer variant.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { codeTopics } from '../assets/data/code/index.js';

const GCC_CANDIDATES = [
  'C:\\msys64\\ucrt64\\bin\\gcc.exe',
  'C:\\msys64\\mingw64\\bin\\gcc.exe',
  'gcc'
];

const gccEnv = {
  ...process.env,
  PATH: `C:\\msys64\\ucrt64\\bin;C:\\msys64\\mingw64\\bin;${process.env.PATH || ''}`
};

function findGcc() {
  for (const cand of GCC_CANDIDATES) {
    try {
      execFileSync(cand, ['--version'], { stdio: 'pipe', env: gccEnv });
      return cand;
    } catch {
      // try next candidate
    }
  }
  return null;
}

const HARNESS = {
  'recursive-function': `
int main(void) {
  if (Sum(1) != 1 || Sum(5) != 15 || Sum(10) != 55) return 1;
  printf("OK");
  return 0;
}`,
  'factorial': `
int main(void) {
  if (fact(0) != 1 || fact(1) != 1 || fact(5) != 120) return 1;
  if (fact_iter(0) != 1 || fact_iter(1) != 1 || fact_iter(5) != 120) return 2;
  printf("OK");
  return 0;
}`,
  'fibonacci': `
int main(void) {
  if (Fib(0) != 0 || Fib(1) != 1 || Fib(6) != 8 || Fib(8) != 21) return 1;
  printf("OK");
  return 0;
}`,
  'gcd': `
int main(void) {
  if (GCD(48, 18) != 6 || GCD(18, 48) != 6 || GCD(17, 5) != 1) return 1;
  printf("OK");
  return 0;
}`,
  'tower-of-hanoi': `
int main(void) {
  Towers(3, 'A', 'B', 'C');
  return 0;
}`,
  'queue': `
int main(void) {
  if (!IsEmpty()) return 1;
  if (Delete() != -1) return 2;
  Add(10); Add(20); Add(30);
  if (IsEmpty()) return 3;
  if (Delete() != 10 || Delete() != 20 || Delete() != 30) return 4;
  if (!IsEmpty()) return 5;
  for (int i = 0; i < N; i++) Add(i);
  if (!IsFull()) return 6;
  printf("OK");
  return 0;
}`,
  'array-queue': `
int main(void) {
  Queue q = {{0}, -1, -1};
  if (Dequeue(&q) != -1) return 1;
  Enqueue(&q, 5); Enqueue(&q, 9);
  if (Dequeue(&q) != 5 || Dequeue(&q) != 9 || Dequeue(&q) != -1) return 2;
  printf("OK");
  return 0;
}`,
  'array-vs-list': `
int main(void) {
  int A[10] = {10, 20, 30, 40};
  int n = 4;
  insert_ordered(A, &n, 25);
  insert_ordered(A, &n, 5);
  int exp[6] = {5, 10, 20, 25, 30, 40};
  if (n != 6) return 1;
  for (int i = 0; i < 6; i++) if (A[i] != exp[i]) return 2;
  printf("OK");
  return 0;
}`,
  'dynamic-memory': `
int main(void) {
  Node *h = create_node(10);
  h->next = create_node(20);
  h = delete_first(h);
  if (!h || h->data != 20) return 1;
  h = delete_first(h);
  if (h != NULL) return 2;
  if (delete_first(NULL) != NULL) return 3;
  printf("OK");
  return 0;
}`,
  'linked-list': `
int main(void) {
  Node *h = NULL;
  h = insert_head(h, 30);
  h = insert_head(h, 20);
  h = insert_head(h, 10);
  if (count_nodes(h) != 3 || h->data != 10) return 1;
  printf("OK");
  return 0;
}`,
  'binary-tree': `
int main(void) {
  BNode n4 = {4, NULL, NULL}, n5 = {5, NULL, NULL};
  BNode n2 = {2, &n4, &n5}, n3 = {3, NULL, NULL};
  BNode n1 = {1, &n2, &n3};
  if (count_leaves(&n1) != 3) return 1;
  if (tree_height(&n1) != 3) return 2;
  inorder(&n1);
  return 0;
}`,
  'bubble-sort': `
int main(void) {
  int A[5] = {5, 1, 4, 2, 8};
  BubSort(A, 5);
  int exp[5] = {1, 2, 4, 5, 8};
  for (int i = 0; i < 5; i++) if (A[i] != exp[i]) return 1;
  printf("OK");
  return 0;
}`,
  'selection-sort': `
int main(void) {
  int A[5] = {64, 25, 12, 22, 11};
  SelSort(A, 5);
  int exp[5] = {11, 12, 22, 25, 64};
  for (int i = 0; i < 5; i++) if (A[i] != exp[i]) return 1;
  printf("OK");
  return 0;
}`,
  'insertion-sort': `
int main(void) {
  int A[5] = {12, 11, 13, 5, 6};
  InSort(A, 5);
  int exp[5] = {5, 6, 11, 12, 13};
  for (int i = 0; i < 5; i++) if (A[i] != exp[i]) return 1;
  printf("OK");
  return 0;
}`,
  'quick-sort': `
int main(void) {
  int A[6] = {10, 7, 8, 9, 1, 5};
  QuickSort(A, 0, 5);
  int exp[6] = {1, 5, 7, 8, 9, 10};
  for (int i = 0; i < 6; i++) if (A[i] != exp[i]) return 1;
  printf("OK");
  return 0;
}`,
  'sequential-search': `
int main(void) {
  int A[5] = {10, 20, 30, 40, 50};
  if (sequential_search(A, 5, 30) != 3) return 1;
  if (sequential_search(A, 5, 99) != -1) return 2;
  printf("OK");
  return 0;
}`,
  'binary-search': `
int main(void) {
  int A[6] = {2, 5, 8, 12, 16, 23};
  if (binsearch(A, 12, 0, 5) != 3) return 1;
  if (binsearch(A, 2, 0, 5) != 0) return 2;
  if (binsearch(A, 99, 0, 5) != -1) return 3;
  printf("OK");
  return 0;
}`,
  'binary-tree-search': `
int main(void) {
  BST *r = NULL;
  int vals[5] = {50, 30, 70, 20, 40};
  for (int i = 0; i < 5; i++) r = insert_bst(r, vals[i]);
  if (!search_bst(r, 40) || search_bst(r, 40)->key != 40) return 1;
  if (search_bst(r, 99) != NULL) return 2;
  printf("OK");
  return 0;
}`
};

const EXPECTED_STDOUT = {
  'tower-of-hanoi': 'A -> C\nA -> B\nC -> B\nA -> C\nB -> A\nB -> C\nA -> C\n',
  'binary-tree': '4 2 5 1 3 '
};

const gcc = findGcc();
if (!gcc) {
  console.error('GCC compiler not found. Checked:', GCC_CANDIDATES.join(', '));
  process.exit(1);
}

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'codelab-verify-'));
let compiledCount = 0;
let variantCount = 0;
let exerciseCount = 0;

function compileAndRun(topicId, codeLines, tag) {
  const srcPath = path.join(tmpDir, `${topicId}-${tag}.c`);
  const exePath = path.join(tmpDir, `${topicId}-${tag}.exe`);
  const src = `#include <stdio.h>\n#include <stdlib.h>\n\n${codeLines.join('\n')}\n${HARNESS[topicId]}\n`;
  fs.writeFileSync(srcPath, src, 'utf8');
  execFileSync(gcc, ['-std=c11', '-Wall', '-Wextra', srcPath, '-o', exePath], { stdio: 'pipe', env: gccEnv });
  const out = execFileSync(exePath, [], { stdio: 'pipe', encoding: 'utf8', env: gccEnv }).replace(/\r\n/g, '\n');
  if (EXPECTED_STDOUT[topicId] !== undefined) {
    const norm = s => (topicId === 'tower-of-hanoi' ? s.replace(/ -> /g, '->') : s);
    assert.equal(norm(out), norm(EXPECTED_STDOUT[topicId]), `${topicId} (${tag}) stdout mismatch`);
  }
}

try {
  for (const topic of codeTopics) {
    assert.ok(HARNESS[topic.id], `Missing test harness for topic ${topic.id}`);
    const baseLines = topic.lines.map(l => l.code);
    compileAndRun(topic.id, baseLines, 'full');
    compiledCount++;

    const lineByNo = new Map(topic.lines.map((l, idx) => [l.n, idx]));
    for (const ex of topic.exercises) {
      exerciseCount++;
      // 1. Check answers[i][0] reconstructs full line
      ex.hidden.forEach((lineNo, i) => {
        const idx = lineByNo.get(lineNo);
        assert.notEqual(idx, undefined, `${ex.id}: missing line ${lineNo}`);
        assert.equal(
          ex.answers[i][0].trim(),
          baseLines[idx].trim(),
          `${ex.id} slot ${i}: answers[${i}][0] must match full line ${lineNo}`
        );
      });
      // 2. Compile & run every alternative variant answers[i][k] (k >= 1)
      ex.hidden.forEach((lineNo, i) => {
        const idx = lineByNo.get(lineNo);
        for (let k = 1; k < ex.answers[i].length; k++) {
          const patched = baseLines.slice();
          patched[idx] = ex.answers[i][k];
          compileAndRun(topic.id, patched, `${ex.id}-s${i}-v${k}`);
          variantCount++;
        }
      });
    }
  }
  console.log(`Code verification passed with GCC: ${compiledCount} full topics, ${exerciseCount} exercises, ${variantCount} alternative answer variants compiled & passed runtime tests.`);
} finally {
  fs.rmSync(tmpDir, { recursive: true, force: true });
}
