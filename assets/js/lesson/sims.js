// Simulation registry: maps sim.type in topic data to its visual mount function.
import { mountCallStackSim, mountFibTreeSim, mountGcdSim, mountHanoiSim } from '../visuals/recursion-view.js';
import { mountQueueSim, mountArrayShiftSim, mountMemoryFitSim, mountLinkedListSim } from '../visuals/queue-list-view.js';
import { mountTreeAnatomySim, mountTreeWasteSim, mountBinaryTreeSim, mountBstSearchSim } from '../visuals/tree-view.js';
import { mountSortSim, mountStabilitySim, mountSearchSim } from '../visuals/array-view.js';

export const SIM_REGISTRY = {
  'call-stack': mountCallStackSim,
  'fib-tree': mountFibTreeSim,
  'gcd-steps': mountGcdSim,
  'hanoi': mountHanoiSim,
  'queue': mountQueueSim,
  'array-shift': mountArrayShiftSim,
  'memory-fit': mountMemoryFitSim,
  'linked-list': mountLinkedListSim,
  'tree-anatomy': mountTreeAnatomySim,
  'tree-waste': mountTreeWasteSim,
  'binary-tree': mountBinaryTreeSim,
  'bst-search': mountBstSearchSim,
  'sort': mountSortSim,
  'stability': mountStabilitySim,
  'search': mountSearchSim
};

/** Mount the registered simulation for a topic into `host`. */
export function mountSimulation(host, simConfig) {
  const fn = SIM_REGISTRY[simConfig?.type];
  if (!fn) {
    host.textContent = `Simulator "${simConfig?.type}" is not registered.`;
    return { destroy() {} };
  }
  return fn(host, simConfig);
}
