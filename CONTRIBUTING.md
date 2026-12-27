<div align="center">

# Contributing to Computer Science & Principal Engineering Guide

**Study-guide rigor, strict-TypeScript DSA verification, Mermaid/link hygiene, and companion engineering-org onboarding.**

[![TypeScript](https://img.shields.io/badge/TypeScript-Algorithm%20Implementations-3178C6.svg?logo=typescript&logoColor=white)](./algorithms/)
[![Jest Tested](https://img.shields.io/badge/Jest-Code%20%26%20Guide%20Tests-22c55e.svg)](#1-local-prerequisites--verification)
[![Engineering RFCs](https://img.shields.io/badge/Specs-engineering--rfcs-0ea5e9.svg)](https://github.com/bbcawodu/engineering-rfcs)

**Jump to:** &nbsp; [**📖 README →**](./README.md) &nbsp;·&nbsp; [**📚 Docs Hub →**](./docs/README.md) &nbsp;·&nbsp; [**🧭 Codebase Tour →**](./CODEBASE_TOUR.md) &nbsp;·&nbsp; [**🤖 AI Tutor Playbook →**](./docs/how-to/ai-assisted-development.md) &nbsp;·&nbsp; [**🧮 CS Foundations →**](./guides/cs-foundations/algorithmic_problem_structures_study_guide.md) &nbsp;·&nbsp; [**♾️ Computational Theory →**](./guides/cs-foundations/computational_theory_from_first_principles.md) &nbsp;·&nbsp; [**🏗️ Principal Systems →**](./guides/principal-engineering/principal_systems_breadth_guide.md) &nbsp;·&nbsp; [**⚙️ Algorithms →**](./algorithms/) &nbsp;·&nbsp; [**📐 Engineering RFCs ↗**](https://github.com/bbcawodu/engineering-rfcs)

</div>

---

## 1. Local Prerequisites & Verification

Install **Node.js `>= 22.18.0`** and **npm `>= 10`**, then run the TypeScript algorithm & guide test suite:

```bash
git clone https://github.com/bbcawodu/ComputerScienceGuide.git
cd ComputerScienceGuide
npm ci
npm test
```

---

## 2. Study-Guide Rigor & Formatting Standards

- **Zero Forward References & Symbol Discipline:** Define every mathematical symbol, operator (e.g., `:=`, `→ᵦ`, `⊢`), and abbreviation before first use; never collide two meanings on the same symbol in the same chapter.
- **Plain-Language Jargon Definitions:** Pair formal CS/systems terminology with concise intuition and concrete worked examples.
- **Copy-Paste Friendly Formatting:** Never place URLs or CLI commands inside Markdown tables; use bullet lists or fenced code blocks.
- **Mermaid & Link Hygiene:** Use supported Mermaid diagram types with quoted labels when parentheses/brackets appear, use relative sibling links (`./...`) for internal files, and verify external links point directly to authoritative target pages.
- **Algorithms Directory (`algorithms/`):** Keep every TypeScript implementation strictly typed with zero `: any` escape hatches, barrel `index.ts` exports, 1:1 behavioral `__tests__/<module>.test.ts` suites (with deterministic exemptions for barrels and pure type modules), and Jest unit tests covering boundary, empty, and worst-case inputs. Verify locally with `npm run verify` (`typecheck`, `lint`, `quality:check`, `doc:budget`, and `npm test`).

---

## 3. Companion Engineering Specifications

This repository is strictly a self-contained computer science study-guide and TypeScript DSA workspace — it does **not** publish npm packages or provision cloud infrastructure. General software engineering standards and executable RFC workflows live in the standalone companion repository:

- **Engineering RFCs (`CONTRIBUTING.md`):** [Engineering RFCs Contributing Guide](https://github.com/bbcawodu/engineering-rfcs/blob/main/CONTRIBUTING.md) (`v2.49` — `98` rules: `43` static / `55` semantic)

---

## Where to Go Next

- **Documentation Hub →** [Diataxis Study & Contributor Hub](./docs/README.md)
- **Socratic AI Workflow →** [AI-Assisted Study & Development Playbook](./docs/how-to/ai-assisted-development.md)
- **Codebase Map →** [Codebase Tour](./CODEBASE_TOUR.md)
