<div align="center">

# Socratic AI Tutor & Operator Playbook

**How to pair AI coding tools with computer science study without losing deep intuition — including the Single-Entrypoint rule, 3-tier routing, and session teardown.**

![Diataxis: How-To](https://img.shields.io/badge/Diataxis-How--To-0ea5e9.svg)
![Socratic](https://img.shields.io/badge/Mode-Socratic%20Mastery-6366f1.svg)

**Jump to:** &nbsp; [**📚 Docs Hub →**](../README.md) &nbsp;·&nbsp; [**🧭 Codebase Tour →**](../../CODEBASE_TOUR.md) &nbsp;·&nbsp; [**⚙️ Agent Setup →**](../agent-setup.md) &nbsp;·&nbsp; [**🧪 Tutorial →**](../tutorials/01-implement-test-and-trace-an-algorithm.md)

</div>

---

## 1. Single-Entrypoint Rule (One Active Window)

**Use `agy` (Antigravity) as your single default daily-driver entrypoint.** Never keep `agy`, `opencode`, and `gemini` CLI open as three simultaneous interactive terminals on the same repository — doing so splits your mental context and risks conflicting edits.

Operate in one of two clean modes:

1. **Pattern A — Default (Headless Delegation from `agy`):** Stay inside `agy` and invoke one-shot non-interactive commands (`opencode run -m ...` or `gemini -p "..."`) for fast edge-case generation, dry-run traces, or formatting checks. Each command finishes and exits immediately.
2. **Pattern B — Sequential Single-Window Handoff:** For an extended `$0` local study or Jest-test sprint, pause `agy`, record where you stopped in `HANDOFF.md`, open one `opencode` session, finish and exit `opencode`, then resume `agy`.

---

## 2. Deterministic End-of-Session Teardown

When your study or coding session ends, leave the machine clean:

1. Exit your active interactive TUI (`Ctrl+C` or `/exit`).
2. Save open study topics or branch pointers in `HANDOFF.md`.
3. Stop idle background daemons with one command (`ollama serve` and `opencode serve` stop cleanly; `gemini` CLI is stateless and exits automatically):

```bash
/tmp/split.sh teardown
```

They start back up automatically on demand when you run `/tmp/split.sh start` or invoke `opencode run`.

---

## 3. Three-Tier Routing for CS Study & Verification

| Tier | Tool & Model | Best CS & Principal Study Tasks | Cost / Quota |
| :--- | :--- | :--- | :--- |
| **T0 (Local / Free)** | `opencode run -m opencode/deepseek-v4.1-flash-free` or local `ollama/qwen2.5-coder:7b` | Boilerplate Jest test files, dry-run state tables, Markdown formatting and link checks | `$0` (saves primary quota) |
| **T1 (Fast Cloud)** | `gemini -p "..."` (Gemini Flash) | Adversarial test-case brainstorming, complexity spot-checks, glossary audits | Free-tier / low-cost pool |
| **T2 (Deep Reasoning)** | `agy` (Planning + Execution models) | Formal NP-completeness reductions, distributed consensus trade-offs, Principal RFC reviews | Primary quota (high-leverage work) |

---

## 4. Socratic Prompting Pattern (Use AI as a Coach, Not a Crutch)

When working through a hard problem in [`guides/cs-foundations/`](../../guides/cs-foundations/):

1. **Lock the solution away first:** Prompt the assistant with *"Act as a Socratic tutor. Do not write the final code yet. Critique my proposed loop invariant and give me one counterexample if it breaks."*
2. **Ask for adversarial inputs:** After your own code passes basic tests, ask for 3 boundary inputs (empty, skewed tree, integer overflow, cyclic graph) and add them to Jest.
3. **Explain back in 3 bullets:** Summarize the `Big-O` proof and failure mode in your own words before moving to the next topic.

---

## 5. Five Anti-Atrophy CS Mastery Habits

1. **State the invariant before coding:** If you cannot write the invariant in one sentence, you do not understand the algorithm yet.
2. **Derive `Big-O` time and space from first principles:** Count work per level or per state transition instead of memorizing table answers.
3. **Hand-trace a 5-element edge case:** Step through pointer or DP table updates on paper before running `npx jest`.
4. **Reconstruct one proof closed-book per week:** Pick a theorem from [Computational Theory from First Principles](../../guides/cs-foundations/computational_theory_from_first_principles.md) and prove it without peeking.
5. **Translate systems math for executives:** Practice turning one capacity calculation from [Principal Systems Breadth](../../guides/principal-engineering/principal_systems_breadth_guide.md) into a 3-bullet business trade-off using [Intuition-to-Executive Communication](../../guides/principal-engineering/principal_intuition_to_executive_communication_guide.md).

---

## Where to Go Next

- **Hands-On Exercise →** [Tutorial 01 — Implement, Test & Trace an Algorithm](../tutorials/01-implement-test-and-trace-an-algorithm.md)
- **Rigor Rules →** [Repository Conventions & Rigor Contract](../reference/repository-conventions-and-rigor-contract.md)
- **Hub →** [Documentation Hub](../README.md)
