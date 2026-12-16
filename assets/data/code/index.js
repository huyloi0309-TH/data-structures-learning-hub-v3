// Registry of all 18 Code Lab C topics across all 6 modules.
import { codeTopic as recursiveFunction } from './recursive-function.js';
import { codeTopic as factorial } from './factorial.js';
import { codeTopic as fibonacci } from './fibonacci.js';
import { codeTopic as gcd } from './gcd.js';
import { codeTopic as towerOfHanoi } from './tower-of-hanoi.js';
import { codeTopic as queue } from './queue.js';
import { codeTopic as arrayQueue } from './array-queue.js';
import { codeTopic as arrayVsList } from './array-vs-list.js';
import { codeTopic as dynamicMemory } from './dynamic-memory.js';
import { codeTopic as linkedList } from './linked-list.js';
import { codeTopic as binaryTree } from './binary-tree.js';
import { codeTopic as bubbleSort } from './bubble-sort.js';
import { codeTopic as selectionSort } from './selection-sort.js';
import { codeTopic as insertionSort } from './insertion-sort.js';
import { codeTopic as quickSort } from './quick-sort.js';
import { codeTopic as sequentialSearch } from './sequential-search.js';
import { codeTopic as binarySearch } from './binary-search.js';
import { codeTopic as binaryTreeSearch } from './binary-tree-search.js';

export const codeTopics = [
  recursiveFunction,
  factorial,
  fibonacci,
  gcd,
  towerOfHanoi,
  queue,
  arrayQueue,
  arrayVsList,
  dynamicMemory,
  linkedList,
  binaryTree,
  bubbleSort,
  selectionSort,
  insertionSort,
  quickSort,
  sequentialSearch,
  binarySearch,
  binaryTreeSearch
];

export const codeTopicsBySlug = Object.fromEntries(codeTopics.map(t => [t.topicId, t]));
