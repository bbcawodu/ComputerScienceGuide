# Master Algorithmic Study Guide: Problem Topologies, Output Classes & TypeScript Implementations

This comprehensive reference bridges **Input Topology** (how the data is structured) with **Output Requirement** (what computational class the problem asks you to solve). By classifying any problem along both axes simultaneously, you can immediately identify its mathematical invariants, select the optimal algorithmic strategy, and predict asymptotic complexity bounds.

---

## Part 1: Classification by Input Topology (Structural Nature)

Input topology describes the geometric, relational, or algebraic shape of the input data and how state transitions behave.

### Visual Organization: Input Topology Taxonomy

```mermaid
flowchart TD
    Root["<b>Input Topology</b><br/>(Structural Nature of Data)"]

    Root --> C1["<b>1. Linear & Ordered Sequences</b><br/>1D Spatial Locality & Order"]
    Root --> C2["<b>2. Graph & Relational Networks</b><br/>Arbitrary Edges & Dependencies"]
    Root --> C3["<b>3. Multi-Stage Optimization</b><br/>Cascading Choices & Subproblems"]
    Root --> C4["<b>4. Combinatorial & Constraints</b><br/>Configuration Trees & Thresholds"]
    Root --> C5["<b>5. Dynamic & Streaming Data</b><br/>Continuous Mutations & Order Stats"]

    subgraph T1 ["Linear & Ordered"]
        C1 --> S1["<b>Strategies:</b><br/>Sliding Window, Two Pointers,<br/>Monotonic Stack, Prefix Sums"]
        S1 --> I1["<b>Invariant:</b><br/>Monotonic bounds; elements enter/leave<br/>active window at most once"]
        I1 --> E1["<b>Teaching Examples:</b><br/>• Longest Substring Without Repeating<br/>• Largest Rectangle in Histogram<br/>• Subarray Sum Equals K"]
    end

    subgraph T2 ["Graph & Relational"]
        C2 --> S2["<b>Strategies:</b><br/>BFS/DFS, Topological Sort,<br/>Union-Find, Dijkstra"]
        S2 --> I2["<b>Invariant:</b><br/>Explicit vertex/edge state tracking;<br/>visited sets prevent cyclic work"]
        I2 --> E2["<b>Teaching Examples:</b><br/>• Number of Islands<br/>• Course Schedule<br/>• Network Delay Time<br/>• Redundant Connection"]
    end

    subgraph T3 ["Multi-Stage Optimization"]
        C3 --> S3["<b>Strategies:</b><br/>Dynamic Programming,<br/>Greedy Algorithms"]
        S3 --> I3["<b>Invariant:</b><br/>Optimal substructure & overlapping<br/>subproblems (DAG of states)"]
        I3 --> E3["<b>Teaching Examples:</b><br/>• Coin Change<br/>• Edit Distance<br/>• Merge Intervals / Jump Game"]
    end

    subgraph T4 ["Combinatorial & Constraints"]
        C4 --> S4["<b>Strategies:</b><br/>Backtracking, Branch & Bound,<br/>Parametric Binary Search"]
        S4 --> I4["<b>Invariant:</b><br/>Symmetry pruning, fail-fast bounds,<br/>or monotonic answer feasibility"]
        I4 --> E4["<b>Teaching Examples:</b><br/>• N-Queens<br/>• Combination Sum / Subsets<br/>• Split Array Largest Sum"]
    end

    subgraph T5 ["Dynamic & Streaming"]
        C5 --> S5["<b>Strategies:</b><br/>Priority Queues (Heaps),<br/>Tries, Segment / Fenwick Trees"]
        S5 --> I5["<b>Invariant:</b><br/>Tree-structured partial aggregations<br/>yield O(log N) updates & queries"]
        I5 --> E5["<b>Teaching Examples:</b><br/>• Find Median from Data Stream<br/>• Implement Trie (Prefix Tree)<br/>• Range Sum Query - Mutable"]
    end
```

### Deep Dive: Input Topology Classes

#### 1. Linear & Ordered Sequences
* **Core Structure:** 1D arrays, strings, or sorted lists where elements have strict index adjacency and order.
* **Mathematical Invariant:** Spatial locality allows maintaining a rolling state over a contiguous range `[L, R]`. When expanding `R` violates a constraint, advancing `L` monotonically restores validity without re-scanning intermediate elements.
* **Canonical Strategies:** Two Pointers, Sliding Window, Monotonic Stack/Deque, Prefix Sums.

#### 2. Graph & Relational Networks
* **Core Structure:** Entities (vertices) connected by arbitrary relationships (edges)—either explicit adjacency lists or implicit grids/state transitions.
* **Mathematical Invariant:** Path independence and visited-state idempotence. Once a node's optimal distance or component membership is finalized, revisiting it cannot yield a better state.
* **Canonical Strategies:** BFS/DFS, Dijkstra/Bellman-Ford, Topological Sort (Kahn's Algorithm), Disjoint Set Union (Union-Find).

#### 3. Multi-Stage Optimization
* **Core Structure:** Sequential decision processes where a choice at step $i$ constrains or alters the payoff of choices at step $j > i$.
* **Mathematical Invariant:** **Optimal Substructure**—an optimal global solution contains optimal solutions to its subproblems. If subproblems repeat, memoization collapses an exponential tree into a polynomial DAG. If a local choice dominates all alternatives, Greedy eliminates branching entirely.
* **Canonical Strategies:** 1D/2D Dynamic Programming, Greedy Algorithms.

#### 4. Combinatorial & Constraint Spaces
* **Core Structure:** Problems requiring the generation or validation of subsets, permutations, or partitions subject to global constraints.
* **Mathematical Invariant:** **Pruning by Dominance or Symmetry.** If a partial prefix violates a constraint or is symmetric to an already-explored branch, the entire subtree beneath it can be discarded. When searching for an optimal threshold, monotonic feasibility allows bisecting the answer space.
* **Canonical Strategies:** Backtracking with Branch & Bound, Parametric Binary Search.

#### 5. Dynamic & Streaming Data
* **Core Structure:** Unbounded data streams or mutable arrays where point updates and range/order queries interleave dynamically.
* **Mathematical Invariant:** **Associative Monoid Aggregation.** Storing pre-computed associative summaries (sum, min, max, counts) in balanced binary trees or heaps allows updating and querying in $O(\log N)$ time.
* **Canonical Strategies:** Dual Heaps, Prefix Trees (Tries), Segment Trees, Fenwick Trees (Binary Indexed Trees).

---

## Part 2: Classification by Output Requirement (Computational Class)

Output requirement defines the computational nature of the return value, governing memory footprint, early-exit opportunities, and complexity class boundaries.

### Visual Organization: Output Requirement Taxonomy

```mermaid
flowchart TD
    OutRoot["<b>Output Requirement</b><br/>(Computational Problem Class)"]

    OutRoot --> O1["<b>1. Decision Problem</b><br/>Return Boolean (True / False)"]
    OutRoot --> O2["<b>2. Search Problem</b><br/>Return Any Valid Witness"]
    OutRoot --> O3["<b>3. Optimization Problem</b><br/>Return Global Min / Max"]
    OutRoot --> O4["<b>4. Counting Problem</b><br/>Return Exact Cardinality (#P)"]
    OutRoot --> O5["<b>5. Function Problem</b><br/>Deterministic Mapping f(x) -> y"]
    OutRoot --> O6["<b>6. Promise Problem</b><br/>Exploit Guaranteed Input Invariant"]

    subgraph D1 ["Decision Class"]
        O1 --> S_O1["<b>Strategies:</b><br/>Early-Exit BFS/DFS, Greedy Reachability,<br/>Cycle Detection, Boolean DP"]
        S_O1 --> I_O1["<b>Invariant:</b><br/>Short-circuit termination on first<br/>valid witness; no path reconstruction"]
        I_O1 --> E_O1["<b>Teaching Examples:</b><br/>• Course Schedule (DAG check)<br/>• Jump Game (Reachability)<br/>• Word Search (Existence)"]
    end

    subgraph D2 ["Search Class"]
        O2 --> S_O2["<b>Strategies:</b><br/>Constructive Backtracking,<br/>Kahn's TopoSort, Hash Complement"]
        S_O2 --> I_O2["<b>Invariant:</b><br/>Must materialize a valid certificate;<br/>halts immediately upon first complete leaf"]
        I_O2 --> E_O2["<b>Teaching Examples:</b><br/>• Course Schedule II<br/>• Sudoku Solver / N-Queens<br/>• Two Sum (Indices)"]
    end

    subgraph D3 ["Optimization Class"]
        O3 --> S_O3["<b>Strategies:</b><br/>Bellman-Ford / Dijkstra, DP,<br/>Greedy, Parametric Binary Search"]
        S_O3 --> I_O3["<b>Invariant:</b><br/>Exhaustive dominance or optimal<br/>substructure; cannot halt early blindly"]
        I_O3 --> E_O3["<b>Teaching Examples:</b><br/>• Coin Change (Min coins)<br/>• Edit Distance (Min edits)<br/>• Split Array Largest Sum"]
    end

    subgraph D4 ["Counting Class"]
        O4 --> S_O4["<b>Strategies:</b><br/>Combinatorial DP (Sum of paths),<br/>Prefix Sum Hashing, Component Tally"]
        S_O4 --> I_O4["<b>Invariant:</b><br/>Disjoint state partitioning; aggregate<br/>counts without materializing paths"]
        I_O4 --> E_O4["<b>Teaching Examples:</b><br/>• Subarray Sum Equals K<br/>• Coin Change II / Unique Paths<br/>• Number of Islands"]
    end

    subgraph D5 ["Function Class"]
        O5 --> S_O5["<b>Strategies:</b><br/>Deterministic Simulation, Heaps,<br/>Segment Trees, Interval Merging"]
        S_O5 --> I_O5["<b>Invariant:</b><br/>Single canonical output per input;<br/>structural transformation or query"]
        I_O5 --> E_O5["<b>Teaching Examples:</b><br/>• Merge Intervals<br/>• Find Median from Data Stream<br/>• Range Sum Query - Mutable"]
    end

    subgraph D6 ["Promise Class"]
        O6 --> S_O6["<b>Strategies:</b><br/>Binary Search on Unsorted Peaks,<br/>Bitwise XOR, Boyer-Moore Voting"]
        S_O6 --> I_O6["<b>Invariant:</b><br/>Guaranteed input premise allows<br/>discarding half the space without verification"]
        I_O6 --> E_O6["<b>Teaching Examples:</b><br/>• Find Peak Element<br/>• Single Number<br/>• Find the Celebrity"]
    end
```

### Deep Dive: Output Requirement Classes

#### 1. Decision Problems (`f(x) -> boolean`)
* **Core Nature:** Asks whether *at least one* valid configuration exists.
* **Mathematical Invariant:** **Existential Short-Circuiting ($\exists$).** Because you only need to prove existence, the algorithm can terminate immediately upon encountering the first valid witness and never needs to allocate memory to store the witness path.
* **Canonical Strategies:** Early-exit DFS/BFS, Cycle detection, Greedy reachability bounds, Boolean DP.

#### 2. Search Problems (`f(x) -> Witness | null`)
* **Core Nature:** Asks you to construct and return *any single valid witness* (or all witnesses) satisfying the constraints.
* **Mathematical Invariant:** **Constructive Witness Maintenance.** Unlike Decision problems, you must maintain parent pointers, a recursion path stack, or mutation state so the certificate can be returned upon completion.
* **Canonical Strategies:** Constructive Backtracking, Topological Ordering (Kahn's Algorithm), Hash-Map Complement Lookups.

#### 3. Optimization Problems (`f(x) -> argmin / argmax`)
* **Core Nature:** Asks for the feasible solution that minimizes or maximizes a numeric objective function.
* **Mathematical Invariant:** **Global Dominance & Optimal Substructure.** You cannot stop at the first valid solution unless you have a mathematical proof of greedy dominance. Otherwise, you must evaluate all non-dominated subproblem states via DP or bisect a monotonic feasibility boundary.
* **Canonical Strategies:** Dynamic Programming, Dijkstra/A*, Greedy Algorithms, Parametric Binary Search.

#### 4. Counting Problems (`f(x) -> number`)
* **Core Nature:** Asks for the *exact cardinality* of valid solutions (corresponds to complexity class **#P**).
* **Mathematical Invariant:** **State Compression without Materialization.** Generating all solutions takes exponential space/time, but *counting* them collapses identical subproblem states into integer sums, provided the state space is partitioned into mutually exclusive, collectively exhaustive transitions.
* **Canonical Strategies:** Additive DP (`dp[i] += dp[i - coin]`), Prefix Sum + Frequency Hash Map, Connected Component Enumeration.

#### 5. Function Problems (`f(x) -> Canonical Output`)
* **Core Nature:** Maps every input deterministically to a unique, well-defined transformed structure or continuous query stream.
* **Mathematical Invariant:** **Canonical Representation.** There is no search over multiple valid witnesses; instead, the algorithm applies deterministic structural invariants (like sorting intervals or balancing two heaps) to maintain the exact output state.
* **Canonical Strategies:** Sorting + Linear Scan, Dual Heaps, Segment/Fenwick Trees, Tries.

#### 6. Promise Problems (`f(x | Promise P) -> Output`)
* **Core Nature:** The problem statement guarantees a hidden structural invariant $P$ about the input (e.g., *"exactly one element appears once"*, *"adjacent elements are never equal"*).
* **Mathematical Invariant:** **Local-to-Global Deduction.** Because the promise $P$ rules out adversarial edge cases, local inspection (like checking a midpoint slope or XORing elements) reveals global properties in $O(\log N)$ or $O(1)$ space.
* **Canonical Strategies:** Modified Binary Search, Bitwise Algebraic Cancellation (XOR), Pointer Elimination (Boyer-Moore / Celebrity).

---

## Part 3: TypeScript Skeletons for Output Requirement Patterns

Below are production-grade TypeScript skeletons demonstrating the structural mechanics of each of the six output classes.

```typescript
// ============================================================================
// 1. DECISION PROBLEM: Existential Short-Circuiting (Early-Exit Search)
// ============================================================================
function solveDecision<State>(
  initialState: State,
  isGoal: (s: State) => boolean,
  getNeighbors: (s: State) => State[],
  serialize: (s: State) => string
): boolean {
  const visited = new Set<string>([serialize(initialState)]);
  const queue: State[] = [initialState];

  while (queue.length > 0) {
    const current = queue.shift()!;
    // Invariant: Short-circuit immediately upon proving existence
    if (isGoal(current)) return true;

    for (const next of getNeighbors(current)) {
      const key = serialize(next);
      if (!visited.has(key)) {
        visited.add(key);
        queue.push(next);
      }
    }
  }
  return false;
}

// ============================================================================
// 2. SEARCH PROBLEM: Constructive Witness Materialization (Backtracking)
// ============================================================================
function solveSearch<Choice, Witness>(
  candidates: Choice[],
  isComplete: (path: Choice[]) => boolean,
  isValidNext: (path: Choice[], choice: Choice) => boolean,
  buildWitness: (path: Choice[]) => Witness
): Witness | null {
  const path: Choice[] = [];

  function backtrack(): Witness | null {
    if (isComplete(path)) {
      return buildWitness(path); // Materialize valid certificate
    }

    for (const choice of candidates) {
      if (!isValidNext(path, choice)) continue; // Prune invalid branch

      path.push(choice);
      const result = backtrack();
      if (result !== null) return result; // Halt on first valid witness
      path.pop(); // Restore state
    }
    return null;
  }

  return backtrack();
}

// ============================================================================
// 3. OPTIMIZATION PROBLEM: Parametric Binary Search (Optimization -> Decision)
// ============================================================================
function solveOptimizationMinThreshold(
  low: number,
  high: number,
  isFeasible: (threshold: number) => boolean
): number {
  let left = low;
  let right = high;
  let best = high;

  // Invariant: isFeasible transitions monotonically from false -> true
  while (left <= right) {
    const mid = left + Math.floor((right - left) / 2);
    if (isFeasible(mid)) {
      best = mid;      // Valid candidate; record and search left for tighter bound
      right = mid - 1;
    } else {
      left = mid + 1;  // Infeasible; discard entire lower half
    }
  }
  return best;
}

// ============================================================================
// 4. COUNTING PROBLEM: State Compression via Additive Dynamic Programming
// ============================================================================
function solveCountingWays(target: number, transitions: number[]): number {
  // dp[x] stores exact count of disjoint ways to reach state x
  const dp = new Array<number>(target + 1).fill(0);
  dp[0] = 1; // Base case: 1 way to form empty sum

  // Order of loops enforces combinations vs permutations
  for (const step of transitions) {
    for (let x = step; x <= target; x++) {
      dp[x] += dp[x - step];
    }
  }
  return dp[target];
}

// ============================================================================
// 5. FUNCTION PROBLEM: Deterministic Canonical Transformation
// ============================================================================
function solveFunctionCanonical<Input, Normalized, Output>(
  rawInput: Input[],
  normalize: (items: Input[]) => Normalized[],
  reduceStep: (acc: Output[], item: Normalized) => Output[]
): Output[] {
  // Establish deterministic canonical ordering before single-pass reduction
  const ordered = normalize(rawInput);
  return ordered.reduce<Output[]>(reduceStep, []);
}

// ============================================================================
// 6. PROMISE PROBLEM: Local-to-Global Binary Deduction
// ============================================================================
function solvePromisePeak(nums: number[]): number {
  // Promise: nums[-1] = -Infinity, nums[n] = -Infinity, and nums[i] !== nums[i+1]
  let left = 0;
  let right = nums.length - 1;

  while (left < right) {
    const mid = left + Math.floor((right - left) / 2);
    // Local slope strictly guarantees a peak exists on the ascending side
    if (nums[mid] < nums[mid + 1]) {
      left = mid + 1;
    } else {
      right = mid;
    }
  }
  return left;
}
```

---

## Part 4: 2D Synthesis Matrix with Asymptotic Complexity Bounds

Every algorithmic problem sits at the intersection of an **Input Topology** (rows) and an **Output Requirement** (columns). Each cell below provides a canonical problem along with its optimal **Time** and **Space** complexity.

### Visual Connection: How Input Topology & Output Class Intersect

```mermaid
flowchart LR
    subgraph Input ["Axis 1: Input Topology"]
        I1["Linear & Ordered"]
        I2["Graph & Relational"]
        I3["Multi-Stage"]
        I4["Combinatorial"]
        I5["Dynamic / Streaming"]
    end

    Bridge{{"<b>Problem Specification</b><br/>(Input + Output)"}}

    subgraph Output ["Axis 2: Output Class"]
        O1["Decision (Bool)"]
        O2["Search (Witness)"]
        O3["Optimization (Min/Max)"]
        O4["Counting (#P)"]
        O5["Function (f(x))"]
        O6["Promise (Invariant)"]
    end

    I1 & I2 & I3 & I4 & I5 --> Bridge
    Bridge --> O1 & O2 & O3 & O4 & O5 & O6
```

### Complete 2D Complexity Matrix

| Input Topology \ Output Class | Decision (`Bool`) | Search (`Witness`) | Optimization (`Min/Max`) | Counting (`#Ways`) | Function (`f(x) -> y`) | Promise (`Hidden Invariant`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1. Linear & Ordered Sequences** | **Valid Palindrome**<br>Time: $O(N)$<br>Space: $O(1)$ | **Two Sum (Sorted)**<br>Time: $O(N)$<br>Space: $O(1)$ | **Longest Substring No Repeat**<br>Time: $O(N)$<br>Space: $O(\min(N, \Sigma))$ | **Subarray Sum Equals K**<br>Time: $O(N)$<br>Space: $O(N)$ | **Largest Rectangle in Histogram**<br>Time: $O(N)$<br>Space: $O(N)$ | **Find Peak Element**<br>Time: $O(\log N)$<br>Space: $O(1)$ |
| **2. Graph & Relational Networks** | **Course Schedule**<br>Time: $O(V + E)$<br>Space: $O(V + E)$ | **Course Schedule II**<br>Time: $O(V + E)$<br>Space: $O(V + E)$ | **Network Delay Time**<br>Time: $O(E \log V)$<br>Space: $O(V + E)$ | **Number of Islands**<br>Time: $O(R \cdot C)$<br>Space: $O(R \cdot C)$ | **Redundant Connection**<br>Time: $O(N \cdot \alpha(N))$<br>Space: $O(N)$ | **Find the Celebrity**<br>Time: $O(N)$<br>Space: $O(1)$ |
| **3. Multi-Stage Optimization** | **Jump Game**<br>Time: $O(N)$<br>Space: $O(1)$ | **Word Break II**<br>Time: $O(N \cdot 2^N)$<br>Space: $O(N \cdot 2^N)$ | **Coin Change / Edit Distance**<br>Time: $O(N \cdot A)$ / $O(M \cdot N)$<br>Space: $O(A)$ / $O(N)$ | **Coin Change II / Unique Paths**<br>Time: $O(N \cdot A)$ / $O(M \cdot N)$<br>Space: $O(A)$ / $O(N)$ | **Merge Intervals**<br>Time: $O(N \log N)$<br>Space: $O(N)$ | **House Robber (Circular)**<br>Time: $O(N)$<br>Space: $O(1)$ |
| **4. Combinatorial & Constraints** | **Word Search**<br>Time: $O(M \cdot N \cdot 3^L)$<br>Space: $O(L)$ | **N-Queens**<br>Time: $O(N!)$<br>Space: $O(N^2)$ | **Split Array Largest Sum**<br>Time: $O(N \log S)$<br>Space: $O(1)$ | **Target Sum (Ways)**<br>Time: $O(N \cdot S)$<br>Space: $O(S)$ | **Subsets / Combination Sum**<br>Time: $O(N \cdot 2^N)$<br>Space: $O(N)$ | **Single Number (XOR)**<br>Time: $O(N)$<br>Space: $O(1)$ |
| **5. Dynamic & Streaming Data** | **Implement Trie (`search`)**<br>Time: $O(L)$<br>Space: $O(\text{Total Chars})$ | **Design Search Autocomplete**<br>Time: $O(L + K \log K)$<br>Space: $O(\text{Total Chars})$ | **Sliding Window Maximum**<br>Time: $O(N)$<br>Space: $O(K)$ | **Count of Smaller Numbers After Self**<br>Time: $O(N \log N)$<br>Space: $O(N)$ | **Find Median from Data Stream**<br>Time: $O(\log N)$ add / $O(1)$ find<br>Space: $O(N)$ | **First Missing Positive**<br>Time: $O(N)$<br>Space: $O(1)$ |

*(Legend: $N$ = elements, $V$ = vertices, $E$ = edges, $A$ = target amount, $S$ = sum range, $L$ = word/path length, $\Sigma$ = alphabet size, $\alpha(N)$ = inverse Ackermann function.)*

---

## Part 5: TypeScript Deep Dives into All Foundational Teaching Examples

Below are complete, self-contained TypeScript implementations for every foundational teaching example across both classification schemas, annotated with the exact mathematical invariant that unlocks optimal performance.

### Schema A: Input Topology Teaching Examples (14 Core Problems)

#### 1. Linear & Ordered Sequences

##### 1A. Longest Substring Without Repeating Characters *(Sliding Window)*
* **Invariant:** Maintain a window `[left, right]` with unique characters. When `s[right]` is already inside the current window, jump `left` directly past its last seen index.
* **Complexity:** Time $O(N)$, Space $O(\min(N, \Sigma))$.

```typescript
function lengthOfLongestSubstring(s: string): number {
  const lastSeen = new Map<string, number>();
  let maxLen = 0;
  let left = 0;

  for (let right = 0; right < s.length; right++) {
    const char = s[right];
    if (lastSeen.has(char) && lastSeen.get(char)! >= left) {
      // Prune all substrings starting at or before the duplicate index
      left = lastSeen.get(char)! + 1;
    }
    lastSeen.set(char, right);
    maxLen = Math.max(maxLen, right - left + 1);
  }
  return maxLen;
}
```

##### 1B. Largest Rectangle in Histogram *(Monotonic Stack)*
* **Invariant:** A bar at index `i` can extend left and right until it hits a strictly smaller bar. Maintaining a monotonically increasing stack of indices resolves both boundaries in $O(1)$ amortized time per bar.
* **Complexity:** Time $O(N)$, Space $O(N)$.

```typescript
function largestRectangleArea(heights: number[]): number {
  // Append 0 height sentinel to flush all remaining bars at the end
  const padded = [...heights, 0];
  const stack: number[] = []; // Stores indices of increasing bar heights
  let maxArea = 0;

  for (let i = 0; i < padded.length; i++) {
    while (stack.length > 0 && padded[i] < padded[stack[stack.length - 1]]) {
      const height = padded[stack.pop()!];
      // Right boundary is i; left boundary is the new top of stack
      const width = stack.length === 0 ? i : i - stack[stack.length - 1] - 1;
      maxArea = Math.max(maxArea, height * width);
    }
    stack.push(i);
  }
  return maxArea;
}
```

##### 1C. Subarray Sum Equals K *(Prefix Sum + Hash Map)*
* **Invariant:** $\text{sum}(i..j) = P[j] - P[i-1]$. Counting subarrays ending at $j$ with sum $k$ reduces to counting historical prefix sums equal to $P[j] - k$.
* **Complexity:** Time $O(N)$, Space $O(N)$.

```typescript
function subarraySum(nums: number[], k: number): number {
  const prefixCounts = new Map<number, number>([[0, 1]]);
  let currentSum = 0;
  let count = 0;

  for (const num of nums) {
    currentSum += num;
    const needed = currentSum - k;
    if (prefixCounts.has(needed)) {
      count += prefixCounts.get(needed)!;
    }
    prefixCounts.set(currentSum, (prefixCounts.get(currentSum) ?? 0) + 1);
  }
  return count;
}
```

---

#### 2. Graph & Relational Networks

##### 2A. Number of Islands *(Grid DFS / Connected Components)*
* **Invariant:** Mutating visited land cells (`'1' -> '0'`) enforces visited-set idempotence in $O(1)$ auxiliary space, ensuring each cell is traversed at most once.
* **Complexity:** Time $O(R \cdot C)$, Space $O(R \cdot C)$ recursion stack worst-case.

```typescript
function numIslands(grid: string[][]): number {
  if (grid.length === 0) return 0;
  const rows = grid.length;
  const cols = grid[0].length;
  let islands = 0;

  function sinkIsland(r: number, c: number): void {
    if (r < 0 || r >= rows || c < 0 || c >= cols || grid[r][c] === "0") return;
    grid[r][c] = "0"; // Mark visited in-place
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

##### 2B. Course Schedule *(Topological Sort / Kahn's Algorithm)*
* **Invariant:** A directed graph is a DAG (no cyclic dependencies) if and only if iteratively removing vertices with `inDegree === 0` visits all $V$ vertices.
* **Complexity:** Time $O(V + E)$, Space $O(V + E)$.

```typescript
function canFinish(numCourses: number, prerequisites: number[][]): boolean {
  const inDegree = new Array<number>(numCourses).fill(0);
  const adj: number[][] = Array.from({ length: numCourses }, () => []);

  for (const [course, prereq] of prerequisites) {
    adj[prereq].push(course);
    inDegree[course]++;
  }

  const queue: number[] = [];
  for (let i = 0; i < numCourses; i++) {
    if (inDegree[i] === 0) queue.push(i);
  }

  let visitedCount = 0;
  while (queue.length > 0) {
    const curr = queue.shift()!;
    visitedCount++;
    for (const next of adj[curr]) {
      inDegree[next]--;
      if (inDegree[next] === 0) queue.push(next);
    }
  }
  return visitedCount === numCourses;
}
```

##### 2C. Network Delay Time *(Dijkstra's Shortest Path)*
* **Invariant:** With non-negative edge weights, popping the unvisited node with the minimum tentative distance guarantees its shortest path is finalized.
* **Complexity:** Time $O(E \log V)$, Space $O(V + E)$.

```typescript
function networkDelayTime(times: number[][], n: number, k: number): number {
  const adj: Array<Array<[number, number]>> = Array.from({ length: n + 1 }, () => []);
  for (const [u, v, w] of times) adj[u].push([v, w]);

  const dist = new Array<number>(n + 1).fill(Infinity);
  dist[k] = 0;

  // Min-priority queue storing [distance, node]
  const pq: Array<[number, number]> = [[0, k]];

  while (pq.length > 0) {
    pq.sort((a, b) => a[0] - b[0]); // Extract min (use binary heap in prod)
    const [d, u] = pq.shift()!;
    if (d > dist[u]) continue; // Stale entry pruning

    for (const [v, w] of adj[u]) {
      if (dist[u] + w < dist[v]) {
        dist[v] = dist[u] + w;
        pq.push([dist[v], v]);
      }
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

##### 2D. Redundant Connection *(Disjoint Set Union / Union-Find)*
* **Invariant:** Adding an edge between two vertices that already share the same connected component root creates a cycle.
* **Complexity:** Time $O(N \cdot \alpha(N))$, Space $O(N)$.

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

---

#### 3. Multi-Stage Optimization

##### 3A. Coin Change *(1D Unbounded Knapsack DP)*
* **Invariant:** $\text{dp}[a] = 1 + \min_{c \in \text{coins}} \text{dp}[a - c]$. The minimum coins needed for amount $a$ depends strictly on optimal solutions for smaller amounts.
* **Complexity:** Time $O(\text{Amount} \cdot |\text{Coins}|)$, Space $O(\text{Amount})$.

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

##### 3B. Edit Distance *(2D Sequence Alignment DP)*
* **Invariant:** Comparing prefixes `word1[0..i]` and `word2[0..j]` reduces to three local operations: insert, delete, or replace.
* **Complexity:** Time $O(M \cdot N)$, Space $O(M \cdot N)$ (reducible to $O(\min(M, N))$).

```typescript
function minDistance(word1: string, word2: string): number {
  const m = word1.length;
  const n = word2.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));

  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (word1[i - 1] === word2[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1]; // Characters match; zero cost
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

##### 3C. Merge Intervals & Jump Game *(Greedy Dominance)*
* **Invariant (Merge Intervals):** Sorting by start time guarantees that overlapping intervals are always contiguous.
* **Invariant (Jump Game):** Tracking the single furthest reachable index `maxReach` dominates tracking individual jump paths.
* **Complexity:** Merge Intervals: Time $O(N \log N)$, Space $O(N)$. Jump Game: Time $O(N)$, Space $O(1)$.

```typescript
function mergeIntervals(intervals: number[][]): number[][] {
  if (intervals.length <= 1) return intervals;
  intervals.sort((a, b) => a[0] - b[0]);

  const merged: number[][] = [intervals[0]];
  for (let i = 1; i < intervals.length; i++) {
    const last = merged[merged.length - 1];
    const curr = intervals[i];
    if (curr[0] <= last[1]) {
      last[1] = Math.max(last[1], curr[1]); // Merge overlapping bounds
    } else {
      merged.push(curr);
    }
  }
  return merged;
}

function canJump(nums: number[]): boolean {
  let maxReach = 0;
  for (let i = 0; i < nums.length; i++) {
    if (i > maxReach) return false; // Unreachable gap detected
    maxReach = Math.max(maxReach, i + nums[i]);
    if (maxReach >= nums.length - 1) return true;
  }
  return true;
}
```

---

#### 4. Combinatorial & Constraints

##### 4A. N-Queens *(Constraint Backtracking)*
* **Invariant:** Placing one queen per row reduces choices to columns. Tracking occupied `cols`, `diag1 (r - c)`, and `diag2 (r + c)` in $O(1)$ sets prunes invalid placements immediately.
* **Complexity:** Time $O(N!)$, Space $O(N^2)$.

```typescript
function solveNQueens(n: number): string[][] {
  const results: string[][] = [];
  const cols = new Set<number>();
  const diag1 = new Set<number>(); // r - c
  const diag2 = new Set<number>(); // r + c
  const board: string[][] = Array.from({ length: n }, () => new Array(n).fill("."));

  function backtrack(r: number): void {
    if (r === n) {
      results.push(board.map((row) => row.join("")));
      return;
    }
    for (let c = 0; c < n; c++) {
      if (cols.has(c) || diag1.has(r - c) || diag2.has(r + c)) continue;

      cols.add(c);
      diag1.add(r - c);
      diag2.add(r + c);
      board[r][c] = "Q";

      backtrack(r + 1);

      board[r][c] = ".";
      cols.delete(c);
      diag1.delete(r - c);
      diag2.delete(r + c);
    }
  }

  backtrack(0);
  return results;
}
```

##### 4B. Combination Sum *(Decision Tree with Lower-Bound Pruning)*
* **Invariant:** Sorting candidates allows terminating the loop early (`break`) as soon as `candidates[i] > remainingTarget`, pruning all larger siblings.
* **Complexity:** Time $O(N^{T/M + 1})$, Space $O(T/M)$ where $T$ = target, $M$ = min candidate.

```typescript
function combinationSum(candidates: number[], target: number): number[][] {
  candidates.sort((a, b) => a - b);
  const results: number[][] = [];
  const path: number[] = [];

  function backtrack(start: number, remaining: number): void {
    if (remaining === 0) {
      results.push([...path]);
      return;
    }
    for (let i = start; i < candidates.length; i++) {
      if (candidates[i] > remaining) break; // Prune remaining sorted candidates
      path.push(candidates[i]);
      backtrack(i, remaining - candidates[i]); // Allow reuse of same element
      path.pop();
    }
  }

  backtrack(0, target);
  return results;
}
```

##### 4C. Split Array Largest Sum *(Parametric Binary Search)*
* **Invariant:** The feasibility predicate `canSplit(maxAllowedSum, k)` is monotonic over `[max(nums), sum(nums)]`.
* **Complexity:** Time $O(N \log(\sum \text{nums}))$, Space $O(1)$.

```typescript
function splitArray(nums: number[], k: number): number {
  let left = Math.max(...nums);
  let right = nums.reduce((a, b) => a + b, 0);

  function canSplit(limit: number): boolean {
    let subarrays = 1;
    let currentSum = 0;
    for (const num of nums) {
      if (currentSum + num > limit) {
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
      right = mid;
    } else {
      left = mid + 1;
    }
  }
  return left;
}
```

---

#### 5. Dynamic & Streaming Data

##### 5A. Find Median from Data Stream *(Dual Heaps)*
* **Invariant:** Partition the stream into a max-heap (`lowerHalf`) and min-heap (`upperHalf`) such that `0 <= lowerHalf.size - upperHalf.size <= 1`.
* **Complexity:** Time $O(\log N)$ per insertion, $O(1)$ median lookup; Space $O(N)$.

```typescript
class MedianFinder {
  private lowerMaxHeap: number[] = []; // Stores negated values to simulate max-heap
  private upperMinHeap: number[] = [];

  private pushHeap(heap: number[], val: number): void {
    heap.push(val);
    let idx = heap.length - 1;
    while (idx > 0) {
      const parent = (idx - 1) >> 1;
      if (heap[parent] <= heap[idx]) break;
      [heap[parent], heap[idx]] = [heap[idx], heap[parent]];
      idx = parent;
    }
  }

  private popHeap(heap: number[]): number {
    const top = heap[0];
    const last = heap.pop()!;
    if (heap.length > 0) {
      heap[0] = last;
      let idx = 0;
      while (true) {
        let smallest = idx;
        const l = 2 * idx + 1;
        const r = 2 * idx + 2;
        if (l < heap.length && heap[l] < heap[smallest]) smallest = l;
        if (r < heap.length && heap[r] < heap[smallest]) smallest = r;
        if (smallest === idx) break;
        [heap[idx], heap[smallest]] = [heap[smallest], heap[idx]];
        idx = smallest;
      }
    }
    return top;
  }

  addNum(num: number): void {
    this.pushHeap(this.lowerMaxHeap, -num);
    this.pushHeap(this.upperMinHeap, -this.popHeap(this.lowerMaxHeap));

    if (this.upperMinHeap.length > this.lowerMaxHeap.length) {
      this.pushHeap(this.lowerMaxHeap, -this.popHeap(this.upperMinHeap));
    }
  }

  findMedian(): number {
    if (this.lowerMaxHeap.length > this.upperMinHeap.length) {
      return -this.lowerMaxHeap[0];
    }
    return (-this.lowerMaxHeap[0] + this.upperMinHeap[0]) / 2;
  }
}
```

##### 5B. Implement Trie (Prefix Tree) *(Tree-Structured String Compression)*
* **Invariant:** Shared string prefixes share identical ancestor paths, making prefix queries independent of dictionary cardinality.
* **Complexity:** Time $O(L)$ per operation ($L$ = word length), Space $O(\text{Total Characters})$.

```typescript
class TrieNode {
  children = new Map<string, TrieNode>();
  isEndOfWord = false;
}

class Trie {
  private root = new TrieNode();

  insert(word: string): void {
    let curr = this.root;
    for (const ch of word) {
      if (!curr.children.has(ch)) curr.children.set(ch, new TrieNode());
      curr = curr.children.get(ch)!;
    }
    curr.isEndOfWord = true;
  }

  search(word: string): boolean {
    const node = this.traverse(word);
    return node !== null && node.isEndOfWord;
  }

  startsWith(prefix: string): boolean {
    return this.traverse(prefix) !== null;
  }

  private traverse(str: string): TrieNode | null {
    let curr = this.root;
    for (const ch of str) {
      if (!curr.children.has(ch)) return null;
      curr = curr.children.get(ch)!;
    }
    return curr;
  }
}
```

##### 5C. Range Sum Query - Mutable *(Fenwick Tree / Binary Indexed Tree)*
* **Invariant:** Each index `i` stores the sum of a range of length `i & -i` (lowest set bit), enabling $O(\log N)$ prefix sums and point updates.
* **Complexity:** Time $O(\log N)$ update & query, $O(N)$ build; Space $O(N)$.

```typescript
class NumArray {
  private nums: number[];
  private bit: number[];

  constructor(nums: number[]) {
    this.nums = new Array(nums.length).fill(0);
    this.bit = new Array(nums.length + 1).fill(0);
    for (let i = 0; i < nums.length; i++) {
      this.update(i, nums[i]);
    }
  }

  update(index: number, val: number): void {
    const delta = val - this.nums[index];
    this.nums[index] = val;
    for (let i = index + 1; i < this.bit.length; i += i & -i) {
      this.bit[i] += delta;
    }
  }

  private prefixSum(index: number): number {
    let sum = 0;
    for (let i = index + 1; i > 0; i -= i & -i) {
      sum += this.bit[i];
    }
    return sum;
  }

  sumRange(left: number, right: number): number {
    return this.prefixSum(right) - this.prefixSum(left - 1);
  }
}
```

---

### Schema B: Output Requirement Teaching Examples (Distinct Class Representatives)

*(Note: Examples already covered in Schema A—such as `Course Schedule`, `Jump Game`, `Coin Change`, `Split Array Largest Sum`, `Subarray Sum Equals K`, `Merge Intervals`, and `MedianFinder`—are omitted here to avoid duplication; below are the remaining distinct teaching examples from Part 2.)*

#### 1. Decision Class: Word Search *(Grid DFS with Early Exit)*
* **Invariant:** Short-circuits immediately (`return true`) the instant a valid path matching `word` is found, restoring board state on backtrack.
* **Complexity:** Time $O(M \cdot N \cdot 3^L)$, Space $O(L)$.

```typescript
function exist(board: string[][], word: string): boolean {
  const rows = board.length;
  const cols = board[0].length;

  function dfs(r: number, c: number, idx: number): boolean {
    if (idx === word.length) return true; // Existential proof found
    if (r < 0 || r >= rows || c < 0 || c >= cols || board[r][c] !== word[idx]) {
      return false;
    }

    const temp = board[r][c];
    board[r][c] = "#"; // Mark path visited

    const found =
      dfs(r + 1, c, idx + 1) ||
      dfs(r - 1, c, idx + 1) ||
      dfs(r, c + 1, idx + 1) ||
      dfs(r, c - 1, idx + 1);

    board[r][c] = temp; // Restore state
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

#### 2. Search Class: Course Schedule II & Two Sum *(Witness Construction)*
* **Invariant:** Instead of returning a boolean, records the actual certificate (`order` array or `[indexA, indexB]` tuple).
* **Complexity:** Course Schedule II: Time $O(V + E)$, Space $O(V + E)$. Two Sum: Time $O(N)$, Space $O(N)$.

```typescript
function findOrder(numCourses: number, prerequisites: number[][]): number[] {
  const inDegree = new Array<number>(numCourses).fill(0);
  const adj: number[][] = Array.from({ length: numCourses }, () => []);

  for (const [course, prereq] of prerequisites) {
    adj[prereq].push(course);
    inDegree[course]++;
  }

  const queue: number[] = [];
  for (let i = 0; i < numCourses; i++) {
    if (inDegree[i] === 0) queue.push(i);
  }

  const witnessOrder: number[] = [];
  while (queue.length > 0) {
    const curr = queue.shift()!;
    witnessOrder.push(curr); // Construct certificate
    for (const next of adj[curr]) {
      inDegree[next]--;
      if (inDegree[next] === 0) queue.push(next);
    }
  }
  return witnessOrder.length === numCourses ? witnessOrder : [];
}

function twoSum(nums: number[], target: number): [number, number] | [] {
  const seen = new Map<number, number>();
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (seen.has(complement)) {
      return [seen.get(complement)!, i]; // Return witness indices
    }
    seen.set(nums[i], i);
  }
  return [];
}
```

#### 3. Counting Class: Coin Change II *(Additive State Compression)*
* **Invariant:** Iterating `coin` in the outer loop and `amount` in the inner loop counts unique combinations without double-counting permutations.
* **Complexity:** Time $O(\text{Amount} \cdot |\text{Coins}|)$, Space $O(\text{Amount})$.

```typescript
function changeCombinations(amount: number, coins: number[]): number {
  const dp = new Array<number>(amount + 1).fill(0);
  dp[0] = 1; // Exactly 1 way to make amount 0

  for (const coin of coins) {
    for (let a = coin; a <= amount; a++) {
      dp[a] += dp[a - coin]; // Sum counts without materializing coin lists
    }
  }
  return dp[amount];
}
```

#### 4. Promise Class: Find Peak Element, Single Number & Find the Celebrity
* **Invariant (Peak Element):** Guaranteed inequality of adjacent neighbors means an upward slope at `mid` strictly guarantees a peak on the right.
* **Invariant (Single Number):** Promise that all other elements appear twice enables commutative XOR cancellation ($x \oplus x = 0$).
* **Invariant (Celebrity):** Promise of at most one celebrity (known by everyone, knows no one) allows eliminating one candidate per query (`knows(a, b)`).
* **Complexity:** Peak Element: Time $O(\log N)$, Space $O(1)$. Single Number & Celebrity: Time $O(N)$, Space $O(1)$.

```typescript
function findPeakElement(nums: number[]): number {
  let left = 0;
  let right = nums.length - 1;
  while (left < right) {
    const mid = left + Math.floor((right - left) / 2);
    if (nums[mid] < nums[mid + 1]) {
      left = mid + 1;
    } else {
      right = mid;
    }
  }
  return left;
}

function singleNumber(nums: number[]): number {
  let acc = 0;
  for (const num of nums) {
    acc ^= num; // Pairs cancel out via XOR associativity
  }
  return acc;
}

function findCelebrity(n: number, knows: (a: number, b: number) => boolean): number {
  let candidate = 0;
  // Pass 1: Eliminate N - 1 non-celebrities in O(N) comparisons
  for (let i = 1; i < n; i++) {
    if (knows(candidate, i)) {
      candidate = i; // Old candidate knows someone -> cannot be celebrity
    }
  }
  // Pass 2: Verify the sole remaining candidate satisfies the promise
  for (let i = 0; i < n; i++) {
    if (i === candidate) continue;
    if (knows(candidate, i) || !knows(i, candidate)) {
      return -1;
    }
  }
  return candidate;
}
```

---

## Part 6: Interview Execution Playbook

When presented with any problem in an interview, run this 3-step classification protocol out loud:

1. **Identify Input Topology & Output Class:**
   * *"We have a 1D sequence (Input Topology) and we're asked for the exact count of valid subarrays (Counting Problem)."*
2. **State the Mathematical Invariant & Reduction:**
   * *"Because we only need the count rather than the subarrays themselves, we don't need to materialize windows. Using a prefix-sum frequency map reduces range sum queries to $O(1)$ lookups."*
3. **Declare Complexity Bounds Before Coding:**
   * *"This collapses the $O(N^2)$ pair search down to $O(N)$ time and $O(N)$ auxiliary space."*
