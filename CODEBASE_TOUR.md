<div align="center">

# Computer Science Guide — Deep Codebase Tour

**A 15-minute guided walkthrough of all 14 TypeScript algorithm modules, 6 formal study guides, and the Jest verification harness.**

![TypeScript](https://img.shields.io/badge/TypeScript-14%20DSA%20Topics-3178C6.svg)
![Jest Tested](https://img.shields.io/badge/Jest-Verified-22c55e.svg)

**Jump to:** &nbsp; [**📖 README →**](./README.md) &nbsp;·&nbsp; [**📚 Docs Hub →**](./docs/README.md) &nbsp;·&nbsp; [**🤖 AI Tutor Playbook →**](./docs/how-to/ai-assisted-development.md) &nbsp;·&nbsp; [**🧪 Tutorial →**](./docs/tutorials/01-implement-test-and-trace-an-algorithm.md)

</div>

---

## 1. Repository Map at a Glance

| Path | Contents | Best Starting Point |
| :--- | :--- | :--- |
| [`algorithms/`](./algorithms/) | 14 TypeScript DSA topic folders, Jest unit tests, and `generalApproaches.txt` | [`algorithms/generalApproaches.txt`](./algorithms/generalApproaches.txt) |
| [`guides/cs-foundations/`](./guides/cs-foundations/) | 3 deep CS guides plus executable Markdown tests in `__tests__/` | [Algorithmic Problem Structures](./guides/cs-foundations/algorithmic_problem_structures_study_guide.md) |
| [`guides/principal-engineering/`](./guides/principal-engineering/) | 3 Principal systems, RFC, and executive communication playbooks | [Principal Systems Breadth](./guides/principal-engineering/principal_systems_breadth_guide.md) |
| [`docs/`](./docs/README.md) | Diataxis hub, hands-on tutorial, Socratic AI playbook, and rigor reference | [Documentation Hub](./docs/README.md) |
| [`babel.config.js`](./babel.config.js) & [`package.json`](./package.json) | Babel TypeScript + Jest test runner configuration | [`package.json`](./package.json) |

---

## 2. Study Guides Deep-Dive Index

| Guide | Audience & Goal |
| :--- | :--- |
| [Algorithmic Problem Structures](./guides/cs-foundations/algorithmic_problem_structures_study_guide.md) | Master the core algorithmic patterns, loop invariants, and `Big-O` trade-offs |
| [Computational Theory from First Principles](./guides/cs-foundations/computational_theory_from_first_principles.md) | Build automata, grammars, Turing machines, decidability, and NP-completeness from axioms |
| [Anti-Freeze Interview Prep Guide](./guides/cs-foundations/anti-freeze-interview-prep-guide.md) | Execute structured problem-solving calmly under timed constraints |
| [Principal Systems Breadth](./guides/principal-engineering/principal_systems_breadth_guide.md) | Reason quantitatively about distributed storage, networking, reliability, and scale |
| [Principal RFC & Business Impact](./guides/principal-engineering/principal_rfc_and_business_impact_guide.md) | Frame technical proposals with measurable cost, risk, and organizational leverage |
| [Intuition-to-Executive Communication](./guides/principal-engineering/principal_intuition_to_executive_communication_guide.md) | Convert deep engineering intuition into concise, falsifiable executive decisions |

---

## 3. Verifying Code & Guides Locally

```bash
# Run all algorithm unit tests and guide code-block tests
npx jest
```

---

## Where to Go Next

- **Complete — you now have the full map of `ComputerScienceGuide`.**
- **Hands-On Exercise →** [Tutorial 01 — Implement, Test & Trace an Algorithm](./docs/tutorials/01-implement-test-and-trace-an-algorithm.md)
- **Study with AI safely →** [Socratic AI Tutor Playbook](./docs/how-to/ai-assisted-development.md)
- **Hub →** [Documentation Hub](./docs/README.md)
