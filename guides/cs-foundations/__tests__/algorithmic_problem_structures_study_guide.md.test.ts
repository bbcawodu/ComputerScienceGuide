import * as fs from "fs";
import * as path from "path";
import * as vm from "vm";
import { transformSync } from "@babel/core";

const GUIDE_PATH = path.join(__dirname, "..", "algorithmic_problem_structures_study_guide.md");
const GUIDE_TEXT = fs.readFileSync(GUIDE_PATH, "utf8");

interface DynamicModuleValue {
  (...args: readonly unknown[]): unknown;
  new (...args: readonly unknown[]): DynamicModuleValue;
  readonly [key: string]: DynamicModuleValue;
}

function loadGuideExports(): Record<string, DynamicModuleValue> {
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
      MinHeap,
      shortestPathWithWitness,
      coinChangeWitness,
      dailyTemperatures,
      eraseOverlapIntervals,
      lowerBound,
      upperBound,
      searchRange,
      shortestGridPath,
      Trie,
      bellmanFord,
      kmpSearch,
      DisjointSetUnion,
      kruskalMST,
      FenwickTree,
      SegmentTree,
      LRUCache,
      MedianFinder,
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

  const vmModule: { exports: Record<string, DynamicModuleValue> } = { exports: {} };
  const sandbox: Record<string, unknown> = { module: vmModule, exports: vmModule.exports };
  vm.runInNewContext(transformed.code, sandbox);
  return vmModule.exports;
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
    expect(mermaidBlocks.length).toBeGreaterThanOrEqual(14);

    for (const block of mermaidBlocks) {
      expect(block).not.toMatch(/%%\{init:/);
      expect(block).not.toMatch(/<\/?b>/);
      expect(block).not.toMatch(/-\.\s*"[^"]*"\s*\.->/);
    }
  });

  test("all collapsible <details> diagnostic drills are balanced and complete", () => {
    const opens = (GUIDE_TEXT.match(/<details>/g) ?? []).length;
    const closes = (GUIDE_TEXT.match(/<\/details>/g) ?? []).length;
    expect(opens).toBe(11);
    expect(closes).toBe(opens);
  });

  test("companion anti-freeze guide links, tables, and notation stay in parity with the study guide", () => {
    const companionPath = path.join(__dirname, "..", "anti-freeze-interview-prep-guide.md");
    const companionText = fs.readFileSync(companionPath, "utf8");

    const slugify = (title: string): string =>
      title
        .trim()
        .toLowerCase()
        .replace(/`/g, "")
        .replace(/[^\w\s-]/g, "")
        .replace(/ /g, "-");

    const guideSlugs = new Set<string>();
    for (const line of GUIDE_TEXT.split(/\r?\n/)) {
      const m = line.match(/^#{1,6}\s+(.*)$/);
      if (m) guideSlugs.add(slugify(m[1]));
    }

    const crossLinks = Array.from(
      companionText.matchAll(/\]\(\.\/algorithmic_problem_structures_study_guide\.md#([^)]+)\)/g),
      (m) => m[1]
    );
    expect(crossLinks.length).toBeGreaterThanOrEqual(10);
    for (const anchor of crossLinks) {
      expect({ anchor, exists: guideSlugs.has(anchor) }).toEqual({ anchor, exists: true });
    }

    // Ensure legacy W_<=K(x) notation stays refactored to F_<=K(d)
    expect(companionText).not.toMatch(/W_≤K\(x\)/);

    // Check consistent table column counts in companion guide
    let currentCols: number | null = null;
    for (const line of companionText.split(/\r?\n/)) {
      if (line.trim().startsWith("|")) {
        const cols = (line.match(/(?<!\\)\|/g) ?? []).length - 1;
        if (currentCols === null) currentCols = cols;
        else expect(cols).toBe(currentCols);
      } else {
        currentCols = null;
      }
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

  test("constructSubsetSum returns valid witness satisfying R(d, w) on random inputs", () => {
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
        // Verify R(d, w): sum matches target and multiset is subset of nums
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

describe("Part 6: Teaching Examples 1–23 (Edge Cases, Witnesses & Oracles)", () => {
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

    expect(guide.maxPathSum(null)).toBeNull();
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

    const comboInput = [10, 1, 2, 7, 6, 1, 5];
    const combos: number[][] = guide.combinationSum2(comboInput, 8);
    expect(comboInput).toEqual([10, 1, 2, 7, 6, 1, 5]); // Must not mutate caller input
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
    // Verify R(d, w): valid edge chain with optimal cost 4
    let pathCost = 0;
    for (let i = 0; i < pathWitness.length - 1; i++) {
      const e = edges.find(([u, v]) => u === pathWitness[i] && v === pathWitness[i + 1]);
      expect(e).toBeDefined();
      pathCost += e![2];
    }
    expect(pathCost).toBe(4);
    expect(guide.shortestPathWithWitness(4, [[0, 1, 1]], 0, 3)).toEqual([]);

    // Verify MinHeap matches sorted extraction order on random values
    const rng = createRng(31415);
    const heap = new guide.MinHeap((a: number, b: number) => a - b);
    const vals = Array.from({ length: 150 }, () => randInt(rng, -500, 500));
    for (const v of vals) heap.push(v);
    const popped: number[] = [];
    while (heap.size > 0) popped.push(heap.pop());
    expect(popped).toEqual([...vals].sort((a, b) => a - b));

    // Verify heap-backed Dijkstra handles sparse n = 2000 graph cleanly
    const sparseEdges: Array<[number, number, number]> = [];
    for (let i = 0; i < 1999; i++) {
      sparseEdges.push([i, i + 1, 2]);
      if (i + 2 < 2000) sparseEdges.push([i, i + 2, 3]);
    }
    const sparsePath: number[] = guide.shortestPathWithWitness(2000, sparseEdges, 0, 1999);
    expect(sparsePath[0]).toBe(0);
    expect(sparsePath[sparsePath.length - 1]).toBe(1999);
    expect(sparsePath.length).toBe(1001); // 999 steps of +2 (cost 2997) + 1 step of +1 (cost 2) = 1000 edges

    const coins = [1, 2, 5];
    const coinWitness: number[] | null = guide.coinChangeWitness(coins, 11);
    expect(coinWitness).not.toBeNull();
    expect(coinWitness!.length).toBe(guide.coinChange(coins, 11));
    expect(coinWitness!.reduce((a, b) => a + b, 0)).toBe(11);
    for (const c of coinWitness!) expect(coins).toContain(c);
    expect(guide.coinChangeWitness([2], 3)).toBeNull();
  });

  test("Examples 17–18: Monotonic Stack & Greedy (Randomized Brute-Force Oracles)", () => {
    expect(guide.dailyTemperatures([])).toEqual([]);
    expect(guide.dailyTemperatures([73, 74, 75, 71, 69, 72, 76, 73])).toEqual([1, 1, 4, 2, 1, 1, 0, 0]);
    expect(guide.dailyTemperatures([80, 70, 60])).toEqual([0, 0, 0]);

    // Randomized O(N^2) oracle check for dailyTemperatures
    const rng = createRng(2027);
    for (let trial = 0; trial < 50; trial++) {
      const n = randInt(rng, 0, 25);
      const temps = Array.from({ length: n }, () => randInt(rng, 30, 50));
      const expected = new Array<number>(n).fill(0);
      for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
          if (temps[j] > temps[i]) {
            expected[i] = j - i;
            break;
          }
        }
      }
      expect(guide.dailyTemperatures(temps)).toEqual(expected);
    }

    // Deterministic + immutability checks for eraseOverlapIntervals
    const sampleIntervals: Array<[number, number]> = [
      [1, 2],
      [2, 3],
      [3, 4],
      [1, 3],
    ];
    expect(guide.eraseOverlapIntervals(sampleIntervals)).toBe(1);
    expect(sampleIntervals).toEqual([
      [1, 2],
      [2, 3],
      [3, 4],
      [1, 3],
    ]); // Must not mutate caller input
    expect(guide.eraseOverlapIntervals([])).toBe(0);
    expect(guide.eraseOverlapIntervals([[1, 2]])).toBe(0);

    // Randomized exact 2^N bitmask oracle check for eraseOverlapIntervals
    for (let trial = 0; trial < 50; trial++) {
      const n = randInt(rng, 0, 10);
      const intervals: Array<[number, number]> = Array.from({ length: n }, () => {
        const start = randInt(rng, -5, 10);
        const end = start + randInt(rng, 1, 6);
        return [start, end];
      });

      let maxKept = 0;
      for (let mask = 0; mask < 1 << n; mask++) {
        const chosen: Array<[number, number]> = [];
        for (let i = 0; i < n; i++) if (mask & (1 << i)) chosen.push(intervals[i]);
        if (chosen.length <= maxKept) continue;
        chosen.sort((a, b) => a[0] - b[0]);
        let valid = true;
        for (let i = 1; i < chosen.length; i++) {
          if (chosen[i][0] < chosen[i - 1][1]) {
            valid = false;
            break;
          }
        }
        if (valid) maxKept = chosen.length;
      }

      expect(guide.eraseOverlapIntervals(intervals)).toBe(n - maxKept);
    }
  });

  test("Examples 19–21: Binary Search Bounds, Grid BFS & Trie (Randomized Oracles)", () => {
    // Example 19: lowerBound, upperBound, searchRange
    expect(guide.searchRange([], 5)).toEqual([-1, -1]);
    expect(guide.searchRange([5, 7, 7, 8, 8, 10], 8)).toEqual([3, 4]);
    expect(guide.searchRange([5, 7, 7, 8, 8, 10], 6)).toEqual([-1, -1]);
    expect(guide.searchRange([1.5, 2.5, 2.5, 3.0], 2.5)).toEqual([1, 2]);

    const rng = createRng(9001);
    for (let trial = 0; trial < 80; trial++) {
      const n = randInt(rng, 0, 30);
      const nums = Array.from({ length: n }, () => randInt(rng, -5, 10)).sort((a, b) => a - b);
      const target = randInt(rng, -6, 11);
      const first = nums.indexOf(target);
      const last = nums.lastIndexOf(target);
      expect(guide.searchRange(nums, target)).toEqual([first, last]);
      const expectedLB = nums.findIndex((v) => v >= target);
      expect(guide.lowerBound(nums, target)).toBe(expectedLB === -1 ? n : expectedLB);
      const expectedUB = nums.findIndex((v) => v > target);
      expect(guide.upperBound(nums, target)).toBe(expectedUB === -1 ? n : expectedUB);
    }

    // Example 20: shortestGridPath (immutability + Bellman-Ford oracle)
    expect(guide.shortestGridPath([])).toBe(-1);
    expect(guide.shortestGridPath([[0]])).toBe(0);
    expect(guide.shortestGridPath([[1]])).toBe(-1);
    const sampleGrid = [
      [0, 0, 0],
      [1, 1, 0],
      [0, 0, 0],
    ];
    expect(guide.shortestGridPath(sampleGrid)).toBe(4);
    expect(sampleGrid).toEqual([
      [0, 0, 0],
      [1, 1, 0],
      [0, 0, 0],
    ]); // Must not mutate caller grid

    for (let trial = 0; trial < 40; trial++) {
      const rows = randInt(rng, 1, 7);
      const cols = randInt(rng, 1, 7);
      const grid = Array.from({ length: rows }, () =>
        Array.from({ length: cols }, () => (rng() < 0.28 ? 1 : 0))
      );
      // Naive Bellman-Ford relaxation oracle on unweighted grid
      const dist = Array.from({ length: rows }, () => new Array<number>(cols).fill(Infinity));
      if (grid[0][0] === 0) dist[0][0] = 0;
      const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
      for (let relax = 0; relax < rows * cols; relax++) {
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            if (dist[r][c] === Infinity) continue;
            for (const [dr, dc] of dirs) {
              const nr = r + dr;
              const nc = c + dc;
              if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] === 0) {
                if (dist[r][c] + 1 < dist[nr][nc]) dist[nr][nc] = dist[r][c] + 1;
              }
            }
          }
        }
      }
      const expected = dist[rows - 1][cols - 1] === Infinity ? -1 : dist[rows - 1][cols - 1];
      expect(guide.shortestGridPath(grid)).toBe(expected);
    }

    // Example 21: Trie randomized oracle against reference Set
    const trie = new guide.Trie();
    const refSet = new Set<string>();
    const alphabet = "abcd";
    trie.insert("");
    refSet.add("");
    for (let step = 0; step < 120; step++) {
      const len = randInt(rng, 1, 5);
      let s = "";
      for (let i = 0; i < len; i++) s += alphabet[randInt(rng, 0, alphabet.length - 1)];
      if (rng() < 0.45) {
        trie.insert(s);
        refSet.add(s);
      } else {
        expect(trie.search(s)).toBe(refSet.has(s));
        let hasPrefix = false;
        for (const word of refSet) {
          if (word.startsWith(s)) {
            hasPrefix = true;
            break;
          }
        }
        expect(trie.startsWith(s)).toBe(hasPrefix);
      }
    }
  });

  test("Examples 22–23: Bellman-Ford & KMP String Matching (Edge Cases & Randomized Oracles)", () => {
    // Example 22: Bellman-Ford edge cases
    expect(guide.bellmanFord(3, [[0, 1, 4], [0, 2, 5], [2, 1, -3]], 0)).toEqual([0, 2, 5]);
    expect(guide.bellmanFord(3, [[0, 1, 1], [1, 2, -2], [2, 0, 0]], 0)).toBeNull(); // Reachable neg cycle
    expect(guide.bellmanFord(1, [[0, 0, -1]], 0)).toBeNull(); // Self-loop neg cycle at source
    expect(guide.bellmanFord(4, [[0, 1, 5], [2, 3, -4], [3, 2, -4]], 0)).toEqual([0, 5, Infinity, Infinity]); // Unreachable neg cycle

    // Randomized Bellman-Ford vs. independent Floyd-Warshall oracle
    const rng = createRng(6060);
    for (let trial = 0; trial < 40; trial++) {
      const n = randInt(rng, 2, 7);
      const edges: Array<[number, number, number]> = [];
      const fw: number[][] = Array.from({ length: n }, (_, i) =>
        Array.from({ length: n }, (_, j) => (i === j ? 0 : Infinity))
      );
      for (let u = 0; u < n; u++) {
        for (let v = 0; v < n; v++) {
          if (u !== v && rng() < 0.35) {
            const wt = randInt(rng, -3, 10);
            edges.push([u, v, wt]);
            if (wt < fw[u][v]) fw[u][v] = wt;
          }
        }
      }
      for (let k = 0; k < n; k++) {
        for (let i = 0; i < n; i++) {
          if (fw[i][k] === Infinity) continue;
          for (let j = 0; j < n; j++) {
            if (fw[k][j] === Infinity) continue;
            if (fw[i][k] + fw[k][j] < fw[i][j]) fw[i][j] = fw[i][k] + fw[k][j];
          }
        }
      }
      let hasReachableNegCycle = false;
      for (let v = 0; v < n; v++) {
        if (fw[0][v] !== Infinity && fw[v][v] < 0) {
          hasReachableNegCycle = true;
          break;
        }
      }
      const actual = guide.bellmanFord(n, edges, 0);
      if (hasReachableNegCycle) {
        expect(actual).toBeNull();
      } else {
        expect(actual).toEqual(fw[0]);
      }
    }

    // Example 23: KMP edge cases + randomized binary-alphabet oracle
    expect(guide.kmpSearch("ababa", "aba")).toEqual([0, 2]);
    expect(guide.kmpSearch("aaaa", "aa")).toEqual([0, 1, 2]);
    expect(guide.kmpSearch("abc", "")).toEqual([]);
    expect(guide.kmpSearch("ab", "abc")).toEqual([]);

    const rngKmp = createRng(7070);
    for (let trial = 0; trial < 60; trial++) {
      const textLen = randInt(rngKmp, 0, 40);
      const patLen = randInt(rngKmp, 1, 6);
      let text = "";
      let pat = "";
      for (let i = 0; i < textLen; i++) text += rngKmp() < 0.5 ? "a" : "b";
      for (let i = 0; i < patLen; i++) pat += rngKmp() < 0.5 ? "a" : "b";

      const expected: number[] = [];
      for (let i = 0; i + patLen <= textLen; i++) {
        if (text.slice(i, i + patLen) === pat) expected.push(i);
      }
      expect(guide.kmpSearch(text, pat)).toEqual(expected);
    }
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

  test("kruskalMST matches Prim oracle, handles disconnected/negative graphs, and preserves input", () => {
    expect(guide.kruskalMST(0, [])).toBe(0);
    expect(guide.kruskalMST(1, [])).toBe(0);
    expect(guide.kruskalMST(3, [[0, 1, 5]])).toBeNull(); // Disconnected

    const edgesInput: Array<[number, number, number]> = [
      [0, 1, 4],
      [1, 2, -2],
      [0, 2, 1],
      [0, 0, -10], // Self-loop must be ignored
    ];
    expect(guide.kruskalMST(3, edgesInput)).toBe(-1);
    expect(edgesInput).toEqual([
      [0, 1, 4],
      [1, 2, -2],
      [0, 2, 1],
      [0, 0, -10],
    ]); // Must not mutate caller input

    // Randomized oracle comparing Kruskal against dense O(V^2) Prim
    const rng = createRng(4242);
    for (let trial = 0; trial < 40; trial++) {
      const n = randInt(rng, 2, 10);
      const edges: Array<[number, number, number]> = [];
      const adj: Array<Array<[number, number]>> = Array.from({ length: n }, () => []);
      for (let u = 0; u < n; u++) {
        for (let v = u + 1; v < n; v++) {
          if (rng() < 0.45) {
            const wt = randInt(rng, -10, 20);
            edges.push([u, v, wt]);
            adj[u].push([v, wt]);
            adj[v].push([u, wt]);
          }
        }
      }

      // Prim's oracle
      const inMST = new Array<boolean>(n).fill(false);
      const key = new Array<number>(n).fill(Infinity);
      key[0] = 0;
      let primTotal = 0;
      let reached = 0;
      for (let step = 0; step < n; step++) {
        let u = -1;
        for (let i = 0; i < n; i++) {
          if (!inMST[i] && (u === -1 || key[i] < key[u])) u = i;
        }
        if (u === -1 || key[u] === Infinity) break;
        inMST[u] = true;
        primTotal += key[u];
        reached++;
        for (const [v, wt] of adj[u]) {
          if (!inMST[v] && wt < key[v]) key[v] = wt;
        }
      }
      const expected = reached === n ? primTotal : null;
      expect(guide.kruskalMST(n, edges)).toBe(expected);
    }
  });

  test("SegmentTree matches naive range min and non-commutative string concatenation", () => {
    const rng = createRng(8888);
    const n = 25;
    const arr = Array.from({ length: n }, () => randInt(rng, -100, 100));
    const minSeg = new guide.SegmentTree(arr, (a: number, b: number) => Math.min(a, b), Infinity);

    for (let step = 0; step < 150; step++) {
      if (rng() < 0.4) {
        const idx = randInt(rng, 0, n - 1);
        const val = randInt(rng, -100, 100);
        arr[idx] = val;
        minSeg.update(idx, val);
      } else {
        const l = randInt(rng, 0, n - 1);
        const r = randInt(rng, l, n - 1);
        let expected = Infinity;
        for (let i = l; i <= r; i++) expected = Math.min(expected, arr[i]);
        expect(minSeg.query(l, r)).toBe(expected);
      }
    }

    // Non-commutative associative check (string concatenation preserves exact left-to-right order)
    const chars = ["a", "b", "c", "d", "e", "f", "g"];
    const strSeg = new guide.SegmentTree(chars, (a: string, b: string) => a + b, "");
    expect(strSeg.query(1, 5)).toBe("bcdef");
    strSeg.update(3, "Z");
    expect(strSeg.query(0, 6)).toBe("abcZefg");
    expect(strSeg.query(3, 2)).toBe("");
  });

  test("LRUCache matches naive recency-list oracle across random get/put sequences", () => {
    const zeroCache = new guide.LRUCache(0);
    zeroCache.put("a", 1);
    expect(zeroCache.get("a")).toBeUndefined();

    const rng = createRng(5555);
    for (const cap of [1, 3, 5]) {
      const cache = new guide.LRUCache(cap);
      const ref: Array<[number, number]> = []; // Front = MRU, Back = LRU

      for (let step = 0; step < 120; step++) {
        const key = randInt(rng, 0, cap + 3);
        if (rng() < 0.5) {
          const val = randInt(rng, 0, 100);
          cache.put(key, val);
          const idx = ref.findIndex(([k]) => k === key);
          if (idx !== -1) ref.splice(idx, 1);
          else if (ref.length >= cap) ref.pop();
          ref.unshift([key, val]);
        } else {
          const idx = ref.findIndex(([k]) => k === key);
          let expected: number | undefined = undefined;
          if (idx !== -1) {
            const [entry] = ref.splice(idx, 1);
            ref.unshift(entry);
            expected = entry[1];
          }
          expect(cache.get(key)).toBe(expected);
        }
      }
    }
  });

  test("MedianFinder matches naive sorted-array oracle across random streams", () => {
    const mf = new guide.MedianFinder();
    expect(mf.findMedian()).toBeNull(); // Empty sentinel

    const rng = createRng(9191);
    const seen: number[] = [];
    for (let step = 0; step < 120; step++) {
      const val = randInt(rng, -50, 50);
      mf.addNum(val);
      seen.push(val);
      const sorted = [...seen].sort((a, b) => a - b);
      const mid = sorted.length >>> 1;
      const expected =
        sorted.length % 2 === 1 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
      expect(mf.findMedian()).toBe(expected);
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
      // Verify R(d, w): every edge has at least one endpoint in cover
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

    // Self-loop edge must not push duplicate vertex entries
    const selfLoopCover: number[] = guide.approximateVertexCover(3, [[1, 1], [0, 2]]);
    expect(selfLoopCover).toEqual([1, 0, 2]);
    expect(new Set(selfLoopCover).size).toBe(selfLoopCover.length);
  });
});
