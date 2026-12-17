<div align="center">

# Computer Science & Principal Engineering Guide

**Structured, test-backed computer science fundamentals, algorithmic TypeScript implementations, computational theory, and Principal systems engineering playbooks.**

![TypeScript](https://img.shields.io/badge/TypeScript-Algorithm%20Implementations-3178C6.svg?logo=typescript&logoColor=white)
![Jest Tested](https://img.shields.io/badge/Jest-Code%20%26%20Guide%20Tests-22c55e.svg)
![Organization](https://img.shields.io/badge/Structure-Hierarchical%20Tracks-0ea5e9.svg)

**Jump to:** &nbsp; [**🧮 CS Foundations →**](./guides/cs-foundations/algorithmic_problem_structures_study_guide.md) &nbsp;·&nbsp; [**♾️ Computational Theory →**](./guides/cs-foundations/computational_theory_from_first_principles.md) &nbsp;·&nbsp; [**🧊 Anti-Freeze Protocol →**](./guides/cs-foundations/anti-freeze-interview-prep-guide.md) &nbsp;·&nbsp; [**🏗️ Principal Systems →**](./guides/principal-engineering/principal_systems_breadth_guide.md) &nbsp;·&nbsp; [**📐 Executive RFCs →**](./guides/principal-engineering/principal_rfc_and_business_impact_guide.md) &nbsp;·&nbsp; [**🗣️ Intuition-to-Exec Comms →**](./guides/principal-engineering/principal_intuition_to_executive_communication_guide.md) &nbsp;·&nbsp; [**⚙️ Algorithms →**](./algorithms/)

</div>

> [!NOTE]
> Binding full-stack engineering specifications (`RFC-001`, `RFC-002`, `RFC-003`) live in the dedicated companion **`openclient-rfcs`** repository so study guides stay focused on computer science fundamentals and architectural reasoning.

---

## Repository Hierarchy

```text
ComputerScienceGuide/
├── README.md
├── algorithms/                                 # 14 TypeScript DSA topic folders + unit tests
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
    └── principal-engineering/                  # Systems breadth & technical strategy playbooks
        ├── principal_systems_breadth_guide.md
        └── principal_rfc_and_business_impact_guide.md
```

---

## Study Tracks

| Track | Guides & Code | Focus |
| :--- | :--- | :--- |
| **1. Algorithmic Problem Structures** | [Algorithmic Problem Structures](./guides/cs-foundations/algorithmic_problem_structures_study_guide.md) · [Algorithms (`algorithms/`)](./algorithms/) | Problem archetypes, invariants, complexity proofs, and Jest-verified TypeScript solutions |
| **2. Computational Theory** | [Computational Theory from First Principles](./guides/cs-foundations/computational_theory_from_first_principles.md) | Formal languages, automata, decidability, reductions, P/NP/NP-Completeness |
| **3. Interview Execution** | [Anti-Freeze Interview Prep Guide](./guides/cs-foundations/anti-freeze-interview-prep-guide.md) | Structured problem decomposition, invariant discovery, and verification checklists |
| **4. Principal Systems & Strategy** | [Principal Systems Breadth](./guides/principal-engineering/principal_systems_breadth_guide.md) · [Principal RFC & Business Impact](./guides/principal-engineering/principal_rfc_and_business_impact_guide.md) | Distributed systems trade-offs, capacity math, org alignment, and business-impact framing |

---

## Running Tests

```bash
# Execute all DSA unit tests and Markdown code-block verification suites
npx jest
```
