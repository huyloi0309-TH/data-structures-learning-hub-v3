// Verifies Sorting & Searching visualizers produce exact algorithm results.
// Run from project root:  node tools/verify-sim-sort-search.mjs
import { traceBubbleSort, traceSelectionSort, traceInsertionSort, traceQuickSort } from '../assets/js/structures/sorting.js';
import { traceSequentialSearch, traceBinarySearch } from '../assets/js/structures/searching.js';

function assert(cond, msg) { if (!cond) throw new Error(msg); }

const sample = [7, 3, 5, 8, 6, 1];
const expected = '1,3,5,6,7,8';
assert(traceBubbleSort(sample).sorted.join(',') === expected, 'Bubble sort mismatch');
assert(traceSelectionSort(sample).sorted.join(',') === expected, 'Selection sort mismatch');
assert(traceInsertionSort(sample).sorted.join(',') === expected, 'Insertion sort mismatch');
assert(traceQuickSort(sample).sorted.join(',') === expected, 'Quick sort mismatch');

assert(traceSelectionSort([10, 5, 25, 30, 15]).comparisons === 10, 'Selection sort 5 items must do 10 comparisons');
assert(traceSequentialSearch([3, 7, 12, 37, 41, 45, 62, 69, 80], 41).comparisons === 5, 'Seq search 41 expected 5');
assert(traceBinarySearch([3, 7, 12, 37, 41, 45, 62, 69, 80], 41).comparisons === 1, 'Bin search 41 expected 1');
const miss = traceBinarySearch([1, 3, 5, 7, 9, 11, 13, 15, 17], 14);
assert(miss.foundIdx === -1 && miss.comparisons === 3, 'Bin search missing 14 expected 3 comparisons');

console.log('Sorting & Searching simulation checks passed (bubble, selection, insertion, quick, seq, binary)');
