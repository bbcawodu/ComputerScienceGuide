# Algorithmic Problem Structures & Complexity Study Guide

A complete reference mapping **Input Structural Topologies** against **Output Requirement Patterns**, grounded in formal problem anatomy (**Problem, Input, Validity Spec, Witness, Witness Set, Query/Objective Spec, Answer, Output**), loop and structural invariants, asymptotic complexity bounds, problem reductions, and executable TypeScript implementations.

---

## Table of Contents

1. [Part 1: Foundational Concepts — Problem Anatomy & Algorithmic Invariants](#part-1-foundational-concepts--problem-anatomy--algorithmic-invariants)
2. [Part 2: Input Structural Topologies](#part-2-input-structural-topologies)
3. [Part 3: Output Requirement Patterns & TypeScript Skeletons](#part-3-output-requirement-patterns--typescript-skeletons)
4. [Part 4: The 2D Synthesis Matrix (30 Problem Archetypes)](#part-4-the-2d-synthesis-matrix-30-problem-archetypes)
5. [Part 5: Three High-Leverage Problem Reductions](#part-5-three-high-leverage-problem-reductions)
6. [Part 6: Complete Teaching Examples with Full Problem Statements](#part-6-complete-teaching-examples-with-full-problem-statements)

---

## Part 1: Foundational Concepts — Problem Anatomy & Algorithmic Invariants

Before choosing a data structure or writing a loop, you must separate **what the problem asks**, **what data you are given**, **the rules that make a candidate valid**, **the evidence and set of valid solutions**, **the question being asked over those solutions**, **what counts as a correct answer**, and **what your function actually returns**. Confusing these roles—for example, mixing up the *rules* (`R`) with a *witness* (`w`), or confusing the *query* (`Φ`) with the *witness set* (`W(x)`)—leads directly to storing unnecessary witnesses (`O(N²)` memory when `O(1)` suffices), solving only one example input instead of the general problem, or picking the wrong algorithmic family entirely.

### 1.1 Core Problem Anatomy: The Eight Foundational Concepts

```mermaid
%%{init: {'flowchart': {'nodeSpacing': 28, 'rankSpacing': 45}, 'themeVariables': {'fontSize': '14px'}}}%%
flowchart LR
    Prob["<b>1. PROBLEM (Π)</b><br/>(𝒳, 𝒴, R, Φ)"]
    In["<b>2. INPUT (x ∈ 𝒳)</b><br/>Concrete instance"]
    Val["<b>3. VALIDITY SPEC (R)</b><br/>Feasibility rules R(x, w)"]
    WitSet["<b>5. WITNESS SET W(x)</b><br/>All w ∈ 𝒲 passing R(x, w)<br/>(each w is a <b>4. WITNESS</b>)"]
    Query["<b>6. QUERY / OBJECTIVE (Φ)</b><br/>∃, find, opt c, |·|, or F"]
    Ans["<b>7. ANSWER A(x) ⊆ 𝒴</b><br/>Correct set Φ(x, W(x))"]
    Out["<b>8. OUTPUT y = 𝒜(x)</b><br/>Actual return value"]

    Prob --> In
    In --> Val
    Val --> WitSet
    WitSet --> Query
    Query --> Ans
    In --> Out
    Out -. "Correct iff y ∈ A(x)" .-> Ans
```

#### 1. Problem (`Π`)
* **Plain-Word Definition:** A **problem** is the complete, general rulebook for a computational task—covering *every* legal input, the rules any valid solution must obey, and what kind of answer must be returned. It is the overarching specification (e.g., *"Given any integer array and target, find two indices summing to target"*), not just one specific test case.
* **Formal Definition:** A **computational problem** is a tuple `Π = (𝒳, 𝒴, R, Φ)` (inducing a relation `Π ⊆ 𝒳 × 𝒴`) consisting of:
  1. An **input domain** `𝒳` of all valid instances (potentially narrowed to a promised subdomain `𝒳_promise ⊂ 𝒳`),
  2. An **output codomain** `𝒴` specifying the return type,
  3. A **Validity Spec** `R ⊆ 𝒳 × 𝒲` defining which candidate objects `w ∈ 𝒲` are feasible for input `x`, and
  4. A **Query / Objective Spec** `Φ` defining the set of acceptable answers `A(x) = Φ(x, W(x)) ⊆ 𝒴` over the witness set `W(x)`.
* **Importance & Relevance:**
  * **Separates Instance from General Task:** You write an algorithm to solve the *problem* `Π` for all `x ∈ 𝒳`, not a single *input* example. Thinking at the level of `Π` forces you to check boundary instances (`N = 0`, empty witness sets `W(x) = ∅`, negative weights, cycles).
  * **Drives Matrix Classification & Reductions:** Every cell in the 2D Synthesis Matrix (Part 4) synthesizes `(𝒳, R)` with `Φ`, and every Problem Reduction (Part 5) transforms one problem `Π₁` into another `Π₂` by rewriting `R` or `Φ` while preserving solvability.

#### 2. Input (`x ∈ 𝒳`)
* **Plain-Word Definition:** The **input** is the specific piece of data handed to your algorithm on a single run—such as a particular array, string, tree root, or graph—along with the constraints and promises it satisfies.
* **Formal Definition:** A finite **instance** `x ∈ 𝒳` drawn from the problem's input domain `𝒳` (encoded over a finite alphabet, `x ∈ Σ*`, with size measure `n = |x|`). When a problem carries preconditions, the input is restricted to a promised subset `𝒳_promise ⊂ 𝒳`.
* **Importance & Relevance:**
  * **Dictates Traversal & Complexity Bounds:** The shape and ordering of `x` (paired with `R`) determine its **Input Structural Topology** (Part 2), while its size bounds (`n ≤ 10⁵` vs. `n ≤ 20`) immediately reveal which asymptotic classes (`O(N)`, `O(N log N)`, `O(N²)`, `O(2ᴺ)`) are viable.
  * **Unlocks Promise Optimizations:** Any constraint guaranteed on `𝒳_promise` (such as *"sorted"*, *"acyclic"*, or *"majority exists"*) eliminates defensive validation and enables tighter invariants.

#### 3. Validity Spec (`R`, or Verifier `V(x, w)`)
* **Plain-Word Definition:** The **Validity Spec** is the *rulebook for what counts as a legal solution*—the exact constraints that any candidate arrangement, path, or assignment must obey for a given input `x`. It is the *test* a solution must pass, distinct from any single concrete object that passes it.
* **Formal Definition:** A binary **feasibility / validity relation** `R ⊆ 𝒳 × 𝒲` (equivalently a deterministic **verifier predicate** `V: 𝒳 × 𝒲 → {0, 1}` where `V(x, w) = 1 ⇔ R(x, w)`) separating valid candidates from invalid ones across the candidate universe `𝒲`.
* **Importance & Relevance:**
  * **Separates Rules from Objects:** In *N-Queens*, `R` is the rule *"no two queens share a row, column, or diagonal"*, whereas a witness `w` is one specific board satisfying that rule.
  * **Separates Problems That Share the Same Raw Input:** Two problems on the *exact same* input type `𝒳` (like a 1D array `nums`) land in totally different rows of the 2D Matrix (Part 4) when `R` changes—e.g., contiguous window rules (*Linear*) vs. additive budget rules (*Multi-Stage DP*) vs. global uniqueness rules (*Combinatorial*).
  * **Drives Pruning & Verification:** Testing `R` on partial candidates lets backtracking prune dead branches immediately, and testing `R(x, w)` with an added threshold (`c(x, w) ≤ X`) powers Parametric Search (Part 5).

#### 4. Witness (`w ∈ 𝒲`)
* **Plain-Word Definition:** A **witness** is one concrete, verifiable piece of evidence—such as an index pair, a path through a maze, a subset of numbers, or a chessboard placement—that passes the Validity Spec `R` for input `x`. Even when a problem only asks you to return `true` or a minimum number, a witness is an underlying real object whose existence justifies that answer.
* **Formal Definition:** Given input `x ∈ 𝒳` and Validity Spec `R ⊆ 𝒳 × 𝒲`, a **witness** (or *certificate*) for `x` is any single object `w ∈ 𝒲` such that `R(x, w)` holds. (Conversely, for universal claims like *"Is this tree a valid BST?"*, a single violating element serves as a **counter-witness** refuting the claim.)
* **Importance & Relevance:**
  * **Finding vs. Verifying:** Checking `R(x, w)` on a single witness `w` is typically fast (`O(N)` or polynomial time), even when finding `w` from scratch is hard (`NP` search). That asymmetry powers **Binary Search on Answer** and **Self-Reducibility** (Part 5).
  * **Clarifies What Must Be Returned vs. Compressed:** Only **Search** problems require returning a concrete witness `w` itself (`y = w`), forcing you to maintain backtracking state or parent pointers; most other problems summarize over witnesses without materializing `w`.

#### 5. Witness Set (`W(x)`)
* **Plain-Word Definition:** The **Witness Set** is the *entire collection of all valid witnesses* that pass the Validity Spec `R` for a given input `x`—whether that collection is empty (`0` solutions), contains one unique solution, or contains exponentially many solutions.
* **Formal Definition:** The set-valued **witness fiber** `W(x) = {w ∈ 𝒲 | R(x, w)} ⊆ 𝒲` induced by fixing input `x ∈ 𝒳` under Validity Spec `R`.
* **Importance & Relevance:**
  * **Separates One Solution (`w`) from the Whole Solution Space (`W(x)`):** **Decision** (`W(x) ≠ ∅`) and **Search** (`any w ∈ W(x)`) can stop on the very first element of `W(x)`, whereas **Optimization** (`opt_{w ∈ W(x)}`) and **Counting** (`|W(x)|`) depend on the *entire* set `W(x)` and cannot stop arbitrarily.
  * **Explains Why Brute Force Fails—and Why Compression Works:** Brute force enumerates every `w ∈ W(x)` explicitly. Algorithmic invariants either prune non-members of `W(x)` early, merge distinct prefix witnesses into shared DP states, or compute `|W(x)|` via disjoint partitioning without building the elements of `W(x)`.
  * **Exposes Impossibility Edge Cases:** `W(x) = ∅` (empty witness set) immediately dictates when an algorithm must emit a failure sentinel (`false`, `null`, `[]`, `0`, or `-1`).

#### 6. Query / Objective Spec (`Φ`, with optional Cost `c(x, w)`)
* **Plain-Word Definition:** The **Query / Objective Spec** is the *specific question being asked* about the Witness Set `W(x)`—for example: *"Does at least one witness exist?"*, *"Give me one witness"*, *"What is the best score among all witnesses?"*, *"How many witnesses are there?"*, or *"Compute a direct deterministic transform."*
* **Formal Definition:** An extraction/aggregation operator `Φ` (paired with an objective cost function `c: 𝒳 × 𝒲 → ℝ` for optimization) that maps `(x, W(x))` to the set of acceptable outputs `A(x) = Φ(x, W(x)) ⊆ 𝒴`:
  * **Decision (Existential `∃` vs. Universal `∀`):**
    * *Existential (`Φ_decide`, `NP`-style):* `Φ_decide(x, W(x)) = {true}` if `W(x) ≠ ∅`, else `{false}` (short-circuits `true` on the first witness).
    * *Universal / Co-Decision (`∀`, `co-NP`-style):* When a claim requires *every* component to satisfy rule `P`, define `W_counter(x)` as violating counter-witnesses; `Φ_co-decide(x, W_counter(x)) = {true}` if `W_counter(x) = ∅`, else `{false}` (short-circuits `false` on the first counter-witness).
  * **Search:** `Φ_search(x, W(x)) = W(x)` if `W(x) ≠ ∅`, else `{⊥}`
  * **Optimization:** `Φ_opt(x, W(x)) = {min_{w ∈ W(x)} c(x, w)}` (or `max`; `{⊥}` if `W(x) = ∅`)
  * **Counting:** `Φ_count(x, W(x)) = {|W(x)| mod p}`
  * **Function (`Φ_func` Transform vs. `Φ_enum` Enumeration):**
    * *Canonical Deterministic Transform:* `R(x, y) ⇔ (y = F(x))` so `W(x) = {F(x)}` is a singleton and `Φ_func(x, W(x)) = {F(x)}` (no candidate search needed).
    * *All-Witness Enumeration (`Φ_enum`):* `Φ_enum(x, W(x)) = {W(x)}` returns the entire Witness Set in canonical order.
* **Importance & Relevance:**
  * **Separates the Criterion (`Φ`) from the Evaluated Result (`A(x)`):** `Φ` is the *rule* (*"minimize total coin count"*), whereas `A(x)` is the *concrete ground-truth value* for a specific input (`{3}`).
  * **Controls Complexity on Identical `(𝒳, R)`:** Holding `x` and `R` completely fixed while changing only `Φ` can jump a problem from `O(V + E)` (Decision/Search for a simple path or topological order) to `#P`-complete (Counting all simple paths or topological orders).
  * **Defines Columns 1–5 of the 2D Matrix (Parts 3 & 4):** Columns 1–5 represent distinct `Φ` operators, while Column 6 (`Promise`) represents an orthogonal input precondition (`𝒳_promise ⊂ 𝒳`) that simplifies solving whichever `Φ` is requested.

#### 7. Answer (`A(x) ⊆ 𝒴`)
* **Plain-Word Definition:** The **answer** is what the problem specification defines as *correct* for a given input `x`—the ground-truth result produced by applying `Φ` to `W(x)`. Sometimes only one answer is valid (like minimum cost `3`), and sometimes multiple answers are equally valid (like *any* valid path in `W(x)`).
* **Formal Definition:** A problem-defined **answer set** `A(x) = Φ(x, W(x)) ⊆ 𝒴` containing every output considered correct for input `x`. An algorithm `𝒜` is **correct** if and only if `∀ x ∈ 𝒳, 𝒜(x) ∈ A(x)`.
  * For **Decision, Optimization, Counting, and Function** queries, `|A(x)| = 1` (a unique canonical answer).
  * For **Search** queries, `A(x) = W(x)` when `W(x) ≠ ∅`, so any witness in `W(x)` is a valid answer (`|A(x)| ≥ 1`), and `A(x) = {⊥}` when `W(x) = ∅`.
* **Importance & Relevance:**
  * **Defines Correctness & Tie-Breaking:** Knowing whether `|A(x)| = 1` or `|A(x)| > 1` tells you whether any feasible witness is acceptable or whether a canonical tie-breaker (such as *"lexicographically smallest"*) narrows `A(x)` to a single answer.
  * **Separates Specification from Implementation:** *Answer* (`A(x)`) is the specification's ground-truth target; *Output* (`𝒜(x)`) is what your code happens to return. Proofs and tests verify `𝒜(x) ∈ A(x)`.

#### 8. Output (`y ∈ 𝒴`)
* **Plain-Word Definition:** The **output** is the exact value your function builds and returns at the end of execution—whether that is `true`/`false`, an integer, an array, or `null`.
* **Formal Definition:** A value `y ∈ 𝒴` (or sentinel `⊥` such as `null`, `-1`, or `[]` indicating `W(x) = ∅`) produced by executing algorithm `𝒜` on input `x`, written `y = 𝒜(x)`, where `𝒜: 𝒳 → 𝒴`.
* **Importance & Relevance:**
  * **Controls Termination & Space:** The required output shape (Part 3) determines whether an algorithm can short-circuit early (Decision), must track parent pointers to construct an object (Search), or must visit every valid branch (Counting).
  * **Prevents Format & Sentinel Bugs:** Common bugs include returning a witness `w` when `Φ` only asked for a scalar summary, or forgetting to translate internal DP sentinel states (`Infinity`) into the problem's required sentinel output (`-1`).

#### Quick Comparison: Distinguishing All Eight Concepts (*Two Sum* Example)

| Concept | Core Question | Example in *Two Sum* (`nums, target`) | Common Pitfall if Confused |
| :--- | :--- | :--- | :--- |
| **1. Problem (`Π`)** | What is the general task across all inputs? | `Π = (𝒳, 𝒴, R, Φ)` for any valid integer array `nums` and integer `target`. | Hardcoding logic for one sample case; ignoring duplicates or negative numbers. |
| **2. Input (`x ∈ 𝒳`)** | What specific instance is given right now? | `nums = [2, 7, 11, 15], target = 9` | Ignoring input topology or constraints (e.g., sorted vs. unsorted array). |
| **3. Validity Spec (`R`)** | What rules must a candidate satisfy? | Index pair `(i, j)` satisfies `0 ≤ i, j < n`, `i ≠ j`, and `nums[i] + nums[j] === target`. | Confusing value equality with distinct indices (`i ≠ j`), or returning values instead of indices. |
| **4. Witness (`w ∈ 𝒲`)** | What single object satisfies `R(x, w)`? | The specific index pair `(0, 1)` (since `0 ≠ 1` and `2 + 7 === 9`). | Assuming a witness must always be returned even in Decision/Counting variants. |
| **5. Witness Set (`W(x)`)** | What is the set of *all* valid witnesses? | `{(0, 1), (1, 0)}` (or `∅` if no pair sums to `target`). | Failing to handle `W(x) = ∅` or double-counting symmetric pairs `(i, j)` and `(j, i)`. |
| **6. Query / Objective (`Φ`)** | What question is asked over `W(x)`? | **Search:** *"Return any single witness `w ∈ W(x)`"* (vs. `W(x) ≠ ∅?` or <code>&#124;W(x)&#124;</code>). | Solving Counting/Optimization when only Decision/Search is asked, wasting time/space. |
| **7. Answer (`A(x)`)** | What outputs are specified as correct? | `{[0, 1], [1, 0]}` (either valid order is accepted when a pair exists). | Assuming <code>&#124;A(x)&#124; = 1</code> when any valid witness is accepted, or vice versa. |
| **8. Output (`y = 𝒜(x)`)** | What value does your function return? | `[0, 1]` | Returning the wrong type/sentinel or mutating internal state before returning. |

---

### 1.2 Algorithmic Invariants: Bridging `(x, R)` to `Φ(x, W(x))`

* **Plain-Word Definition:** An invariant is a rule, boundary, or summary that **stays true after every single step** of your algorithm. Think of it as a guardrail: as long as your code keeps the rule true on every iteration on input `x`, you are guaranteed to arrive at a valid output `y ∈ A(x)` without enumerating every candidate in `W(x)`.
* **Formal Definition:** A formal logical predicate `I(s)` over algorithm state `s` (for input `x ∈ 𝒳` under Validity Spec `R` and Query Spec `Φ`) that holds across three proof stages:
  * **Initialization:** `I(s₀)` is true before the first iteration or recursive call begins.
  * **Maintenance:** If `I(sₖ)` is true before step `k`, the transition preserves `I(sₖ₊₁)` after step `k`.
  * **Termination:** When the stopping condition triggers at step `n`, `I(sₙ)` directly implies `y ∈ A(x) = Φ(x, W(x))`—either by constructing a valid witness `w ∈ W(x)`, proving `W(x) = ∅`, or computing the exact summary of `W(x)`.

#### Why Invariants Matter in Problem Solving
* **Eliminates Brute-Force Enumeration of `W(x)`:** By proving that discarded candidates cannot satisfy `R(x, w)` or improve upon `Φ`, you safely prune exponential or quadratic witness sets down to linear or logarithmic passes.
* **Prevents Off-by-One & Boundary Bugs:** Explicitly stating what is inside vs. outside your active boundary (e.g., whether `[left..right]` is inclusive or exclusive) removes guesswork when updating pointers.
* **Anchors Communication:** Naming the exact state property you are preserving turns an ad-hoc code walkthrough into a clear, verifiable proof connecting `(x, R, Φ)` to `A(x)`.

---

## Part 2: Input Structural Topologies

**Input Structural Topologies** classify problems by the **shape, ordering, and dependency rules formed when Input `x ∈ 𝒳` is paired with Validity Spec `R`**. Notice why raw data types alone are not enough: the exact same 1D array `nums` can belong to *Linear* (when `R` constrains contiguous subarrays), *Multi-Stage DP* (when `R` constrains additive subset sums with overlapping budgets), or *Combinatorial* (when `R` constrains global duplicate-sensitive combinations). Together, `(𝒳, R)` shapes the **Witness Set `W(x)`** and reveals which invariants prune `W(x)` without brute-force search.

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
        T1_S["<b>Structures</b><br/>Arrays, Strings,<br/>Linked Lists, Sorted Intervals"]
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
        T4_S["<b>Structures</b><br/>Sequences, Grids,<br/>Interval DP, Knapsacks"]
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

* **Structures (Data Representation):** The concrete data types or problem inputs you are handed (e.g., an array, a tree node pointer, an adjacency list, or a set of choices).
* **Order (Structural Constraint & Traversal Rules):** How elements relate to one another and what paths exist between them. **Order** dictates whether elements follow a fixed line, a branching hierarchy, or an arbitrary web of connections—determining how you are allowed to move from one element to the next.
* **Core Lever (Why Brute Force Isn't Needed):** The specific mathematical or structural property of that topology that allows you to compress history, isolate subproblems, or discard invalid candidates without checking every combination.

---

### Individual Breakdown of Order & Core Lever by Topology

#### 1. Linear & Sequential
* **Problem-Statement Identification Signals:** Look for a single 1D sequence (array, string, linked list, stream) with phrases like *"contiguous subarray"*, *"substring"*, *"sorted"*, *"stream"*, or *"k consecutive"*; shuffling the input either breaks the problem's contiguity requirement or sorting it immediately exposes monotonic boundary inequalities.
* **Order — Strict 1D Index (`0 .. N-1`):** Every element has at most one immediate predecessor (`i - 1`) and one immediate successor (`i + 1`). You cannot branch into multiple paths; movement is restricted to advancing pointers forward or inward from the ends.
* **Core Lever — Monotonicity & Prefix Compression:** Because indices advance in one direction, either (a) adding/removing elements shifts a constraint monotonically so pointers never need to move backward, or (b) everything seen in prefix `0 .. i-1` can be compressed into a few scalar variables or a hash map.

#### 2. Hierarchical & Tree
* **Problem-Statement Identification Signals:** Look for single-parent ownership, nested structures (*"root"*, *"leaf"*, *"ancestor/descendant"*, *"folder/org hierarchy"*, *"nested expression/JSON"*), or *"connected acyclic network with N nodes and N - 1 edges"*; there is always a unique simple path between any two items and separate branches never merge back together.
* **Order — Acyclic Parent-Child Hierarchy:** There is a single designated root and a unique simple path between any two nodes. Because there are no cycles and no cross-edges between sibling branches, child subtrees never share nodes.
* **Core Lever — Subtree Independence:** A parent node's answer depends strictly on the summarized return values of its disjoint child subtrees. Once a subtree finishes computing its summary, you never need to re-inspect its internal nodes.

#### 3. Relational & Graph
* **Problem-Statement Identification Signals:** Look for arbitrary pairwise links (*"prerequisites/dependencies"*, *"routes/flights/roads"*, *"friends/connections"*, *"2D grid/maze/islands"*, *"word ladder/state transitions"*, *"deadlock/cycle"*); items can have multiple predecessors, multiple paths to the same node, or cycles that loop back on themselves.
* **Order — Arbitrary Many-to-Many with Cycles:** Any vertex can connect to zero, one, or many neighbors, forming loops, disconnected components, and multiple competing paths between the same pair of vertices.
* **Core Lever — Visited State & Frontier Expansion:** Recording visited vertices (or best-known distances) collapses infinite cyclic walks into finite vertex/edge traversals, while expanding outward in layers (BFS) or priority order (Dijkstra) guarantees shortest-path optimality.

#### 4. Multi-Stage & DP
* **Problem-Statement Identification Signals:** Look for *"minimum/maximum cost/score"*, *"number of distinct ways"*, *"longest/shortest subsequence"*, or *"at each step choose A or B"* with moderate constraints (`N ≤ 1000`, capacity `W ≤ 10⁴`); different early decision paths land in the exact same residual state (same index and remaining budget), so future optimal choices depend only on compact summary variables rather than full history.
* **Order — Directed State Transition DAG:** Even when the raw input looks like an array or string, the *decision process* unfolds in sequential stages where earlier choices restrict later valid states, forming an implicit Directed Acyclic Graph (DAG) of subproblems.
* **Core Lever — Overlapping Subproblems & Optimal Substructure:** Distinct sequences of early decisions frequently land on the exact same residual subproblem state. Caching that state's optimal result once eliminates exponential re-computation across all branches that reach it.

#### 5. Combinatorial & Constraint
* **Problem-Statement Identification Signals:** Look for *"generate all valid..."*, *"find any valid assignment/configuration"*, *"place N items such that no two..."*, or *"sudoku/schedule with rules"* paired with tiny bounds (`N ≤ 20`); validity depends on global cross-element rules where you must remember exact earlier placements rather than merging states into summary counters.
* **Order — Implicit Decision Search Tree:** No explicit graph or sequence is given in memory; instead, you construct a solution step-by-step by making sequential assignments (`include/exclude`, `place at row r`), forming an implicit tree of partial configurations.
* **Core Lever — Feasibility Pruning & Symmetry Breaking:** Testing constraints *eagerly* on partial assignments lets you abandon entire subtrees the instant a rule is violated, while canonical ordering skips duplicate permutations of identical states.

---

### Deep Dive: The 5 Input Topologies

#### Topology 1: Linear & Sequential Inputs
* **Plain-Word Definition:** Data sits in a straight line from left to right. You process items in order using pointers, sliding windows, or running totals without jumping randomly.
* **Formal Definition:** A totally ordered collection `A = [a₀, a₁, ..., aₙ₋₁]` indexed over a discrete contiguous domain `[0, n-1]` where adjacency is defined strictly by `i ± 1`.
* **The 3 Core Linear Invariants:**
  * **1. Sliding Window Invariant (`[left..right]`):**
    * *Plain Language:* Your active window `[left..right]` is always kept valid before recording an answer. When adding `A[right]` breaks the constraint, advance `left` until the constraint holds again.
    * *Technical Rule:* At the end of outer step `right`, subarray `A[left..right]` satisfies predicate `P`, and `left` is minimal. Because neither pointer moves backward, total work is `O(N)`.
  * **2. Prefix Summary Invariant (`[0..i]`):**
    * *Plain Language:* Everything to the left of index `i` is compressed into a small set of variables (`minSoFar`, `runningSum`, or a frequency map) so you never scan backward.
    * *Technical Rule:* Prior to evaluating `A[i]`, state `S` accurately aggregates `A[0..i-1]`, enabling `O(1)` transition per element.
  * **3. Partition / Two-Pointer Invariant (`[0..slow]` vs. `[fast..N-1]`):**
    * *Plain Language:* Two pointers split the array into **confirmed valid** (`0..slow-1`), **processed/skipped** (`slow..fast-1`), and **unexplored** (`fast..N-1`).
    * *Technical Rule:* Every element in `A[0..slow-1]` satisfies the target output invariant in-place, yielding `O(N)` time and `O(1)` auxiliary space.
* **Primary Algorithms & Data Structures:** Two pointers, sliding window, prefix sums, monotonic stack/deque, hash maps.
* **Specs (`R`, `Φ`) & Witness Set (`W(x)`) Relevance:** Under linear **Validity Specs `R`**, witnesses are contiguous subarrays `A[left..right]` or index pairs `(i, j)`. Although `W(x)` can hold up to `O(N²)` candidate pairs/windows, linear invariants compress prefix or window summaries into `O(1)`/`O(N)` state so **Query Spec `Φ`** (`∃`, `opt`, or `|W(x)|`) is answered in `O(N)` without scanning every witness.
* **Key Pitfalls:** Failing to shrink the left pointer inside a `while` loop (using `if` instead), or forgetting to initialize prefix base cases (`prefix[0] = 0`).
* **Example Problems:**
  * *Longest Substring Without Repeating Characters* (Sliding Window + Hash Set)
  * *Subarray Sum Equals K* (Prefix Sum + Frequency Map)
  * *Trapping Rain Water* (Converging Two Pointers / Prefix Max)
  * *Daily Temperatures* (Monotonic Decreasing Stack)
  * *Move Zeroes* (In-Place Partition Pointers)

#### Topology 2: Hierarchical & Tree Inputs
* **Plain-Word Definition:** Data branches downward from a single root into independent child subtrees with no loops. Every child reports a summary up to its parent.
* **Formal Definition:** A connected, acyclic undirected graph `T = (V, E)` with `|E| = |V| - 1`, rooted at `r ∈ V`, inducing a strict partial order of ancestors and descendants with disjoint subtrees `Tᵥ`.
* **Core Invariant (Subtree Post-Order Invariant):** When recursion returns from child `c` to parent `p`, the return value completely summarizes all required properties of subtree `T꜀` without needing to re-visit `T꜀`.
* **Primary Algorithms & Data Structures:** Recursive DFS (pre-order, in-order, post-order), BFS level-order queue, Lowest Common Ancestor (binary lifting), Trie prefix traversal.
* **Specs (`R`, `Φ`) & Witness Set (`W(x)`) Relevance:** Under hierarchical **Validity Specs `R`**, witnesses are subtrees, root-to-node paths, or violating counter-witness nodes (e.g., a BST key out of range). Subtree independence ensures each child subtree passes up only the compact summary needed by **Query Spec `Φ`** rather than passing entire subtree witnesses upward.
* **Key Pitfalls:** Confusing global path answers (which can pass *through* a node using both left and right children) with single-branch return values passed *up* to a parent.
* **Example Problems:**
  * *Binary Tree Maximum Path Sum* (Post-Order Subtree Summary vs. Global Max)
  * *Lowest Common Ancestor of a Binary Tree* (Bottom-Up Existence Propagation)
  * *Validate Binary Search Tree* (Top-Down `(min, max)` Range Invariant)
  * *Serialize and Deserialize Binary Tree* (Pre-Order / BFS Structural Encoding)
  * *Implement Trie (Prefix Tree)* (Character-Indexed N-ary Tree)

#### Topology 3: Relational & Graph Inputs
* **Plain-Word Definition:** Items connect in arbitrary networks that may contain cycles, dead ends, or disconnected islands. You track visited nodes so you never loop forever.
* **Formal Definition:** A tuple `G = (V, E, w)` of vertices `V`, directed or undirected edges `E ⊆ V × V`, and optional edge weights `w: E → ℝ`, potentially containing cycles and multiple connected components.
* **Core Invariant (Visited & Frontier Relaxation Invariant):** Every vertex in the `visited` set has been fully explored (or has its final shortest distance locked in), and the active frontier contains all boundary vertices reachable in one step from `visited`.
* **Primary Algorithms & Data Structures:** BFS (unweighted shortest path), DFS (cycle detection, Tarjan's SCC), Dijkstra's algorithm (min-heap), Topological Sort (Kahn's in-degree queue), Union-Find (DSU).
* **Specs (`R`, `Φ`) & Witness Set (`W(x)`) Relevance:** Under graph **Validity Specs `R`**, witnesses in `W(x)` are walks, simple paths, topological orderings, or cycle witnesses. Tracking `visited` prevents infinite looping on cyclic walks, while storing `parent` pointers lets you reconstruct a witness when **`Φ` is Search** (`y = w ∈ W(x)`) or omit them when **`Φ` is Decision/Optimization**.
* **Key Pitfalls:** Marking nodes visited when *popping* from a BFS queue instead of when *pushing* (causing duplicate queue entries and TLE), or applying Dijkstra to graphs with negative edge weights.
* **Example Problems:**
  * *Course Schedule II* (Kahn's Algorithm / Topological Sort on DAG)
  * *Network Delay Time* (Dijkstra's Single-Source Shortest Path)
  * *Number of Islands* (Grid Connected Components via DFS/BFS)
  * *Redundant Connection* (Cycle Detection via Disjoint Set Union)
  * *Word Ladder* (Implicit Graph Unweighted BFS)

#### Topology 4: Multi-Stage & Dynamic Programming Inputs
* **Plain-Word Definition:** You make a sequence of choices where each decision changes the state for future steps, and different choice paths often land on the exact same subproblem.
* **Formal Definition:** A sequential decision process defined over a state space `𝒮` forming a Directed Acyclic Graph (DAG) of subproblems, exhibiting both **optimal substructure** and **overlapping subproblems**.
* **Core Invariant (Bellman Optimality / Memoization Invariant):** Once state `dp[s]` is computed, it stores the exact optimal value (or count) for subproblem `s`, independent of the path taken to reach `s`.
* **Primary Algorithms & Data Structures:** Top-down memoization, bottom-up tabulation, 1D/2D space-compressed rolling arrays, bitmask DP, interval DP.
* **Specs (`R`, `Φ`) & Witness Set (`W(x)`) Relevance:** **Validity Spec `R`** defines valid multi-step decision sequences forming an exponential **Witness Set `W(x)`**, yet distinct prefix witnesses collapse onto identical residual states. When **`Φ` is Optimization or Counting**, `dp[s]` discards the prefix witnesses and stores only the best score or witness count; when **`Φ` is Search**, you keep the table and reconstruct a witness `w ∈ W(x)` afterward.
* **Key Pitfalls:** Choosing a state representation that omits a constraint needed for future transitions (violating the Markov property), or iterating over loops in an order where dependencies are not yet computed.
* **Example Problems:**
  * *Coin Change* (Unbounded Knapsack 1D Tabulation)
  * *Edit Distance* (2D String Prefix Alignment DP)
  * *Longest Increasing Subsequence* (Patience Sorting / DP)
  * *House Robber* (Linear State-Machine DP)
  * *Burst Balloons* (Interval DP Split-Point Tabulation)

#### Topology 5: Combinatorial & Constraint Inputs
* **Plain-Word Definition:** You build valid combinations, permutations, or placements step-by-step and immediately abandon any branch the moment it breaks a rule.
* **Formal Definition:** Search over a discrete combinatorial space `Ω` (subsets `2ᴺ`, permutations `N!`, or constraint satisfaction assignments) structured as an implicit search tree pruned by feasibility predicates.
* **Core Invariant (Partial Feasibility Invariant):** At recursion depth `d`, the current partial assignment `x₁, ..., x_d` satisfies all local and global constraints checked so far; any violation triggers immediate backtracking.
* **Primary Algorithms & Data Structures:** Recursive backtracking with state undo, constraint propagation (bitmasks for rows/diagonals), sorting + duplicate skipping (`i > start && nums[i] === nums[i-1]`), Meet-in-the-Middle.
* **Specs (`R`, `Φ`) & Witness Set (`W(x)`) Relevance:** Here **Validity Spec `R`** enforces exact cross-element rules that cannot be collapsed into scalar DP summaries, so you build a partial candidate witness on the recursion stack and prune any prefix that can never extend into `W(x)`—stopping at the first leaf if **`Φ` is Decision/Search**, or visiting all valid leaves if **`Φ` is Counting or Full Enumeration**.
* **Key Pitfalls:** Mutating shared state (arrays or sets) without undoing the change upon returning from recursion, or failing to sort inputs before applying duplicate-skipping rules.
* **Example Problems:**
  * *N-Queens* (Backtracking with Column & Diagonal Bitmasks)
  * *Combination Sum II* (Sorted Backtracking with Duplicate Pruning)
  * *Sudoku Solver* (Constraint Satisfaction Search)
  * *Permutations* (Swap / Used-Mask Backtracking)
  * *Partition to K Equal Sum Subsets* (Symmetry-Broken Bucket Backtracking)

### Scope Boundaries & Cross-Topology Bridges

* **The DP ↔ Combinatorial Bridge (`Bitmask DP` & `Meet-in-the-Middle`):** Problems like *Traveling Salesperson (TSP)* and *Partition to K Equal Sum Subsets* exhibit overlapping subproblems (Topology 4), yet the state key still requires remembering an entire visited subset (`2ᴺ` states) rather than a polynomial scalar. Because `N ≤ 20`, they sit on the boundary between **Topology 4 (DP)** and **Topology 5 (Combinatorial)**.
* **Sweep-Line / Overlapping Intervals:** Simple interval merging or scheduling (*Merge Intervals*, *Meeting Rooms*) relies on sorting endpoints and scanning left-to-right (**Topology 1: Linear & Sequential**). Only *Interval DP* (*Burst Balloons*, matrix chain multiplication)—where sub-intervals `[l..r]` split at `k`—belongs in **Topology 4**.
* **What Sits Outside These 5 Static Topologies:** Stateful **Online Data-Structure Design** (*LRU Cache*, *Median from Data Stream*, *LFU Cache*)—where the input is an interactive stream of mutating API operations rather than a static structure—and **Pure Number Theory / Bitwise Algebra** operate primarily on representation invariants rather than traversal topologies.

---

## Part 3: Output Requirement Patterns & TypeScript Skeletons

### Why Identifying the Query/Objective Spec (`Φ`) & Output Structure Is Essential
Identifying `(𝒳, R)` (Part 2) tells you *what the Witness Set `W(x)` looks like and how to traverse it*, while identifying the **Query / Objective Spec (`Φ`)** (and any input promise `𝒳_promise`) tells you *how `W(x)` must be reduced to the Answer `A(x)` and returned as Output `y ∈ 𝒴`*:

* **Separates Output `y` from Witness Set `W(x)` (Controls Space):** Only **Search** (`Φ_search`) requires returning a concrete witness (`y = w ∈ W(x)`), forcing you to retain parent pointers, path arrays, or full DP tables (`O(N · W)` space). **Decision** (`W(x) ≠ ∅`) and **Optimization** (`opt_{w ∈ W(x)} c(x, w)`) collapse `W(x)` into booleans or scalar scores (`O(1)` or `O(W)` space) and discard `w`.
* **Controls Termination & Pruning:** A **Decision** query (`Φ_decide`) short-circuits on the very first witness `w ∈ W(x)` found (`O(1)` best-case), whereas a **Counting** query (`Φ_count = |W(x)|`) cannot exit early and must establish a clean 1-to-1 bijection with every witness in `W(x)`.
* **Prevents Complexity Escalation Mistakes:** Changing *only* `Φ` on the exact same input `x` and Validity Spec `R` can jump tractability dramatically—for instance, finding *one* witness (`Φ_search`) for topological ordering or bipartite matching takes polynomial time, while *counting* all witnesses (`Φ_count = |W(x)|`) is `#P`-complete.
* **Clarifies Canonical Answers vs. Arbitrary Witnesses:** Under **Function**, **Decision**, **Optimization**, and **Counting** specs, `|A(x)| = 1`—only one output is valid. Under **Search**, `A(x) = W(x)` means any witness in `W(x)` is acceptable unless a tie-breaker narrows `A(x)`.
* **Unlocks Input Guarantees (`𝒳_promise`):** Recognizing a **Promise** pattern narrows the input domain from `𝒳` to `𝒳_promise ⊂ 𝒳`, strengthening what `R` guarantees about `W(x)` (such as non-emptiness or uniqueness) so you can replace `O(N)` hash maps with `O(1)`-space invariants.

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

### 1. Decision Pattern (`boolean` — `Φ_decide`)
* **Plain-Word Definition:** Answer a strict **Yes or No** question: either *does at least one valid witness exist?* (Existential `∃`), or *does every component satisfy the rule with zero counter-witnesses?* (Universal `∀`). You never need to return the witness itself.
* **Formal Definition:** Under Validity Spec `R` inducing `W(x) = {w ∈ 𝒲 | R(x, w)}`:
  * **Existential (`∃`):** Compute `W(x) ≠ ∅` (`{true}` if a witness exists, else `{false}`).
  * **Universal / Co-Decision (`∀`):** Compute `W_counter(x) = ∅` (`{true}` if no counter-witness violates the property, else `{false}`).
* **Specs (`R`, `Φ`) & Witness Set (`W(x)`) Relevance:** Because `Φ_decide` only tests emptiness, you never store or return `w`—short-circuiting to `true` on the *first* valid witness (Existential) or to `false` on the *first* counter-witness (Universal) settles `A(x)` immediately.
* **Execution Strategy:** Mark states visited *when pushing* (not popping) to prevent duplicate work, and short-circuit immediately on the first witness (or counter-witness).
* **Example Problem Statement:**
  * *Jump Game:* Given an integer array `nums` where `nums[i]` represents your maximum jump length from index `i`, return `true` if you can reach the last index starting from index `0`, or `false` otherwise. (You do not need to return the jump path or the minimum number of jumps—only whether reachability is possible.)

```typescript
function solveDecision<State>(
  initialState: State,
  getKey: (s: State) => string,
  isGoal: (s: State) => boolean,
  getNextStates: (s: State) => State[]
): boolean {
  const visited = new Set<string>([getKey(initialState)]);
  const stack: State[] = [initialState];

  while (stack.length > 0) {
    const curr = stack.pop()!;
    if (isGoal(curr)) return true; // Short-circuit on first valid witness

    for (const next of getNextStates(curr)) {
      const key = getKey(next);
      if (!visited.has(key)) {
        visited.add(key); // Mark visited on push to prevent duplicate entries
        stack.push(next);
      }
    }
  }
  return false;
}
```

---

### 2. Search Pattern (`Witness | null` — `Φ_search`)
* **Plain-Word Definition:** Find and return **one concrete witness `w ∈ W(x)`** (such as a path, index pair, or board configuration) that passes Validity Spec `R`, or `null` if `W(x)` is empty. Here, the output *is* a witness.
* **Formal Definition:** Given input `x ∈ 𝒳` and Validity Spec `R(x, w)` inducing `W(x) = {w ∈ 𝒲 | R(x, w)}`, evaluate **Query Spec `Φ_search`**: return any `y = w ∈ W(x)` if `W(x) ≠ ∅`, otherwise sentinel `⊥` (`null`). Thus `A(x) = W(x)` when `W(x) ≠ ∅`, and `A(x) = {⊥}` when `W(x) = ∅`.
* **Specs (`R`, `Φ`) & Witness Set (`W(x)`) Relevance:** Because `Φ_search` demands an actual member `w ∈ W(x)` in the output, you cannot compress away the path or assignment—you must maintain backtracking state or parent pointers—yet `A(x) = W(x)` allows stopping on the first valid witness found.
* **Execution Strategy:** Maintain a mutable candidate path or parent-pointer map; freeze and return the witness upon reaching a valid terminal state.
* **Example Problem Statement:**
  * *Find Eventual Safe / Valid Path in Maze:* Given a 2D grid of open cells (`0`) and walls (`1`), a start coordinate `src`, and a destination coordinate `dst`, return **any valid sequence of coordinates** `[[r₀, c₀], ..., [rₖ, cₖ]]` connecting `src` to `dst`, or `null` if no path exists.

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

### 3. Optimization Pattern (`number` — Min / Max — `Φ_opt`)
* **Plain-Word Definition:** Among all witnesses in `W(x)`, find the **best possible score** (lowest cost, shortest distance, or highest profit). You cannot stop at the first witness in `W(x)` unless greedy ordering guarantees optimality.
* **Formal Definition:** Given `W(x) = {w ∈ 𝒲 | R(x, w)}` and objective cost function `c: 𝒳 × 𝒲 → ℝ`, evaluate **Objective Spec `Φ_opt`**: compute `y = min_{w ∈ W(x)} c(x, w)` or `max_{w ∈ W(x)} c(x, w)` (returning a sentinel if `W(x) = ∅`). Here `A(x)` is a singleton score `{opt}`, even when many distinct witnesses in `W(x)` tie for that score.
* **Specs (`R`, `Φ`) & Witness Set (`W(x)`) Relevance:** Unless `Φ` *also* asks for an achieving witness, you discard the witness structures in `W(x)` and store only optimal scalar values in DP states or running variables (`O(1)` or `O(W)` space instead of `O(N · W)`).
* **Execution Strategy:** Memoize or tabulate subproblem optima (or prune branch-and-bound candidates using optimistic bounds) so overlapping witnesses collapse to one scalar state per subproblem, returning `null` if `W(x) = ∅`.
* **Example Problem Statement:**
  * *Minimum Path Sum:* Given an `m × n` grid filled with non-negative numbers, find a path from top-left `(0, 0)` to bottom-right `(m - 1, n - 1)` moving only down or right that **minimizes the sum** of all numbers along its path, and return that minimum sum.

```typescript
function solveOptimization<State>(
  target: State,
  getKey: (s: State) => string,
  baseCases: Map<string, number>,
  getTransitions: (s: State) => Array<{ prev: State; stepCost: number }>,
  minimize = true
): number | null {
  const memo = new Map<string, number>(baseCases);
  const sentinel = minimize ? Infinity : -Infinity;

  function opt(s: State): number {
    const key = getKey(s);
    if (memo.has(key)) return memo.get(key)!;

    let best = sentinel;
    for (const { prev, stepCost } of getTransitions(s)) {
      const prevBest = opt(prev);
      if (prevBest === sentinel) continue;
      const candidate = prevBest + stepCost;
      best = minimize ? Math.min(best, candidate) : Math.max(best, candidate);
    }
    memo.set(key, best);
    return best;
  }

  const ans = opt(target);
  return ans === sentinel ? null : ans;
}
```

---

### 4. Counting Pattern (`number` — Combinatorial Sum — `Φ_count`)
* **Plain-Word Definition:** Count **the size of the Witness Set `|W(x)|`**—how many distinct witnesses pass Validity Spec `R`, often modulo `10⁹ + 7`. Every valid witness must be counted once without double-counting.
* **Formal Definition:** Given `W(x) = {w ∈ 𝒲 | R(x, w)}`, evaluate **Query Spec `Φ_count`**: compute cardinality `y = |W(x)|`, typically over finite field `ℤₚ` (`p = 10⁹ + 7`), yielding the unique answer `A(x) = {|W(x)| mod p}`.
* **Specs (`R`, `Φ`) & Witness Set (`W(x)`) Relevance:** Even though `Φ_count` never outputs any witness `w`, your DP or prefix-sum transitions must partition `W(x)` into *disjoint* subsets so every witness `w ∈ W(x)` contributes exactly `1` to the sum and no partial structure outside `R` leaks in.
* **Execution Strategy:** Partition the solution space into mutually exclusive subproblems and sum their counts using DP or prefix subtraction.
* **Example Problem Statement:**
  * *Unique Paths:* A robot starts at the top-left corner `(0, 0)` of an `m × n` grid and can only move either down or right at any point in time. Return **the total number of possible unique paths** the robot can take to reach the bottom-right corner `(m - 1, n - 1)`.

```typescript
function solveCounting<State>(
  target: State,
  getKey: (s: State) => string,
  baseCases: Map<string, number>,
  getDependencies: (s: State) => State[],
  MOD = 1_000_000_007
): number {
  const memo = new Map<string, number>(baseCases);

  function countWays(s: State): number {
    const key = getKey(s);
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

### 5. Function Pattern (`Output` — Canonical Transform `Φ_func` vs. Full Enumeration `Φ_enum`)
* **Plain-Word Definition:** Either (a) deterministically transform the input into a **single uniquely defined output structure** (like merged intervals, an inverted tree, or a cloned graph), or (b) canonically return **all witnesses `W(x)`** (like all N-Queens solutions).
* **Formal Definition:** Two distinct canonical sub-modes sharing `|A(x)| = 1`:
  * **Canonical Transform (`Φ_func`):** `R(x, y) ⇔ (y = F(x))`, so `W(x) = {F(x)}` is a singleton and `A(x) = {F(x)}` for deterministic mapping `F: 𝒳 → 𝒴`.
  * **All-Witness Enumeration (`Φ_enum`):** `W(x)` has multiple valid witnesses and `A(x) = {W(x)}` requires returning the entire set in canonical form.
* **Specs (`R`, `Φ`) & Witness Set (`W(x)`) Relevance:** Unlike Search (`|A(x)| ≥ 1`), both modes require a **unique** answer (`|A(x)| = 1`), but their complexities differ sharply: `Φ_func` builds `F(x)` directly from structural invariants (usually polynomial, without candidate search), whereas `Φ_enum` must visit and materialize every witness in `W(x)` (often exponential).
* **Execution Strategy:** For `Φ_func`, apply a deterministic sort-and-sweep, codec, or pointer-remap pipeline; for `Φ_enum`, exhaustively backtrack without early exit and copy each complete leaf.
* **Example Problem Statement:**
  * *Merge Intervals:* Given an array of `intervals` where `intervals[i] = [startᵢ, endᵢ]`, merge all overlapping intervals and return **an array of the non-overlapping intervals** that cover all the intervals in the input.

```typescript
// Canonical sort-and-sweep pipeline (e.g., Merge Intervals)
function solveFunction<Item, Acc>(
  items: Item[],
  compare: (a: Item, b: Item) => number,
  initialAcc: () => Acc,
  mergeStep: (acc: Acc, item: Item) => Acc
): Acc {
  const sorted = [...items].sort(compare);
  let acc = initialAcc();
  for (const item of sorted) {
    acc = mergeStep(acc, item);
  }
  return acc;
}
```

---

### 6. Promise Pattern (Orthogonal Input Precondition `𝒳_promise` + `Φ`)
* **Plain-Word Definition:** The problem **promises** a special property about the input (e.g., *"the array is already sorted"* or *"a majority element is guaranteed to exist"*). You exploit that guarantee on `𝒳` to skip validation and achieve faster complexity.
* **Formal Definition:** Evaluate a standard query `Φ(x, W(x))` (`Search`, `Optimization`, or `Function`) on inputs restricted to a promised subdomain `𝒳_promise ⊂ 𝒳`; behavior on inputs `x ∉ 𝒳_promise` is unconstrained.
* **Specs (`R`, `Φ`) & Witness Set (`W(x)`) Relevance:** Note that `Promise` is **orthogonal** to `Φ`: it modifies the *input domain* `𝒳_promise` rather than being a separate output operator. Narrowing `𝒳` strengthens what `R` guarantees about `W(x)`—such as `W(x) ≠ ∅`, uniqueness `|W(x)| = 1`, or existence of a cycle witness—eliminating defensive scans and enabling `O(1)`-space invariants.
* **Execution Strategy:** Replace general-purpose hash maps or full scans with `O(1)`-space invariants (like Boyer-Moore voting or binary search) that rely directly on the promise.
* **Example Problem Statement:**
  * *Majority Element:* Given an array `nums` of size `n`, return the majority element—the element that appears more than `⌊n / 2⌋` times. **You may assume that the majority element always exists in the array.**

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

## Part 4: The 2D Synthesis Matrix (30 Problem Archetypes)

### How to Use the Matrix (Coordinate Lookup)

Every problem `Π = (𝒳, 𝒴, R, Φ)` sits at the intersection of **how `Input (𝒳)` + `Validity Spec (R)` shape the Witness Set `W(x)`** (Row) and **how `Query / Objective Spec (Φ)` (or `𝒳_promise`) extracts the Answer `A(x)` from `W(x)`** (Column). Step 2—the intersection—is where those specifications jointly lock in your algorithm's memory model, stopping condition, state key, and complexity bound.

```mermaid
%%{init: {'flowchart': {'nodeSpacing': 40, 'rankSpacing': 50}, 'themeVariables': {'fontSize': '15px'}}}%%
flowchart LR
    Step1["<b>STEP 1: PICK INPUT ROW</b><br/>Input Domain (𝒳) + Validity Spec (R)<br/>Shapes Witness Set W(x) &amp; Traversal"]
    Step2["<b>STEP 2: INTERSECT AT CELL</b><br/>Synthesize (𝒳, R) × Φ<br/>Resolve Materialization, Stopping, Key &amp; Bound"]
    Step3["<b>STEP 3: PICK OUTPUT COLUMN</b><br/>Query / Objective Spec (Φ) or 𝒳_promise<br/>Defines How W(x) Maps to Answer A(x)"]

    Step1 --> Step2
    Step3 --> Step2
    Step2 --> Result["<b>RESULTING ARCHETYPE</b><br/>Governing Invariant + Algorithm + Time/Space Bound"]
```

---

### Deep Dive: How the Specs Group, Separate, and Synthesize Problems

Instead of memorizing 30 isolated recipes, use the formal specs—`𝒳`, `R`, `W(x)`, and `Φ`—to see **why** problems cluster into rows, split across columns, and behave the way they do at Step 2's intersection.

#### 1. Step 1 (Rows): How `Input (𝒳)` + `Validity Spec (R)` Group & Separate Problems
Raw data types do **not** determine a problem's row on their own—**`R` does**. Keeping the raw input type `𝒳` fixed as a 1D integer array `nums` produces four completely different rows depending on what **Validity Spec `R`** demands of a witness `w ∈ W(x)`:

| Problem (All Take `nums: number[]` as `𝒳`) | How Validity Spec `R(x, w)` Restricts Witnesses `W(x)` | Resulting Row (Topology) | Why `R` Forces That Algorithm |
| :--- | :--- | :--- | :--- |
| **Max Subarray Sum** | `w` must be a **contiguous slice** `nums[l..r]` | **1. Linear & Sequential** | `O(N²)` contiguous slices share prefix structure; Kadane's prefix invariant collapses `W(x)` in `O(N)` time, `O(1)` space. |
| **Find Duplicate Number** | `𝒳_promise` guarantees `n+1` values in `1..n`; `R` views `i → nums[i]` as a **functional graph cycle** | **3. Relational & Graph** | Index pointers form a cyclic graph rather than a 1D slice; Floyd's fast/slow pointers locate the cycle witness in `O(1)` space. |
| **Partition Equal Subset Sum** | `w` is any **non-contiguous subset** summing to `total / 2`; future choices depend only on residual sum `s` | **4. Multi-Stage & DP** | Distinct subset prefixes hitting the same remaining sum merge into one DAG state `dp[s]`, collapsing `2ᴺ` witnesses to `O(N · W)`. |
| **Combination Sum II** | `w` is an exact multiset summing to `target` with **duplicate-value symmetry rules** across elements | **5. Combinatorial & Constraint** | Exact witness composition matters (`[1, 2, 5]` vs. `[1, 7]`), so `R` requires a pruned decision tree with symmetry skipping. |

#### 2. Step 3 (Columns): How `Query / Objective Spec (Φ)` Separates Problems Sharing `(𝒳, R)`
Conversely, hold **Input `x`** and **Validity Spec `R`** completely fixed—say, a graph `(G, src, dst)` where `R(x, w)` means *"w is a valid simple path from `src` to `dst`"*—and vary **only `Φ`** (noting that Column 6, `Promise`, is an orthogonal **input domain restriction `𝒳_promise`** paired with whichever `Φ` is asked). Moving horizontally across Columns 1–5 changes what you extract from the exact same Witness Set `W(x)`:

| Column (`Φ`) | Question Asked Over `W(x)` | What Changes in Your Code | Complexity Impact on Same `(G, src, dst)` |
| :--- | :--- | :--- | :--- |
| **1. Decision (`Φ_decide`)** | Is `W(x) ≠ ∅`? (`∃` or `∀`) | Stop immediately on first witness (`true`) or counter-witness (`false`); discard paths. | `O(V + E)` |
| **2. Search (`Φ_search`)** | Return any `w ∈ W(x)` (or `null`) | Must store `parent[]` pointers to reconstruct 1 path witness. | `O(V + E)` (higher path memory) |
| **3. Optimization (`Φ_opt`)** | `min_{w ∈ W(x)} cost(w)` | Cannot stop on first reach if weighted; track `dist[]` + min-heap relaxation. | `O((V + E) log V)` |
| **4. Counting (`Φ_count`)** | Compute <code>&#124;W(x)&#124;</code> | No early exit; must avoid double-counting. Tractable on DAGs, intractable with cycles! | `O(V + E)` on DAG; `#P`-complete with cycles |
| **5. Function (`Φ_func` / `Φ_enum`)** | `F(x)` deterministic transform, or enumerate all `W(x)` | Either build unique canonical graph transform (`Clone Graph`), or materialize every path in `W(x)`. | `O(V + E)` (`Φ_func`); `O(V! · V)` (`Φ_enum`) |

#### 3. Step 2 (Intersection): What Happens When `(𝒳, R)` Meets `Φ`
Expanding **Step 2** means checking four concrete design properties determined jointly at the `(Row, Column)` cell:

1. **Witness Materialization vs. Compression:**
   `(𝒳, R)` tells you how big a witness `w ∈ W(x)` is, while `Φ` tells you whether you have to **keep** `w` or **compress** `W(x)` away. For example, in Row 4 (*Multi-Stage & DP*):
   * At **`(DP × Optimization)`** (*Coin Change* / *Edit Distance*), `Φ_opt` only needs a scalar cost, so rolling 1D `dp[s]` discards the witness path (`O(W)` space).
   * At **`(DP × Search)`** (*Reconstruct LCS String*), `Φ_search` demands an actual witness `w ∈ W(x)`, forcing you to keep the full `O(N · M)` DP table (or parent pointers) to backtrack `w`.
2. **Stopping & Pruning Rule:**
   `Φ` sets the termination rule inside `(𝒳, R)`'s traversal. In Row 5 (*Combinatorial*): `Decision` and `Search` return immediately at the first feasible leaf (`R(x, w)` true), `Optimization` prunes branches whose optimistic bound cannot beat `best`, and `Counting` / `Function (Enumerate All)` must traverse *every* unpruned leaf of `W(x)`.
3. **Minimal State Key vs. Stored Value:**
   Think of an algorithm's state map/table as `State[key] = value`:
   * **`(𝒳, R)` chooses the `key`**—the minimal summary needed so future steps preserve `R` (e.g., `left` pointer in Linear, `(low, high)` in BST, `visited` in Graph, `(i, rem)` in DP, `(row, cols, diag1, diag2)` in N-Queens).
   * **`Φ` chooses the `value`**—what gets stored at that `key` (`boolean` for Decision, `parent` for Search, `min/max` cost for Optimization, or `sum of ways` for Counting).
4. **Complexity Regime & Phase-Transition Warnings:**
   Inspecting the intersection immediately flags hidden traps before you code. If your cell lands on **`Graph × Counting`**, check whether `𝒳` guarantees a DAG (polynomial `O(V + E)`) or allows cycles (`#P`-complete). If it lands on **`Combinatorial × Optimization`** with `N > 20`, or **`Linear × Counting (Exact K)`** where exact `R_=K` breaks sliding-window monotonicity, reach for a **Problem Reduction** (Part 5) to shift columns or reshape `R`.

---

### The 30-Cell Complexity & Archetype Matrix

Each cell below states: **(1) Core Algorithm**, **(2) Canonical Problem**, and **(3) Time / Space Complexity**. *(Columns 1–5 represent `Φ` query operators; Column 6 represents an orthogonal `𝒳_promise` input guarantee paired with `Search` / `Optimization` / `Function`.)*

| Input Topology (`𝒳 + R`) \ Output Pattern (`Φ` or `𝒳_promise`) | 1. Decision (`boolean`: `∃` / `∀`) | 2. Search (`Witness`: `w ∈ W(x)`) | 3. Optimization (`Min/Max`: `opt c(x, w)`) | 4. Counting (`Ways`: <code>&#124;W(x)&#124;</code>) | 5. Function (`F(x)` or `All W(x)`) | 6. Promise (`𝒳_promise` + `Φ`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1. Linear & Sequential** | **Algo:** Hash Set (or Two Pointers if sorted)<br>**Ex:** Contains Duplicate<br>**Bound:** `O(N)` T / `O(N)` S | **Algo:** Hash Map Complement<br>**Ex:** Two Sum (indices)<br>**Bound:** `O(N)` T / `O(N)` S | **Algo:** Sliding Window / Kadane<br>**Ex:** Max Subarray Sum<br>**Bound:** `O(N)` T / `O(1)` S | **Algo:** Prefix Sum + Hash Map<br>**Ex:** Subarray Sum = K<br>**Bound:** `O(N)` T / `O(N)` S | **Algo:** Monotonic Stack / In-Place<br>**Ex:** Product Except Self<br>**Bound:** `O(N)` T / `O(1)` aux S | **Algo:** Binary Search / Boyer-Moore<br>**Ex:** Find Peak / Majority Element<br>**Bound:** `O(log N)` or `O(N)` T / `O(1)` S |
| **2. Hierarchical & Tree** | **Algo:** Top-Down / Post-Order DFS<br>**Ex:** Path Sum Exists<br>**Bound:** `O(N)` T / `O(H)` S | **Algo:** Post-Order Ancestor Return<br>**Ex:** Lowest Common Ancestor<br>**Bound:** `O(N)` T / `O(H)` S | **Algo:** Post-Order Subtree DP<br>**Ex:** Binary Tree Max Path Sum<br>**Bound:** `O(N)` T / `O(H)` S | **Algo:** Tree DP / Prefix Path Map<br>**Ex:** Path Sum III<br>**Bound:** `O(N)` T / `O(N)` S | **Algo:** Pre-Order / BFS Codec<br>**Ex:** Invert / Serialize Tree<br>**Bound:** `O(N)` T / `O(N)` S | **Algo:** BST Property Search / In-Order<br>**Ex:** Search in BST (or Kth Smallest)<br>**Bound:** `O(H)` T / `O(1)` S (Search); `O(H + K)` T / `O(H)` S (Kth) |
| **3. Relational & Graph** | **Algo:** BFS / DFS / Union-Find<br>**Ex:** Valid Path / Cycle Check<br>**Bound:** `O(V+E)` T / `O(V)` S | **Algo:** Kahn's Queue / Parent BFS<br>**Ex:** Course Schedule II<br>**Bound:** `O(V+E)` T / `O(V+E)` S | **Algo:** Dijkstra (Min-Heap) / 0-1 BFS<br>**Ex:** Network Delay Time<br>**Bound:** `O((V+E) log V)` T / `O(V+E)` S | **Algo:** Topo-Sort DAG DP<br>**Ex:** Number of Paths in DAG<br>**Bound:** `O(V+E)` T / `O(V)` S | **Algo:** Hash-Map Graph Clone<br>**Ex:** Clone Graph / Transpose<br>**Bound:** `O(V+E)` T / `O(V)` aux S | **Algo:** Fast/Slow Floyd Cycle<br>**Ex:** Find Duplicate Number (Functional Graph)<br>**Bound:** `O(N)` T / `O(1)` S |
| **4. Multi-Stage & DP** | **Algo:** Reachability Boolean DP<br>**Ex:** Partition Equal Subset Sum<br>**Bound:** `O(N · W)` T / `O(W)` S | **Algo:** DP Table Backtracking<br>**Ex:** Reconstruct LCS String<br>**Bound:** `O(N · M)` T / `O(N · M)` S | **Algo:** Bellman Tabulation<br>**Ex:** Coin Change / Edit Distance<br>**Bound:** `O(N · W)` T / `O(W)` S | **Algo:** Additive State Tabulation<br>**Ex:** Coin Change II / Unique Paths<br>**Bound:** `O(N · W)` T / `O(W)` S | **Algo:** Full Prefix/Suffix DP Table<br>**Ex:** All-Pairs Floyd-Warshall<br>**Bound:** `O(V³)` T / `O(V²)` S | **Algo:** Greedy Reachability Sweep<br>**Ex:** Jump Game II (Reachable Promise)<br>**Bound:** `O(N)` T / `O(1)` S |
| **5. Combinatorial & Constraint** | **Algo:** Pruned Backtracking / SAT<br>**Ex:** Word Search<br>**Bound:** `O(Bᴰ)` T / `O(D)` S | **Algo:** Constraint Propagation DFS<br>**Ex:** Sudoku Solver / N-Queens<br>**Bound:** `O(9ᴱ)` T / `O(E)` S (Sudoku); `O(N!)` T / `O(N)` S (N-Queens) | **Algo:** Branch & Bound / Bitmask DP<br>**Ex:** Traveling Salesperson (TSP)<br>**Bound:** `O(N² · 2ᴺ)` T / `O(N · 2ᴺ)` S | **Algo:** Backtrack / Meet-in-Middle<br>**Ex:** N-Queens II / Large-Sum Target Sum<br>**Bound:** `O(N!)` T / `O(N)` S (N-Queens II); `O(2^(N/2))` T & S (MITM) | **Algo:** Canonical Enumeration (`Φ_enum`)<br>**Ex:** Generate All Subsets / Permutations<br>**Bound:** `O(N · 2ᴺ)` T / `O(N)` aux S | **Algo:** Constraint Propagation / Exact Cover<br>**Ex:** Unique-Solution Sudoku (`&#124;W(x)&#124; = 1` Promised)<br>**Bound:** `O(9ᴱ)` worst-case / `O(E)` S |

---

## Part 5: Three High-Leverage Problem Reductions

When a problem `Π₁ = (𝒳, 𝒴, R, Φ)` is hard to solve directly because its Witness Set `W(x)` is exponential or its boundary invariant breaks under `R`, apply one of these three **problem reductions** to transform `Π₁` into an easier problem `Π₂` over the same input `x`—either by changing the **Query/Objective Spec `Φ`** (Optimization → Decision, Search → Decision) or by reshaping the **Validity Spec `R`** and **Witness Set `W(x)`** (Exact Counting → Monotonic Bound).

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
* **The Problem:** Finding an optimal value directly requires exploring an exponential number of combinations (e.g., *"Minimize the maximum workload across `k` workers"*).
* **The Insight:** Checking whether a specific guess `X` works is much easier than finding the best `X` from scratch.
* **Specs (`R`, `Φ`) & Witness Set (`W(x)`) Relevance:** Instead of evaluating `Φ_opt = min_{w ∈ W(x)} c(x, w)` directly across the whole Witness Set, you fold the threshold `c(x, w) ≤ X` into a stricter **Validity Spec `R_≤X`**, producing the bounded Witness Set `W_≤X(x)`. That swaps `Φ_opt` for a simple **Decision Query `Φ_decide`** (`W_≤X(x) ≠ ∅`?): does *any* greedy witness achieve cost `≤ X`?
* **The Invariant (Monotonicity):** Requires non-negative array elements (`nums[i] ≥ 0`, `1 ≤ k ≤ nums.length`). Under non-negativity, if capacity `X` succeeds, every larger capacity `X + 1, X + 2, ...` also succeeds, creating a clean transition: `[False, False, ..., False, True, True, ...]`. (If negative elements break monotonicity, Binary Search on Answer is invalid.)
* **How It Works:**
  * **1.** Define the search range `[low, high]` for the answer.
  * **2.** Pick the midpoint `mid` and run a fast feasibility check `canAchieve(mid) -> boolean`.
  * **3.** If `true`, record `mid` and search the left half (`high = mid - 1`) to look for a tighter bound.
  * **4.** If `false`, discard the left half (`low = mid + 1`).
* **Complexity Trade-off:** Replaces exponential search with `O(log(Range) × T_check)`.

```typescript
// Example: Split Array Largest Sum (Preconditions: nums.length >= 1, nums[i] >= 0, 1 <= k <= nums.length)
function splitArray(nums: number[], k: number): number {
  if (nums.length === 0) return 0;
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
* **The Problem:** You need to output an actual valid object—such as a lexicographically smallest valid string or a subset summing to `T`—rather than just `true` or `false`.
* **The Insight:** A decision oracle (`existsValidSolution(state)`) acts as a compass. You build the solution one piece at a time by tentatively locking in a choice and asking the oracle if the remaining subproblem is still solvable.
* **Specs (`R`, `Φ`) & Witness Set (`W(x)`) Relevance:** Self-reducibility explicitly bridges **Query Spec `Φ_decide`** (`W(x) ≠ ∅`) and **Query Spec `Φ_search`** (`y = w ∈ W(x)`): by adding prefix commitments into **Validity Spec `R_prefix`** and querying whether the restricted Witness Set `W_prefix(x)` stays non-empty, a `boolean` DP table constructs a concrete **witness `w ∈ W(x)`** without re-running exponential search.
* **The Invariant (Feasibility Preservation):** At every step `i`, the partial prefix `Pᵢ` is guaranteed to have at least one valid completion in the remaining suffix.
* **How It Works:**
  * **1.** Verify that a solution exists for the empty prefix (`exists([]) === true`).
  * **2.** Iterate through candidate choices in priority order (e.g., `'a'` before `'b'`).
  * **3.** Tentatively append the candidate and query `exists(prefix + candidate)`.
  * **4.** If `true`, permanently commit the candidate and move to the next position.
* **Complexity Trade-off:** Costs `O(N × |Σ| × T_decide)` when querying a black-box oracle from scratch, or `O(N · target)` precomputation + `O(N)` trace when reusing a tabulated `dp` oracle (note: `constructSubsetSum` below assumes `nums[i] ≥ 0` and `target ≥ 0`).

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
* **The Problem:** Counting structures that satisfy an *exact* constraint (e.g., *"Count subarrays with **exactly** `K` distinct integers"*) breaks standard sliding-window invariants because multiple valid left boundaries exist for the same right boundary.
* **The Insight:** Counting structures with **at most** `K` items is monotonic: if `[left..right]` has `≤ K` distinct elements, every sub-window inside it ending at `right` also has `≤ K` distinct elements.
* **Specs (`R`, `Φ`) & Witness Set (`W(x)`) Relevance:** Instead of evaluating **Counting Query `Φ_count`** directly on a non-monotonic **Validity Spec `R_=K`**, you replace `R_=K` with two monotonic Validity Specs `R_≤K` and `R_≤K-1`. Because their Witness Sets satisfy `W_≤K(x) = W_=K(x) ⊔ W_≤K-1(x)`, subtracting `|W_≤K(x)| - |W_≤K-1(x)|` yields the exact **Answer `|W_=K(x)|`** without enumerating individual subarray witnesses.
* **The Invariant (Telescoping Set Difference):** `Count(= K) = Count(≤ K) - Count(≤ K - 1)`
* **How It Works:**
  * **1.** Write a single helper `atMost(bound)` using a standard expanding/shrinking sliding window.
  * **2.** Whenever `[left..right]` is valid, add `right - left + 1` to the total (all subarrays ending at `right`).
  * **3.** Compute `atMost(K) - atMost(K - 1)` to isolate exact matches.
* **Complexity Trade-off:** Reduces an `O(N²)` nested enumeration into two linear `O(N)` passes—strictly provided the window constraint is **monotonic** as the window expands/shrinks (e.g., distinct-element count; this reduction **fails** when negative elements make a window metric non-monotonic, as in *Subarray Sum Equals K*).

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

## Part 6: Complete Teaching Examples with Full Problem Statements

Each example below breaks down its formal **Problem Anatomy**—**Input (`x`)**, **Validity Spec (`R`)**, **Witness Set (`W(x)`)**, **Query/Objective (`Φ`)**, and **Output & Answer (`y ∈ A(x)`)**—alongside the **Structural Invariant** so you can see exactly *how* `(𝒳, R)` and `Φ` determine the algorithm's state and complexity.

---

### Example 1: Longest Substring Without Repeating Characters
* **Classification:** Linear & Sequential × Optimization
* **Problem Statement:** Given a string `s`, find the length of the longest contiguous substring without duplicate characters.
  * *Example:* `s = "abcabcbb"` → `3` (`"abc"`).
  * *Constraints:* `0 ≤ s.length ≤ 5 × 10⁴`; `s` consists of English letters, digits, symbols, and spaces.
* **Problem Anatomy (`Input` / `Validity Spec R` / `Witness Set W(x)` / `Query Φ` / `Output & Answer`):** **Input:** string `s`. **Validity Spec `R`:** contiguous substring `s[l..r]` contains no repeated characters. **Witness Set `W(x)`:** all duplicate-free substrings of `s`. **Query `Φ`:** `max_{w ∈ W(x)} |w|` (Optimization). **Output & Answer:** unique maximum length `maxLen` (`number`). Because `Φ` only asks for the maximum length over `W(x)`, the sliding window discards earlier witness strings and tracks only `left` and scalar `maxLen`.
* **Structural Invariant:** At the end of each iteration `right`, window `s[left..right]` contains strictly unique characters, and `left` is the smallest index with that property.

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
* **Classification:** Linear & Sequential × Counting
* **Problem Statement:** Given an array of integers `nums` and an integer `k`, return the total number of contiguous subarrays whose sum equals `k`.
  * *Example:* `nums = [1, 1, 1], k = 2` → `2`.
  * *Constraints:* `1 ≤ nums.length ≤ 2 × 10⁴`; `-1000 ≤ nums[i] ≤ 1000`; `-10⁷ ≤ k ≤ 10⁷`.
* **Problem Anatomy (`Input` / `Validity Spec R` / `Witness Set W(x)` / `Query Φ` / `Output & Answer`):** **Input:** `(nums, k)`. **Validity Spec `R`:** index pair `(l, r)` (`0 ≤ l ≤ r < n`) satisfies `sum(nums[l..r]) === k`. **Witness Set `W(x)`:** all valid index pairs `(l, r)`. **Query `Φ`:** `|W(x)|` (Counting). **Output & Answer:** exact integer count. Rather than enumerating pairs in `W(x)`, `prefixCount` groups left endpoints by prefix sum so every witness ending at `r` is counted in `O(1)`.
* **Structural Invariant:** Before processing index `i`, `prefixCount.get(S)` equals the exact number of prefixes `nums[0..p]` (`p < i`) whose sum is `S`.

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
* **Classification:** Linear & Sequential × Function (`Φ_func`)
* **Problem Statement:** Given `n` non-negative integers representing an elevation map where the width of each bar is `1`, compute how much water it can trap after raining.
  * *Example:* `height = [0,1,0,2,1,0,1,3,2,1,2,1]` → `6`.
  * *Constraints:* `1 ≤ n ≤ 2 × 10⁴`; `0 ≤ height[i] ≤ 10⁵`.
* **Problem Anatomy (`Input` / `Validity Spec R` / `Witness Set W(x)` / `Query Φ` / `Output & Answer`):** **Input:** elevation array `height`. **Validity Spec `R`:** water column `w[i]` at index `i` is uniquely fixed by `max(0, min(max(height[0..i]), max(height[i..n-1])) - height[i])`. **Witness Set `W(x)`:** singleton `{w}` (a deterministic **Function** structure, not an optimization over competing choices). **Query `Φ`:** deterministic sum `Σ w[i]` (`Φ_func`). Because `Φ` only asks for the scalar sum, converging two pointers computes it in `O(1)` space without materializing `leftMax[]` or `rightMax[]`.
* **Structural Invariant:** `leftMax` equals `max(height[0..left])` and `rightMax` equals `max(height[right..n-1])`. Advancing the side with the smaller boundary guarantees the opposite side has a wall at least as tall.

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
* **Classification:** Hierarchical & Tree × Decision
* **Problem Statement:** Given the `root` of a binary tree, determine if it is a valid binary search tree (BST), where every node in a left subtree is strictly less than the node's key and every node in a right subtree is strictly greater.
  * *Example:* `root = [5,1,4,null,null,3,6]` → `false`.
  * *Constraints:* Number of nodes in `[1, 10⁴]`; `-2³¹ ≤ Node.val ≤ 2³¹ - 1`.
* **Problem Anatomy (`Input` / `Validity Spec R` / `Witness Set W(x)` / `Query Φ` / `Output & Answer`):** **Input:** tree `root`. **Validity Spec `R`:** a node `u` violates BST ordering if `u.val ≤ low` or `u.val ≥ high` relative to its ancestors. **Witness Set `W(x)`:** set of violating counter-witness nodes (valid BST iff `W_violation(x) = ∅`). **Query `Φ`:** **Universal / Co-Decision (`∀`)** testing `W_violation(x) = ∅`. **Output & Answer:** `boolean`, short-circuiting to `false` on the very first counter-witness found.
* **Structural Invariant:** Every node visited at `(node, low, high)` must satisfy `low < node.val < high`, tightening bounds as recursion descends left or right.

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
* **Classification:** Hierarchical & Tree × Optimization
* **Problem Statement:** A path in a binary tree is a sequence of nodes where each pair of adjacent nodes has an edge. A node can appear at most once. Return the maximum path sum of any non-empty path.
  * *Example:* `root = [-10,9,20,null,null,15,7]` → `42` (`15 -> 20 -> 7`).
  * *Constraints:* Number of nodes in `[1, 3 × 10⁴]`; `-1000 ≤ Node.val ≤ 1000`.
* **Problem Anatomy (`Input` / `Validity Spec R` / `Witness Set W(x)` / `Query Φ` / `Output & Answer`):** **Input:** tree `root`. **Validity Spec `R`:** non-empty simple path `[v₁, ..., vₖ]` of adjacent tree nodes. **Witness Set `W(x)`:** all non-empty simple paths in `root`. **Query `Φ`:** `max_{w ∈ W(x)} sum(w)` (Optimization). **Output & Answer:** maximum path sum (`number`). Because `Φ` asks only for the scalar max, each subtree returns a single `maxGain` upward instead of passing path arrays.
* **Structural Invariant:** `maxGain(node)` returns the maximum downward single-branch sum starting at `node` (clamped at 0), while `globalMax` tracks the best arch path (`leftGain + node.val + rightGain`) seen across all subtrees.

```typescript
function maxPathSum(root: TreeNode | null): number {
  if (root === null) return 0;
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
* **Classification:** Hierarchical & Tree × Search
* **Problem Statement:** Given a binary tree, find the lowest common ancestor (LCA) of two given nodes `p` and `q` in the tree.
  * *Example:* `root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 1` → `3`.
  * *Constraints:* Number of nodes in `[2, 10⁵]`; all `Node.val` are unique; `p != q`; both `p` and `q` exist in the tree.
* **Problem Anatomy (`Input` / `Validity Spec R` / `Witness Set W(x)` / `Query Φ` / `Output & Answer`):** **Input:** `(root, p, q) ∈ 𝒳_promise` (both `p` and `q` promised to exist in `root`). **Validity Spec `R`:** node `u` is a common ancestor whose subtree contains both `p` and `q` at maximal depth. **Witness Set `W(x)`:** singleton `{LCA}` guaranteed by the tree hierarchy and promise. **Query `Φ`:** `select w ∈ W(x)` (Search, with `|A(x)| = 1`). **Output & Answer:** the unique `TreeNode`. *(Warning: this 6-line shortcut relies strictly on `𝒳_promise`—if `p` exists and `q` is absent, returning `p` immediately would be wrong without explicit found-counts.)*
* **Structural Invariant:** `dfs(node)` returns `node` if `node` is `p` or `q` or if `p` and `q` split across `node.left` and `node.right`; otherwise it propagates whichever non-null target was found below.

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
* **Classification:** Relational & Graph × Search
* **Problem Statement:** There are `numCourses` courses labeled `0` to `numCourses - 1`. Given `prerequisites[i] = [a, b]` indicating you must take `b` before `a`, return a valid ordering of courses to finish all courses, or an empty array if impossible.
  * *Example:* `numCourses = 4, prerequisites = [[1,0],[2,0],[3,1],[3,2]]` → `[0,1,2,3]`.
  * *Constraints:* `1 ≤ numCourses ≤ 2000`; `0 ≤ prerequisites.length ≤ numCourses × (numCourses - 1)`.
* **Problem Anatomy (`Input` / `Validity Spec R` / `Witness Set W(x)` / `Query Φ` / `Output & Answer`):** **Input:** `(numCourses, prerequisites)`. **Validity Spec `R`:** permutation `order` of `0..numCourses-1` where every prerequisite `b` precedes course `a`. **Witness Set `W(x)`:** all valid topological orderings (`∅` if a cycle exists). **Query `Φ`:** `select w ∈ W(x)` (Search). **Output & Answer:** any single `order ∈ W(x)` (`|A(x)| ≥ 1`), or sentinel `[]` if `W(x) = ∅`.
* **Structural Invariant:** Every course in `queue` has `inDegree === 0` (all prerequisites already placed in `order`).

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
* **Classification:** Relational & Graph × Optimization
* **Problem Statement:** You are given a network of `n` nodes labeled `1` to `n` and directed weighted edges `times[i] = [u, v, w]`. Send a signal from node `k` and return the minimum time for all `n` nodes to receive it, or `-1` if impossible.
  * *Example:* `times = [[2,1,1],[2,3,1],[3,4,1]], n = 4, k = 2` → `2`.
  * *Constraints:* `1 ≤ k ≤ n ≤ 100`; `1 ≤ times.length ≤ 6000`; `0 ≤ w ≤ 100`.
* **Problem Anatomy (`Input` / `Validity Spec R` / `Witness Set W(x)` / `Query Φ` / `Output & Answer`):** **Input:** directed weighted graph `(times, n, k)`. **Validity Spec `R`:** directed spanning tree rooted at `k` reaching all `n` nodes. **Witness Set `W(x)`:** all spanning arborescences from `k` (`∅` if any node is unreachable). **Query `Φ`:** `min_{w ∈ W(x)} maxDepthCost(w)` (Optimization). **Output & Answer:** minimum broadcast time (`number`), or `-1` if `W(x) = ∅`. Because `Φ` wants only the scalar time, `dist[]` omits parent pointers. *(Note: the code below uses `O(V² + E)` dense array-scan Dijkstra suited for `n ≤ 100`; for sparse large `V`, replace the inner `u` scan with a min-heap for `O((V + E) log V)`.)*
* **Structural Invariant:** When vertex `u` is settled with minimum distance `d`, `dist[u]` is globally optimal because all edge weights are non-negative.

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
* **Classification:** Relational & Graph × Promise
* **Problem Statement:** Given an array `nums` containing `n + 1` integers where each integer is in `[1, n]`, prove and find the single repeated number using `O(1)` extra space without modifying `nums`.
  * *Example:* `nums = [1,3,4,2,2]` → `2`.
  * *Constraints:* `1 ≤ n ≤ 10⁵`; `nums.length == n + 1`; exactly one integer appears two or more times (Promised).
* **Problem Anatomy (`Input` / `Validity Spec R` / `Witness Set W(x)` / `Query Φ` / `Output & Answer`):** **Input:** `nums ∈ 𝒳_promise` (`n + 1` integers in `[1, n]`). **Validity Spec `R`:** value `d` appearing `≥ 2` times (equivalently, cycle-entry node in functional graph `i → nums[i]`). **Witness Set `W(x)`:** singleton `{duplicate}` under the promise. **Query `Φ`:** identify the guaranteed `d ∈ W(x)` using `O(1)` space (Promise). **Output & Answer:** repeated integer (`number`). Because `𝒳_promise` guarantees `W(x) ≠ ∅`, Floyd's algorithm needs no fallback checks.
* **Structural Invariant:** Treating `i -> nums[i]` as a functional graph, the pigeonhole promise guarantees a cycle whose entry node is the duplicate value.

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
* **Classification:** Multi-Stage & DP × Optimization
* **Problem Statement:** Given an integer array `coins` representing coin denominations and an integer `amount`, return the fewest number of coins needed to make up that amount, or `-1` if impossible.
  * *Example:* `coins = [1,2,5], amount = 11` → `3` (`5 + 5 + 1`).
  * *Constraints:* `1 ≤ coins.length ≤ 12`; `1 ≤ coins[i] ≤ 2³¹ - 1`; `0 ≤ amount ≤ 10⁴`.
* **Problem Anatomy (`Input` / `Validity Spec R` / `Witness Set W(x)` / `Query Φ` / `Output & Answer`):** **Input:** `(coins, amount)`. **Validity Spec `R`:** multiset `w` of denominations from `coins` whose sum equals `amount`. **Witness Set `W(x)`:** all coin multisets summing to `amount` (`∅` if unreachable). **Query `Φ`:** `min_{w ∈ W(x)} |w|` (Optimization). **Output & Answer:** minimum coin count (`number`), or sentinel `-1` if `W(x) = ∅`. Separating `Φ` from `W(x)` lets `dp[a]` store only scalar counts instead of coin arrays.
* **Structural Invariant:** Before evaluating `a`, `dp[0..a-1]` contains the exact minimum coins required for every smaller sum.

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
* **Classification:** Multi-Stage & DP × Optimization
* **Problem Statement:** Given two strings `word1` and `word2`, return the minimum number of single-character operations (insert, delete, or replace) required to convert `word1` into `word2`.
  * *Example:* `word1 = "horse", word2 = "ros"` → `3`.
  * *Constraints:* `0 ≤ word1.length, word2.length ≤ 500`; lowercase English letters.
* **Problem Anatomy (`Input` / `Validity Spec R` / `Witness Set W(x)` / `Query Φ` / `Output & Answer`):** **Input:** `(word1, word2)`. **Validity Spec `R`:** valid sequence of insert/delete/replace operations transforming `word1` into `word2`. **Witness Set `W(x)`:** all valid edit scripts between `word1` and `word2`. **Query `Φ`:** `min_{w ∈ W(x)} length(w)` (Optimization). **Output & Answer:** minimum edit count (`number`), allowing `dp[i][j]` to collapse all prefix edit sequences into one integer.
* **Structural Invariant:** `dp[i][j]` equals the minimum edit distance between prefix `word1[0..i-1]` and prefix `word2[0..j-1]`.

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
* **Classification:** Multi-Stage & DP × Decision
* **Problem Statement:** Given an integer array `nums`, return `true` if you can partition the array into two subsets such that the sum of the elements in both subsets is equal, or `false` otherwise.
  * *Example:* `nums = [1,5,11,5]` → `true` (`[1, 5, 5]` and `[11]`).
  * *Constraints:* `1 ≤ nums.length ≤ 200`; `1 ≤ nums[i] ≤ 100`.
* **Problem Anatomy (`Input` / `Validity Spec R` / `Witness Set W(x)` / `Query Φ` / `Output & Answer`):** **Input:** array `nums`. **Validity Spec `R`:** subset `S` of `nums` whose sum equals `total / 2`. **Witness Set `W(x)`:** all valid equal-sum subsets. **Query `Φ`:** `W(x) ≠ ∅`? (Decision). **Output & Answer:** `boolean`. Because `Φ` only tests emptiness of `W(x)`, the 1D `dp[s]` array discards both the subset elements and item index dimension, shrinking space to `O(target)`.
* **Structural Invariant:** Iterating `s` downward from `target` to `num` ensures each element `nums[i]` is used at most once in the boolean reachability array `dp[s]`.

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
* **Classification:** Combinatorial & Constraint × Function (Enumerate `W(x)`)
* **Problem Statement:** Place `n` queens on an `n × n` chessboard such that no two queens attack each other (no shared row, column, or diagonal). Return all distinct board solutions.
  * *Example:* `n = 4` → `[[".Q..","...Q","Q...","..Q."],["..Q.","Q...","...Q",".Q.."]]`.
  * *Constraints:* `1 ≤ n ≤ 9`.
* **Problem Anatomy (`Input` / `Validity Spec R` / `Witness Set W(x)` / `Query Φ` / `Output & Answer`):** **Input:** board size `n`. **Validity Spec `R`:** `n × n` placement of `n` queens with no shared row, column, or diagonal. **Witness Set `W(x)`:** all valid non-attacking board configurations. **Query `Φ`:** enumerate entire `W(x)` (`Function`: `F(x) = W(x)`). **Output & Answer:** `string[][]` containing every witness in `W(x)`, forbidding early exit and requiring `[...board]` snapshots at complete leaves.
* **Structural Invariant:** At depth `row`, bitmasks `cols`, `diag1`, and `diag2` track every attacked column and diagonal from rows `0..row-1` in `O(1)` bitwise operations.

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
* **Classification:** Combinatorial & Constraint × Function (Enumerate `W(x)`)
* **Problem Statement:** Given a collection of candidate numbers `candidates` (which may contain duplicates) and a `target`, find all unique combinations where the chosen numbers sum to `target`. Each number may be used at most once.
  * *Example:* `candidates = [10,1,2,7,6,1,5], target = 8` → `[[1,1,6],[1,2,5],[1,7],[2,6]]`.
  * *Constraints:* `1 ≤ candidates.length ≤ 100`; `1 ≤ candidates[i] ≤ 50`; `1 ≤ target ≤ 30`.
* **Problem Anatomy (`Input` / `Validity Spec R` / `Witness Set W(x)` / `Query Φ` / `Output & Answer`):** **Input:** `(candidates, target)`. **Validity Spec `R`:** multiset of elements (using each index at most once) summing to `target`, deduplicated up to value equality. **Witness Set `W(x)`:** all unique value combinations summing to `target`. **Query `Φ`:** enumerate entire `W(x)` (`Function`: `F(x) = W(x)`). **Output & Answer:** `number[][]` containing every canonical witness once via symmetry pruning.
* **Structural Invariant:** Sorting `candidates` first ensures that skipping `i > start && candidates[i] === candidates[i - 1]` eliminates duplicate combinations at the same recursion depth without losing valid multi-element combinations (and `candidates[i] > rem` break relies strictly on the constraint `candidates[i] ≥ 1`).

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
