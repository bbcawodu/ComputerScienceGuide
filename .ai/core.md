# Computer Science Guide — Agent Invariants

Standalone, academically isolated study guide and algorithms repository.

## Core Invariants
- **Strict Academic Isolation (`MUST`):** Never reference external product or application repositories inside study guides, algorithm notes, or docs. Keep examples self-contained, general, and mathematical.
- **Zero Forward References & Symbol Discipline (`MUST`):** Define every notation, complexity bound (`Big-O`, `Big-Theta`, `Big-Omega`), and operator before first use; never overload a symbol in the same chapter.
- **Socratic Study Workflow (`SHOULD`):** Offer invariant hints and edge-case counterexamples before giving full solutions when tutoring algorithms or proofs.
- **Executable Proof (`MUST`):** Run `npm test` (all Jest suites across `algorithms/` and `guides/`) and `npm run verify` after final edits before claiming green.
- **Atomic Doc Budgets & Inert-Control Hygiene (`SHOULD`):** Keep repository docs scannable (`<= 2,500` words), verify Mermaid diagrams and relative links, and keep examples free of inert placeholders or secrets.
- **Human Merge Gate (`MUST`):** Ticket-first workflow (`Closes #<N>`); never merge PRs or mutate branch protection without explicit human approval.

## Verification
Run `npm run verify` before opening or updating a PR.
