<div align="center">

# Computer Science & Principal Engineering Guide

**Structured, test-backed computer science fundamentals, algorithmic TypeScript implementations, computational theory, and Principal systems engineering playbooks.**

![TypeScript](https://img.shields.io/badge/TypeScript-Algorithm%20Implementations-3178C6.svg?logo=typescript&logoColor=white)
![Jest Tested](https://img.shields.io/badge/Jest-Code%20%26%20Guide%20Tests-22c55e.svg)
![Organization](https://img.shields.io/badge/Structure-Hierarchical%20Tracks-0ea5e9.svg)

**Jump to:** &nbsp; [**📚 Docs Hub →**](./docs/README.md) &nbsp;·&nbsp; [**🧭 Codebase Tour →**](./CODEBASE_TOUR.md) &nbsp;·&nbsp; [**🤖 AI Tutor Playbook →**](./docs/how-to/ai-assisted-development.md) &nbsp;·&nbsp; [**🧮 CS Foundations →**](./guides/cs-foundations/algorithmic_problem_structures_study_guide.md) &nbsp;·&nbsp; [**♾️ Computational Theory →**](./guides/cs-foundations/computational_theory_from_first_principles.md) &nbsp;·&nbsp; [**🏗️ Principal Systems →**](./guides/principal-engineering/principal_systems_breadth_guide.md) &nbsp;·&nbsp; [**⚙️ Algorithms →**](./algorithms/)

</div>

> [!NOTE]
> This repository stays 100% focused on computer science fundamentals, executable TypeScript algorithms, and Principal systems engineering reasoning. General software engineering standards live in the companion [Engineering RFCs](https://github.com/bbcawodu/engineering-rfcs) repository.

---

## Repository Hierarchy

```text
ComputerScienceGuide/
├── README.md
├── CODEBASE_TOUR.md                            # Guided map of all 14 DSA topics & 6 study guides
├── CONTRIBUTING.md
├── llms.txt                                    # Concise index for AI study assistants
├── docs/                                       # Diataxis hub, tutorial, Socratic AI playbook & rigor reference
│   ├── README.md
│   ├── agent-setup.md
│   ├── tutorials/01-implement-test-and-trace-an-algorithm.md
│   ├── how-to/ai-assisted-development.md
│   ├── reference/repository-conventions-and-rigor-contract.md
│   └── explanation/architecture-and-domain-model.md
├── algorithms/                                 # 14 TypeScript DSA topic folders + Jest unit tests
│   ├── arrays/
│   ├── binarySearch/
│   ├── bitManipulation/
│   ├── divideAndConquer/
│   ├── dynamicProgramming/
│   ├── graphs/
│   ├── hashMaps/
│   ├── linkedList/
│   ├── math/
│   ├── matrices/
│   ├── queues/
│   ├── stacks/
│   ├── trees/
│   ├── tries/
│   └── generalApproaches.txt
└── guides/
    ├── cs-foundations/                         # Study guides + executable Markdown code tests
    │   ├── algorithmic_problem_structures_study_guide.md
    │   ├── computational_theory_from_first_principles.md
    │   ├── anti-freeze-interview-prep-guide.md
    │   └── __tests__/
    └── principal-engineering/                  # Systems breadth, executive RFCs & comms playbooks
        ├── principal_systems_breadth_guide.md
        ├── principal_rfc_and_business_impact_guide.md
        └── principal_intuition_to_executive_communication_guide.md
```

---

## Study Tracks

| Track | Guides & Code | Focus |
| :--- | :--- | :--- |
| **1. Algorithmic Problem Structures** | [Algorithmic Problem Structures](./guides/cs-foundations/algorithmic_problem_structures_study_guide.md) · [Algorithms (`algorithms/`)](./algorithms/) | Problem archetypes, invariants, complexity proofs, and Jest-verified TypeScript solutions |
| **2. Computational Theory** | [Computational Theory from First Principles](./guides/cs-foundations/computational_theory_from_first_principles.md) | Formal languages, automata, decidability, reductions, P/NP/NP-Completeness |
| **3. Interview Execution** | [Anti-Freeze Interview Prep Guide](./guides/cs-foundations/anti-freeze-interview-prep-guide.md) | Structured problem decomposition, invariant discovery, and verification checklists |
| **4. Principal Systems & Strategy** | [Principal Systems Breadth](./guides/principal-engineering/principal_systems_breadth_guide.md) · [Principal RFC & Business Impact](./guides/principal-engineering/principal_rfc_and_business_impact_guide.md) · [Intuition-to-Executive Communication](./guides/principal-engineering/principal_intuition_to_executive_communication_guide.md) | Distributed systems trade-offs, capacity math, org alignment, and business-impact framing |

---

## Running Tests

```bash
# Execute all DSA unit tests and Markdown code-block verification suites
npx jest
```

---

## Where to Go Next

- **New learner or contributor?** Start at the [Documentation Hub](./docs/README.md) or [Codebase Tour](./CODEBASE_TOUR.md).
- **Studying with AI tools?** Read the [Socratic AI Tutor Playbook](./docs/how-to/ai-assisted-development.md).
- **Ready to code?** Follow [Tutorial 01 — Implement, Test & Trace an Algorithm](./docs/tutorials/01-implement-test-and-trace-an-algorithm.md).
