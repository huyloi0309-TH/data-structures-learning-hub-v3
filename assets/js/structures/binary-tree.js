// Pure Tree & Binary Search Tree logic (no DOM):
// 1) General Tree terminology inspector (root, level, height, degree, leaves)
// 2) Linked List tree representation waste calculator: total = n*k, used = n-1, wasted = n*k-(n-1)
// 3) Binary Tree / BST build, traversal (preorder, inorder, postorder), and BST search trace.

/** Textbook Figure 6-1 style general tree inspector. */
export function traceTreeAnatomy(nodesAdj = {
  A: ['B', 'C', 'D'], B: ['E', 'F'], C: ['G'], D: ['H', 'I', 'J'],
  E: ['K'], F: [], G: [], H: [], I: [], J: ['L'], K: [], L: []
}) {
  const root = Object.keys(nodesAdj)[0];
  const levels = {};
  const parent = { [root]: null };
  const queue = [[root, 1]];
  while (queue.length) {
    const [u, lv] = queue.shift();
    levels[u] = lv;
    for (const v of nodesAdj[u] || []) {
      parent[v] = u;
      queue.push([v, lv + 1]);
    }
  }
  const all = Object.keys(levels);
  const leaves = all.filter(u => !(nodesAdj[u] || []).length);
  const height = Math.max(...Object.values(levels));
  const deg = u => (nodesAdj[u] || []).length;

  const steps = [
    {
      adj: nodesAdj, root, levels, highlight: [root], active: [root], tone: 'active',
      caption: {
        zh: `樹根（Root）為 ${root}（第 1 階，分支度 = ${deg(root)}）；全樹共 ${all.length} 個節點、${all.length - 1} 條邊。`,
        vi: `Nút gốc (Root) là ${root} (mức 1, bậc = ${deg(root)}); cả cây có ${all.length} nút và ${all.length - 1} cạnh nối.`
      }
    },
    {
      adj: nodesAdj, root, levels, highlight: nodesAdj[root] || [], active: [root], tone: 'highlight',
      caption: {
        zh: `移除樹根 ${root} 後，剩餘由 ${(nodesAdj[root] || []).join(', ')} 領頭的互斥子樹合稱為「森林（Forest）」。`,
        vi: `Bỏ nút gốc ${root} đi, các cây con rời nhau có gốc ${(nodesAdj[root] || []).join(', ')} tạo thành Rừng (Forest).`
      }
    },
    {
      adj: nodesAdj, root, levels, highlight: leaves, active: leaves, tone: 'done',
      caption: {
        zh: `分支度為 0 的終端節點稱為「樹葉（Leaf）」，共 ${leaves.length} 個：{ ${leaves.join(', ')} }。`,
        vi: `Các nút bậc 0 gọi là nút lá (Leaf), gồm ${leaves.length} nút: { ${leaves.join(', ')} }.`
      }
    },
    {
      adj: nodesAdj, root, levels, highlight: all.filter(u => levels[u] === height), active: [root], tone: 'active',
      caption: {
        zh: `從根到最深葉節點的階層數為樹的高度（Height）= ${height}。`,
        vi: `Mức lớn nhất từ gốc đến nút lá xa nhất là Chiều cao (Height) = ${height}.`
      }
    }
  ];
  return { root, nodeCount: all.length, edgeCount: all.length - 1, leaves, height, steps };
}

/** Tree representation Link-waste trace for n nodes and tree degree k. */
export function traceTreeLinkWaste(nInput, kInput) {
  const n = Math.max(2, Math.min(20, Math.floor(Number(nInput) || 6)));
  const k = Math.max(2, Math.min(6, Math.floor(Number(kInput) || 3)));
  const total = n * k;
  const used = n - 1;
  const wasted = total - used;
  const ratioPct = Math.round((wasted / total) * 100);
  const approx = `${k - 1}/${k}`;

  const steps = [
    {
      n, k, total, used: 0, wasted: 0, phase: 1, tone: 'active',
      caption: {
        zh: `第 1 步：${n} 個節點、樹的分支度 k = ${k}，每個節點配 ${k} 個 Link → 總共需要 n×k = ${total} 個 Link 空間。`,
        vi: `Bước 1: Cây có ${n} nút và bậc k = ${k}, mỗi nút cần ${k} con trỏ → tổng số Link là n×k = ${total}.`
      }
    },
    {
      n, k, total, used, wasted: 0, phase: 2, tone: 'highlight',
      caption: {
        zh: `第 2 步：除根節點外，每個節點恰好被 1 條邊指到 → 實際有使用的 Link 數 = n − 1 = ${used} 個。`,
        vi: `Bước 2: Trừ nút gốc, mỗi nút có đúng 1 liên kết trỏ tới → số Link thực sự dùng là n − 1 = ${used}.`
      }
    },
    {
      n, k, total, used, wasted, phase: 3, tone: 'error',
      caption: {
        zh: `第 3 步：其餘全指向 NULL → 浪費的 Link 數 = ${total} − ${used} = ${wasted} 個（浪費比例 ${ratioPct}% ≈ (k−1)/k = ${approx}）。`,
        vi: `Bước 3: Các con trỏ còn lại đều là NULL → số Link lãng phí = ${total} − ${used} = ${wasted} (tỉ lệ ${ratioPct}% ≈ (k−1)/k = ${approx}).`
      }
    },
    {
      n, k, total, used, wasted, phase: 4, tone: 'done',
      caption: {
        zh: `結論：當 k = 2（二元樹）時浪費比例最低（約 1/2），故常把一般樹轉成二元樹儲存。`,
        vi: `Kết luận: khi k = 2 (cây nhị phân) tỉ lệ lãng phí thấp nhất (~1/2), nên ta thường chuyển cây tổng quát thành cây nhị phân.`
      }
    }
  ];
  return { n, k, total, used, wasted, approx, steps };
}

/** Build a BST from values, then trace either traversal ('preorder'|'inorder'|'postorder') or BST search. */
export function buildBst(values) {
  let root = null;
  let nextId = 0;
  for (const v of values) {
    const node = { id: nextId++, val: v, left: null, right: null };
    if (!root) { root = node; continue; }
    let cur = root;
    while (true) {
      if (v < cur.val) {
        if (!cur.left) { cur.left = node; break; }
        cur = cur.left;
      } else {
        if (!cur.right) { cur.right = node; break; }
        cur = cur.right;
      }
    }
  }
  return root;
}

/** Count binary tree stats: total n, n0 (leaves), n1, n2, height. */
export function binaryTreeStats(root) {
  let n = 0, n0 = 0, n1 = 0, n2 = 0;
  function dfs(node) {
    if (!node) return 0;
    n++;
    const deg = (node.left ? 1 : 0) + (node.right ? 1 : 0);
    if (deg === 0) n0++; else if (deg === 1) n1++; else n2++;
    return 1 + Math.max(dfs(node.left), dfs(node.right));
  }
  const height = dfs(root);
  return { n, n0, n1, n2, height };
}

/** Trace Preorder / Inorder / Postorder traversal on a BST built from `values`. */
export function traceBinaryTraversal(values, orderType = 'inorder') {
  const root = buildBst(values);
  const stats = binaryTreeStats(root);
  const visited = [];
  const steps = [{
    root, activeId: null, visited: [], stats, tone: 'active',
    caption: {
      zh: `建立二元樹（共 ${stats.n} 節點、高度 ${stats.height}、葉 n₀=${stats.n0} = n₂(${stats.n2}) + 1），準備進行 ${orderType} 走訪。`,
      vi: `Xây cây nhị phân (${stats.n} nút, cao ${stats.height}, lá n₀=${stats.n0} = n₂(${stats.n2}) + 1), bắt đầu duyệt ${orderType}.`
    }
  }];

  function walk(node) {
    if (!node) return;
    if (orderType === 'preorder') {
      visited.push(node.val);
      steps.push({
        root, activeId: node.id, visited: visited.slice(), stats, tone: 'highlight',
        caption: { zh: `前序（根→左→右）：拜訪節點 ${node.val}。`, vi: `Tiền thứ tự (Gốc→Trái→Phải): thăm nút ${node.val}.` }
      });
    }
    walk(node.left);
    if (orderType === 'inorder') {
      visited.push(node.val);
      steps.push({
        root, activeId: node.id, visited: visited.slice(), stats, tone: 'highlight',
        caption: { zh: `中序（左→根→右）：拜訪節點 ${node.val}（BST 中序即由小到大）。`, vi: `Trung thứ tự (Trái→Gốc→Phải): thăm nút ${node.val} (trên BST sẽ ra dãy tăng dần).` }
      });
    }
    walk(node.right);
    if (orderType === 'postorder') {
      visited.push(node.val);
      steps.push({
        root, activeId: node.id, visited: visited.slice(), stats, tone: 'highlight',
        caption: { zh: `後序（左→右→根）：拜訪節點 ${node.val}。`, vi: `Hậu thứ tự (Trái→Phải→Gốc): thăm nút ${node.val}.` }
      });
    }
  }
  walk(root);
  steps.push({
    root, activeId: null, visited: visited.slice(), stats, tone: 'done',
    caption: { zh: `走訪完成！結果序列：[${visited.join(', ')}]。`, vi: `Duyệt xong! Kết quả: [${visited.join(', ')}].` }
  });
  return { order: visited, stats, steps };
}

/** Trace searching `key` in a Binary Search Tree built sequentially from `values`. */
export function traceBstSearch(values, key) {
  const root = buildBst(values);
  const stats = binaryTreeStats(root);
  const path = [];
  const steps = [{
    root, activeId: null, path: [], comparisons: 0, found: false, stats, tone: 'active',
    caption: {
      zh: `已依序 [${values.join(', ')}] 建立二元搜尋樹（左 ≤ 根 ≤ 右），開始搜尋目標 ${key}。`,
      vi: `Đã dựng BST từ [${values.join(', ')}] (trái ≤ gốc ≤ phải), bắt đầu tìm khóa ${key}.`
    }
  }];

  let cur = root;
  let cmp = 0;
  let found = false;
  while (cur) {
    cmp++;
    path.push(cur.id);
    if (key === cur.val) {
      found = true;
      steps.push({
        root, activeId: cur.id, path: path.slice(), comparisons: cmp, found: true, stats, tone: 'done',
        caption: {
          zh: `第 ${cmp} 次比較：${key} == ${cur.val} → 找到目標！`,
          vi: `Lần so sánh thứ ${cmp}: ${key} == ${cur.val} → Tìm thấy!`
        }
      });
      break;
    } else if (key < cur.val) {
      steps.push({
        root, activeId: cur.id, path: path.slice(), comparisons: cmp, found: false, stats, tone: 'highlight',
        caption: {
          zh: `第 ${cmp} 次比較：${key} < ${cur.val} → 捨棄右子樹，往左子樹搜尋。`,
          vi: `Lần so sánh thứ ${cmp}: ${key} < ${cur.val} → Bỏ cây con phải, đi sang nhánh trái.`
        }
      });
      cur = cur.left;
    } else {
      steps.push({
        root, activeId: cur.id, path: path.slice(), comparisons: cmp, found: false, stats, tone: 'highlight',
        caption: {
          zh: `第 ${cmp} 次比較：${key} > ${cur.val} → 捨棄左子樹，往右子樹搜尋。`,
          vi: `Lần so sánh thứ ${cmp}: ${key} > ${cur.val} → Bỏ cây con trái, đi sang nhánh phải.`
        }
      });
      cur = cur.right;
    }
  }
  if (!found) {
    steps.push({
      root, activeId: null, path: path.slice(), comparisons: cmp, found: false, stats, tone: 'error',
      caption: {
        zh: `走到 NULL，樹中找不到 ${key}（共比較 ${cmp} 次）。`,
        vi: `Đi tới NULL, không tìm thấy ${key} trong cây (tổng ${cmp} lần so sánh).`
      }
    });
  }
  return { found, comparisons: cmp, steps };
}
