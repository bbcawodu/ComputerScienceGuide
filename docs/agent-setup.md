<div align="center">

# Computer Science Guide — Focused Agent Setup

**Minimal, strictly isolated task contract for AI assistants tutoring algorithms, auditing guides, and writing Jest tests in this repository.**

![TypeScript](https://img.shields.io/badge/TypeScript-Jest%20Verified-3178C6.svg)
![Isolation](https://img.shields.io/badge/Boundary-Academic%20Isolation-6366f1.svg)

**Jump to:** &nbsp; [**📚 Docs Hub →**](./README.md) &nbsp;·&nbsp; [**🤖 AI Tutor Playbook →**](./how-to/ai-assisted-development.md) &nbsp;·&nbsp; [**📘 Rigor Reference →**](./reference/repository-conventions-and-rigor-contract.md)

</div>

---

## Hard Repository Invariants

1. **Strict Academic Isolation:** Never reference downstream product or platform repositories inside study guides or docs; keep every example general, mathematical, and self-contained.
2. **Zero Forward References & Symbol Discipline:** Define every mathematical notation, complexity bound (`Big-O`, `Big-Theta`, `Big-Omega`), and operator before first use; never overload one symbol with two meanings in the same chapter.
3. **Socratic First:** When the user is studying an algorithm or proof, offer invariant hints and edge-case counterexamples before handing over a full solution.
4. **Executable Proof:** Every code change under `algorithms/` or `guides/**/__tests__/` MUST pass `npx jest` before commit.
5. **Human Merge Gate:** Never push directly to `main` or merge PRs without explicit human approval.

---

## Verification Command

```bash
npx jest
```

---

## Where to Go Next

- **Socratic Workflow →** [AI-Assisted Study & Development Playbook](./how-to/ai-assisted-development.md)
- **Conventions →** [Repository Conventions & Rigor Contract](./reference/repository-conventions-and-rigor-contract.md)

End of setup file.
