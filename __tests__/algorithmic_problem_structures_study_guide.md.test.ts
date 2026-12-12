import * as fs from "fs";
import * as path from "path";
import * as vm from "vm";
import { transformSync } from "@babel/core";

const GUIDE_PATH = path.join(__dirname, "..", "algorithmic_problem_structures_study_guide.md");
const GUIDE_TEXT = fs.readFileSync(GUIDE_PATH, "utf8");

function loadGuideExports(): Record<string, any> {
  const blocks = Array.from(GUIDE_TEXT.matchAll(/```typescript\n([\s\S]*?)```/g), (m) => m[1]);
  const combinedSource =
    blocks.join("\n\n") +
    `\n\nmodule.exports = {
      solveDecision,
      solveSearch,
      solveOptimization,
      solveCounting,
      solveFunction,
      solvePromiseMajority,
      splitArray,
      constructSubsetSum,
      subarraysWithKDistinct,
      lengthOfLongestSubstring,
      subarraySum,
      trap,
      TreeNode,
      isValidBST,
      maxPathSum,
      lowestCommonAncestor,
      findOrder,
      networkDelayTime,
      findDuplicate,
      coinChange,
      minDistance,
      canPartition,
      solveNQueens,
      combinationSum2,
      shortestPathWithWitness,
      coinChangeWitness,
      DisjointSetUnion,
      FenwickTree,
      BloomFilter,
      approximateVertexCover,
    };`;

  const transformed = transformSync(combinedSource, {
    filename: "guide_extracted.ts",
    presets: [
      ["@babel/preset-env", { targets: { node: "current" } }],
      "@babel/preset-typescript",
    ],
  });

  if (!transformed?.code) {
    throw new Error("Failed to transpile extracted TypeScript blocks from the study guide.");
  }

  const sandbox: Record<string, any> = { module: { exports: {} }, exports: {} };
  vm.runInNewContext(transformed.code, sandbox);
  return sandbox.module.exports;
}

// Deterministic LCG PRNG for reproducible property-based tests
function createRng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 0x100000000;
  };
}

function randInt(rng: () => number, min: number, max: number): number {
  return min + Math.floor(rng() * (max - min + 1));
}

const guide = loadGuideExports();

describe("GitHub Markdown & Mermaid Rendering Integrity", () => {
  test("all Markdown tables have consistent column counts and no HTML entities inside backticks", () => {
    const lines = GUIDE_TEXT.split(/\r?\n/);
    let inCode = false;
    let currentTableCols: number | null = null;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (line.trim().startsWith("```")) {
        inCode = !inCode;
        currentTableCols = null;
        continue;
      }
      if (inCode) continue;

      for (const match of line.matchAll(/`[^`]*`/g)) {
        expect({ line: i + 1, code: match[0] }).not.toEqual(
          expect.objectContaining({ code: expect.stringMatching(/&#\d+;|&amp;|&lt;|&gt;/) })
        );
      }

      if (line.trim().startsWith("|")) {
        const unescapedPipes = (line.match(/(?<!\\)\|/g) ?? []).length;
        const cols = unescapedPipes - 1;
        if (currentTableCols === null) {
          currentTableCols = cols;
        } else {
          expect({ line: i + 1, cols }).toEqual({ line: i + 1, cols: currentTableCols });
        }
      } else {
        currentTableCols = null;
      }
    }
  });

  test("all TOC anchor links resolve to valid GitHub heading slugs", () => {
    const slugify = (title: string): string =>
      title
        .trim()
        .toLowerCase()
        .replace(/`/g, "")
        .replace(/[^\w\s-]/g, "")
        .replace(/ /g, "-");

    const slugs = new Set<string>();
    for (const line of GUIDE_TEXT.split(/\r?\n/)) {
      const m = line.match(/^#{1,6}\s+(.*)$/);
      if (m) slugs.add(slugify(m[1]));
    }

    const anchors = Array.from(GUIDE_TEXT.matchAll(/\]\(#([^)]+)\)/g), (m) => m[1]);
    expect(anchors.length).toBeGreaterThanOrEqual(10);
    for (const anchor of anchors) {
      expect(slugs.has(anchor)).toBe(true);
    }
  });

  test("all Mermaid blocks avoid GitHub-breaking directives, raw <b> tags, and quoted inline dotted edges", () => {
    const mermaidBlocks = Array.from(GUIDE_TEXT.matchAll(/```mermaid\n([\s\S]*?)```/g), (m) => m[1]);
    expect(mermaidBlocks.length).toBeGreaterThanOrEqual(6);

    for (const block of mermaidBlocks) {
      expect(block).not.toMatch(/%%\{init:/);
      expect(block).not.toMatch(/<\/?b>/);
      expect(block).not.toMatch(/-\.\s*"[^"]*"\s*\.->/);
    }
  });
});

describe("Part 3: Output Requirement Pattern Skeletons", () => {
  test("solveDecision finds reachable goals and handles cycles without infinite loops", () => {
    const adj: Record<number, number[]> = { 0: [1, 2], 1: [0, 3], 2: [0], 3: [4], 4: [] };
    expect(guide.solveDecision(0, (s: number) => String(s), (s: number) => s === 4, (s: number) => adj[s])).toBe(true);
    expect(guide.solveDecision(0, (s: number) => String(s), (s: number) => s === 99, (s: number) => adj[s])).toBe(false);
  });

  test("solveSearch returns first valid witness or null", () => {
    const witness = guide.solveSearch(
      [1, 2, 3],
      (p: number[]) => p.length === 2 && p[0] + p[1] === 5,
      (p: number[]) => p.length <= 2,
      (p: number[]) => [...p]
    );
    expect(witness).toEqual([2, 3]);

    const missing = guide.solveSearch(
      [1, 2],
      (p: number[]) => p.length === 2 && p[0] + p[1] === 99,
      (p: number[]) => p.length <= 2,
      (p: number[]) => [...p]
    );
    expect(missing).toBeNull();
  });

  test("solveOptimization computes optimal DP path cost on a DAG", () => {
    const grid = [
      [1, 3, 1],
      [1, 5, 1],
      [4, 2, 1],
    ];
    type Pos = [number, number];
    const minPath = guide.solveOptimization(
      [2, 2] as Pos,
      ([r, c]: Pos) => `${r},${c}`,
      new Map<string, number>([["0,0", grid[0][0]]]),
      ([r, c]: Pos) => {
        const transitions: Array<{ prev: Pos; stepCost: number }> = [];
        if (r > 0) transitions.push({ prev: [r - 1, c], stepCost: grid[r][c] });
        if (c > 0) transitions.push({ prev: [r, c - 1], stepCost: grid[r][c] });
        return transitions;
      },
      true
    );
    expect(minPath).toBe(7);
  });

  test("solveCounting and solveFunction and solvePromiseMajority", () => {
    const ways = guide.solveCounting(
      3,
      (s: number) => String(s),
      new Map<string, number>([
        ["0", 1],
        ["1", 1],
      ]),
      (s: number) => [s - 1, s - 2]
    );
    expect(ways).toBe(3);

    const merged = guide.solveFunction(
      [
        [1, 3],
        [8, 10],
        [2, 6],
        [15, 18],
      ],
      (a: [number, number], b: [number, number]) => a[0] - b[0],
      () => [] as [number, number][],
      (acc: [number, number][], curr: [number, number]) => {
        const last = acc[acc.length - 1];
        if (!last || last[1] < curr[0]) acc.push([...curr]);
        else last[1] = Math.max(last[1], curr[1]);
        return acc;
      }
    );
    expect(merged).toEqual([
      [1, 6],
      [8, 10],
      [15, 18],
    ]);

    expect(guide.solvePromiseMajority([2, 2, 1, 1, 1, 2, 2])).toBe(2);
  });
});

describe("Part 5: Problem Reductions (Edge Cases + Property Checks)", () => {
  test("splitArray handles empty, single, and standard partitions", () => {
    expect(guide.splitArray([], 1)).toBe(0);
    expect(guide.splitArray([7, 2, 5, 10, 8], 2)).toBe(18);
    expect(guide.splitArray([1, 2, 3, 4, 5], 2)).toBe(9);
  });

  test("constructSubsetSum returns valid witness satisfying R(x, w) on random inputs", () => {
    const rng = createRng(42);
    for (let t = 0; t < 40; t++) {
      const n = randInt(rng, 1, 8);
      const nums = Array.from({ length: n }, () => randInt(rng, 1, 12));
      const target = randInt(rng, 0, 25);

      const witness: number[] | null = guide.constructSubsetSum(nums, target);

      // Brute-force oracle for existence
      let exists = false;
      for (let mask = 0; mask < 1 << n; mask++) {
        let sum = 0;
        for (let i = 0; i < n; i++) if (mask & (1 << i)) sum += nums[i];
        if (sum === target) {
          exists = true;
          break;
        }
      }

      if (!exists) {
        expect(witness).toBeNull();
      } else {
        expect(witness).not.toBeNull();
        // Verify R(x, w): sum matches target and multiset is subset of nums
        const sum = witness!.reduce((a, b) => a + b, 0);
        expect(sum).toBe(target);
        const freq = new Map<number, number>();
        for (const v of nums) freq.set(v, (freq.get(v) ?? 0) + 1);
        for (const v of witness!) {
          const left = freq.get(v) ?? 0;
          expect(left).toBeGreaterThan(0);
          freq.set(v, left - 1);
        }
      }
    }
  });

  test("subarraysWithKDistinct matches brute-force oracle across random arrays", () => {
    const rng = createRng(1337);
    for (let t = 0; t < 50; t++) {
      const n = randInt(rng, 0, 15);
      const nums = Array.from({ length: n }, () => randInt(rng, 1, 5));
      const k = randInt(rng, 1, 4);

      let expected = 0;
      for (let i = 0; i < n; i++) {
        const seen = new Set<number>();
        for (let j = i; j < n; j++) {
          seen.add(nums[j]);
          if (seen.size === k) expected++;
        }
      }
      expect(guide.subarraysWithKDistinct(nums, k)).toBe(expected);
    }
  });
});

describe("Part 6: Teaching Examples 1–16 (Edge Cases, Witnesses & Oracles)", () => {
  test("Examples 1–3: Linear & Sequential", () => {
    expect(guide.lengthOfLongestSubstring("")).toBe(0);
    expect(guide.lengthOfLongestSubstring("abcabcbb")).toBe(3);
    expect(guide.lengthOfLongestSubstring("bbbbb")).toBe(1);

    expect(guide.subarraySum([1, 1, 1], 2)).toBe(2);
    expect(guide.subarraySum([1, -1, 0], 0)).toBe(3);

    expect(guide.trap([])).toBe(0);
    expect(guide.trap([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1])).toBe(6);
  });

  test("Examples 4–6: Hierarchical & Tree", () => {
    const { TreeNode } = guide;
    const valid = new TreeNode(2, new TreeNode(1), new TreeNode(3));
    const invalid = new TreeNode(5, new TreeNode(1), new TreeNode(4, new TreeNode(3), new TreeNode(6)));
    expect(guide.isValidBST(null)).toBe(true);
    expect(guide.isValidBST(valid)).toBe(true);
    expect(guide.isValidBST(invalid)).toBe(false);

    expect(guide.maxPathSum(null)).toBe(0);
    const negTree = new TreeNode(-10, new TreeNode(9), new TreeNode(20, new TreeNode(15), new TreeNode(7)));
    expect(guide.maxPathSum(negTree)).toBe(42);
    expect(guide.maxPathSum(new TreeNode(-3))).toBe(-3);

    const p = new TreeNode(5);
    const q = new TreeNode(1);
    const lcaRoot = new TreeNode(3, p, q);
    expect(guide.lowestCommonAncestor(lcaRoot, p, q)).toBe(lcaRoot);
  });

  test("Examples 7–9: Relational & Graph (including topological witness verifier)", () => {
    const prereqs = [
      [1, 0],
      [2, 0],
      [3, 1],
      [3, 2],
    ];
    const order: number[] = guide.findOrder(4, prereqs);
    expect(order).toHaveLength(4);
    const pos = new Map(order.map((c, idx) => [c, idx]));
    for (const [course, pre] of prereqs) {
      expect(pos.get(pre)!).toBeLessThan(pos.get(course)!);
    }
    expect(guide.findOrder(2, [[0, 1], [1, 0]])).toEqual([]);

    expect(
      guide.networkDelayTime(
        [
          [2, 1, 1],
          [2, 3, 1],
          [3, 4, 1],
        ],
        4,
        2
      )
    ).toBe(2);
    expect(guide.networkDelayTime([[1, 2, 1]], 3, 1)).toBe(-1);

    expect(guide.findDuplicate([1, 3, 4, 2, 2])).toBe(2);
    expect(guide.findDuplicate([3, 1, 3, 4, 2])).toBe(3);
  });

  test("Examples 10–12: Multi-Stage & DP", () => {
    expect(guide.coinChange([1, 2, 5], 11)).toBe(3);
    expect(guide.coinChange([2], 3)).toBe(-1);
    expect(guide.coinChange([1], 0)).toBe(0);

    expect(guide.minDistance("horse", "ros")).toBe(3);
    expect(guide.minDistance("", "abc")).toBe(3);

    expect(guide.canPartition([1, 5, 11, 5])).toBe(true);
    expect(guide.canPartition([1, 2, 3, 5])).toBe(false);
  });

  test("Examples 13–14: Combinatorial & Constraint (with witness verification)", () => {
    const boards: string[][] = guide.solveNQueens(4);
    expect(boards).toHaveLength(2);
    for (const board of boards) {
      const cols = new Set<number>();
      const d1 = new Set<number>();
      const d2 = new Set<number>();
      for (let r = 0; r < 4; r++) {
        const c = board[r].indexOf("Q");
        expect(c).toBeGreaterThanOrEqual(0);
        expect(cols.has(c)).toBe(false);
        expect(d1.has(r - c)).toBe(false);
        expect(d2.has(r + c)).toBe(false);
        cols.add(c);
        d1.add(r - c);
        d2.add(r + c);
      }
    }

    const combos: number[][] = guide.combinationSum2([10, 1, 2, 7, 6, 1, 5], 8);
    expect(combos).toEqual([
      [1, 1, 6],
      [1, 2, 5],
      [1, 7],
      [2, 6],
    ]);
  });

  test("Examples 15–16: Constructive Witness Reconstruction (Graph + DP)", () => {
    const edges: Array<[number, number, number]> = [
      [0, 1, 4],
      [0, 2, 1],
      [2, 1, 2],
      [1, 3, 1],
    ];
    const pathWitness: number[] = guide.shortestPathWithWitness(4, edges, 0, 3);
    expect(pathWitness).toEqual([0, 2, 1, 3]);
    // Verify R(x, w): valid edge chain with optimal cost 4
    let pathCost = 0;
    for (let i = 0; i < pathWitness.length - 1; i++) {
      const e = edges.find(([u, v]) => u === pathWitness[i] && v === pathWitness[i + 1]);
      expect(e).toBeDefined();
      pathCost += e![2];
    }
    expect(pathCost).toBe(4);
    expect(guide.shortestPathWithWitness(4, [[0, 1, 1]], 0, 3)).toEqual([]);

    const coins = [1, 2, 5];
    const coinWitness: number[] | null = guide.coinChangeWitness(coins, 11);
    expect(coinWitness).not.toBeNull();
    expect(coinWitness!.length).toBe(guide.coinChange(coins, 11));
    expect(coinWitness!.reduce((a, b) => a + b, 0)).toBe(11);
    for (const c of coinWitness!) expect(coins).toContain(c);
    expect(guide.coinChangeWitness([2], 3)).toBeNull();
  });
});

describe("Parts 7–9: Dynamic Structures, Probabilistic SLAs & Approximation", () => {
  test("DisjointSetUnion matches naive component tracking on random ops", () => {
    const rng = createRng(99);
    const n = 25;
    const dsu = new guide.DisjointSetUnion(n);
    const group = Array.from({ length: n }, (_, i) => i);

    for (let step = 0; step < 60; step++) {
      const a = randInt(rng, 0, n - 1);
      const b = randInt(rng, 0, n - 1);
      const expectedMerged = group[a] !== group[b];
      expect(dsu.union(a, b)).toBe(expectedMerged);

      if (expectedMerged) {
        const oldG = group[b];
        const newG = group[a];
        for (let i = 0; i < n; i++) if (group[i] === oldG) group[i] = newG;
      }

      const distinct = new Set(group).size;
      expect(dsu.components).toBe(distinct);
      expect(dsu.find(a) === dsu.find(b)).toBe(true);
    }
  });

  test("FenwickTree matches naive array rangeSum across random updates and queries", () => {
    const rng = createRng(2026);
    const n = 30;
    const bit = new guide.FenwickTree(n);
    const arr = new Array<number>(n).fill(0);

    for (let step = 0; step < 120; step++) {
      const idx = randInt(rng, 0, n - 1);
      const delta = randInt(rng, -50, 50);
      bit.add(idx, delta);
      arr[idx] += delta;

      const l = randInt(rng, 0, n - 1);
      const r = randInt(rng, l, n - 1);
      let expected = 0;
      for (let i = l; i <= r; i++) expected += arr[i];
      expect(bit.rangeSum(l, r)).toBe(expected);
    }
  });

  test("BloomFilter preserves zero false negatives and bounded false positive rate", () => {
    const bf = new guide.BloomFilter(500, 0.02);
    for (let i = 0; i < 500; i++) bf.add(`inserted-${i}`);

    // Hard invariant: zero false negatives
    for (let i = 0; i < 500; i++) {
      expect(bf.mightContain(`inserted-${i}`)).toBe(true);
    }

    // Statistical check: false positive rate on unseen keys stays low (< 6% margin on 2% target)
    let falsePositives = 0;
    for (let i = 0; i < 1000; i++) {
      if (bf.mightContain(`absent-${i}`)) falsePositives++;
    }
    expect(falsePositives / 1000).toBeLessThan(0.06);
  });

  test("approximateVertexCover covers every edge and satisfies ALG <= 2 * OPT", () => {
    const rng = createRng(777);
    for (let trial = 0; trial < 30; trial++) {
      const n = randInt(rng, 4, 10);
      const edges: Array<[number, number]> = [];
      for (let u = 0; u < n; u++) {
        for (let v = u + 1; v < n; v++) {
          if (rng() < 0.35) edges.push([u, v]);
        }
      }

      const cover: number[] = guide.approximateVertexCover(n, edges);
      const coverSet = new Set(cover);
      // Verify R(x, w): every edge has at least one endpoint in cover
      for (const [u, v] of edges) {
        expect(coverSet.has(u) || coverSet.has(v)).toBe(true);
      }

      // Compute exact OPT via brute-force bitmask
      let opt = n;
      for (let mask = 0; mask < 1 << n; mask++) {
        let size = 0;
        for (let i = 0; i < n; i++) if (mask & (1 << i)) size++;
        if (size >= opt) continue;
        const ok = edges.every(([u, v]) => ((mask >> u) & 1) === 1 || ((mask >> v) & 1) === 1);
        if (ok) opt = size;
      }

      expect(cover.length).toBeLessThanOrEqual(2 * opt);
    }
  });
});
