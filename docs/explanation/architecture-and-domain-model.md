<div align="center">

# Explanation — Learning Architecture & Domain Model

**Why this repository pairs executable Jest-tested TypeScript algorithms with formal study guides and Principal systems playbooks.**

![Diataxis: Explanation](https://img.shields.io/badge/Diataxis-Explanation-f59e0b.svg)

**Jump to:** &nbsp; [**📚 Docs Hub →**](../README.md) &nbsp;·&nbsp; [**🧭 Codebase Tour →**](../../CODEBASE_TOUR.md) &nbsp;·&nbsp; [**📘 Rigor Reference →**](../reference/repository-conventions-and-rigor-contract.md) &nbsp;·&nbsp; [**🤖 AI Tutor Playbook →**](../how-to/ai-assisted-development.md)

</div>

---

## 1. Why Executable Study Guides Beat Passive Notes

Passive Markdown notes hide subtle off-by-one bugs, unstated edge cases, and hand-waved complexity claims. By keeping real TypeScript implementations and Jest test suites next to formal study guides, every claim can be compiled, broken by adversarial inputs, and verified locally in seconds.

---

## 2. Four-Layer Learning Progression

The repository is structured as a progressive dependency graph from single-machine algorithmic invariants up to multi-team Principal engineering decisions:

```mermaid
flowchart LR
  DSA["1. Executable DSA (algorithms/ + Jest)"] --> ARCH["2. Problem Archetypes & Proofs (cs-foundations/)"]
  ARCH --> INT["3. Anti-Freeze Execution (anti-freeze-interview-prep-guide.md)"]
  INT --> SYS["4. Principal Systems Breadth (principal-engineering/)"]
  SYS --> EXEC["5. Executive RFCs & Impact Framing (principal-engineering/)"]
```

1. **Layer 1 — Concrete Mechanics (`algorithms/`):** Build muscle memory for invariants, pointer movement, and boundary guards under Jest.
2. **Layer 2 — Structural Patterns & Theory (`guides/cs-foundations/`):** Unify isolated problems into reusable archetypes and formal decidability/complexity classes.
3. **Layer 3 — Execution Under Pressure (`anti-freeze-interview-prep-guide.md`):** Turn theoretical knowledge into a repeatable 5-step decomposition protocol.
4. **Layer 4 — Principal Systems & Communication (`guides/principal-engineering/`):** Apply the same invariant-first rigor to distributed trade-offs, capacity envelopes, RFC persuasion, and executive alignment.

---

## 3. Why Strict Academic Isolation Matters

Keeping study guides completely decoupled from any specific application codebase prevents product jargon from polluting core CS reasoning. A reader studying graph shortest paths or distributed consensus gets timeless principles that transfer cleanly to any company or stack.

---

## Where to Go Next

- **Explore every folder →** [Codebase Tour](../../CODEBASE_TOUR.md)
- **Run a hands-on drill →** [Tutorial 01 — Implement, Test & Trace an Algorithm](../tutorials/01-implement-test-and-trace-an-algorithm.md)
- **Hub →** [Documentation Hub](../README.md)
