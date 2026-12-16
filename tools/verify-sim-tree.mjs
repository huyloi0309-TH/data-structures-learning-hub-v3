// Verifies Tree & BST simulation logic matches mathematical properties.
// Run from project root:  node tools/verify-sim-tree.mjs
import { traceTreeAnatomy, traceTreeLinkWaste, traceBinaryTraversal, traceBstSearch } from '../assets/js/structures/binary-tree.js';

function assert(cond, msg) { if (!cond) throw new Error(msg); }

const fig61 = traceTreeAnatomy();
assert(fig61.nodeCount === 12 && fig61.edgeCount === 11 && fig61.height === 4, `Fig 6-1 failed: ${JSON.stringify(fig61)}`);
assert(fig61.leaves.length === 6, `Fig 6-1 expected 6 leaves, got ${fig61.leaves.length}`);

const w = traceTreeLinkWaste(6, 3);
assert(w.total === 18 && w.used === 5 && w.wasted === 13 && w.approx === '2/3', `Waste(6,3) failed`);

const trav = traceBinaryTraversal([5, 7, 9, 2, 1, 4], 'inorder');
assert(trav.order.join(',') === '1,2,4,5,7,9', `BST inorder expected sorted, got ${trav.order.join(',')}`);
assert(trav.stats.n0 === trav.stats.n2 + 1, `n0 (${trav.stats.n0}) must equal n2+1 (${trav.stats.n2 + 1})`);

const s9 = traceBstSearch([5, 7, 9, 2, 1, 4], 9);
assert(s9.found && s9.comparisons === 3, `BST search 9 expected 3 comparisons, got ${s9.comparisons}`);
const s4 = traceBstSearch([5, 7, 9, 2, 1, 4], 4);
assert(s4.found && s4.comparisons === 3, `BST search 4 expected 3 comparisons, got ${s4.comparisons}`);

console.log('Tree & BST simulation checks passed (anatomy, link-waste, traversal, bst-search)');
