// Registry of all Code Lab C topics.
import { codeTopic as factorial } from './factorial.js';
import { codeTopic as recursiveFunction } from './recursive-function.js';
import { codeTopic as fibonacci } from './fibonacci.js';
import { codeTopic as gcd } from './gcd.js';
import { codeTopic as towerOfHanoi } from './tower-of-hanoi.js';

export const codeTopics = [
  recursiveFunction,
  factorial,
  fibonacci,
  gcd,
  towerOfHanoi
];

export const codeTopicsBySlug = Object.fromEntries(codeTopics.map(t => [t.topicId, t]));
