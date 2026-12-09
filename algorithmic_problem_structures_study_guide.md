# Algorithmic Problem Structures & Computational Complexity Study Guide (v5)

A comprehensive architectural reference for classifying algorithmic problems along two orthogonal axes—**Input Topology** and **Output Requirement**—paired with mathematical invariants, canonical strategies, asymptotic complexity bounds, and production-grade TypeScript implementations.

---

## Table of Contents

1. [Part 1: Classification by Input Topology (Data Structure & Geometry)](#part-1-classification-by-input-topology-data-structure--geometry)
   - [Visual Taxonomy: Input Topology](#visual-taxonomy-input-topology)
   - [Deep Dive: The 5 Structural Classes](#deep-dive-the-5-structural-classes)
2. [Part 2: Classification by Output Requirement (Computational Problem Types)](#part-2-classification-by-output-requirement-computational-problem-types)
   - [Visual Taxonomy: Output Requirements](#visual-taxonomy-output-requirements)
   - [Deep Dive: The 6 Computational Problem Classes](#deep-dive-the-6-computational-problem-classes)
3. [Part 3: TypeScript Skeletons for Output Requirement Patterns](#part-3-typescript-skeletons-for-output-requirement-patterns)
4. [Part 4: 2D Synthesis Matrix (Input Topology x Output Requirement)](#part-4-2d-synthesis-matrix-input-topology-x-output-requirement)
   - [Visual Bridge: Connecting Input Structure to Output Strategy](#visual-bridge-connecting-input-structure-to-output-strategy)
   - [Master Synthesis & Complexity Matrix](#master-synthesis--complexity-matrix)
5. [Part 5: TypeScript Deep Dives into Foundational Teaching Examples](#part-5-typescript-deep-dives-into-foundational-teaching-examples)
   - [5.1 Input Topology Teaching Examples](#51-input-topology-teaching-examples)
   - [5.2 Output Requirement Teaching Examples](#52-output-requirement-teaching-examples)
6. [Part 6: Tactical Reductions & Interview Playbook](#part-6-tactical-reductions--interview-playbook)

---

## Part 1: Classification by Input Topology (Data Structure & Geometry)

The **Input Topology** describes the mathematical shape of the state space, how elements relate spatially or relationally, and what invariants govern transitions between states.

### Visual Taxonomy: Input Topology

```mermaid
flowchart TD
    Root[Input Topology Classification]

    Root --> C1[1. Linear and Ordered Sequences]
    Root --> C2[2. Graph and Relational Networks]
    Root --> C3[3. Multi-Stage Optimization]
    Root --> C4[4. Combinatorial and Constraint Spaces]
    Root --> C5[5. Dynamic and Streaming Data]

    subgraph Linear["1. Linear and Ordered Sequences"]
        C1 --> S1A[Sliding Window and Two Pointers]
        C1 --> S1B[Monotonic Stack and Prefix Sums]
        S1A --> E1A[Longest Substring Without Repeating]
        S1B --> E1B[Largest Rectangle in Histogram]
        S1B --> E1C[Subarray Sum Equals K]
    end

    subgraph Graphs["2. Graph and Relational Networks"]
        C2 --> S2A[BFS, DFS and Dijkstra]
        C2 --> S2B[Topological Sort and Union-Find]
        S2A --> E2A[Number of Islands]
        S2A --> E2B[Network Delay Time]
        S2B --> E2C[Course Schedule]
        S2B --> E2D[Redundant Connection]
    end

    subgraph MultiStage["3. Multi-Stage Optimization"]
        C3 --> S3A[Dynamic Programming]
        C3 --> S3B[Greedy Algorithms]
        S3A --> E3A[Coin Change]
        S3A --> E3B[Edit Distance]
        S3B --> E3C[Jump Game and Merge Intervals]
    end

    subgraph Combinatorial["4. Combinatorial and Constraint Spaces"]
        C4 --> S4A[Backtracking and Branch-and-Bound]
        C4 --> S4B[Parametric Binary Search]
        S4A --> E4A[N-Queens]
        S4A --> E4B[Subsets II]
        S4B --> E4C[Split Array Largest Sum]
    end

    subgraph Streaming["5. Dynamic and Streaming Data"]
        C5 --> S5A[Heaps and Order Statistics]
        C5 --> S5B[Tries and Segment Trees]
        S5A --> E5A[Find Median from Data Stream]
        S5B --> E5B[Implement Trie]
        S5B --> E5C[Range Sum Query Mutable]
    end
```

---

### Deep Dive: The 5 Structural Classes

#### 1. Linear & Ordered Sequences
* **Structural Nature:** 1D arrays, strings, or intervals with strict positional indexing and spatial locality.
* **Core Mathematical Invariant:** **Monotonicity & Prefix Invertibility.** Moving a boundary pointer (`left` or `right`) monotonically expands or shrinks a window property, or cumulative prefix values allow O(1) range difference queries (`P[j] - P[i]`).
* **Canonical Strategies:** Two Pointers, Sliding Window, Monotonic Stack/Deque, Prefix Sums.
* **Foundational Teaching Examples:**
  1. **Longest Substring Without Repeating Characters:** Variable sliding window maintaining a set/map of unique characters.
  2. **Largest Rectangle in Histogram:** Monotonic increasing stack resolving previous/next smaller boundaries in O(N).
  3. **Subarray Sum Equals K:** Prefix sum hash map turning O(N^2) range checks into O(1) complement lookups.

#### 2. Graph & Relational Networks
* **Structural Nature:** Entities connected by arbitrary pairwise relationships (directed/undirected, weighted/unweighted, cyclic/acyclic).
* **Core Mathematical Invariant:** **Reachability & Cut Properties.** Every vertex reachable from a source is visited once via frontier expansion (BFS/DFS); in DAGs, every edge `(u, v)` satisfies `pos(u) < pos(v)` in topological order; in weighted graphs with non-negative edges, greedy frontier relaxation guarantees shortest paths.
* **Canonical Strategies:** BFS/DFS, Dijkstra's Algorithm, Topological Sort (Kahn's), Disjoint Set Union (Union-Find).
* **Foundational Teaching Examples:**
  4. **Number of Islands:** Implicit 2D grid connected components via DFS/BFS.
  5. **Course Schedule:** Cycle detection and dependency ordering in a Directed Acyclic Graph (DAG).
  6. **Network Delay Time:** Single-source shortest paths on non-negative weighted edges via Dijkstra.
  7. **Redundant Connection:** Incremental cycle detection via Union-Find with path compression.

#### 3. Multi-Stage Optimization
* **Structural Nature:** Sequential decision processes where an early choice alters the available state space for subsequent steps.
* **Core Mathematical Invariant:** **Optimal Substructure & Overlapping Subproblems.** The global optimum can be constructed from optimal solutions to smaller subproblems. When the *Greedy Choice Property* also holds, local optima never need to be reconsidered.
* **Canonical Strategies:** Dynamic Programming (Top-Down Memoization / Bottom-Up Tabulation), Greedy Algorithms.
* **Foundational Teaching Examples:**
  8. **Coin Change:** 1D unbounded knapsack DP over target remainder states.
  9. **Edit Distance:** 2D sequence alignment DP comparing prefix transformations.
  10. **Jump Game / Merge Intervals:** Greedy frontier tracking and interval sorting.

#### 4. Combinatorial & Constraint Spaces
* **Structural Nature:** Exponential configuration spaces (subsets, permutations, board placements) governed by feasibility rules or minimax thresholds.
* **Core Mathematical Invariant:** **Symmetry Equivalence & Feasibility Monotonicity.** Equivalent branches can be pruned via sorting; infeasible partial assignments terminate entire recursion subtrees; monotonic feasibility predicates `isValid(x)` bisect answer ranges.
* **Canonical Strategies:** Backtracking with Branch-and-Bound, Parametric Binary Search (Binary Search on Answer).
* **Foundational Teaching Examples:**
  11. **N-Queens:** Constraint backtracking pruning row, column, and diagonal attacks.
  12. **Subsets II:** Equivalence-class pruning over sorted duplicate elements.
  13. **Split Array Largest Sum:** Parametric binary search over `[max(nums), sum(nums)]`.

#### 5. Dynamic & Streaming Data
* **Structural Nature:** Online data streams or mutable arrays where queries and updates interleave continuously.
* **Core Mathematical Invariant:** **Hierarchical Partial Aggregation.** Maintaining balanced tree invariants or prefix trees ensures both point mutations and range/order queries run in O(log N) or O(L) time.
* **Canonical Strategies:** Dual Priority Queues (Heaps), Tries (Prefix Trees), Segment Trees / Fenwick Trees (Binary Indexed Trees).
* **Foundational Teaching Examples:**
  14. **Find Median from Data Stream:** Max-heap (lower half) + Min-heap (upper half) invariant.
  15. **Implement Trie (Prefix Tree):** Multi-way character tree sharing common prefixes.
  16. **Range Sum Query - Mutable:** Fenwick Tree (BIT) maintaining partial prefix sums in O(log N).

---

## Part 2: Classification by Output Requirement (Computational Problem Types)

The **Output Requirement** defines the exact mathematical contract the algorithm must fulfill—ranging from returning a single bit (`boolean`) to enumerating structures or exploiting structural promises.

### Visual Taxonomy: Output Requirements

```mermaid
flowchart TD
    OutRoot[Output Requirement Classification]

    OutRoot --> O1[1. Decision Problem]
    OutRoot --> O2[2. Search Problem]
    OutRoot --> O3[3. Optimization Problem]
    OutRoot --> O4[4. Counting Problem]
    OutRoot --> O5[5. Function Problem]
    OutRoot --> O6[6. Promise Problem]

    subgraph Dec["1. Decision Problem"]
        O1 --> DInv[Invariant: Existential Short-Circuit]
        DInv --> DStrat[Strategy: Early-Exit BFS, DFS, Greedy]
        DStrat --> DEx[Example: Word Search and Jump Game]
    end

    subgraph Srch["2. Search Problem"]
        O2 --> SInv[Invariant: Witness Materialization]
        SInv --> SStrat[Strategy: Backtracking and Parent Pointers]
        SStrat --> SEx[Example: Sudoku Solver and Course Schedule II]
    end

    subgraph Opt["3. Optimization Problem"]
        O3 --> OInv[Invariant: Dominance and Optimal Substructure]
        OInv --> OStrat[Strategy: DP, Greedy, Parametric Search]
        OStrat --> OEx[Example: Trapping Rain Water and Edit Distance]
    end

    subgraph Cnt["4. Counting Problem"]
        O4 --> CInv[Invariant: Disjoint Partitioning and Addition Rule]
        CInv --> CStrat[Strategy: Additive DP and Prefix Maps]
        CStrat --> CEx[Example: Unique Paths and Subarray Sum Equals K]
    end

    subgraph Func["5. Function Problem"]
        O5 --> FInv[Invariant: Canonical Deterministic Mapping]
        FInv --> FStrat[Strategy: Simulation, Sorting, Heaps]
        FStrat --> FEx[Example: Merge Intervals and Median Stream]
    end

    subgraph Prom["6. Promise Problem"]
        O6 --> PInv[Invariant: Guaranteed Global Precondition]
        PInv --> PStrat[Strategy: Bisection and Algebraic Cancellation]
        PStrat --> PEx[Example: Find Peak Element and Single Number]
    end
```

---

### Deep Dive: The 6 Computational Problem Classes

#### 1. Decision Problem (`Input -> boolean`)
* **Contract:** Determine whether *at least one* valid configuration exists that satisfies all constraints.
* **Core Mathematical Invariant:** **Existential Short-Circuiting.** Because `Exists x: P(x)` becomes permanently `true` upon finding a single witness, the search space can terminate immediately without exploring remaining branches or comparing solution quality.
* **Canonical Strategies:** Early-exit DFS/BFS, Greedy reachability checks, Cycle detection.
* **Foundational Teaching Examples:**
  * **Word Search:** Grid backtracking that returns `true` on the first complete character path.
  * **Jump Game:** Greedy invariant tracking `maxReach >= i` across indices.

#### 2. Search Problem (`Input -> Witness | null`)
* **Contract:** Construct and return an explicit valid object (path, permutation, board, or index pair) rather than merely confirming existence.
* **Core Mathematical Invariant:** **Constructive Witness Materialization.** State transitions must preserve a back-reference, decision stack, or mutation trail so the valid configuration can be reconstructed once a terminal state is reached.
* **Canonical Strategies:** Backtracking with state rollback, BFS/Dijkstra with parent pointers, Kahn's Topological Sort output queue.
* **Foundational Teaching Examples:**
  * **Sudoku Solver:** Constraint-driven backtracking mutating a 9x9 board in place until all empty cells are filled.
  * **Course Schedule II:** Recording vertex pop order in Kahn's algorithm to produce a valid dependency schedule.

#### 3. Optimization Problem (`Input -> argmin / argmax f(x)`)
* **Contract:** Among all valid configurations, return the one that minimizes or maximizes an objective metric (cost, length, profit, capacity).
* **Core Mathematical Invariant:** **Dominance & Optimal Substructure.** Suboptimal prefixes or dominated states can be permanently discarded because no valid extension can beat an already-established better bound.
* **Canonical Strategies:** Dynamic Programming, Greedy Algorithms, Monotonic Two Pointers, Parametric Binary Search.
* **Foundational Teaching Examples:**
  * **Trapping Rain Water:** Two-pointer boundary dominance proving the shorter wall fixes trapped water volume.
  * **Edit Distance:** 2D DP table taking `min(insert, delete, replace)` at every character alignment.

#### 4. Counting Problem (`Input -> integer count`, Complexity Class `#P`)
* **Contract:** Return the exact cardinality of the set of all valid configurations without necessarily enumerating them.
* **Core Mathematical Invariant:** **Disjoint Partitioning (Addition Rule).** If a state space can be partitioned into mutually exclusive sub-cases, total valid configurations equal the sum of sub-case counts—allowing exponential paths to be compressed into scalar sums.
* **Canonical Strategies:** Additive Dynamic Programming, Prefix Sum + Hash Map frequency counting, Combinatorics.
* **Foundational Teaching Examples:**
  * **Unique Paths:** 2D DP summing `ways[r-1][c] + ways[r][c-1]` over disjoint grid arrivals.
  * **Subarray Sum Equals K:** Frequency hash map counting how many historical prefixes satisfy `prefix[j] - prefix[i] == k`.

#### 5. Function Problem (`Input -> Deterministic Canonical Output`)
* **Contract:** Map every input to a unique, well-defined output transformation (data structure query, merged intervals, sorted stream).
* **Core Mathematical Invariant:** **Canonical Normalization.** Sorting, heap ordering, or tree aggregation maps equivalent representations into a single deterministic output form.
* **Canonical Strategies:** Sorting + Linear Scan, Dual Heaps, Segment/Fenwick Trees, Deterministic Simulation.
* **Foundational Teaching Examples:**
  * **Merge Intervals:** Sorting intervals by start time establishes a canonical left-to-right merge order.
  * **Find Median from Data Stream:** Balancing two heaps maintains exact order statistics on every insertion.

#### 6. Promise Problem (`Promised Input -> Output`)
* **Contract:** The input is guaranteed to satisfy a strict structural precondition ("promise") that is not enforced by the type signature alone, allowing algorithms to skip general-case verification.
* **Core Mathematical Invariant:** **Guaranteed Global Precondition.** Local observations imply global properties (e.g., local slope implies a peak exists in that half; XOR cancellation isolates a unique unpaired element).
* **Canonical Strategies:** Modified Binary Search, Bitwise Algebraic Cancellation (XOR), Boyer-Moore Majority Voting.
* **Foundational Teaching Examples:**
  * **Find Peak Element:** Promise that `nums[i] != nums[i+1]` and boundaries are `-Infinity` guarantees binary search always finds a local maximum in O(log N).
  * **Single Number:** Promise that every element appears twice except one enables O(N) time, O(1) space XOR reduction.

---

## Part 3: TypeScript Skeletons for Output Requirement Patterns

Each template below isolates the structural control flow of its corresponding computational problem class.

```typescript
// ============================================================================
// 1. DECISION PROBLEM: Existential Short-Circuiting (Input -> boolean)
// ============================================================================
function solveDecision<State>(
  initialState: State,
  isGoal: (s: State) => boolean,
  getNeighbors: (s: State) => State[]
): boolean {
  const visited = new Set<string>();

  function dfs(current: State): boolean {
    if (isGoal(current)) return true; // Short-circuit immediately on first witness

    const key = JSON.stringify(current);
    if (visited.has(key)) return false;
    visited.add(key);

    for (const next of getNeighbors(current)) {
      if (dfs(next)) return true; // Propagate true upward without exploring siblings
    }
    return false;
  }

  return dfs(initialState);
}

// ============================================================================
// 2. SEARCH PROBLEM: Constructive Witness Materialization (Input -> Witness | null)
// ============================================================================
function solveSearch<Step, Candidate>(
  candidates: Candidate[],
  isValidStep: (path: Step[], candidate: Candidate) => boolean,
  isComplete: (path: Step[]) => boolean,
  toStep: (candidate: Candidate) => Step
): Step[] | null {
  const path: Step[] = [];

  function backtrack(): boolean {
    if (isComplete(path)) return true; // Freeze `path` as the valid witness

    for (const candidate of candidates) {
      if (!isValidStep(path, candidate)) continue; // Prune invalid branch

      path.push(toStep(candidate)); // Apply choice
      if (backtrack()) return true; // Witness found; unwind without popping
      path.pop(); // Backtrack state
    }
    return false;
  }

  return backtrack() ? path : null;
}

// ============================================================================
// 3. OPTIMIZATION PROBLEM: Parametric Search Reduction (Optimization -> Decision)
// ============================================================================
function solveOptimizationParametric(
  minBound: number,
  maxBound: number,
  isFeasible: (threshold: number) => boolean // Monotonic Decision Oracle
): number {
  let left = minBound;
  let right = maxBound;
  let bestAnswer = maxBound;

  while (left <= right) {
    const mid = left + Math.floor((right - left) / 2);

    if (isFeasible(mid)) {
      bestAnswer = mid; // Record valid bound
      right = mid - 1;  // Prune all larger bounds to minimize objective
    } else {
      left = mid + 1;   // Prune all smaller bounds; infeasible
    }
  }

  return bestAnswer;
}

// ============================================================================
// 4. COUNTING PROBLEM: Additive DP State Compression (Input -> number)
// ============================================================================
function solveCounting<State extends string | number>(
  initialState: State,
  isBaseSuccess: (s: State) => boolean,
  isBaseFailure: (s: State) => boolean,
  getTransitions: (s: State) => State[]
): number {
  const memo = new Map<State, number>();

  function countWays(state: State): number {
    if (isBaseSuccess(state)) return 1; // 1 valid path completed
    if (isBaseFailure(state)) return 0; // 0 valid paths along this branch
    if (memo.has(state)) return memo.get(state)!;

    let totalWays = 0;
    for (const nextState of getTransitions(state)) {
      totalWays += countWays(nextState); // Addition Rule over disjoint subproblems
    }

    memo.set(state, totalWays);
    return totalWays;
  }

  return countWays(initialState);
}

// ============================================================================
// 5. FUNCTION PROBLEM: Canonical Normalization (Input -> Canonical Output)
// ============================================================================
function solveFunctionCanonical<T>(
  items: T[],
  compareFn: (a: T, b: T) => number,
  reduceStep: (acc: T[], current: T) => T[]
): T[] {
  // Step 1: Enforce canonical ordering to eliminate arbitrary permutations
  const normalized = [...items].sort(compareFn);

  // Step 2: Deterministic single-pass reduction
  return normalized.reduce(reduceStep, []);
}

// ============================================================================
// 6. PROMISE PROBLEM: Local-to-Global Deduction (Promised Input -> Output)
// ============================================================================
function solvePromiseBisection(
  nums: number[],
  goRightPredicate: (nums: number[], mid: number) => boolean
): number {
  let left = 0;
  let right = nums.length - 1;

  // Global invariant guaranteed by problem promise ensures convergence without full scan
  while (left < right) {
    const mid = left + Math.floor((right - left) / 2);
    if (goRightPredicate(nums, mid)) {
      left = mid + 1;
    } else {
      right = mid;
    }
  }

  return left;
}
```

---

## Part 4: 2D Synthesis Matrix (Input Topology x Output Requirement)

Because **Input Topology** (data geometry) and **Output Requirement** (return contract) are orthogonal, any real-world problem sits at their intersection. Identifying both axes immediately tells you which algorithmic tool to deploy and what asymptotic bounds to expect.

### Visual Bridge: Connecting Input Structure to Output Strategy

```mermaid
flowchart LR
    subgraph Axis1["Axis 1: Input Topology"]
        I1[Linear Sequence]
        I2[Graph Network]
        I3[Multi-Stage Process]
        I4[Combinatorial Space]
        I5[Streaming Data]
    end

    subgraph Bridge["Synthesis Engine"]
        B1{Combine Structure + Contract}
    end

    subgraph Axis2["Axis 2: Output Requirement"]
        O1[Decision: Bool]
        O2[Search: Witness]
        O3[Optimization: Min/Max]
        O4[Counting: #Ways]
        O5[Function: Canonical]
        O6[Promise: Invariant]
    end

    I1 & I2 & I3 & I4 & I5 --> B1
    O1 & O2 & O3 & O4 & O5 & O6 --> B1

    B1 --> R1[Linear + Optimization -> Sliding Window / Monotonic Stack]
    B1 --> R2[Graph + Search -> TopoSort / BFS Parent Pointers]
    B1 --> R3[Multi-Stage + Counting -> Additive DP Table]
    B1 --> R4[Combinatorial + Optimization -> Parametric Binary Search]
    B1 --> R5[Linear + Promise -> O log N Bisection / O 1 XOR]
```

---

### Master Synthesis & Complexity Matrix

> **Notation Key:** `N` = input length / nodes, `E` = edges, `K` = target sum / capacity / window size, `S` = answer search range, `L` = string/word length. Space denotes **auxiliary space** (excluding output storage).

| Input Topology | Decision (`bool`) | Search (`Witness`) | Optimization (`Min / Max`) | Counting (`#Ways`) | Function (`Canonical`) | Promise (`Precondition`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1. Linear & Ordered Sequences** | **Contains Duplicate**<br>Time: `O(N)`<br>Space: `O(N)` | **Two Sum**<br>Time: `O(N)`<br>Space: `O(N)` | **Largest Rectangle in Histogram**<br>Time: `O(N)`<br>Space: `O(N)` | **Subarray Sum Equals K**<br>Time: `O(N)`<br>Space: `O(N)` | **Product of Array Except Self**<br>Time: `O(N)`<br>Space: `O(1)` | **Find Peak Element**<br>Time: `O(log N)`<br>Space: `O(1)` |
| **2. Graph & Relational Networks** | **Course Schedule**<br>Time: `O(V + E)`<br>Space: `O(V + E)` | **Course Schedule II**<br>Time: `O(V + E)`<br>Space: `O(V + E)` | **Network Delay Time**<br>Time: `O(E log V)`<br>Space: `O(V + E)` | **Number of Islands**<br>Time: `O(R * C)`<br>Space: `O(R * C)` | **Clone Graph**<br>Time: `O(V + E)`<br>Space: `O(V)` | **Find the Celebrity**<br>Time: `O(N)`<br>Space: `O(1)` |
| **3. Multi-Stage Optimization** | **Jump Game**<br>Time: `O(N)`<br>Space: `O(1)` | **Coin Change (Reconstruct)**<br>Time: `O(N * K)`<br>Space: `O(K)` | **Edit Distance**<br>Time: `O(M * N)`<br>Space: `O(min(M, N))` | **Unique Paths**<br>Time: `O(M * N)`<br>Space: `O(N)` | **Merge Intervals**<br>Time: `O(N log N)`<br>Space: `O(log N)` | **Best Time to Buy/Sell Stock II**<br>Time: `O(N)`<br>Space: `O(1)` |
| **4. Combinatorial & Constraints** | **Word Search**<br>Time: `O(R * C * 3^L)`<br>Space: `O(L)` | **Sudoku Solver**<br>Time: `O(9^E)`<br>Space: `O(E)` | **Split Array Largest Sum**<br>Time: `O(N log S)`<br>Space: `O(1)` | **Combination Sum IV**<br>Time: `O(N * K)`<br>Space: `O(K)` | **Subsets II**<br>Time: `O(N * 2^N)`<br>Space: `O(N)` | **Single Number**<br>Time: `O(N)`<br>Space: `O(1)` |
| **5. Dynamic & Streaming Data** | **Design Hit Counter (Threshold)**<br>Time: `O(1)` amort.<br>Space: `O(W)` | **LRU Cache (`get`)**<br>Time: `O(1)`<br>Space: `O(C)` | **Sliding Window Maximum**<br>Time: `O(N)`<br>Space: `O(K)` | **Range Sum Query (Count > X)**<br>Time: `O(log^2 N)`<br>Space: `O(N log N)` | **Find Median from Data Stream**<br>Time: `O(log N)`<br>Space: `O(N)` | **First Bad Version**<br>Time: `O(log N)`<br>Space: `O(1)` |

---

## Part 5: TypeScript Deep Dives into Foundational Teaching Examples

### 5.1 Input Topology Teaching Examples

#### 1. Longest Substring Without Repeating Characters *(Linear: Sliding Window)*
* **Invariant:** The window `[left, right]` always contains unique characters. When `s[right]` is already inside the window at index `prevIdx >= left`, jumping `left = prevIdx + 1` restores uniqueness in O(1) without scanning intermediate indices.
* **Complexity:** Time `O(N)` | Space `O(min(N, Sigma))` where `Sigma` is alphabet size.

```typescript
function lengthOfLongestSubstring(s: string): number {
  const lastSeen = new Map<string, number>();
  let maxLen = 0;
  let left = 0;

  for (let right = 0; right < s.length; right++) {
    const char = s[right];
    const prevIdx = lastSeen.get(char);

    // Prune all start positions <= prevIdx since they would include duplicate `char`
    if (prevIdx !== undefined && prevIdx >= left) {
      left = prevIdx + 1;
    }

    lastSeen.set(char, right);
    maxLen = Math.max(maxLen, right - left + 1);
  }

  return maxLen;
}
```

#### 2. Largest Rectangle in Histogram *(Linear: Monotonic Stack)*
* **Invariant:** Maintain a stack of bar indices with strictly increasing heights. When a shorter bar `heights[i]` arrives, it acts as the **first smaller bar to the right** for every taller bar popped from the stack, while the new stack top acts as the **first smaller bar to the left**.
* **Complexity:** Time `O(N)` (each index pushed/popped once) | Space `O(N)`.

```typescript
function largestRectangleArea(heights: number[]): number {
  const stack: number[] = []; // Stores indices of monotonically increasing heights
  let maxArea = 0;

  for (let i = 0; i <= heights.length; i++) {
    // Sentinel height 0 at i === heights.length flushes all remaining bars
    const currentHeight = i === heights.length ? 0 : heights[i];

    while (stack.length > 0 && currentHeight < heights[stack[stack.length - 1]]) {
      const height = heights[stack.pop()!];
      const leftBoundary = stack.length === 0 ? -1 : stack[stack.length - 1];
      const width = i - leftBoundary - 1;
      maxArea = Math.max(maxArea, height * width);
    }

    stack.push(i);
  }

  return maxArea;
}
```

#### 3. Subarray Sum Equals K *(Linear: Prefix Sum + Hash Map)*
* **Invariant:** `sum(i..j) = prefix[j] - prefix[i - 1]`. Finding subarrays ending at `j` with sum `k` is equivalent to counting historical prefixes equal to `prefix[j] - k`.
* **Complexity:** Time `O(N)` | Space `O(N)`.

```typescript
function subarraySum(nums: number[], k: number): number {
  const prefixCounts = new Map<number, number>([[0, 1]]);
  let currentPrefix = 0;
  let totalSubarrays = 0;

  for (const num of nums) {
    currentPrefix += num;
    const neededPrefix = currentPrefix - k;

    totalSubarrays += prefixCounts.get(neededPrefix) ?? 0;
    prefixCounts.set(currentPrefix, (prefixCounts.get(currentPrefix) ?? 0) + 1);
  }

  return totalSubarrays;
}
```

#### 4. Number of Islands *(Graph: Implicit Grid DFS)*
* **Invariant:** Each unvisited `'1'` initiates a connected component traversal. Mutating visited land to `'0'` acts as an O(1)-space visited set, guaranteeing every cell is processed once.
* **Complexity:** Time `O(R * C)` | Space `O(R * C)` worst-case recursion stack.

```typescript
function numIslands(grid: string[][]): number {
  if (grid.length === 0) return 0;
  const rows = grid.length;
  const cols = grid[0].length;
  let islands = 0;

  function sinkIsland(r: number, c: number): void {
    if (r < 0 || r >= rows || c < 0 || c >= cols || grid[r][c] === "0") return;
    grid[r][c] = "0"; // Mark visited in place
    sinkIsland(r + 1, c);
    sinkIsland(r - 1, c);
    sinkIsland(r, c + 1);
    sinkIsland(r, c - 1);
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === "1") {
        islands++;
        sinkIsland(r, c);
      }
    }
  }

  return islands;
}
```

#### 5. Course Schedule *(Graph: Topological Sort / Kahn's Algorithm)*
* **Invariant:** A directed graph has a valid dependency ordering if and only if it is a DAG. Repeatedly peeling vertices with `inDegree === 0` visits all `V` vertices iff no directed cycle exists.
* **Complexity:** Time `O(V + E)` | Space `O(V + E)`.

```typescript
function canFinish(numCourses: number, prerequisites: number[][]): boolean {
  const adj: number[][] = Array.from({ length: numCourses }, () => []);
  const inDegree = new Array<number>(numCourses).fill(0);

  for (const [course, prereq] of prerequisites) {
    adj[prereq].push(course);
    inDegree[course]++;
  }

  const queue: number[] = [];
  for (let i = 0; i < numCourses; i++) {
    if (inDegree[i] === 0) queue.push(i);
  }

  let completed = 0;
  let head = 0; // O(1) pointer queue instead of Array.shift()

  while (head < queue.length) {
    const curr = queue[head++];
    completed++;

    for (const next of adj[curr]) {
      inDegree[next]--;
      if (inDegree[next] === 0) queue.push(next);
    }
  }

  return completed === numCourses;
}
```

#### 6. Network Delay Time *(Graph: Dijkstra's Shortest Path)*
* **Invariant:** With strictly non-negative edge weights, popping the unvisited node `u` with the minimum tentative distance guarantees `dist[u]` is final and cannot be improved by any future path.
* **Complexity:** Time `O(E log V)` | Space `O(V + E)`.

```typescript
function networkDelayTime(times: number[][], n: number, k: number): number {
  const adj: Array<Array<[number, number]>> = Array.from({ length: n + 1 }, () => []);
  for (const [u, v, w] of times) adj[u].push([v, w]);

  const dist = new Array<number>(n + 1).fill(Infinity);
  dist[k] = 0;

  // Min-heap of [distance, node]
  const minHeap: Array<[number, number]> = [[0, k]];

  while (minHeap.length > 0) {
    minHeap.sort((a, b) => a[0] - b[0]); // Replace with binary heap in prod for O(log V)
    const [d, u] = minHeap.shift()!;

    if (d > dist[u]) continue; // Stale heap entry pruned

    for (const [v, weight] of adj[u]) {
      if (dist[u] + weight < dist[v]) {
        dist[v] = dist[u] + weight;
        minHeap.push([dist[v], v]);
      }
    }
  }

  let maxDelay = 0;
  for (let i = 1; i <= n; i++) {
    if (dist[i] === Infinity) return -1;
    maxDelay = Math.max(maxDelay, dist[i]);
  }
  return maxDelay;
}
```

#### 7. Redundant Connection *(Graph: Disjoint Set Union / Union-Find)*
* **Invariant:** Adding edges one by one to an acyclic forest creates a cycle at the exact edge `(u, v)` where `find(u) === find(v)` already holds.
* **Complexity:** Time `O(N * alpha(N))` (nearly `O(N)`) | Space `O(N)`.

```typescript
function findRedundantConnection(edges: number[][]): number[] {
  const parent = Array.from({ length: edges.length + 1 }, (_, i) => i);

  function find(x: number): number {
    if (parent[x] !== x) {
      parent[x] = find(parent[x]); // Path compression
    }
    return parent[x];
  }

  for (const [u, v] of edges) {
    const rootU = find(u);
    const rootV = find(v);
    if (rootU === rootV) return [u, v]; // Cycle detected
    parent[rootU] = rootV;
  }

  return [];
}
```

#### 8. Coin Change *(Multi-Stage: 1D Unbounded Knapsack DP)*
* **Invariant:** `dp[a]` stores the minimum coins required to form amount `a`. Every optimal solution for `a` ends with one coin `c`, reducing to `1 + dp[a - c]`.
* **Complexity:** Time `O(amount * coins.length)` | Space `O(amount)`.

```typescript
function coinChange(coins: number[], amount: number): number {
  const dp = new Array<number>(amount + 1).fill(Infinity);
  dp[0] = 0;

  for (let a = 1; a <= amount; a++) {
    for (const coin of coins) {
      if (a - coin >= 0) {
        dp[a] = Math.min(dp[a], dp[a - coin] + 1);
      }
    }
  }

  return dp[amount] === Infinity ? -1 : dp[amount];
}
```

#### 9. Edit Distance *(Multi-Stage: 2D Sequence Alignment DP)*
* **Invariant:** `dp[i][j]` represents the minimum operations to convert `word1[0..i-1]` to `word2[0..j-1]`. Matching characters require zero cost (`dp[i-1][j-1]`); mismatches take `1 + min(insert, delete, replace)`.
* **Complexity:** Time `O(M * N)` | Space `O(M * N)` (reducible to `O(min(M, N))`).

```typescript
function minDistance(word1: string, word2: string): number {
  const m = word1.length;
  const n = word2.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => new Array<number>(n + 1).fill(0));

  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (word1[i - 1] === word2[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1];
      } else {
        dp[i][j] = 1 + Math.min(
          dp[i - 1][j],     // Delete
          dp[i][j - 1],     // Insert
          dp[i - 1][j - 1]  // Replace
        );
      }
    }
  }

  return dp[m][n];
}
```

#### 10. Merge Intervals *(Multi-Stage: Canonical Sorting + Greedy)*
* **Invariant:** Once sorted by `start` time, any interval overlapping with the active merged interval must appear immediately next. If `next.start > current.end`, no future interval can ever overlap `current`.
* **Complexity:** Time `O(N log N)` | Space `O(log N)` for sorting.

```typescript
function mergeIntervals(intervals: number[][]): number[][] {
  if (intervals.length <= 1) return intervals;

  intervals.sort((a, b) => a[0] - b[0]);
  const merged: number[][] = [intervals[0]];

  for (let i = 1; i < intervals.length; i++) {
    const last = merged[merged.length - 1];
    const curr = intervals[i];

    if (curr[0] <= last[1]) {
      last[1] = Math.max(last[1], curr[1]); // Extend boundary greedily
    } else {
      merged.push(curr);
    }
  }

  return merged;
}
```

#### 11. N-Queens *(Combinatorial: Constraint Backtracking)*
* **Invariant:** Placing one queen per row reduces the search from `N^2` cells to `N` choices per row. Tracking `cols`, `diag1 (r - c)`, and `diag2 (r + c)` in O(1) sets prunes invalid placements immediately.
* **Complexity:** Time `O(N!)` | Space `O(N)`.

```typescript
function solveNQueens(n: number): string[][] {
  const results: string[][] = [];
  const cols = new Set<number>();
  const diag1 = new Set<number>(); // r - c
  const diag2 = new Set<number>(); // r + c
  const board: string[][] = Array.from({ length: n }, () => new Array<string>(n).fill("."));

  function backtrack(row: number): void {
    if (row === n) {
      results.push(board.map((r) => r.join("")));
      return;
    }

    for (let col = 0; col < n; col++) {
      if (cols.has(col) || diag1.has(row - col) || diag2.has(row + col)) continue;

      cols.add(col);
      diag1.add(row - col);
      diag2.add(row + col);
      board[row][col] = "Q";

      backtrack(row + 1);

      board[row][col] = ".";
      cols.delete(col);
      diag1.delete(row - col);
      diag2.delete(row + col);
    }
  }

  backtrack(0);
  return results;
}
```

#### 12. Subsets II *(Combinatorial: Symmetry / Equivalence Pruning)*
* **Invariant:** Sorting groups identical values adjacently. At any recursion depth `start`, skipping `nums[i] === nums[i - 1]` for `i > start` prevents generating duplicate subtrees while still allowing identical elements at deeper recursion levels.
* **Complexity:** Time `O(N * 2^N)` | Space `O(N)`.

```typescript
function subsetsWithDup(nums: number[]): number[][] {
  nums.sort((a, b) => a - b);
  const results: number[][] = [];
  const path: number[] = [];

  function backtrack(start: number): void {
    results.push([...path]);

    for (let i = start; i < nums.length; i++) {
      // Prune symmetric duplicate branch at the same decision level
      if (i > start && nums[i] === nums[i - 1]) continue;

      path.push(nums[i]);
      backtrack(i + 1);
      path.pop();
    }
  }

  backtrack(0);
  return results;
}
```

#### 13. Split Array Largest Sum *(Combinatorial: Parametric Binary Search)*
* **Invariant:** The feasibility predicate `canSplit(maxAllowedSum, k)` is monotonic over `[max(nums), sum(nums)]`. Binary searching the answer reduces an NP-hard-style partitioning objective to `O(log S)` greedy scans.
* **Complexity:** Time `O(N log S)` where `S = sum(nums) - max(nums)` | Space `O(1)`.

```typescript
function splitArray(nums: number[], k: number): number {
  let left = Math.max(...nums);
  let right = nums.reduce((acc, v) => acc + v, 0);

  function canSplit(maxSum: number): boolean {
    let subarrays = 1;
    let currentSum = 0;

    for (const num of nums) {
      if (currentSum + num > maxSum) {
        subarrays++;
        currentSum = num;
        if (subarrays > k) return false;
      } else {
        currentSum += num;
      }
    }
    return true;
  }

  while (left < right) {
    const mid = left + Math.floor((right - left) / 2);
    if (canSplit(mid)) {
      right = mid; // Feasible; try smaller maximum sum
    } else {
      left = mid + 1;
    }
  }

  return left;
}
```

#### 14. Implement Trie *(Streaming: Prefix Tree)*
* **Invariant:** Every path from root to node encodes a shared string prefix, making prefix membership and insertion dependent strictly on key length `L` rather than total dictionary size `N`.
* **Complexity:** Time `O(L)` per operation | Space `O(Total Characters)`.

```typescript
class TrieNode {
  children = new Map<string, TrieNode>();
  isEnd = false;
}

class Trie {
  private root = new TrieNode();

  insert(word: string): void {
    let node = this.root;
    for (const ch of word) {
      if (!node.children.has(ch)) node.children.set(ch, new TrieNode());
      node = node.children.get(ch)!;
    }
    node.isEnd = true;
  }

  search(word: string): boolean {
    const node = this.traverse(word);
    return node !== null && node.isEnd;
  }

  startsWith(prefix: string): boolean {
    return this.traverse(prefix) !== null;
  }

  private traverse(str: string): TrieNode | null {
    let node = this.root;
    for (const ch of str) {
      const next = node.children.get(ch);
      if (!next) return null;
      node = next;
    }
    return node;
  }
}
```

#### 15. Range Sum Query - Mutable *(Streaming: Fenwick Tree / BIT)*
* **Invariant:** Each index `i` in a 1-indexed Binary Indexed Tree stores the sum of a power-of-two range determined by its lowest set bit `i & -i`, enabling `O(log N)` prefix queries and point updates.
* **Complexity:** Time `O(log N)` per update/query | Space `O(N)`.

```typescript
class NumArray {
  private nums: number[];
  private tree: number[];

  constructor(nums: number[]) {
    this.nums = new Array<number>(nums.length).fill(0);
    this.tree = new Array<number>(nums.length + 1).fill(0);
    for (let i = 0; i < nums.length; i++) {
      this.update(i, nums[i]);
    }
  }

  update(index: number, val: number): void {
    const delta = val - this.nums[index];
    this.nums[index] = val;
    for (let i = index + 1; i < this.tree.length; i += i & -i) {
      this.tree[i] += delta;
    }
  }

  sumRange(left: number, right: number): number {
    return this.prefixSum(right + 1) - this.prefixSum(left);
  }

  private prefixSum(i: number): number {
    let sum = 0;
    for (; i > 0; i -= i & -i) {
      sum += this.tree[i];
    }
    return sum;
  }
}
```

---

### 5.2 Output Requirement Teaching Examples

*(Includes the distinct teaching examples introduced in Part 2 that are not already covered in Section 5.1.)*

#### 1. Word Search *(Decision Problem: Existential Grid Backtracking)*
* **Contract:** Return `true` iff the word exists on the board.
* **Invariant:** Mutating the current cell to `'#'` enforces simple-path non-reuse in O(1) space, and returning `true` immediately short-circuits all remaining DFS branches.
* **Complexity:** Time `O(R * C * 3^L)` | Space `O(L)`.

```typescript
function exist(board: string[][], word: string): boolean {
  const rows = board.length;
  const cols = board[0].length;

  function dfs(r: number, c: number, idx: number): boolean {
    if (idx === word.length) return true;
    if (r < 0 || r >= rows || c < 0 || c >= cols || board[r][c] !== word[idx]) {
      return false;
    }

    const saved = board[r][c];
    board[r][c] = "#"; // Mark path visited

    const found =
      dfs(r + 1, c, idx + 1) ||
      dfs(r - 1, c, idx + 1) ||
      dfs(r, c + 1, idx + 1) ||
      dfs(r, c - 1, idx + 1);

    board[r][c] = saved; // Restore cell
    return found;
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (dfs(r, c, 0)) return true;
    }
  }
  return false;
}
```

#### 2. Jump Game *(Decision Problem: Greedy Reachability)*
* **Contract:** Return `true` iff index `n - 1` is reachable from index `0`.
* **Invariant:** The reachable set of indices is always a contiguous prefix `[0, maxReach]`. If `i > maxReach`, a gap exists and the target is unreachable.
* **Complexity:** Time `O(N)` | Space `O(1)`.

```typescript
function canJump(nums: number[]): boolean {
  let maxReach = 0;

  for (let i = 0; i < nums.length; i++) {
    if (i > maxReach) return false; // Disconnected gap
    maxReach = Math.max(maxReach, i + nums[i]);
    if (maxReach >= nums.length - 1) return true; // Short-circuit early
  }

  return true;
}
```

#### 3. Sudoku Solver *(Search Problem: Constraint Witness Materialization)*
* **Contract:** Mutate the 9x9 grid into a valid completed witness.
* **Invariant:** Row, column, and 3x3 box bitmasks/sets filter invalid digits in O(1); once `backtrack` reaches the end of empty cells, unwinding without undoing preserves the witness.
* **Complexity:** Time `O(9^E)` where `E` is empty cells | Space `O(E)`.

```typescript
function solveSudoku(board: string[][]): void {
  const rows = Array.from({ length: 9 }, () => new Set<string>());
  const cols = Array.from({ length: 9 }, () => new Set<string>());
  const boxes = Array.from({ length: 9 }, () => new Set<string>());
  const emptyCells: Array<[number, number]> = [];

  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      const val = board[r][c];
      if (val === ".") {
        emptyCells.push([r, c]);
      } else {
        rows[r].add(val);
        cols[c].add(val);
        boxes[Math.floor(r / 3) * 3 + Math.floor(c / 3)].add(val);
      }
    }
  }

  function backtrack(idx: number): boolean {
    if (idx === emptyCells.length) return true; // Valid witness materialized

    const [r, c] = emptyCells[idx];
    const boxIdx = Math.floor(r / 3) * 3 + Math.floor(c / 3);

    for (let d = 1; d <= 9; d++) {
      const ch = String(d);
      if (rows[r].has(ch) || cols[c].has(ch) || boxes[boxIdx].has(ch)) continue;

      board[r][c] = ch;
      rows[r].add(ch);
      cols[c].add(ch);
      boxes[boxIdx].add(ch);

      if (backtrack(idx + 1)) return true;

      board[r][c] = ".";
      rows[r].delete(ch);
      cols[c].delete(ch);
      boxes[boxIdx].delete(ch);
    }

    return false;
  }

  backtrack(0);
}
```

#### 4. Trapping Rain Water *(Optimization Problem: Boundary Dominance)*
* **Contract:** Maximize total trapped water across elevation bars.
* **Invariant:** Water above index `i` is bounded by `min(maxLeft, maxRight) - height[i]`. When `leftMax < rightMax`, the right wall is guaranteed at least as tall as `leftMax`, locking in the exact water at `left`.
* **Complexity:** Time `O(N)` | Space `O(1)`.

```typescript
function trap(height: number[]): number {
  let left = 0;
  let right = height.length - 1;
  let leftMax = 0;
  let rightMax = 0;
  let water = 0;

  while (left < right) {
    if (height[left] < height[right]) {
      leftMax = Math.max(leftMax, height[left]);
      water += leftMax - height[left];
      left++;
    } else {
      rightMax = Math.max(rightMax, height[right]);
      water += rightMax - height[right];
      right--;
    }
  }

  return water;
}
```

#### 5. Unique Paths *(Counting Problem: Additive Grid DP)*
* **Contract:** Count total distinct down/right paths from `(0, 0)` to `(m - 1, n - 1)`.
* **Invariant:** Arrivals from above `(r - 1, c)` and from the left `(r, c - 1)` are disjoint path sets, so `dp[c] += dp[c - 1]` sums all valid histories in O(N) space.
* **Complexity:** Time `O(M * N)` | Space `O(N)`.

```typescript
function uniquePaths(m: number, n: number): number {
  const dp = new Array<number>(n).fill(1);

  for (let r = 1; r < m; r++) {
    for (let c = 1; c < n; c++) {
      dp[c] += dp[c - 1];
    }
  }

  return dp[n - 1];
}
```

#### 6. Find Peak Element *(Promise Problem: Monotonic Slope Bisection)*
* **Contract:** Return any index `i` where `nums[i] > nums[i - 1]` and `nums[i] > nums[i + 1]`.
* **Invariant:** Given the promise that adjacent elements are distinct and outer boundaries are `-Infinity`, moving toward the ascending neighbor (`nums[mid] < nums[mid + 1]`) guarantees encountering a peak in that half.
* **Complexity:** Time `O(log N)` | Space `O(1)`.

```typescript
function findPeakElement(nums: number[]): number {
  let left = 0;
  let right = nums.length - 1;

  while (left < right) {
    const mid = left + Math.floor((right - left) / 2);
    if (nums[mid] < nums[mid + 1]) {
      left = mid + 1; // Ascending slope guarantees a peak on the right
    } else {
      right = mid;    // Descending slope guarantees a peak at or left of mid
    }
  }

  return left;
}
```

#### 7. Single Number *(Promise Problem: Algebraic XOR Cancellation)*
* **Contract:** Return the single non-duplicated integer.
* **Invariant:** Under the promise that every other element appears exactly twice, bitwise XOR (`a ^ a = 0`, `a ^ 0 = a`, associative & commutative) annihilates all pairs.
* **Complexity:** Time `O(N)` | Space `O(1)`.

```typescript
function singleNumber(nums: number[]): number {
  let acc = 0;
  for (const num of nums) {
    acc ^= num;
  }
  return acc;
}
```

---

## Part 6: Tactical Reductions & Interview Playbook

### Three High-Leverage Problem Reductions

1. **Optimization -> Decision (Parametric Binary Search):**
   * *Trigger:* "Find the minimum maximum..." or "Find the maximum minimum..."
   * *Move:* Write a `canAchieve(mid): boolean` helper and binary search over the bounded output interval.
2. **Search -> Counting (Additive State Compression):**
   * *Trigger:* Exponential backtracking ("return all combinations") shifts to "return the number of ways."
   * *Move:* Drop the path array, memoize on `(index, remainingTarget)`, and replace `push()` with `+`.
3. **General Search -> Promise Exploitation:**
   * *Trigger:* Prompt states *"You may assume a unique solution exists"* or *"Adjacent elements are never equal."*
   * *Move:* Use the promise to discard verification checks and halve the search space on every step.

### 3-Beat Interview Articulation Protocol

Whenever you identify a pruning rule or structural reduction in an interview, speak these three beats aloud before coding:

1. **State the Naive Bound:** *"Brute force evaluates O(N^2) pairs / O(2^N) subsets..."*
2. **Name the Invariant:** *"...but because the array is sorted / feasibility is monotonic / prefix sums are invertible..."*
3. **Declare the Cut:** *"...every candidate in this region is strictly dominated, so we prune it and drop complexity to O(N) / O(log N)."*
