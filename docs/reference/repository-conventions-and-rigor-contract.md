<div align="center">

# Reference — Repository Conventions & Study-Guide Rigor Contract

**Directory contract, Jest/Babel configuration, and quality invariants governing every algorithm and study guide in this repository.**

![TypeScript](https://img.shields.io/badge/TypeScript-Babel%20%2B%20Jest-3178C6.svg)
![Diataxis: Reference](https://img.shields.io/badge/Diataxis-Reference-6366f1.svg)

**Jump to:** &nbsp; [**📚 Docs Hub →**](../README.md) &nbsp;·&nbsp; [**🧭 Codebase Tour →**](../../CODEBASE_TOUR.md) &nbsp;·&nbsp; [**🧠 Architecture →**](../explanation/architecture-and-domain-model.md) &nbsp;·&nbsp; [**🤝 Contributing →**](../../CONTRIBUTING.md)

</div>

---

## 1. Build & Test Configuration Contract

**Resolution Precedence:** CLI flags (`npx jest <path>`) **>** [`babel.config.js`](../../babel.config.js) transform presets **>** [`package.json`](../../package.json) defaults.

| File / Tool | Role | Configuration / Default |
| :--- | :--- | :--- |
| [`package.json`](../../package.json) | Dev dependency manifest | `jest@^30.5.2`, `babel-jest@^30.5.2`, `@babel/preset-typescript@^7.29.7`, `@types/jest@^30.0.0` |
| [`babel.config.js`](../../babel.config.js) | TypeScript transpile preset for Jest | Targets current Node via `@babel/preset-env` + `@babel/preset-typescript` |
| `npx jest` | Full test runner | Executes all `algorithms/**/__tests__/*.test.ts` and `guides/**/__tests__/*` suites (exit `0` = pass) |

---

## 2. Algorithm Topic Inventory (14 Folders)

| Folder | Core Focus |
| :--- | :--- |
| `algorithms/arrays/` | Two pointers, sliding windows, prefix sums, intervals, in-place partitioning |
| `algorithms/binarySearch/` | Sorted lookup and binary search on monotonic answer spaces |
| `algorithms/bitManipulation/` | Bitmasks, XOR invariants, parity and shift tricks |
| `algorithms/divideAndConquer/` | Recurrence decomposition, merge/partition patterns |
| `algorithms/dynamicProgramming/` | Optimal substructure, memoization, bottom-up state compression |
| `algorithms/graphs/` | BFS, DFS, topological ordering, shortest paths, union-find |
| `algorithms/hashMaps/` | Constant-time frequency maps, deduplication, complement lookup |
| `algorithms/linkedList/` | Fast/slow pointers, pointer reversal, dummy head guards |
| `algorithms/math/` | Number theory, modular arithmetic, combinatorics |
| `algorithms/matrices/` | Grid traversals, rotations, prefix matrices |
| `algorithms/queues/` | FIFO buffers, monotonic queues, level-order traversal |
| `algorithms/stacks/` | Monotonic stacks, expression parsing, DFS simulation |
| `algorithms/trees/` | Binary tree / BST traversals, recursion invariants, LCA |
| `algorithms/tries/` | Prefix trees for dictionary lookup and autocomplete |

---

## 3. Study-Guide Rigor Invariants

1. **Zero Forward References:** Introduce every concept, acronym, and symbol before using it in a formula or proof.
2. **Symbol Collision Ban:** Never assign two different meanings to the same mathematical symbol inside one chapter.
3. **Plain-Language Jargon:** Pair formal CS terms (e.g. *amortized analysis*, *decidability*, *linearizability*) with a short intuitive explanation on first occurrence.
4. **Strict Academic Isolation:** Guides stay 100% vendor- and product-agnostic so fundamentals remain timeless.
5. **Mermaid & Link Hygiene:** Use supported Mermaid diagrams with quoted labels (zero HTML `<br/>` tags), relative links (`./...`) for internal files, and verified live URLs for external references.
6. **Readable Paragraphs:** Keep prose paragraphs under 120 words and break multi-point comparisons into scannable lists or tables.

---

## Where to Go Next

- **Pedagogical Design →** [Architecture & Domain Model](../explanation/architecture-and-domain-model.md)
- **Full Walkthrough →** [Codebase Tour](../../CODEBASE_TOUR.md)
- **Hub →** [Documentation Hub](../README.md)
