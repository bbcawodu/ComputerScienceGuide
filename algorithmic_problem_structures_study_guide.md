# Algorithmic Problem Structures, Canonical Strategies & Teaching Examples

A three-tier study taxonomy connecting the **five fundamental problem structures** to their **canonical algorithmic strategies** and the **14 foundational teaching examples** for each.

By anchoring each structural class to a small set of classic problems, you create a direct mental lookup table: recognize the mathematical structure of the prompt, recall the canonical strategy, and apply the exact invariant you've practiced on the teaching example.

---

## Visual Taxonomy Map (Mermaid Diagram)

```mermaid
flowchart TD
    Root["Problem Space Classification"]

    Root --> C1
    Root --> C2
    Root --> C3
    Root --> C4
    Root --> C5

    subgraph C1 ["1. Linear & Ordered Sequences"]
        S1["Sliding Window & Monotonic Stack"]
        S1 -->|Variable Window| E1A["Longest Substring Without Repeating Characters"]
        S1 -->|Next-Smaller Bounds| E1B["Largest Rectangle in Histogram"]
    end

    subgraph C2 ["2. Graph & Relational Networks"]
        S2["BFS, Dijkstra, TopoSort & Union-Find"]
        S2 -->|DAGs & Connectivity| E2A["Course Schedule & Number of Islands"]
        S2 -->|Weighted Shortest Path| E2B["Network Delay Time"]
    end

    subgraph C3 ["3. Multi-Stage Optimization"]
        S3["Dynamic Programming & Greedy"]
        S3 -->|Overlapping Subproblems| E3A["Coin Change & Edit Distance"]
        S3 -->|Greedy Choice| E3B["Jump Game & Merge Intervals"]
    end

    subgraph C4 ["4. Combinatorial & Constraints"]
        S4["Backtracking & Parametric Search"]
        S4 -->|Constraint Pruning| E4A["N-Queens & Word Search"]
        S4 -->|Monotonic Answer| E4B["Split Array Largest Sum"]
    end

    subgraph C5 ["5. Dynamic & Streaming Data"]
        S5["Heaps, Tries & Segment Trees"]
        S5 -->|Dual Heaps| E5A["Find Median from Data Stream"]
        S5 -->|Log-Time Tree Updates| E5B["Range Sum Query Mutable"]
    end
```

---

## Master Reference Table

| Problem Structure | Canonical Strategies | Famous Teaching Examples | Why Each Example Is Pedagogically Essential |
| :--- | :--- | :--- | :--- |
| **1. Linear & Ordered Sequences**<br>*(1D spatial locality & order)* | • Sliding Window<br>• Two Pointers<br>• Monotonic Stack<br>• Prefix Sums | • **Longest Substring Without Repeating Characters** *(Sliding Window)*<br>• **Largest Rectangle in Histogram** *(Monotonic Stack)*<br>• **Subarray Sum Equals K** *(Prefix Sum + Hash Map)* | • Teaches dynamic window expansion/contraction.<br>• Teaches finding previous/next smaller elements in $O(N)$.<br>• Teaches converting range queries into $O(1)$ prefix lookups. |
| **2. Graph & Relational Networks**<br>*(Arbitrary edges & dependencies)* | • BFS / DFS<br>• Topological Sort<br>• Union-Find<br>• Dijkstra | • **Number of Islands** *(Grid BFS/DFS)*<br>• **Course Schedule** *(Topological Sort / Cycle Detection)*<br>• **Network Delay Time** *(Dijkstra)*<br>• **Redundant Connection** *(Union-Find)* | • Teaches implicit graphs on 2D grids.<br>• Teaches dependency resolution in directed acyclic graphs.<br>• Teaches greedy relaxation on weighted edges.<br>• Teaches near-$O(1)$ dynamic component merging. |
| **3. Multi-Stage Optimization**<br>*(Sequential choices & subproblems)* | • Dynamic Programming<br>• Greedy Algorithms | • **Coin Change** *(1D Unbounded Knapsack DP)*<br>• **Edit Distance** *(2D Sequence Alignment DP)*<br>• **Merge Intervals / Jump Game** *(Greedy)* | • Teaches state transition and overlapping subproblems.<br>• Teaches 2D state tables comparing two sequences.<br>• Teaches proving when local optimality guarantees global optimality. |
| **4. Combinatorial & Constraints**<br>*(Configuration trees & thresholds)* | • Backtracking<br>• Branch & Bound<br>• Parametric Binary Search | • **N-Queens** *(Constraint Backtracking)*<br>• **Combination Sum / Subsets** *(Decision Tree)*<br>• **Split Array Largest Sum** *(Parametric Search)* | • Teaches aggressive pruning using row/diagonal invariants.<br>• Teaches include/exclude branching and duplicate skipping.<br>• Teaches binary searching over the *output range* rather than input. |
| **5. Dynamic & Streaming Data**<br>*(Continuous mutations & order stats)* | • Heaps (Priority Queues)<br>• Tries (Prefix Trees)<br>• Segment / Fenwick Trees | • **Find Median from Data Stream** *(Two Heaps)*<br>• **Implement Trie (Prefix Tree)** *(Trie)*<br>• **Range Sum Query - Mutable** *(Segment / Fenwick Tree)* | • Teaches maintaining dynamic order statistics in $O(\log N)$.<br>• Teaches shared-prefix compression for string lookups.<br>• Teaches balancing $O(\log N)$ point updates with $O(\log N)$ range queries. |

---

## How to Study Using This Guide

Instead of grinding hundreds of random problems, master the **14 teaching examples** above. Every single one represents the purest expression of a mathematical invariant:

- **Monotonicity & Bounds:** If you deeply understand **Largest Rectangle in Histogram**, you understand *every* monotonic stack problem.
- **Parametric Answer Spaces:** If you deeply understand **Split Array Largest Sum**, you understand *every* parametric binary search problem.
- **Dependency & Cycle Invariants:** If you deeply understand **Course Schedule**, you understand *every* DAG dependency and cycle-detection problem.
- **State Transitions vs. Local Optimality:** Contrasting **Coin Change** against **Jump Game** builds intuition for when local greedy choices hold versus when overlapping subproblems require DP state caching.
