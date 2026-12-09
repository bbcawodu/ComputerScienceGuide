# Algorithmic Problem Structures & Complexity Study Guide

A complete reference mapping **Input Structural Topologies** against **Output Requirement Patterns**, grounded in loop and structural invariants, asymptotic complexity bounds, problem reductions, and executable TypeScript implementations.

---

## Table of Contents

1. [Foundational Concept: Algorithmic Invariants](#1-foundational-concept-algorithmic-invariants)
2. [Part 1: Input Structural Topologies](#2-part-1-input-structural-topologies)
3. [Part 2: Output Requirement Patterns & TypeScript Skeletons](#3-part-2-output-requirement-patterns--typescript-skeletons)
4. [Part 3: The 2D Synthesis Matrix (30 Problem Archetypes)](#4-part-3-the-2d-synthesis-matrix-30-problem-archetypes)
5. [Part 4: Three High-Leverage Problem Reductions](#5-part-4-three-high-leverage-problem-reductions)
6. [Part 5: Complete Teaching Examples with Full Problem Statements](#6-part-5-complete-teaching-examples-with-full-problem-statements)

---

## 1. Foundational Concept: Algorithmic Invariants

### What Is an Invariant?
*   **Plain-Language Definition:** An invariant is a rule, boundary, or summary that **stays true after every single step** of your algorithm. Think of it as a guardrail: as long as your code keeps the rule true on every iteration, you are guaranteed to arrive at the right answer without checking every possible combination.
*   **Technical Definition:** A formal logical predicate $I(s)$ over algorithm state $s$ that holds across three proof stages:
    1.  **Initialization:** $I(s_0)$ is true before the first iteration or recursive call begins.
    2.  **Maintenance:** If $I(s_k)$ is true before step $k$, the transition preserves $I(s_{k+1})$ after step $k$.
    3.  **Termination:** When the stopping condition triggers at step $n$, $I(s_n)$ directly implies the correctness of the final output.

### Why Invariants Matter in Problem Solving
*   **Eliminates Brute-Force Enumeration:** By proving that discarded candidates cannot violate or improve upon $I(s)$, you safely prune exponential or quadratic search spaces down to linear or logarithmic passes.
*   **Prevents Off-by-One & Boundary Bugs:** Explicitly stating what is inside vs. outside your active boundary (e.g., whether `[left..right]` is inclusive or exclusive) removes guesswork when updating pointers.
*   **Anchors Communication:** Naming the exact state property you are preserving turns an ad-hoc code walkthrough into a clear, verifiable proof.

---

## 2. Part 1: Input Structural Topologies

**Input Structural Topologies** classify problems by the **shape, ordering, and dependency rules of the input data**. Before writing code, identify which of the five topologies governs your input.

### Input Topology Hierarchy

```mermaid
%%{init: {'flowchart': {'nodeSpacing': 35, 'rankSpacing': 55, 'padding': 16}, 'themeVariables': {'fontSize': '16px'}}}%%
flowchart TB
    Root["<b>INPUT STRUCTURAL TOPOLOGIES</b><br/>Shape, Ordering &amp; Dependency Rules"]

    Root --> T1["<b>1. Linear &amp; Sequential</b>"]
    Root --> T2["<b>2. Hierarchical &amp; Tree</b>"]
    Root --> T3["<b>3. Relational &amp; Graph</b>"]
    Root --> T4["<b>4. Multi-Stage &amp; DP</b>"]
    Root --> T5["<b>5. Combinatorial &amp; Constraint</b>"]

    subgraph G1["Linear &amp; Sequential Details"]
        direction LR
        T1_S["<b>Structures</b><br/>Arrays, Strings,<br/>Linked Lists"]
        T1_O["<b>Order</b><br/>Strict 1D Index<br/>0 .. N-1"]
        T1_L["<b>Core Lever</b><br/>Monotonicity &amp;<br/>Prefix Compression"]
    end
    T1 --> G1

    subgraph G2["Hierarchical &amp; Tree Details"]
        direction LR
        T2_S["<b>Structures</b><br/>Binary Trees, BSTs,<br/>Tries, N-ary Trees"]
        T2_O["<b>Order</b><br/>Acyclic Parent-Child<br/>Hierarchy"]
        T2_L["<b>Core Lever</b><br/>Subtree<br/>Independence"]
    end
    T2 --> G2

    subgraph G3["Relational &amp; Graph Details"]
        direction LR
        T3_S["<b>Structures</b><br/>Directed/Undirected,<br/>Weighted, DAGs, Grids"]
        T3_O["<b>Order</b><br/>Arbitrary Many-to-Many<br/>with Cycles"]
        T3_L["<b>Core Lever</b><br/>Visited State &amp;<br/>Frontier Expansion"]
    end
    T3 --> G3

    subgraph G4["Multi-Stage &amp; DP Details"]
        direction LR
        T4_S["<b>Structures</b><br/>Sequences, Grids,<br/>Intervals, Knapsacks"]
        T4_O["<b>Order</b><br/>Directed State<br/>Transition DAG"]
        T4_L["<b>Core Lever</b><br/>Overlapping Subproblems<br/>&amp; Optimal Substructure"]
    end
    T4 --> G4

    subgraph G5["Combinatorial &amp; Constraint Details"]
        direction LR
        T5_S["<b>Structures</b><br/>Subsets, Permutations,<br/>Partitions, SAT"]
        T5_O["<b>Order</b><br/>Implicit Decision<br/>Search Tree"]
        T5_L["<b>Core Lever</b><br/>Feasibility Pruning<br/>&amp; Symmetry Breaking"]
    end
    T5 --> G5
```

### Diagram Legend: How to Read Structures, Order, and Core Lever

Every node group in the diagram above breaks an input topology into three structural dimensions:

*   **Structures (Data Representation):** The concrete data types or problem inputs you are handed (e.g., an array, a tree node pointer, an adjacency list, or a set of choices).
*   **Order (Structural Constraint & Traversal Rules):** How elements relate to one another and what paths exist between them. **Order** dictates whether elements follow a fixed line, a branching hierarchy, or an arbitrary web of connections—determining how you are allowed to move from one element to the next.
*   **Core Lever (Why Brute Force Isn't Needed):** The specific mathematical or structural property of that topology that allows you to compress history, isolate subproblems, or discard invalid candidates without checking every combination.

---

### Individual Breakdown of Order & Core Lever by Topology

#### 1. Linear & Sequential
*   **Problem-Statement Identification Signals:** Look for a single 1D sequence (array, string, linked list, stream) with phrases like *"contiguous subarray"*, *"substring"*, *"sorted"*, *"stream"*, or *"k consecutive"*; shuffling the input either breaks the problem's contiguity requirement or sorting it immediately exposes monotonic boundary inequalities.
*   **Order — Strict 1D Index (`0 .. N-1`):** Every element has at most one immediate predecessor (`i - 1`) and one immediate successor (`i + 1`). You cannot branch into multiple paths; movement is restricted to advancing pointers forward or inward from the ends.
*   **Core Lever — Monotonicity & Prefix Compression:** Because indices advance in one direction, either (a) adding/removing elements shifts a constraint monotonically so pointers never need to move backward, or (b) everything seen in prefix `0 .. i-1` can be compressed into a few scalar variables or a hash map.

#### 2. Hierarchical & Tree
*   **Problem-Statement Identification Signals:** Look for single-parent ownership, nested structures (*"root"*, *"leaf"*, *"ancestor/descendant"*, *"folder/org hierarchy"*, *"nested expression/JSON"*), or *"connected acyclic network with $N$ nodes and $N - 1$ edges"*; there is always a unique simple path between any two items and separate branches never merge back together.
*   **Order — Acyclic Parent-Child Hierarchy:** There is a single designated root and a unique simple path between any two nodes. Because there are no cycles and no cross-edges between sibling branches, child subtrees never share nodes.
*   **Core Lever — Subtree Independence:** A parent node's answer depends strictly on the summarized return values of its disjoint child subtrees. Once a subtree finishes computing its summary, you never need to re-inspect its internal nodes.

#### 3. Relational & Graph
*   **Problem-Statement Identification Signals:** Look for arbitrary pairwise links (*"prerequisites/dependencies"*, *"routes/flights/roads"*, *"friends/connections"*, *"2D grid/maze/islands"*, *"word ladder/state transitions"*, *"deadlock/cycle"*); items can have multiple predecessors, multiple paths to the same node, or cycles that loop back on themselves.
*   **Order — Arbitrary Many-to-Many with Cycles:** Any vertex can connect to zero, one, or many neighbors, forming loops, disconnected components, and multiple competing paths between the same pair of vertices.
*   **Core Lever — Visited State & Frontier Expansion:** Recording visited vertices (or best-known distances) collapses infinite cyclic walks into finite vertex/edge traversals, while expanding outward in layers (BFS) or priority order (Dijkstra) guarantees shortest-path optimality.

#### 4. Multi-Stage & DP
*   **Problem-Statement Identification Signals:** Look for *"minimum/maximum cost/score"*, *"number of distinct ways"*, *"longest/shortest subsequence"*, or *"at each step choose A or B"* with moderate constraints ($N \le 1000$, capacity $W \le 10^4$); different early decision paths land in the exact same residual state (same index and remaining budget), so future optimal choices depend only on compact summary variables rather than full history.
*   **Order — Directed State Transition DAG:** Even when the raw input looks like an array or string, the *decision process* unfolds in sequential stages where earlier choices restrict later valid states, forming an implicit Directed Acyclic Graph (DAG) of subproblems.
*   **Core Lever — Overlapping Subproblems & Optimal Substructure:** Distinct sequences of early decisions frequently land on the exact same residual subproblem state. Caching that state's optimal result once eliminates exponential re-computation across all branches that reach it.

#### 5. Combinatorial & Constraint
*   **Problem-Statement Identification Signals:** Look for *"generate all valid..."*, *"find any valid assignment/configuration"*, *"place $N$ items such that no two..."*, or *"sudoku/schedule with rules"* paired with tiny bounds ($N \le 20$); validity depends on global cross-element rules where you must remember exact earlier placements rather than merging states into summary counters.
*   **Order — Implicit Decision Search Tree:** No explicit graph or sequence is given in memory; instead, you construct a solution step-by-step by making sequential assignments (`include/exclude`, `place at row r`), forming an implicit tree of partial configurations.
*   **Core Lever — Feasibility Pruning & Symmetry Breaking:** Testing constraints *eagerly* on partial assignments lets you abandon entire subtrees the instant a rule is violated, while canonical ordering skips duplicate permutations of identical states.

---

### Deep Dive: The 5 Input Topologies

#### Topology 1: Linear & Sequential Inputs
*   **Plain-Language Definition:** Data sits in a straight line from left to right. You process items in order using pointers, sliding windows, or running totals without jumping randomly.
*   **Technical Definition:** A totally ordered collection $A = [a_0, a_1, \dots, a_{n-1}]$ indexed over a discrete contiguous domain $[0, n-1]$ where adjacency is defined strictly by $i \pm 1$.
*   **The 3 Core Linear Invariants:**
    1.  **Sliding Window Invariant (`[left..right]`):**
        *   *Plain Language:* Your active window `[left..right]` is always kept valid before recording an answer. When adding `A[right]` breaks the constraint, advance `left` until the constraint holds again.
        *   *Technical Rule:* At the end of outer step `right`, subarray `A[left..right]` satisfies predicate $P$, and `left` is minimal. Because neither pointer moves backward, total work is $O(N)$.
    2.  **Prefix Summary Invariant (`[0..i]`):**
        *   *Plain Language:* Everything to the left of index `i` is compressed into a small set of variables (`minSoFar`, `runningSum`, or a frequency map) so you never scan backward.
        *   *Technical Rule:* Prior to evaluating `A[i]`, state $S$ accurately aggregates `A[0..i-1]`, enabling $O(1)$ transition per element.
    3.  **Partition / Two-Pointer Invariant (`[0..slow]` vs. `[fast..N-1]`):**
        *   *Plain Language:* Two pointers split the array into **confirmed valid** (`0..slow-1`), **processed/skipped** (`slow..fast-1`), and **unexplored** (`fast..N-1`).
        *   *Technical Rule:* Every element in `A[0..slow-1]` satisfies the target output invariant in-place, yielding $O(N)$ time and $O(1)$ auxiliary space.
*   **Primary Algorithms & Data Structures:** Two pointers, sliding window, prefix sums, monotonic stack/deque, hash maps.
*   **Key Pitfalls:** Failing to shrink the left pointer inside a `while` loop (using `if` instead), or forgetting to initialize prefix base cases (`prefix[0] = 0`).
*   **Example Problems:**
    *   *Longest Substring Without Repeating Characters* (Sliding Window + Hash Set)
    *   *Subarray Sum Equals K* (Prefix Sum + Frequency Map)
    *   *Trapping Rain Water* (Converging Two Pointers / Prefix Max)
    *   *Daily Temperatures* (Monotonic Decreasing Stack)
    *   *Move Zeroes* (In-Place Partition Pointers)

---

#### Topology 2: Hierarchical & Tree Inputs
*   **Plain-Language Definition:** Data branches downward from a single root into independent child subtrees with no loops. Every child reports a summary up to its parent.
*   **Technical Definition:** A connected, acyclic undirected graph $T = (V, E)$ with $|E| = |V| - 1$, rooted at $r \in V$, inducing a strict partial order of ancestors and descendants with disjoint subtrees $T_v$.
*   **Core Invariant (Subtree Post-Order Invariant):** When recursion returns from child $c$ to parent $p$, the return value completely summarizes all required properties of subtree $T_c$ without needing to re-visit $T_c$.
*   **Primary Algorithms & Data Structures:** Recursive DFS (pre-order, in-order, post-order), BFS level-order queue, Lowest Common Ancestor (binary lifting), Trie prefix traversal.
*   **Key Pitfalls:** Confusing global path answers (which can pass *through* a node using both left and right children) with single-branch return values passed *up* to a parent.
*   **Example Problems:**
    *   *Binary Tree Maximum Path Sum* (Post-Order Subtree Summary vs. Global Max)
    *   *Lowest Common Ancestor of a Binary Tree* (Bottom-Up Existence Propagation)
    *   *Validate Binary Search Tree* (Top-Down `(min, max)` Range Invariant)
    *   *Serialize and Deserialize Binary Tree* (Pre-Order / BFS Structural Encoding)
    *   *Implement Trie (Prefix Tree)* (Character-Indexed N-ary Tree)

---

#### Topology 3: Relational & Graph Inputs
*   **Plain-Language Definition:** Items connect in arbitrary networks that may contain cycles, dead ends, or disconnected islands. You track visited nodes so you never loop forever.
*   **Technical Definition:** A tuple $G = (V, E, w)$ of vertices $V$, directed or undirected edges $E \subseteq V 	imes V$, and optional edge weights $w: E 	o \mathbb{R}$, potentially containing cycles and multiple connected components.
*   **Core Invariant (Visited & Frontier Relaxation Invariant):** Every vertex in the `visited` set has been fully explored (or has its final shortest distance locked in), and the active frontier contains all boundary vertices reachable in one step from `visited`.
*   **Primary Algorithms & Data Structures:** BFS (unweighted shortest path), DFS (cycle detection, Tarjan's SCC), Dijkstra's algorithm (min-heap), Topological Sort (Kahn's in-degree queue), Union-Find (DSU).
*   **Key Pitfalls:** Marking nodes visited when *popping* from a BFS queue instead of when *pushing* (causing duplicate queue entries and TLE), or applying Dijkstra to graphs with negative edge weights.
*   **Example Problems:**
    *   *Course Schedule II* (Kahn's Algorithm / Topological Sort on DAG)
    *   *Network Delay Time* (Dijkstra's Single-Source Shortest Path)
    *   *Number of Islands* (Grid Connected Components via DFS/BFS)
    *   *Redundant Connection* (Cycle Detection via Disjoint Set Union)
    *   *Word Ladder* (Implicit Graph Unweighted BFS)

---

#### Topology 4: Multi-Stage & Dynamic Programming Inputs
*   **Plain-Language Definition:** You make a sequence of choices where each decision changes the state for future steps, and different choice paths often land on the exact same subproblem.
*   **Technical Definition:** A sequential decision process defined over a state space $\mathcal{S}$ forming a Directed Acyclic Graph (DAG) of subproblems, exhibiting both **optimal substructure** and **overlapping subproblems**.
*   **Core Invariant (Bellman Optimality / Memoization Invariant):** Once state $dp[s]$ is computed, it stores the exact optimal value (or count) for subproblem $s$, independent of the path taken to reach $s$.
*   **Primary Algorithms & Data Structures:** Top-down memoization, bottom-up tabulation, 1D/2D space-compressed rolling arrays, bitmask DP, interval DP.
*   **Key Pitfalls:** Choosing a state representation that omits a constraint needed for future transitions (violating the Markov property), or iterating over loops in an order where dependencies are not yet computed.
*   **Example Problems:**
    *   *Coin Change* (Unbounded Knapsack 1D Tabulation)
    *   *Edit Distance* (2D String Prefix Alignment DP)
    *   *Longest Increasing Subsequence* (Patience Sorting / DP)
    *   *House Robber* (Linear State-Machine DP)
    *   *Burst Balloons* (Interval DP Split-Point Tabulation)

---

#### Topology 5: Combinatorial & Constraint Inputs
*   **Plain-Language Definition:** You build valid combinations, permutations, or placements step-by-step and immediately abandon any branch the moment it breaks a rule.
*   **Technical Definition:** Search over a discrete combinatorial space $\Omega$ (subsets $2^N$, permutations $N!$, or constraint satisfaction assignments) structured as an implicit search tree pruned by feasibility predicates.
*   **Core Invariant (Partial Feasibility Invariant):** At recursion depth $d$, the current partial assignment $x_1, \dots, x_d$ satisfies all local and global constraints checked so far; any violation triggers immediate backtracking.
*   **Primary Algorithms & Data Structures:** Recursive backtracking with state undo, constraint propagation (bitmasks for rows/diagonals), sorting + duplicate skipping (`i > start && nums[i] === nums[i-1]`), Meet-in-the-Middle.
*   **Key Pitfalls:** Mutating shared state (arrays or sets) without undoing the change upon returning from recursion, or failing to sort inputs before applying duplicate-skipping rules.
*   **Example Problems:**
    *   *N-Queens* (Backtracking with Column & Diagonal Bitmasks)
    *   *Combination Sum II* (Sorted Backtracking with Duplicate Pruning)
    *   *Sudoku Solver* (Constraint Satisfaction Search)
    *   *Permutations* (Swap / Used-Mask Backtracking)
    *   *Partition to K Equal Sum Subsets* (Symmetry-Broken Bucket Backtracking)

---

## 3. Part 2: Output Requirement Patterns & TypeScript Skeletons

Once you identify the input shape, look at **what the problem asks you to return**. The output pattern determines your return type, stopping condition, and accumulator structure.

### Output Pattern Classification

```mermaid
%%{init: {'flowchart': {'nodeSpacing': 30, 'rankSpacing': 50}, 'themeVariables': {'fontSize': '15px'}}}%%
flowchart TB
    Out["<b>OUTPUT REQUIREMENT PATTERNS</b><br/>What Must the Function Return?"]

    Out --> O1["<b>1. Decision</b><br/>Returns boolean"]
    Out --> O2["<b>2. Search</b><br/>Returns 1 valid witness"]
    Out --> O3["<b>3. Optimization</b><br/>Returns min / max value"]
    Out --> O4["<b>4. Counting</b><br/>Returns total ways"]
    Out --> O5["<b>5. Function</b><br/>Returns deterministic transform"]
    Out --> O6["<b>6. Promise</b><br/>Assumes input guarantee"]
```

---

### 1. Decision Pattern (`boolean`)
*   **Plain-Language Definition:** Answer a strict **Yes or No** question: does at least one valid arrangement or path exist? You can stop immediately the instant you find a single valid case.
*   **Technical Definition:** Compute indicator function $f: \mathcal{X} 	o \{0, 1\}$ testing whether the witness set $W(x) = \{y \mid R(x, y)\}$ is non-empty ($W(x) 
eq \emptyset$).
*   **Execution Strategy:** Short-circuit (`return true`) on the first valid witness found.

```typescript
function solveDecision<State>(
  initialState: State,
  isGoal: (s: State) => boolean,
  getNextStates: (s: State) => State[]
): boolean {
  const visited = new Set<string>();
  const stack: State[] = [initialState];

  while (stack.length > 0) {
    const curr = stack.pop()!;
    if (isGoal(curr)) return true; // Short-circuit on first valid witness

    const key = JSON.stringify(curr);
    if (visited.has(key)) continue;
    visited.add(key);

    for (const next of getNextStates(curr)) {
      stack.push(next);
    }
  }
  return false;
}
```

---

### 2. Search Pattern (`Witness | null`)
*   **Plain-Language Definition:** Find and return **one concrete valid object** (such as a path, index pair, or board configuration) that satisfies all constraints, or `null` if none exists.
*   **Technical Definition:** Given relation $R(x, y)$, return any witness $y \in W(x)$ if $W(x) 
eq \emptyset$, otherwise $ot$ (`null`).
*   **Execution Strategy:** Maintain a mutable candidate path or parent-pointer map; freeze and return the witness upon reaching a valid terminal state.

```typescript
function solveSearch<Choice, Witness>(
  candidates: Choice[],
  isComplete: (path: Choice[]) => boolean,
  isValidPartial: (path: Choice[]) => boolean,
  buildWitness: (path: Choice[]) => Witness
): Witness | null {
  const path: Choice[] = [];

  function backtrack(): Witness | null {
    if (isComplete(path)) {
      return buildWitness(path);
    }
    for (const choice of candidates) {
      path.push(choice);
      if (isValidPartial(path)) {
        const found = backtrack();
        if (found !== null) return found; // Propagate witness immediately
      }
      path.pop(); // Undo state
    }
    return null;
  }

  return backtrack();
}
```

---

### 3. Optimization Pattern (`number` — Min / Max)
*   **Plain-Language Definition:** Among all valid solutions, find the **best possible score** (lowest cost, shortest distance, or highest profit). You cannot stop at the first valid answer unless greedy ordering guarantees optimality.
*   **Technical Definition:** Compute $\min_{y \in W(x)} c(x, y)$ or $\max_{y \in W(x)} c(x, y)$ for an objective cost function $c: \mathcal{X} 	imes \mathcal{Y} 	o \mathbb{R}$.
*   **Execution Strategy:** Initialize `best = +Infinity` (for min) or `-Infinity` (for max), prune branches whose bound cannot beat `best`, and relax `best` at every valid state.

```typescript
function solveOptimization<State>(
  states: State[],
  evaluate: (s: State) => number,
  isValid: (s: State) => boolean,
  minimize = true
): number {
  let best = minimize ? Infinity : -Infinity;

  for (const state of states) {
    if (!isValid(state)) continue;
    const score = evaluate(state);
    best = minimize ? Math.min(best, score) : Math.max(best, score);
  }
  return best;
}
```

---

### 4. Counting Pattern (`number` — Combinatorial Sum)
*   **Plain-Language Definition:** Count **how many distinct valid ways** exist to satisfy the rules, often modulo $10^9 + 7$. You must account for every valid branch without double-counting.
*   **Technical Definition:** Compute cardinality $|W(x)| = |\{y \mid R(x, y)\}|$, typically evaluated over a finite field $\mathbb{Z}_p$ ($p = 10^9 + 7$).
*   **Execution Strategy:** Partition the solution space into mutually exclusive subproblems and sum their counts using DP or prefix subtraction.

```typescript
function solveCounting<State>(
  target: State,
  baseCases: Map<string, number>,
  getDependencies: (s: State) => State[],
  MOD = 1_000_000_007
): number {
  const memo = new Map<string, number>(baseCases);

  function countWays(s: State): number {
    const key = JSON.stringify(s);
    if (memo.has(key)) return memo.get(key)!;

    let total = 0;
    for (const prev of getDependencies(s)) {
      total = (total + countWays(prev)) % MOD;
    }
    memo.set(key, total);
    return total;
  }

  return countWays(target);
}
```

---

### 5. Function Pattern (`Output` — Deterministic Transformation)
*   **Plain-Language Definition:** Transform the input into a **single uniquely defined output structure** (like a sorted array, serialized string, or merged interval list) by following deterministic rules.
*   **Technical Definition:** Evaluate a total single-valued mapping $F: \mathcal{X} 	o \mathcal{Y}$ where every valid input $x$ maps to a unique canonical output $y = F(x)$.
*   **Execution Strategy:** Apply a deterministic single-pass or divide-and-conquer pipeline that builds the target output structure directly.

```typescript
function solveFunction<In, Out>(
  input: In[],
  transform: (item: In, index: number) => Out
): Out[] {
  const result: Out[] = new Array(input.length);
  for (let i = 0; i < input.length; i++) {
    result[i] = transform(input[i], i);
  }
  return result;
}
```

---

### 6. Promise Pattern (`Output` under Guaranteed Input Precondition)
*   **Plain-Language Definition:** The problem **promises** a special property about the input (e.g., *"the array is already sorted"* or *"a majority element is guaranteed to exist"*). You exploit that guarantee to skip validation and achieve faster complexity.
*   **Technical Definition:** Compute $F(x)$ restricted to a promised subset $\mathcal{X}_{	ext{promise}} \subset \mathcal{X}$; behavior on $x 
otin \mathcal{X}_{	ext{promise}}$ is unconstrained.
*   **Execution Strategy:** Replace general-purpose hash maps or full scans with $O(1)$-space invariants (like Boyer-Moore voting or binary search) that rely directly on the promise.

```typescript
// Example Promise: Majority element (> N/2 occurrences) is guaranteed to exist
function solvePromiseMajority(nums: number[]): number {
  let candidate = 0;
  let count = 0;

  for (const num of nums) {
    if (count === 0) candidate = num;
    count += num === candidate ? 1 : -1;
  }
  return candidate; // Valid strictly because majority existence is promised
}
```

---

## 4. Part 3: The 2D Synthesis Matrix (30 Problem Archetypes)

### How to Use the Matrix (Coordinate Lookup)

```mermaid
%%{init: {'flowchart': {'nodeSpacing': 40, 'rankSpacing': 50}, 'themeVariables': {'fontSize': '15px'}}}%%
flowchart LR
    Step1["<b>STEP 1: PICK INPUT ROW</b><br/>Identify Input Topology<br/>(Linear, Tree, Graph, DP, Combinatorial)"]
    Step2["<b>STEP 2: INTERSECT AT CELL</b><br/>Locate (Row, Column)<br/>in the 30-Cell Matrix"]
    Step3["<b>STEP 3: PICK OUTPUT COLUMN</b><br/>Identify Output Requirement<br/>(Decision, Search, Opt, Count, Func, Promise)"]

    Step1 --> Step2
    Step3 --> Step2
    Step2 --> Result["<b>RESULTING ARCHETYPE</b><br/>Governing Invariant + Algorithm + Time/Space Bound"]
```

### The 30-Cell Complexity & Archetype Matrix

Each cell below states: **(1) Core Algorithm**, **(2) Canonical Problem**, and **(3) Time / Space Complexity**.

| Input Topology \ Output Pattern | 1. Decision (`boolean`) | 2. Search (`Witness`) | 3. Optimization (`Min/Max`) | 4. Counting (`Ways`) | 5. Function (`Transform`) | 6. Promise (`Guaranteed`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1. Linear & Sequential** | **Algo:** Hash Set / Two Pointers<br>**Ex:** Contains Duplicate<br>**Bound:** $O(N)$ T / $O(N)$ S | **Algo:** Hash Map Complement<br>**Ex:** Two Sum (indices)<br>**Bound:** $O(N)$ T / $O(N)$ S | **Algo:** Sliding Window / Kadane<br>**Ex:** Max Subarray Sum<br>**Bound:** $O(N)$ T / $O(1)$ S | **Algo:** Prefix Sum + Hash Map<br>**Ex:** Subarray Sum = K<br>**Bound:** $O(N)$ T / $O(N)$ S | **Algo:** Monotonic Stack / In-Place<br>**Ex:** Product Except Self<br>**Bound:** $O(N)$ T / $O(1)$ aux S | **Algo:** Binary Search / Boyer-Moore<br>**Ex:** Find Peak / Majority Element<br>**Bound:** $O(\log N)$ or $O(N)$ T / $O(1)$ S |
| **2. Hierarchical & Tree** | **Algo:** Top-Down / Post-Order DFS<br>**Ex:** Path Sum Exists<br>**Bound:** $O(N)$ T / $O(H)$ S | **Algo:** Post-Order Ancestor Return<br>**Ex:** Lowest Common Ancestor<br>**Bound:** $O(N)$ T / $O(H)$ S | **Algo:** Post-Order Subtree DP<br>**Ex:** Binary Tree Max Path Sum<br>**Bound:** $O(N)$ T / $O(H)$ S | **Algo:** Tree DP / Prefix Path Map<br>**Ex:** Path Sum III<br>**Bound:** $O(N)$ T / $O(N)$ S | **Algo:** Pre-Order / BFS Codec<br>**Ex:** Invert / Serialize Tree<br>**Bound:** $O(N)$ T / $O(N)$ S | **Algo:** BST Property Binary Search<br>**Ex:** Search / Kth Smallest in BST<br>**Bound:** $O(H)$ T / $O(1)$ S |
| **3. Relational & Graph** | **Algo:** BFS / DFS / Union-Find<br>**Ex:** Valid Path / Cycle Check<br>**Bound:** $O(V+E)$ T / $O(V)$ S | **Algo:** Kahn's Queue / Parent BFS<br>**Ex:** Course Schedule II<br>**Bound:** $O(V+E)$ T / $O(V+E)$ S | **Algo:** Dijkstra / 0-1 BFS<br>**Ex:** Network Delay Time<br>**Bound:** $O(E \log V)$ T / $O(V+E)$ S | **Algo:** Topo-Sort DAG DP<br>**Ex:** Number of Paths in DAG<br>**Bound:** $O(V+E)$ T / $O(V)$ S | **Algo:** Hash-Map Graph Clone<br>**Ex:** Clone Graph / Transpose<br>**Bound:** $O(V+E)$ T / $O(V)$ S | **Algo:** Fast/Slow Floyd Cycle<br>**Ex:** Find Duplicate Number (Functional Graph)<br>**Bound:** $O(N)$ T / $O(1)$ S |
| **4. Multi-Stage & DP** | **Algo:** Reachability Boolean DP<br>**Ex:** Partition Equal Subset Sum<br>**Bound:** $O(N \cdot W)$ T / $O(W)$ S | **Algo:** DP Table Backtracking<br>**Ex:** Reconstruct LCS String<br>**Bound:** $O(N \cdot M)$ T / $O(N \cdot M)$ S | **Algo:** Bellman Tabulation<br>**Ex:** Coin Change / Edit Distance<br>**Bound:** $O(N \cdot W)$ T / $O(W)$ S | **Algo:** Additive State Tabulation<br>**Ex:** Coin Change II / Unique Paths<br>**Bound:** $O(N \cdot W)$ T / $O(W)$ S | **Algo:** Full Prefix/Suffix DP Table<br>**Ex:** All-Pairs Floyd-Warshall<br>**Bound:** $O(V^3)$ T / $O(V^2)$ S | **Algo:** Greedy Interval / Patience<br>**Ex:** Jump Game II (Reachable Promise)<br>**Bound:** $O(N)$ T / $O(1)$ S |
| **5. Combinatorial & Constraint** | **Algo:** Pruned Backtracking / SAT<br>**Ex:** Word Search<br>**Bound:** $O(B^D)$ T / $O(D)$ S | **Algo:** Constraint Propagation DFS<br>**Ex:** Sudoku Solver / N-Queens<br>**Bound:** $O(9^E)$ T / $O(E)$ S | **Algo:** Branch & Bound / Bitmask<br>**Ex:** Traveling Salesperson (TSP)<br>**Bound:** $O(N^2 2^N)$ T / $O(N 2^N)$ S | **Algo:** Backtrack / Meet-in-Middle<br>**Ex:** N-Queens II / Target Sum<br>**Bound:** $O(N!)$ or $O(2^{N/2})$ T / $O(2^{N/2})$ S | **Algo:** Canonical Enumeration<br>**Ex:** Generate All Subsets / Permutations<br>**Bound:** $O(N \cdot 2^N)$ T / $O(N)$ aux S | **Algo:** Exact Cover / Gray Code<br>**Ex:** N-Bit Gray Code Sequence<br>**Bound:** $O(2^N)$ T / $O(2^N)$ S |

---

## 5. Part 4: Three High-Leverage Problem Reductions

When a problem's direct formulation requires exponential search or tricky boundary tracking, apply one of these three reductions to transform it into a standard pattern.

### Reduction Routing Diagram

```mermaid
%%{init: {'flowchart': {'nodeSpacing': 35, 'rankSpacing': 50}, 'themeVariables': {'fontSize': '15px'}}}%%
flowchart TB
    Hard["<b>HARD DIRECT PROBLEM</b><br/>Direct search is exponential or boundary logic breaks"]

    Hard --> R1["<b>1. Optimization -> Decision</b><br/>Ask: Is answer monotonic?"]
    Hard --> R2["<b>2. Search -> Decision</b><br/>Ask: Need actual witness path?"]
    Hard --> R3["<b>3. Exact Count -> At-Most Bound</b><br/>Ask: Counting exact K breaks window?"]

    R1 --> M1["<b>Binary Search on Answer</b><br/>O(log(Range) * T_check)"]
    R2 --> M2["<b>Prefix Locking (Self-Reducibility)</b><br/>O(N * |Sigma| * T_decide)"]
    R3 --> M3["<b>Prefix Subtraction</b><br/>AtMost(K) - AtMost(K - 1)"]
```

### Reduction Overview

| Reduction Pattern | Original Hard Goal | Simpler Subproblem | Core Mechanism |
| :--- | :--- | :--- | :--- |
| **1. Optimization → Decision** | Find the exact minimum or maximum value | Answer "Yes/No: Is target X possible?" | Binary Search on the Answer |
| **2. Search → Decision** | Construct a full valid witness (path, subset, assignment) | Answer "Yes/No: Does a valid completion exist?" | Prefix Locking (Self-Reducibility) |
| **3. Exact Counting → Monotonic Bound** | Count items with *exact* property K | Count items with property ≤ K | Prefix Subtraction (`AtMost(K) - AtMost(K-1)`) |

---

### 1. Optimization → Decision (Parametric Search)
*   **The Problem:** Finding an optimal value directly requires exploring an exponential number of combinations (e.g., *"Minimize the maximum workload across $k$ workers"*).
*   **The Insight:** Checking whether a specific guess $X$ works is much easier than finding the best $X$ from scratch.
*   **The Invariant (Monotonicity):** If capacity $X$ succeeds, every larger capacity $X + 1, X + 2, \dots$ also succeeds, creating a clean transition: `[False, False, ..., False, True, True, ...]`.
*   **How It Works:**
    1.  Define the search range `[low, high]` for the answer.
    2.  Pick the midpoint `mid` and run a fast feasibility check `canAchieve(mid) -> boolean`.
    3.  If `true`, record `mid` and search the left half (`high = mid - 1`) to look for a tighter bound.
    4.  If `false`, discard the left half (`low = mid + 1`).
*   **Complexity Trade-off:** Replaces exponential search with $O(\log(	ext{Range}) 	imes T_{	ext{check}})$.

```typescript
// Example: Split Array Largest Sum (Minimize max subarray sum across k partitions)
function splitArray(nums: number[], k: number): number {
  let low = Math.max(...nums);
  let high = nums.reduce((a, b) => a + b, 0);
  let ans = high;

  const canSplit = (maxAllowed: number): boolean => {
    let subarrays = 1;
    let currentSum = 0;
    for (const num of nums) {
      if (currentSum + num > maxAllowed) {
        subarrays++;
        currentSum = num;
        if (subarrays > k) return false;
      } else {
        currentSum += num;
      }
    }
    return true;
  };

  while (low <= high) {
    const mid = low + Math.floor((high - low) / 2);
    if (canSplit(mid)) {
      ans = mid;
      high = mid - 1;
    } else {
      low = mid + 1;
    }
  }
  return ans;
}
```

---

### 2. Search → Decision (Self-Reducibility / Witness Construction)
*   **The Problem:** You need to output an actual valid object—such as a lexicographically smallest valid string or a subset summing to $T$—rather than just `true` or `false`.
*   **The Insight:** A decision oracle (`existsValidSolution(state)`) acts as a compass. You build the solution one piece at a time by tentatively locking in a choice and asking the oracle if the remaining subproblem is still solvable.
*   **The Invariant (Feasibility Preservation):** At every step $i$, the partial prefix $P_i$ is guaranteed to have at least one valid completion in the remaining suffix.
*   **How It Works:**
    1.  Verify that a solution exists for the empty prefix (`exists([]) === true`).
    2.  Iterate through candidate choices in priority order (e.g., `'a'` before `'b'`).
    3.  Tentatively append the candidate and query `exists(prefix + candidate)`.
    4.  If `true`, permanently commit the candidate and move to the next position.
*   **Complexity Trade-off:** Costs $O(N 	imes |\Sigma| 	imes T_{	ext{decide}})$, converting any black-box existence check into a constructive solver.

```typescript
// Example: Reconstruct a valid subset summing to target using a boolean DP oracle
function constructSubsetSum(nums: number[], target: number): number[] | null {
  const n = nums.length;
  // dp[i][s] = true if subset of nums[i..n-1] can sum to s
  const dp: boolean[][] = Array.from({ length: n + 1 }, () =>
    Array(target + 1).fill(false)
  );
  dp[n][0] = true;

  for (let i = n - 1; i >= 0; i--) {
    for (let s = 0; s <= target; s++) {
      dp[i][s] = dp[i + 1][s] || (s >= nums[i] && dp[i + 1][s - nums[i]]);
    }
  }

  if (!dp[0][target]) return null;

  // Self-reduction: query the decision table to lock in each element
  const witness: number[] = [];
  let rem = target;
  for (let i = 0; i < n; i++) {
    if (rem >= nums[i] && dp[i + 1][rem - nums[i]]) {
      witness.push(nums[i]);
      rem -= nums[i];
    }
  }
  return witness;
}
```

---

### 3. Exact Counting → Monotonic Bound (Prefix Subtraction)
*   **The Problem:** Counting structures that satisfy an *exact* constraint (e.g., *"Count subarrays with **exactly** $K$ distinct integers"*) breaks standard sliding-window invariants because multiple valid left boundaries exist for the same right boundary.
*   **The Insight:** Counting structures with **at most** $K$ items is monotonic: if `[left..right]` has $\le K$ distinct elements, every sub-window inside it ending at `right` also has $\le K$ distinct elements.
*   **The Invariant (Telescoping Set Difference):**
    $$	ext{Count}(= K) = 	ext{Count}(\le K) - 	ext{Count}(\le K - 1)$$
*   **How It Works:**
    1.  Write a single helper `atMost(bound)` using a standard expanding/shrinking sliding window.
    2.  Whenever `[left..right]` is valid, add `right - left + 1` to the total (all subarrays ending at `right`).
    3.  Compute `atMost(K) - atMost(K - 1)` to isolate exact matches.
*   **Complexity Trade-off:** Reduces an $O(N^2)$ nested enumeration into two linear $O(N)$ passes.

```typescript
// Example: Subarrays with K Different Integers
function subarraysWithKDistinct(nums: number[], k: number): number {
  const atMost = (bound: number): number => {
    if (bound < 0) return 0;
    const freq = new Map<number, number>();
    let left = 0;
    let total = 0;

    for (let right = 0; right < nums.length; right++) {
      freq.set(nums[right], (freq.get(nums[right]) ?? 0) + 1);
      while (freq.size > bound) {
        const leftVal = nums[left];
        const nextCount = freq.get(leftVal)! - 1;
        if (nextCount === 0) freq.delete(leftVal);
        else freq.set(leftVal, nextCount);
        left++;
      }
      total += right - left + 1;
    }
    return total;
  };

  return atMost(k) - atMost(k - 1);
}
```

---

## 6. Part 5: Complete Teaching Examples with Full Problem Statements

---

### Example 1: Longest Substring Without Repeating Characters
*   **Classification:** Linear & Sequential × Optimization
*   **Problem Statement:** Given a string `s`, find the length of the longest contiguous substring without duplicate characters.
    *   *Example:* `s = "abcabcbb"` $	o$ `3` (`"abc"`).
    *   *Constraints:* $0 \le 	ext{s.length} \le 5 	imes 10^4$; `s` consists of English letters, digits, symbols, and spaces.
*   **Structural Invariant:** At the end of each iteration `right`, window `s[left..right]` contains strictly unique characters, and `left` is the smallest index with that property.

```typescript
function lengthOfLongestSubstring(s: string): number {
  const lastSeen = new Map<string, number>();
  let left = 0;
  let maxLen = 0;

  for (let right = 0; right < s.length; right++) {
    const ch = s[right];
    if (lastSeen.has(ch) && lastSeen.get(ch)! >= left) {
      left = lastSeen.get(ch)! + 1;
    }
    lastSeen.set(ch, right);
    maxLen = Math.max(maxLen, right - left + 1);
  }
  return maxLen;
}
```

---

### Example 2: Subarray Sum Equals K
*   **Classification:** Linear & Sequential × Counting
*   **Problem Statement:** Given an array of integers `nums` and an integer `k`, return the total number of contiguous subarrays whose sum equals `k`.
    *   *Example:* `nums = [1, 1, 1], k = 2` $	o$ `2`.
    *   *Constraints:* $1 \le 	ext{nums.length} \le 2 	imes 10^4$; $-1000 \le 	ext{nums}[i] \le 1000$; $-10^7 \le k \le 10^7$.
*   **Structural Invariant:** Before processing index `i`, `prefixCount.get(S)` equals the exact number of prefixes `nums[0..p]` ($p < i$) whose sum is `S`.

```typescript
function subarraySum(nums: number[], k: number): number {
  const prefixCount = new Map<number, number>([[0, 1]]);
  let runningSum = 0;
  let count = 0;

  for (const num of nums) {
    runningSum += num;
    count += prefixCount.get(runningSum - k) ?? 0;
    prefixCount.set(runningSum, (prefixCount.get(runningSum) ?? 0) + 1);
  }
  return count;
}
```

---

### Example 3: Trapping Rain Water
*   **Classification:** Linear & Sequential × Optimization
*   **Problem Statement:** Given `n` non-negative integers representing an elevation map where the width of each bar is `1`, compute how much water it can trap after raining.
    *   *Example:* `height = [0,1,0,2,1,0,1,3,2,1,2,1]` $	o$ `6`.
    *   *Constraints:* $1 \le n \le 2 	imes 10^4$; $0 \le 	ext{height}[i] \le 10^5$.
*   **Structural Invariant:** `leftMax` equals $\max(	ext{height}[0..	ext{left}])$ and `rightMax` equals $\max(	ext{height}[	ext{right}..n-1])$. Advancing the side with the smaller boundary guarantees the opposite side has a wall at least as tall.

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

---

### Example 4: Validate Binary Search Tree
*   **Classification:** Hierarchical & Tree × Decision
*   **Problem Statement:** Given the `root` of a binary tree, determine if it is a valid binary search tree (BST), where every node in a left subtree is strictly less than the node's key and every node in a right subtree is strictly greater.
    *   *Example:* `root = [5,1,4,null,null,3,6]` $	o$ `false`.
    *   *Constraints:* Number of nodes in $[1, 10^4]$; $-2^{31} \le 	ext{Node.val} \le 2^{31} - 1$.
*   **Structural Invariant:** Every node visited at `(node, low, high)` must satisfy `low < node.val < high`, tightening bounds as recursion descends left or right.

```typescript
class TreeNode {
  val: number;
  left: TreeNode | null;
  right: TreeNode | null;
  constructor(val = 0, left: TreeNode | null = null, right: TreeNode | null = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

function isValidBST(root: TreeNode | null): boolean {
  function validate(node: TreeNode | null, low: number, high: number): boolean {
    if (node === null) return true;
    if (node.val <= low || node.val >= high) return false;
    return (
      validate(node.left, low, node.val) &&
      validate(node.right, node.val, high)
    );
  }
  return validate(root, -Infinity, Infinity);
}
```

---

### Example 5: Binary Tree Maximum Path Sum
*   **Classification:** Hierarchical & Tree × Optimization
*   **Problem Statement:** A path in a binary tree is a sequence of nodes where each pair of adjacent nodes has an edge. A node can appear at most once. Return the maximum path sum of any non-empty path.
    *   *Example:* `root = [-10,9,20,null,null,15,7]` $	o$ `42` (`15 -> 20 -> 7`).
    *   *Constraints:* Number of nodes in $[1, 3 	imes 10^4]$; $-1000 \le 	ext{Node.val} \le 1000$.
*   **Structural Invariant:** `maxGain(node)` returns the maximum downward single-branch sum starting at `node` (clamped at 0), while `globalMax` tracks the best arch path (`leftGain + node.val + rightGain`) seen across all subtrees.

```typescript
function maxPathSum(root: TreeNode | null): number {
  let globalMax = -Infinity;

  function maxGain(node: TreeNode | null): number {
    if (node === null) return 0;
    const leftGain = Math.max(0, maxGain(node.left));
    const rightGain = Math.max(0, maxGain(node.right));

    globalMax = Math.max(globalMax, node.val + leftGain + rightGain);
    return node.val + Math.max(leftGain, rightGain);
  }

  maxGain(root);
  return globalMax;
}
```

---

### Example 6: Lowest Common Ancestor of a Binary Tree
*   **Classification:** Hierarchical & Tree × Search
*   **Problem Statement:** Given a binary tree, find the lowest common ancestor (LCA) of two given nodes `p` and `q` in the tree.
    *   *Example:* `root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 1` $	o$ `3`.
    *   *Constraints:* Number of nodes in $[2, 10^5]$; all `Node.val` are unique; `p != q`; both `p` and `q` exist in the tree.
*   **Structural Invariant:** `dfs(node)` returns `node` if `node` is `p` or `q` or if `p` and `q` split across `node.left` and `node.right`; otherwise it propagates whichever non-null target was found below.

```typescript
function lowestCommonAncestor(
  root: TreeNode | null,
  p: TreeNode | null,
  q: TreeNode | null
): TreeNode | null {
  if (root === null || root === p || root === q) return root;

  const left = lowestCommonAncestor(root.left, p, q);
  const right = lowestCommonAncestor(root.right, p, q);

  if (left !== null && right !== null) return root;
  return left ?? right;
}
```

---

### Example 7: Course Schedule II (Topological Sort)
*   **Classification:** Relational & Graph × Search
*   **Problem Statement:** There are `numCourses` courses labeled `0` to `numCourses - 1`. Given `prerequisites[i] = [a, b]` indicating you must take `b` before `a`, return a valid ordering of courses to finish all courses, or an empty array if impossible.
    *   *Example:* `numCourses = 4, prerequisites = [[1,0],[2,0],[3,1],[3,2]]` $	o$ `[0,1,2,3]`.
    *   *Constraints:* $1 \le 	ext{numCourses} \le 2000$; $0 \le 	ext{prerequisites.length} \le 	ext{numCourses} 	imes (	ext{numCourses} - 1)$.
*   **Structural Invariant:** Every course in `queue` has `inDegree === 0` (all prerequisites already placed in `order`).

```typescript
function findOrder(numCourses: number, prerequisites: number[][]): number[] {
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

  const order: number[] = [];
  let head = 0;
  while (head < queue.length) {
    const curr = queue[head++];
    order.push(curr);
    for (const next of adj[curr]) {
      inDegree[next]--;
      if (inDegree[next] === 0) queue.push(next);
    }
  }

  return order.length === numCourses ? order : [];
}
```

---

### Example 8: Network Delay Time (Dijkstra's Algorithm)
*   **Classification:** Relational & Graph × Optimization
*   **Problem Statement:** You are given a network of `n` nodes labeled `1` to `n` and directed weighted edges `times[i] = [u, v, w]`. Send a signal from node `k` and return the minimum time for all `n` nodes to receive it, or `-1` if impossible.
    *   *Example:* `times = [[2,1,1],[2,3,1],[3,4,1]], n = 4, k = 2` $	o$ `2`.
    *   *Constraints:* $1 \le k \le n \le 100$; $1 \le 	ext{times.length} \le 6000$; $0 \le w \le 100$.
*   **Structural Invariant:** When vertex `u` is settled with minimum distance `d`, `dist[u]` is globally optimal because all edge weights are non-negative.

```typescript
function networkDelayTime(times: number[][], n: number, k: number): number {
  const adj: Array<Array<[number, number]>> = Array.from({ length: n + 1 }, () => []);
  for (const [u, v, w] of times) adj[u].push([v, w]);

  const dist = new Array<number>(n + 1).fill(Infinity);
  const visited = new Array<boolean>(n + 1).fill(false);
  dist[k] = 0;

  for (let step = 0; step < n; step++) {
    let u = -1;
    for (let i = 1; i <= n; i++) {
      if (!visited[i] && (u === -1 || dist[i] < dist[u])) u = i;
    }
    if (u === -1 || dist[u] === Infinity) break;
    visited[u] = true;

    for (const [v, w] of adj[u]) {
      if (dist[u] + w < dist[v]) dist[v] = dist[u] + w;
    }
  }

  let maxTime = 0;
  for (let i = 1; i <= n; i++) {
    if (dist[i] === Infinity) return -1;
    maxTime = Math.max(maxTime, dist[i]);
  }
  return maxTime;
}
```

---

### Example 9: Find the Duplicate Number (Floyd's Cycle Detection)
*   **Classification:** Relational & Graph × Promise
*   **Problem Statement:** Given an array `nums` containing `n + 1` integers where each integer is in `[1, n]`, prove and find the single repeated number using $O(1)$ extra space without modifying `nums`.
    *   *Example:* `nums = [1,3,4,2,2]` $	o$ `2`.
    *   *Constraints:* $1 \le n \le 10^5$; `nums.length == n + 1`; exactly one integer appears two or more times (Promised).
*   **Structural Invariant:** Treating `i -> nums[i]` as a functional graph, the pigeonhole promise guarantees a cycle whose entry node is the duplicate value.

```typescript
function findDuplicate(nums: number[]): number {
  let slow = nums[0];
  let fast = nums[0];

  do {
    slow = nums[slow];
    fast = nums[nums[fast]];
  } while (slow !== fast);

  slow = nums[0];
  while (slow !== fast) {
    slow = nums[slow];
    fast = nums[fast];
  }
  return slow;
}
```

---

### Example 10: Coin Change
*   **Classification:** Multi-Stage & DP × Optimization
*   **Problem Statement:** Given an integer array `coins` representing coin denominations and an integer `amount`, return the fewest number of coins needed to make up that amount, or `-1` if impossible.
    *   *Example:* `coins = [1,2,5], amount = 11` $	o$ `3` (`5 + 5 + 1`).
    *   *Constraints:* $1 \le 	ext{coins.length} \le 12$; $1 \le 	ext{coins}[i] \le 2^{31} - 1$; $0 \le 	ext{amount} \le 10^4$.
*   **Structural Invariant:** Before evaluating `a`, `dp[0..a-1]` contains the exact minimum coins required for every smaller sum.

```typescript
function coinChange(coins: number[], amount: number): number {
  const dp = new Array<number>(amount + 1).fill(Infinity);
  dp[0] = 0;

  for (let a = 1; a <= amount; a++) {
    for (const coin of coins) {
      if (a >= coin) {
        dp[a] = Math.min(dp[a], dp[a - coin] + 1);
      }
    }
  }
  return dp[amount] === Infinity ? -1 : dp[amount];
}
```

---

### Example 11: Edit Distance (Levenshtein Distance)
*   **Classification:** Multi-Stage & DP × Optimization
*   **Problem Statement:** Given two strings `word1` and `word2`, return the minimum number of single-character operations (insert, delete, or replace) required to convert `word1` into `word2`.
    *   *Example:* `word1 = "horse", word2 = "ros"` $	o$ `3`.
    *   *Constraints:* $0 \le 	ext{word1.length}, 	ext{word2.length} \le 500$; lowercase English letters.
*   **Structural Invariant:** `dp[i][j]` equals the minimum edit distance between prefix `word1[0..i-1]` and prefix `word2[0..j-1]`.

```typescript
function minDistance(word1: string, word2: string): number {
  const m = word1.length;
  const n = word2.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () =>
    new Array<number>(n + 1).fill(0)
  );

  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (word1[i - 1] === word2[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1];
      } else {
        dp[i][j] = 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
      }
    }
  }
  return dp[m][n];
}
```

---

### Example 12: Partition Equal Subset Sum
*   **Classification:** Multi-Stage & DP × Decision
*   **Problem Statement:** Given an integer array `nums`, return `true` if you can partition the array into two subsets such that the sum of the elements in both subsets is equal, or `false` otherwise.
    *   *Example:* `nums = [1,5,11,5]` $	o$ `true` (`[1, 5, 5]` and `[11]`).
    *   *Constraints:* $1 \le 	ext{nums.length} \le 200$; $1 \le 	ext{nums}[i] \le 100$.
*   **Structural Invariant:** Iterating `s` downward from `target` to `num` ensures each element `nums[i]` is used at most once in the boolean reachability array `dp[s]`.

```typescript
function canPartition(nums: number[]): boolean {
  const total = nums.reduce((a, b) => a + b, 0);
  if (total % 2 !== 0) return false;
  const target = total / 2;

  const dp = new Array<boolean>(target + 1).fill(false);
  dp[0] = true;

  for (const num of nums) {
    for (let s = target; s >= num; s--) {
      if (dp[s - num]) dp[s] = true;
    }
  }
  return dp[target];
}
```

---

### Example 13: N-Queens
*   **Classification:** Combinatorial & Constraint × Function / Search
*   **Problem Statement:** Place `n` queens on an `n x n` chessboard such that no two queens attack each other (no shared row, column, or diagonal). Return all distinct board solutions.
    *   *Example:* `n = 4` $	o$ `[[".Q..","...Q","Q...","..Q."],["..Q.","Q...","...Q",".Q.."]]`.
    *   *Constraints:* $1 \le n \le 9$.
*   **Structural Invariant:** At depth `row`, bitmasks `cols`, `diag1`, and `diag2` track every attacked column and diagonal from rows `0..row-1` in $O(1)$ bitwise operations.

```typescript
function solveNQueens(n: number): string[][] {
  const results: string[][] = [];
  const board: string[] = Array.from({ length: n }, () => ".".repeat(n));

  function backtrack(row: number, cols: number, diag1: number, diag2: number): void {
    if (row === n) {
      results.push([...board]);
      return;
    }
    for (let col = 0; col < n; col++) {
      const cBit = 1 << col;
      const d1Bit = 1 << (row - col + n);
      const d2Bit = 1 << (row + col);

      if ((cols & cBit) !== 0 || (diag1 & d1Bit) !== 0 || (diag2 & d2Bit) !== 0) {
        continue; // Feasibility pruning
      }

      const rowChars = board[row].split("");
      rowChars[col] = "Q";
      board[row] = rowChars.join("");

      backtrack(row + 1, cols | cBit, diag1 | d1Bit, diag2 | d2Bit);

      rowChars[col] = ".";
      board[row] = rowChars.join("");
    }
  }

  backtrack(0, 0, 0, 0);
  return results;
}
```

---

### Example 14: Combination Sum II
*   **Classification:** Combinatorial & Constraint × Search
*   **Problem Statement:** Given a collection of candidate numbers `candidates` (which may contain duplicates) and a `target`, find all unique combinations where the chosen numbers sum to `target`. Each number may be used at most once.
    *   *Example:* `candidates = [10,1,2,7,6,1,5], target = 8` $	o$ `[[1,1,6],[1,2,5],[1,7],[2,6]]`.
    *   *Constraints:* $1 \le 	ext{candidates.length} \le 100$; $1 \le 	ext{candidates}[i] \le 50$; $1 \le 	ext{target} \le 30$.
*   **Structural Invariant:** Sorting `candidates` first ensures that skipping `i > start && candidates[i] === candidates[i - 1]` eliminates duplicate combinations at the same recursion depth without losing valid multi-element combinations.

```typescript
function combinationSum2(candidates: number[], target: number): number[][] {
  candidates.sort((a, b) => a - b);
  const results: number[][] = [];
  const path: number[] = [];

  function backtrack(start: number, rem: number): void {
    if (rem === 0) {
      results.push([...path]);
      return;
    }
    for (let i = start; i < candidates.length; i++) {
      if (candidates[i] > rem) break; // Monotonic bound pruning
      if (i > start && candidates[i] === candidates[i - 1]) continue; // Symmetry pruning

      path.push(candidates[i]);
      backtrack(i + 1, rem - candidates[i]);
      path.pop();
    }
  }

  backtrack(0, target);
  return results;
}
```
