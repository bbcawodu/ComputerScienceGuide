<div align="center">

# Computational Theory from First Principles

[<kbd>&nbsp;Guide Hub&nbsp;</kbd>](../../README.md) [<kbd>&nbsp;Notation Key&nbsp;</kbd>](#part-0-foundational-notation--the-symbol-to-logic-cheat-sheet) [<kbd>&nbsp;3D Space&nbsp;</kbd>](#part-1-the-three-dimensional-conceptual-space) [<kbd>&nbsp;Levels 0–9&nbsp;</kbd>](#part-2-climbing-the-expression-axis-levels-09) [<kbd>&nbsp;Master Table&nbsp;</kbd>](#part-3-master-reference-table-levels-09-across-all-three-axes) [<kbd>&nbsp;Takeaways&nbsp;</kbd>](#part-4-three-architectural-takeaways-for-software-engineers) [<kbd>&nbsp;Drills & Tests&nbsp;</kbd>](#part-5-active-recall-diagnostic-drills--executable-verification--closing-the-loop)

</div>

A bottom-up, first-principles map of logic, type theory, and computation organized inside a **3-dimensional conceptual space** (**Reference × Stratification × Expression**), climbing rung-by-rung from **Level 0 (Pure State Ontology)** to **Level 9 (Turing-Complete Computation)**—complete with executable TypeScript implementations, active-recall diagnostic drills, and automated Jest verification.

> **Companion References:** Pairs directly with the [Algorithmic Problem Structures Study Guide](./algorithmic_problem_structures_study_guide.md) (especially [Part 1](./algorithmic_problem_structures_study_guide.md#part-1-foundational-vocabulary--notation-problem-formulation--invariants-the-shared-language), [Part 7.3 Intractability](./algorithmic_problem_structures_study_guide.md#73-computational-intractability--complexity-regimes--recognizing-when-exact-fast-algorithms-cannot-exist), and [Part 9.6 Formal Methods](./algorithmic_problem_structures_study_guide.md#part-9-expanding-the-perspective-iii--fundamental-limits-duality--unifying-theory-reasoning-about-computation-itself)) and the [Anti-Freeze Interview & Spec-Reading Protocol](./anti-freeze-interview-prep-guide.md) (especially [Section 3: Handling Overloaded Notation](./anti-freeze-interview-prep-guide.md#3-study--spec-reading-anti-freeze-protocol-handling-ambiguous-or-contradictory-definitions)).

---

## Table of Contents
0. [Part 0: Foundational Notation — The Symbol-to-Logic Cheat Sheet](#part-0-foundational-notation--the-symbol-to-logic-cheat-sheet)
1. [Part 1: The Three-Dimensional Conceptual Space](#part-1-the-three-dimensional-conceptual-space)
2. [Part 2: Climbing the Expression Axis (Levels 0–9)](#part-2-climbing-the-expression-axis-levels-09)
3. [Part 3: Master Reference Table (Levels 0–9 Across All Three Axes)](#part-3-master-reference-table-levels-09-across-all-three-axes)
4. [Part 4: Three Architectural Takeaways for Software Engineers](#part-4-three-architectural-takeaways-for-software-engineers)
5. [Part 5: Active-Recall Diagnostic Drills & Executable Verification — Closing the Loop](#part-5-active-recall-diagnostic-drills--executable-verification--closing-the-loop)

---

## Part 0: Foundational Notation — The Symbol-to-Logic Cheat Sheet

* **Plain-Word Definition:** *(Colloquially: "logic symbol decoder.")* You do **not** need to memorize this page up front. Every symbol is grouped into **4 small families** with how to say it aloud, a 1-line everyday meaning, and a tiny concrete example you can read as plain English:

#### Family 1: Everyday Logic (Same Operators You Already Use in `if` Statements)

| Symbol & Say It Aloud | 1-Line Plain Meaning | Tiny Concrete Example | Read the Example Out Loud |
| :--- | :--- | :--- | :--- |
| `¬` — say **"not"** | Flips true to false, false to true (`!a`). | `¬isLoggedIn` | *"Not logged in."* |
| `∧` — say **"and"** | Both sides must be true (`a && b`). | `hasTicket ∧ isOver18` | *"Has a ticket AND is over 18."* |
| `∨` — say **"or"** | At least one side is true (`a \|\| b`). | `isAdmin ∨ isOwner` | *"Is an admin OR is the owner."* |
| `→` — say **"implies"** or **"maps to"** | "If left, then right" — or a function type `(a: A) => B`. | `isRaining → groundIsWet` | *"If it is raining, then the ground is wet."* |
| `↔` — say **"rewrites either way"** | Both sides mean the same thing; swap freely. | `x + 0 ↔ x` | *"`x + 0` and `x` can be swapped either way."* |
| `≡` — say **"is defined as"** | Shorthand nickname / type alias (`type Not<A> = ...`). | `¬A ≡ (A → ⊥)` | *"`¬A` is just shorthand for `A → ⊥`."* |

#### Family 2: Rules vs. Reality (What the Compiler Checks vs. What Is Actually True)

| Symbol & Say It Aloud | 1-Line Plain Meaning | Tiny Concrete Example | Read the Example Out Loud |
| :--- | :--- | :--- | :--- |
| `Γ` *(capital Gamma, "GAM-uh")* — say **"given notes"** | The folder of known facts or variable types in scope. | `Γ = {x: number, y: number}` | *"Our current symbol table says `x` and `y` are numbers."* |
| `φ` *(lowercase phi, "fye")* — say **"statement"** | Any single logical sentence or AST claim. | `φ = (x + 1 > x)` | *"The claim '`x + 1` is greater than `x`'."* |
| `⊢` *(turnstile)* — say **"proves (by rules)"** | Mechanical rules (like a type-checker) can derive the right side from the left. | `x: number ⊢ x + 1 : number` | *"Knowing `x` is a number, the compiler can prove `x + 1` is a number."* |
| `⊨` *(double turnstile)* — say **"is actually true in reality"** | Holds true in every real/math world where the left side is true. | `x > 5 ⊨ x > 0` | *"In every world where `x > 5`, it is genuinely true that `x > 0`."* |
| `⟹` — say **"therefore (outside the language)"** | Big meta-arrow connecting two whole proof/truth facts. | `(Γ ⊢ φ) ⟹ (Γ ⊨ φ)` | *"If the rules prove `φ`, then `φ` is genuinely true."* |
| `⟺` — say **"if and only if"** | Both big facts always match (both hold or both fail). | `(A ⊢ B) ⟺ (⊢ A → B)` | *"Proving `B` given `A` is the exact same as proving `A → B` directly."* |

#### Family 3: Sets, Loops & State Machines

| Symbol & Say It Aloud | 1-Line Plain Meaning | Tiny Concrete Example | Read the Example Out Loud |
| :--- | :--- | :--- | :--- |
| `∈` — say **"in"** | Item belongs to a set (`S.has(v)`). | `3 ∈ ℕ` | *"`3` is in the set of natural numbers."* |
| `×` — say **"cross"** *(all pairs)* | Every `(left, right)` pair (like a nested loop / SQL `CROSS JOIN`). | `{A, B} × {1, 2}` | *"All 4 pairs: `(A,1), (A,2), (B,1), (B,2)`."* |
| `∀` — say **"for every"** | Must hold for every item (`domain.every(...)`). | `∀n ∈ ℕ. n ≥ 0` | *"For every natural number `n`, `n` is at least `0`."* |
| `∃` — say **"there exists"** | Holds for at least one item (`domain.some(...)`). | `∃n ∈ ℕ. n + 2 = 5` | *"There exists a natural number `n` where `n + 2 = 5` (namely `3`)."* |
| `ℕ` *(blackboard-bold N, "the natural numbers")* | Counting numbers starting at zero: `{0, 1, 2, …}`. | `0, 1, 2 ∈ ℕ` | *"Non-negative whole numbers."* |
| `ℤ` *(blackboard-bold Z, "the integers")* | Positive, negative, and zero whole numbers: `{…, -1, 0, 1, …}`. | `-3 ∈ ℤ` | *"`-3` is an integer."* |
| `δ` *(lowercase delta, "DEL-tuh")* — say **"step function"** | Takes `(currentState, event)` and returns `nextState` (a reducer). | `δ("Locked", "Coin") = "Open"` | *"Starting in Locked, inserting a Coin moves to Open."* |
| `Σ` *(capital Sigma, "SIG-muh")* | Input alphabet (Level 1) or `[value, proof]` pair (Level 8). | `Σ = {"0", "1"}` | *"The only legal input characters are `'0'` and `'1'`."* |

#### Family 4: Functions, Types & Scaling Limits

| Symbol & Say It Aloud | 1-Line Plain Meaning | Tiny Concrete Example | Read the Example Out Loud |
| :--- | :--- | :--- | :--- |
| `λ` *(lowercase lambda, "LAM-duh")* — say **"function"** | Anonymous function binder (`(x) => body`). | `λx. x + 1` | *"The function that takes `x` and returns `x + 1`."* |
| `:=` — say **"replaced by"** | Inside `e[x := a]`, swap every free `x` in `e` with `a`. | `(x + 1)[x := 5] = 6` | *"Take `x + 1` and replace `x` with `5` to get `6`."* |
| `β` *(lowercase beta, "BAY-tuh")* — say **"function call step"** | Calling a lambda by plugging in its argument (`→ᵦ` = one call step). | `((λx. x + 1) 5) →ᵦ 6` | *"Passing `5` into `x => x + 1` reduces in one step to `6`."* |
| `Π` *(capital Pi, "pie")* — say **"dependent function"** | Function whose return *type* depends on the input *value* (Level 8). | `(n: ℕ) → Vec<n>` | *"Takes a number `n` and returns a vector of exact length `n`."* |
| `⊥` — say **"bottom / impossible"** | Empty type `never` (Level 4) or an infinite loop that never halts (Level 9). | `function crash(): ⊥` | *"A function that can never return a normal value."* |
| `⋅` — say **"times"** | Non-linear multiplication `x * y` (unlocks Gödel numbering at Level 8). | `x ⋅ y` | *"`x` multiplied by `y`."* |
| `O(f)` — say **"grows at most like `f`"** | Upper scaling ceiling on time or memory (always pair with worst/avg case). | `O(n)` scan | *"Work grows at most linearly with input size `n`."* |

> [!NOTE]
> **Scoped Symbol Overloads to Watch (per Anti-Freeze Section 3):** Three symbols carry context-scoped overloads across levels: **`Σ`** denotes a finite input alphabet in Level 1 and a dependent pair type in Level 8; **`⊥`** denotes logical absurdity (`never`) in Level 4 and non-termination in Level 9; and **`Π`** denotes a dependent function type in Level 8 (distinct from a computational problem tuple `Π = (𝒟, 𝒴, R, Φ)` — where `Φ`, capital Phi, pronounced "fye", is the query objective — in the companion Study Guide). For plain-code translations of proof vocabulary (`Prop` vs `Bool`, `Decidable`, `totality`, `soundness` vs `completeness`, `well-founded recursion`) and preventing recursive lookup rabbit holes, see [Family 4: Proof & Formal Logic Vocabulary](./anti-freeze-interview-prep-guide.md#family-4-proof--formal-logic-vocabulary--plain-code-equivalent) and the [90-Second / 1-Hop Definition-Decoding Rule](./anti-freeze-interview-prep-guide.md#the-90-second--1-hop-definition-decoding-rule).

---

## Part 1: The Three-Dimensional Conceptual Space

To build a rigorous mental model of logic and computation from first principles, we organize every concept inside a **3-dimensional conceptual space** spanned by **three orthogonal axes**: **Reference**, **Stratification**, and **Expression**.

### 1.1 Core Foundations: Standalone Definitions

Before assembling the 3D space, we define each fundamental concept independently—separating the poles of each axis, the components that generate Expressive Power, and the relational alignment checks (**Soundness** and **Completeness**).

#### 1. Form (Syntax) — *Reference Axis (Pole A)*
* **Plain-Word Definition:** *(Colloquially: "symbol shapes and rewrite rules.")* Pure structural representation—symbols, characters, abstract syntax trees (ASTs), grammatical rules, and mechanical rewrite steps (`⊢`).
* **Key Characteristic:** Form is completely blind to truth or real-world reference. It operates strictly by inspecting and rearranging symbol shapes according to deterministic rules, just like gears moving inside a mechanical calculator or a compiler checking AST structure.

#### 2. Meaning (Semantics) — *Reference Axis (Pole B)*
* **Plain-Word Definition:** *(Colloquially: "actual truth in a real or mathematical world.")* Mathematical truth, denotation, and interpretation inside an underlying world or model (`⊨`)—such as finite state sets (`Q`), boolean truth tables, the natural numbers (`ℕ`), or topological spaces.
* **Key Characteristic:** Meaning exists independently of symbols. Whether `2 + 2 = 4` holds in `ℕ` is an objective property of the mathematical structure, regardless of what notation or language we invent to describe it.

#### 3. Object-Level (Passive Data & Formulas) — *Stratification Axis (Pole A)*
* **Plain-Word Definition:** *(Colloquially: "inert data sitting in memory.")* Everything that sits *inside* the system as passive, inert subject matter at rest (`t = 0`)—stored values, type signatures, AST nodes, and unexecuted propositions (such as `A → B`) written in a notebook or held in memory.
* **Key Characteristic:** The Object-Level has zero agency. An object-level formula or state cannot inspect itself, fire an inference rule, or materialize a new fact on its own; to any meta-level engine, an object-level formula is just passive data.
* **Special Case (Statics):** In state-machine terms, the Object-Level at `t = 0` corresponds to **Statics**—an inert snapshot waiting to be acted upon.

#### 4. Meta-Level (Active Rules & Evaluators) — *Stratification Axis (Pole B)*
* **Plain-Word Definition:** *(Colloquially: "the engine or judge acting on the data.")* Everything that stands *above* the object language to inspect, transform, prove, or evaluate it across steps (`t₀ → t₁ → t₂`)—transition functions (`δ`), inference rules (`⊢`), `β`-reduction engines *(argument substitution, Level 2)*, compilers, and semantic truth evaluators (`⊨`).
* **Key Characteristic:** The Meta-Level is the engine of causality and judgment. It consumes object-level expressions or states as inputs and materializes new object-level outputs. (And when a meta-level rule is encoded back into data, it becomes object-level again—a process called **reification**.)
* **Special Case (Dynamics):** In state-machine terms, Meta-Level execution across time corresponds to **Dynamics**—the active causal transitions driving state changes.

#### 5. The Components of Expression (Expressive Power) — *Z-Axis*
* **Plain-Word Definition:** *(Colloquially: "how much the language can say—and what automation you give up to say it.")* Expressive Power (the Z-axis) is not a standalone primitive; it is a composite dimension generated by jointly scaling two underlying components:
  1. **Meta-Level Capacity (Rule & Evaluation Upgrade):** Expanding the power of the meta-level engine—moving from simple finite-state lookups (`δ`) to higher-order substitution (`β`-reduction, Level 2), quantifier instantiation (Level 7), and unbounded recursion (`fix`, Level 9).
  2. **Semantic Scope (World & Ontology Upgrade):** Expanding the richness of the mathematical worlds the system can characterize—moving from finite state sets (`Q`) to infinite natural numbers (`ℕ`), topological spaces, and partial computable domains.
* **Key Trade-Off:** Increasing either component allows the language to describe richer phenomena, but directly sacrifices automated **Decidability** *(the guarantee that a single algorithm always halts in finite time with a correct YES or NO answer for every legal input)*.

#### 6. Soundness (Requires Both Form and Meaning)
* **Plain-Word Definition:** *(Colloquially: "the proof checker never lies.")* A relational alignment property asserting that **Form never lies about Meaning**:

  `Γ ⊢ φ   ⟹   Γ ⊨ φ`
  *(Read aloud: "If our mechanical rules can prove `φ` from notes `Γ`, then `φ` is genuinely true in reality whenever `Γ` holds.")*

* **Why Both Are Required:** You cannot define Soundness inside Form alone (staring at symbol rules cannot tell you if they reflect reality) or inside Meaning alone. Soundness requires comparing a syntactic proof system (**Form**) against a semantic truth domain (**Meaning**) to guarantee that every conclusion produced by blind symbol-shuffling is genuinely true in the target world.

#### 7. Completeness (Requires Both Form and Meaning)
* **Plain-Word Definition:** *(Colloquially: "the proof checker can prove every true fact.")* A relational alignment property asserting that **Form is powerful enough to reach every truth in Meaning**:

  `Γ ⊨ φ   ⟹   Γ ⊢ φ`
  *(Read aloud: "If `φ` is genuinely true in reality whenever `Γ` holds, then our mechanical rules are strong enough to prove `φ` from `Γ`.")*

* **Why Both Are Required:** Like Soundness, Completeness is a bridge comparing both poles of the Reference axis. It tests whether a semantic world's truths (**Meaning**) can all be derived by a finite set of mechanical rules (**Form**). When Expression climbs past Peano arithmetic (Level 8), Gödel's Incompleteness Theorem proves that this bridge permanently breaks: Meaning outruns Form.

---

### 1.2 Assembling the 3D Conceptual Space (The 10-Story Building Model)

Think of computational theory as a **10-story building**:
- **Every single floor** has the exact same **4-room floorplan** (left/right = **Form vs. Meaning**; top/bottom = **Passive Data vs. Active Engine**).
- **Riding the elevator up** (**Z-Axis: Expression**, Floor 0 → Floor 9) upgrades the machinery on that floor so your language can express richer ideas—while trading away automatic "yes/no" guarantees (**Decidability**).

#### Diagram A — Inside Any Single Floor (2×2 Floorplan Grounded on `"3 + 4"`)

```mermaid
flowchart LR
    subgraph Form["X-AXIS: FORM (Symbols on Paper)"]
        OF["OBJECT x FORM (Passive Data): The string '3 + 4' or an AST node"]
        MF["META x FORM (Mechanical Rules): Parser and Type-Checker (Gamma |- e : Int)"]
        OF -->|"checked / rewritten by"| MF
    end

    subgraph Meaning["X-AXIS: MEANING (What It Stands For)"]
        OM["OBJECT x MEANING (Actual Value): The number 7 in math / RAM"]
        MM["META x MEANING (Execution / Truth): CPU or Evaluator turning '3 + 4' into 7 (|=)"]
        OM -->|"computed / verified by"| MM
    end

    OF ---|"Soundness: syntax matches value"| OM
    MF ---|"Completeness: rules match truth"| MM
```

#### Diagram B — Riding the Elevator Up (Z-Axis: Expression vs. Decidability)

```mermaid
flowchart BT
    L0["FLOOR 0 (Ground): Frozen State at t=0 - 100% Decidable O(1) - Holds one fixed snapshot"]
    L3["FLOORS 1-5 (Middle): Regex, SQL Filters, Context-Free Grammars - Decidable - Matches and parses, cannot loop forever"]
    L9["FLOOR 9 (Penthouse): Turing-Complete (C, TypeScript, Lambda + fix) - Undecidable - Computes anything, cannot decide Halting"]

    L0 -->|"Add transitions, memory, recursion"| L3
    L3 -->|"Add unbounded loops / self-reference (fix)"| L9
```

**The 3-Second "Elevator Test" (How to Locate Any Concept Instantly):**
- **Left vs. Right (X-Axis):** Am I looking at **text/symbols** (`"3 + 4"`) or the **real value/truth** (`7`)?
- **Passive vs. Active inside a floor (Y-Axis):** Is this **sitting still** (data/AST) or **doing work** (rules/compiler/runtime)?
- **Elevator Height (Z-Axis):** How much **expressive power** did I add—and which automatic guarantees (guaranteed halting, bug-freedom, equivalence checking) did I just trade away?

Slicing this 3D building horizontally at any fixed **Expression** floor produces the same **2×2 Floorplan**:

| Stratification / Reference | Form (Syntax — Symbols) | Meaning (Semantics — Reality) |
| :--- | :--- | :--- |
| **Object-Level** *(Passive Data / Statics)* | **Object-Language Syntax & Types** — e.g., `"3 + 4"`, ASTs, formulas `A → B` sitting at rest | **Mathematical Ontology & Values** — e.g., the number `7`, state sets `Q`, natural numbers `ℕ` |
| **Meta-Level** *(Active Rules / Dynamics)* | **Proof Theory & Rewriting (`⊢`)** — e.g., compiler type-checker, inference rules, `β`-reduction | **Runtime Evaluation & Entailment (`⊨`)** — e.g., CPU/evaluator stepping `δ`, truth evaluation |

---

### 1.3 Lewis Carroll's Tortoise Allegory: Object-Level vs. Meta-Level

In his 1895 dialogue *"What the Tortoise Said to Achilles,"* Lewis Carroll illustrates why a **Meta-Level inference rule** cannot be reduced to an **Object-Level formula**.

#### The Setup: State `S₀ = {A, B}` (Where `Z` Is Missing)
Achilles and the Tortoise examine a notebook containing two accepted premises, followed by a conclusion (`Therefore, Z`) that has **not yet been materialized** into the notebook's verified facts:
* **Premise A:** Things that are equal to the same are equal to each other.
* **Premise B:** The two sides of this Triangle are things that are equal to the same.
* **Therefore (Conclusion Z):** The two sides of this Triangle are equal to each other.

**What Achilles is asking:** Achilles wants the Tortoise to execute a **Meta-Level transition** (`step({ A, B }) -> { A, B, Z }`)—applying **Modus Ponens** *(the directed inference rule: given `X` and `X → Y`, materialize `Y`)* to materialize **Z** as a brand-new, standalone verified object in the state.

#### The Tortoise's Delay Tactic & Infinite Regress
The Tortoise accepts **A** and **B** as object-level facts, yet refuses to execute the meta-level rule to materialize **Z**:
1. **Appending Object-Level Premise C:** The Tortoise offers to write down a third conditional sentence as static object-level text:
   * **Premise C:** *"If A and B are true, then Z must be true"* — written formally as `(A ∧ B) → Z`.
2. **State `S₁ = {A, B, C}`:** Notice that **Z is still missing** as a standalone fact. Premise C is merely an **Object-Level material implication** (`→`) sitting in **Object-Level × Form**—an unevaluated **thunk** *(a zero-argument closure deferring computation)* that still requires a **Meta-Level rule** (Modus Ponens) to fire.
3. **Infinite Regress (`C, D, E, ...`):** Each time Achilles demands **Z**, the Tortoise appends another object-level conditional (**Premise D:** `((A ∧ B ∧ C) → Z)`, **Premise E**, ad infinitum), expanding object-level data forever while refusing to run the meta-level engine.

```mermaid
flowchart LR
    S0["START: State S0 = {A, B} (Z is missing)"]
    T1["TORTOISE (Object-Level Only): S1 = {A, B, C} - writes passive sentence '(A and B) -> Z'"]
    T2["INFINITE REGRESS: S2 = {A, B, C, D}, ... - Z is NEVER produced"]
    Ach["ACHILLES (Meta-Level Rule |-): Fires Modus Ponens -> New State {A, B, Z}"]

    S0 -->|"Refuses to run rule"| T1 -->|"Appends more passive text"| T2
    S0 -->|"Runs Meta-Rule"| Ach
```

#### What This Introduces: Tautologies & Context-Free Truth
* **Tautologies:** Every conditional rule the Tortoise appends—such as `(A ∧ (A → Z)) → Z`—is a **tautology**: an object-level formula that evaluates to `true` under every possible truth assignment.
* **Context-Free Truth (Syntactic Validity):** Why is Premise C guaranteed to hold without inspecting Euclidean geometry? Because its truth depends **purely on its grammatical shape**, not on the real-world meaning of triangles or equality. Whether `A` and `Z` talk about geometry, compilers, or fictional creatures, `((A ∧ B) → Z)` remains valid purely by structural form.

```typescript
// ============================================================================
// PART 1.3 CODE: The Tortoise's Infinite Regress vs. Achilles' Meta-Engine
// ============================================================================

type Fact = string;
type ThunkRule = () => Fact;

interface NotebookState {
  readonly facts: ReadonlySet<Fact>;
  readonly unevaluatedRules: readonly ThunkRule[];
}

// Initial state S_0 = { A, B } — notice that "Z" is NOT in facts yet.
const initialState: NotebookState = {
  facts: new Set(["A", "B"]),
  unevaluatedRules: [],
};

// ❌ THE TORTOISE (Stuck in Object-Level × Form):
// Appends Premise C, D, E... as passive object-level material implications (thunks)
// without ever executing Meta-Level Modus Ponens to materialize "Z" into `facts`.
function tortoiseAppendRule(state: NotebookState): NotebookState {
  const premiseC: ThunkRule = () => {
    if (state.facts.has("A") && state.facts.has("B")) return "Z";
    throw new Error("Premises missing");
  };
  return {
    facts: state.facts, // "Z" is STILL missing!
    unevaluatedRules: [...state.unevaluatedRules, premiseC],
  };
}

// ✅ ACHILLES (Executes Meta-Level × Form):
// Hardcoded meta-level transition engine (Modus Ponens) that consumes
// { A, B } and materializes "Z" as a first-class object-level fact.
function achillesExecuteStep(state: NotebookState): NotebookState {
  if (state.facts.has("A") && state.facts.has("B") && !state.facts.has("Z")) {
    const nextFacts = new Set(state.facts);
    nextFacts.add("Z"); // Materializes Z as a standalone object-level fact
    return {
      facts: nextFacts,
      unevaluatedRules: state.unevaluatedRules,
    };
  }
  return state;
}
```

---

### 1.4 Five Distinct Concepts Plotted on the 2D Plane (Reference × Stratification)

The Tortoise paradox sharpens the distinction between closely related concepts by placing each in its exact coordinate on the **Reference × Stratification** plane:

| Concept | Notation | 2D Plane Coordinates | Role & Behavior |
| :--- | :--- | :--- | :--- |
| **Material Implication** | `A → B` | **Object-Level × Form** *(Object-Language Syntax)* | A passive formula or boolean truth-table operator (<code>!A &#124;&#124; B</code>). Like Premise C in the Tortoise's notebook, it is inert data that cannot produce `B` on its own. |
| **Logical Implication** | `A ⊢ B` | **Meta-Level × Form** *(Meta-Language Deduction)* | An active syntactic judgment asserting that a mechanical proof engine can derive `B` from `A` via inference rules. |
| **Semantic Entailment** | `A ⊨ B` | **Meta-Level × Meaning** *(Model-Theoretic Truth)* | A semantic guarantee asserting that in **every mathematical world** where `A` holds true, `B` is forced to be true as well. |
| **Modus Ponens** | `A, A → B ⊢ B` | **Bridge: Object-Level → Meta-Level** *(Directed Elimination)* | The one-way meta-level operational rule that consumes object-level formulas `A` and `A → B` to materialize `B`. Cannot run backward. |
| **Algebraic Replacement** | `X = Y` | **Bidirectional Meta-Rewrite** *(Equational Substitution)* | An undirected, context-free substitution rule (`↔`). Unlike Modus Ponens, equals can replace equals symmetrically inside any nested sub-expression. |

---

### 1.5 TypeScript Demonstration: Form (`⊢`) vs. Meaning (`⊨`)

To see how **Form** and **Meaning** operate independently—and how **Soundness** and **Completeness** verify their alignment—we can build two separate meta-level engines in TypeScript over object-level implicational formulas (`P → Q`):

1. **The Meaning Engine (`semanticallyValid` / `⊨`):** Evaluates truth tables across all possible boolean worlds without knowing anything about axioms or proofs.
2. **The Form Engine (`verifyProof` / `⊢`):** Shuffles abstract syntax trees using only `axiomK`, `axiomS`, and `modusPonens` without knowing what `true` or `false` mean.

```typescript
// ============================================================================
// PART 1.5 CODE: Form (|-) vs. Meaning (|=) & Soundness/Completeness Check
// ============================================================================

// Object-Level Syntax (AST nodes)
type Prop =
  | { readonly kind: "Var"; readonly name: string }
  | { readonly kind: "Imp"; readonly from: Prop; readonly to: Prop };

const Var = (name: string): Prop => ({ kind: "Var", name });
const Imp = (from: Prop, to: Prop): Prop => ({ kind: "Imp", from, to });

function propEquals(a: Prop, b: Prop): boolean {
  if (a.kind !== b.kind) return false;
  if (a.kind === "Var" && b.kind === "Var") return a.name === b.name;
  if (a.kind === "Imp" && b.kind === "Imp") {
    return propEquals(a.from, b.from) && propEquals(a.to, b.to);
  }
  return false;
}

// ----------------------------------------------------------------------------
// 1. META-LEVEL MEANING ENGINE (Semantics: |=)
// Evaluates whether an object-level formula holds in ALL boolean worlds.
// ----------------------------------------------------------------------------
function collectVars(p: Prop, acc = new Set<string>()): Set<string> {
  if (p.kind === "Var") acc.add(p.name);
  else {
    collectVars(p.from, acc);
    collectVars(p.to, acc);
  }
  return acc;
}

function evalTruth(p: Prop, world: Record<string, boolean>): boolean {
  if (p.kind === "Var") return world[p.name];
  // Material implication truth table: !from || to
  return !evalTruth(p.from, world) || evalTruth(p.to, world);
}

function semanticallyValid(p: Prop): boolean {
  const vars = Array.from(collectVars(p));
  const totalWorlds = 1 << vars.length;
  for (let mask = 0; mask < totalWorlds; mask++) {
    const world: Record<string, boolean> = {};
    vars.forEach((v, idx) => {
      world[v] = Boolean((mask >> idx) & 1);
    });
    if (!evalTruth(p, world)) return false; // Found a counterexample world
  }
  return true; // Holds in every world (|= p)
}

// ----------------------------------------------------------------------------
// 2. META-LEVEL FORM ENGINE (Syntax: |-)
// Blind symbol-shuffling proof verifier using ONLY K, S, and Modus Ponens.
// ----------------------------------------------------------------------------
type ProofStep =
  | { readonly rule: "AxiomK"; readonly a: Prop; readonly b: Prop }
  | { readonly rule: "AxiomS"; readonly a: Prop; readonly b: Prop; readonly c: Prop }
  | { readonly rule: "ModusPonens"; readonly premiseIdx: number; readonly impIdx: number };

function verifyProof(steps: readonly ProofStep[]): Prop[] {
  const derived: Prop[] = [];

  for (const step of steps) {
    if (step.rule === "AxiomK") {
      // Shape: A -> (B -> A)
      derived.push(Imp(step.a, Imp(step.b, step.a)));
    } else if (step.rule === "AxiomS") {
      // Shape: (A -> (B -> C)) -> ((A -> B) -> (A -> C))
      derived.push(
        Imp(
          Imp(step.a, Imp(step.b, step.c)),
          Imp(Imp(step.a, step.b), Imp(step.a, step.c))
        )
      );
    } else if (step.rule === "ModusPonens") {
      // Directed bridge: given X and (X -> Y), materialize Y
      const x = derived[step.premiseIdx];
      const imp = derived[step.impIdx];
      if (!x || !imp || imp.kind !== "Imp" || !propEquals(x, imp.from)) {
        throw new Error("Invalid syntactic step: Modus Ponens shape mismatch");
      }
      derived.push(imp.to);
    }
  }
  return derived;
}

// Example: Syntactic derivation of (P -> P) without ever inspecting truth values
const P = Var("P");
const pImpP = Imp(P, P);

const identityProof: ProofStep[] = [
  // 0: (P -> ((P -> P) -> P)) -> ((P -> (P -> P)) -> (P -> P))
  { rule: "AxiomS", a: P, b: pImpP, c: P },
  // 1: P -> ((P -> P) -> P)
  { rule: "AxiomK", a: P, b: pImpP },
  // 2: (P -> (P -> P)) -> (P -> P)  [MP on 1 and 0]
  { rule: "ModusPonens", premiseIdx: 1, impIdx: 0 },
  // 3: P -> (P -> P)
  { rule: "AxiomK", a: P, b: P },
  // 4: P -> P  [MP on 3 and 2]
  { rule: "ModusPonens", premiseIdx: 3, impIdx: 2 },
];

const theorems = verifyProof(identityProof);
const provenFormula = theorems[theorems.length - 1]; // |- (P -> P)

// Soundness Check: Form proved `P -> P`, and Meaning confirms `|= (P -> P)`
const isSound = semanticallyValid(provenFormula); // true
```

---

## Part 2: Climbing the Expression Axis (Levels 0–9)

Now we climb the **Z-Axis (Expression)** one rung at a time. Each level upgrades **Meta-Level Capacity** and/or **Semantic Scope**, unlocking new concepts while crossing progressively sharper **Decidability Cliffs**:

```mermaid
flowchart BT
    R1["FLOOR 0-6a - FAST DECIDABLE (O(1) to Poly): L0 State | L1 DFAs | L3 Horn-SAT | L5a 2-SAT | L6a Diff-Logic"]
    R2["FLOOR 2-6b - INTRACTABLE DECIDABLE (NP / PSPACE / 2-EXP): L2 Simply Typed Lambda | L4 Intuitionistic | L5b 3-SAT | L6b Full Presburger"]
    R3["FLOOR 7 - SEMI-DECIDABLE (Halts iff Valid): First-Order Predicate Logic (Goedel Completeness; Church-Turing Undecidable)"]
    R4["FLOOR 8-9 - UNDECIDABLE & INCOMPLETE: L8 Peano Arithmetic (Goedel Incompleteness) | L9 Turing-Complete + fix (Halting / Rice)"]

    R1 -->|"Add branching / higher-order / full negation"| R2
    R2 -->|"Add For-All / There-Exists over infinite domains"| R3
    R3 -->|"Add multiplication (x * y) or unrestricted fix"| R4
```

---

### Level 0: Pure Object-Level State Ontology (Data at `t = 0`)

* **Why This Is the True Origin:** Before any meta-level transition can occur, an **initial state (`q₀`)** must exist in memory. At `t = 0`, the universe is purely **Object-Level**: a well-defined space of valid configurations with zero meta-level rules.
* **Syntactic Axioms (Form):** Set membership (`s ∈ Q`), initial state designation (`q₀ ∈ Q`), and structural identity (`s = s`).
* **Semantic World (Meaning):** A discrete, finite set of states `Q` (an exact universe where illegal combinations are unrepresentable).
* **Stratification Shift (Object-Level → Meta-Level):** Pure **Object-Level** (`t = 0` frozen snapshot; zero Meta-Level rules).
* **Decidability:** **Trivial / Decidable (`O(1)`)** — state validity is guaranteed by construction.

```typescript
// ============================================================================
// LEVEL 0: Pure Object-Level State Ontology (Discriminated Union vs. Boolean Soup)
// ============================================================================

// ❌ Tangled Boolean Flags: 2^3 = 8 combinations, 4 of which are contradictory
interface BrokenFetchState {
  isLoading: boolean;
  isSuccess: boolean;
  isError: boolean;
  data?: string;
}

// ✅ Exact State Space Q: Only valid object-level configurations exist at t = 0
type FetchState =
  | { readonly status: "idle" }
  | { readonly status: "loading" }
  | { readonly status: "success"; readonly data: string }
  | { readonly status: "error"; readonly error: string };

// Initial state q_0 ∈ Q exists before any input event arrives
const q0: FetchState = { status: "idle" };
```

---

### Level 1: External Meta-Level Transition Systems (DFAs & Term Rewriting)

* **What Changes:** We introduce an external **Meta-Level** engine (`δ: Q × Σ → Q`) or bidirectional **algebraic replacement** (`X = Y`) that sits strictly *above* the object-level state space to transform it.
* **Syntactic Axioms (Form):**
  * **Directed State Transition:** `s₁ →ˢ s₂` (applied via `switch (state)` so current object state dictates how incoming signals are interpreted).
  * **Bidirectional Algebraic Replacement:** `X = Y` (replacing equals with equals anywhere in an AST).
* **Semantic World (Meaning):** Deterministic Finite Automata (DFAs) and regular languages (Type-3 in the Chomsky Hierarchy).
* **Stratification Shift:** Strict separation between **Object-Level data** and **Meta-Level transition rules** (`t₀ → t₁ → t₂`); rules cannot be stored inside the data.
* **Decidability:** **Decidable in Linear Time (`O(n)`)** for DFAs; **Undecidable** for unrestricted string rewriting (Post's Word Problem).

```typescript
// ============================================================================
// LEVEL 1: External Meta-Level Engine (State-First Dispatch & Rewriting)
// ============================================================================

type FetchEvent =
  | { readonly type: "FETCH" }
  | { readonly type: "RESOLVE"; readonly data: string }
  | { readonly type: "REJECT"; readonly error: string };

// External meta-level transition function δ(state, input) -> nextState
function step(state: FetchState, event: FetchEvent): FetchState {
  switch (state.status) {
    case "idle":
      return event.type === "FETCH" ? { status: "loading" } : state;
    case "loading":
      if (event.type === "RESOLVE") return { status: "success", data: event.data };
      if (event.type === "REJECT") return { status: "error", error: event.error };
      return state;
    case "success":
    case "error":
      return event.type === "FETCH" ? { status: "loading" } : state;
  }
}

// Bidirectional Algebraic Replacement (X = Y): rewrites object-level ASTs
type Expr =
  | { readonly kind: "Num"; readonly val: number }
  | { readonly kind: "Var"; readonly name: string }
  | { readonly kind: "Add"; readonly left: Expr; readonly right: Expr };

function simplifyZero(expr: Expr): Expr {
  if (expr.kind !== "Add") return expr;
  const left = simplifyZero(expr.left);
  const right = simplifyZero(expr.right);
  if (right.kind === "Num" && right.val === 0) return left;
  if (left.kind === "Num" && left.val === 0) return right;
  return { kind: "Add", left, right };
}
```

---

### Level 2: Pure Implicational Logic (Simply Typed λ-Calculus & SKI Combinators)

* **What Changes:** **Internalization (Reification of Transitions).** Via the **Deduction Theorem** (`A ⊢ B  ⟺  ⊢ A → B` — *read aloud: "being able to prove `B` when handed `A` is the exact same as having a standalone function `A → B`"*), meta-level transitions are internalized as first-class object-level values (`A → B`) inside the language. *(This establishes the **Curry–Howard correspondence**: propositions are types, proofs are programs, and proof normalization is program evaluation—Study Guide Part 9.6.)*
* **Syntactic Axioms (Form):**
  * **K (Weakening):** `A → (B → A)` *(Read aloud: "Given `A`, ignore any extra input `B` and return `A` — `const K = a => _b => a`.")*
  * **S (Distribution):** `(A → (B → C)) → ((A → B) → (A → C))` *(Read aloud: "Pass the same shared input `a` into two functions `f` and `g`, then combine their outputs: `f(a)(g(a))`.")*
  * **Modus Ponens / β-Reduction:** `((λx. e) a) →ᵦ e[x := a]` *(Read aloud: "Call function `x => e` with argument `a` by replacing every free `x` in `e` with `a`.")*
* **Semantic World (Meaning):** Cartesian Closed Categories (CCCs) and pure functions over sets.
* **Stratification Shift:** Blurs the boundary—functions can now take other functions as object-level inputs and return functions as outputs (higher-order composition and currying).
* **Decidability:** **Decidable** (Type checking explicitly annotated terms is linear `O(|e|)`; type inhabitation / implicational provability is **PSPACE-complete** — *solvable in polynomial memory, believed strictly harder than `NP`*).

```typescript
// ============================================================================
// LEVEL 2: Pure Implicational Logic (SKI Combinators & Currying)
// ============================================================================

// K Combinator: A -> (B -> A)
const K = <A, B>(a: A) => (_b: B): A => a;

// S Combinator: (A -> (B -> C)) -> ((A -> B) -> (A -> C))
const S =
  <A, B, C>(f: (a: A) => (b: B) => C) =>
  (g: (a: A) => B) =>
  (a: A): C =>
    f(a)(g(a));

// Identity I = S K K : A -> A (derived purely from S and K)
const I = <A>(a: A): A => S<A, (b: A) => A, A>(K)(K)(a);

// Currying isomorphism: ((A, B) -> C) <---> (A -> (B -> C))
const curry =
  <A, B, C>(fn: (a: A, b: B) => C) =>
  (a: A) =>
  (b: B): C =>
    fn(a, b);

const uncurry =
  <A, B, C>(fn: (a: A) => (b: B) => C) =>
  (a: A, b: B): C =>
    fn(a)(b);
```

---

### Level 3: Positive Horn Logic (Conjunction & Forward Chaining)

* **What Changes:** Adds **Conjunction (`∧`)** so object-level rules can require multiple simultaneous premises to fire: `(A₁ ∧ A₂ ∧ ... ∧ Aₖ) → B`.
* **Syntactic Axioms (Form):** Conjunction Introduction (`A, B ⊢ A ∧ B`) and Elimination (`A ∧ B ⊢ A`, `A ∧ B ⊢ B`).
* **Semantic World (Meaning):** Least Herbrand Models (minimal fixed-point sets of reachable facts) and relational database tables.
* **Stratification Shift:** Multi-premise joins—a meta-level rule fires only when *all* required object-level preconditions exist in the database.
* **Decidability:** **Decidable in Linear Time (`O(N)`)** for propositional **Horn-SAT** *(Boolean Satisfiability restricted to Horn clauses, where `N` is total premise occurrences + facts)* via **Dowling–Gallier** queue propagation (mirroring Kahn's Topological Sort from Study Guide Example 7).

```typescript
// ============================================================================
// LEVEL 3: Positive Horn Logic (True Linear-Time O(N) Dowling-Gallier Solver)
// ============================================================================

interface HornClause {
  readonly premises: readonly string[]; // Body: A_1 ∧ A_2 ∧ ... ∧ A_k
  readonly conclusion: string;          // Head: B
}

function solveHornSAT(
  initialFacts: readonly string[],
  rules: readonly HornClause[]
): Set<string> {
  const known = new Set<string>(initialFacts);
  const queue: string[] = [...known];
  const watchers = new Map<string, number[]>();
  const remaining = new Int32Array(rules.length);

  for (let i = 0; i < rules.length; i++) {
    const uniquePremises = new Set(rules[i].premises);
    let unmet = 0;
    for (const p of uniquePremises) {
      if (!known.has(p)) {
        unmet++;
        let list = watchers.get(p);
        if (!list) {
          list = [];
          watchers.set(p, list);
        }
        list.push(i);
      }
    }
    remaining[i] = unmet;
    if (unmet === 0 && !known.has(rules[i].conclusion)) {
      known.add(rules[i].conclusion);
      queue.push(rules[i].conclusion);
    }
  }

  // Meta-level O(N) monotonic fixed-point propagation: each premise edge fires at most once
  let head = 0;
  while (head < queue.length) {
    const fact = queue[head++];
    const triggered = watchers.get(fact);
    if (!triggered) continue;
    for (const ruleIdx of triggered) {
      remaining[ruleIdx]--;
      if (remaining[ruleIdx] === 0) {
        const conclusion = rules[ruleIdx].conclusion;
        if (!known.has(conclusion)) {
          known.add(conclusion);
          queue.push(conclusion);
        }
      }
    }
  }
  return known;
}
```

---

### Level 4: Minimal & Intuitionistic Logic (Disjunction, Falsity & Constructive Witnesses)

* **What Changes:** Adds **Disjunction (`∨`)** (tagged unions) and **Absurdity (`⊥` / `never`)**. Negation is defined constructively as `¬A ≡ (A → ⊥)`.
* **Syntactic Axioms (Form):**
  * **Disjunction Intro/Elim:** Case-splitting on tagged unions (`Either<A, B>`).
  * **Ex Falso Quodlibet:** `⊥ → A` (from a contradiction, any type can be produced).
  * **Forward Contrapositive Only:** `(A → B) → (¬B → ¬A)` holds via function composition; reverse contrapositive (`¬¬A → A`) is **rejected**.
* **Semantic World (Meaning):** **Topological Spaces (Open Sets)** and **Kripke Worlds** (monotonically growing states of knowledge where boundary points can remain undecided).
* **Stratification Shift:** Eager object-level tagged-union branching (`Either`) vs. lazy contradiction closures (`A -> never`).
* **Decidability:** **Decidable (PSPACE-complete)** for propositional intuitionistic logic.

```typescript
// ============================================================================
// LEVEL 4: Constructive Logic (NAND Currying vs. Blocked De Morgan)
// ============================================================================

type Not<T> = (x: T) => never;

type Either<L, R> =
  | { readonly side: "left"; readonly value: L }
  | { readonly side: "right"; readonly value: R };

// ✅ Constructive Forward Contrapositive: (A -> B) -> ((B -> never) -> (A -> never))
const contrapositive =
  <A, B>(f: (a: A) => B) =>
  (notB: Not<B>): Not<A> =>
  (a: A) =>
    notB(f(a));

// ✅ Constructive NAND to Symmetric Implications (via Currying — no De Morgan needed):
// ¬(a ∧ b)  <===>  (a -> ¬b)  and  (b -> ¬a)
const nandToForwardImp =
  <A, B>(nand: (a: A, b: B) => never) =>
  (a: A): Not<B> =>
  (b: B) =>
    nand(a, b);

const nandToReverseImp =
  <A, B>(nand: (a: A, b: B) => never) =>
  (b: B): Not<A> =>
  (a: A) =>
    nand(a, b);

// ❌ Constructive De Morgan `nand -> Either<Not<A>, Not<B>>` is unprovable for
// generic <A, B> because `Either` demands an eager tag ("left" or "right") upfront.
```

---

### Level 5: Classical Propositional Logic (2-SAT → Full SAT)

* **What Changes:** Injects the **Law of Excluded Middle (`A ∨ ¬A`)** and **Double Negation Elimination (`¬¬A → A`)**, collapsing truth into two discrete values (`true` / `false`).
* **Syntactic Axioms (Form):**
  * **LEM:** `A ∨ ¬A`
  * **Double Negation Elimination:** `¬¬A → A` (unlocks full De Morgan's Laws and symmetric contrapositives).
  * **Resolution:** `(A ∨ B) ∧ (¬B ∨ C) ⊢ (A ∨ C)`.
* **Semantic World (Meaning):** Two-element **Boolean Algebra (`{0, 1}`)** and finite truth tables.
* **Stratification Shift:** Bidirectional constraint propagation (setting `a = true` forces `b = false`, and setting `b = true` forces `a = false`).
* **Decidability:** **Decidable in Linear Time (`O(V + E)`)** for **2-SAT** (Krom fragment); **Decidable, NP-Complete** for **3-SAT / Full SAT**.

```typescript
// ============================================================================
// LEVEL 5: Classical Propositional Logic (Linear-Time 2-SAT SCC Solver)
// ============================================================================

class TwoSATSolver {
  private readonly n: number;
  private readonly adj: number[][];
  private readonly revAdj: number[][];

  constructor(numVars: number) {
    this.n = numVars;
    this.adj = Array.from({ length: 2 * numVars }, () => []);
    this.revAdj = Array.from({ length: 2 * numVars }, () => []);
  }

  // Literal encoding: var i -> 2*i (true), 2*i + 1 (false)
  private litNode(v: number, isTrue: boolean): number {
    return isTrue ? 2 * v : 2 * v + 1;
  }

  private negNode(node: number): number {
    return node ^ 1;
  }

  // Adds clause (x ∨ y) as two symmetric contrapositive edges: (¬x -> y) and (¬y -> x)
  addClause(v1: number, isTrue1: boolean, v2: number, isTrue2: boolean): void {
    const x = this.litNode(v1, isTrue1);
    const y = this.litNode(v2, isTrue2);
    this.addEdge(this.negNode(x), y);
    this.addEdge(this.negNode(y), x);
  }

  // Convenience for NAND(v1, v2): ¬(v1 ∧ v2) <===> (¬v1 ∨ ¬v2)
  addNand(v1: number, v2: number): void {
    this.addClause(v1, false, v2, false);
  }

  private addEdge(u: number, v: number): void {
    this.adj[u].push(v);
    this.revAdj[v].push(u);
  }

  solve(): boolean[] | null {
    const visited = new Uint8Array(2 * this.n);
    const order: number[] = [];

    const dfs1 = (u: number) => {
      visited[u] = 1;
      for (const v of this.adj[u]) if (!visited[v]) dfs1(v);
      order.push(u);
    };

    for (let i = 0; i < 2 * this.n; i++) if (!visited[i]) dfs1(i);

    const comp = new Int32Array(2 * this.n).fill(-1);
    let cid = 0;

    const dfs2 = (u: number) => {
      comp[u] = cid;
      for (const v of this.revAdj[u]) if (comp[v] === -1) dfs2(v);
    };

    for (let i = order.length - 1; i >= 0; i--) {
      const u = order[i];
      if (comp[u] === -1) {
        dfs2(u);
        cid++;
      }
    }

    const assignment = new Array<boolean>(this.n);
    for (let i = 0; i < this.n; i++) {
      // Contradiction check: x and ¬x in same Strongly Connected Component
      if (comp[2 * i] === comp[2 * i + 1]) return null;
      // Reverse topological order assigns true if ¬x's SCC finishes before x's SCC
      assignment[i] = comp[2 * i] > comp[2 * i + 1];
    }
    return assignment;
  }
}
```

---

### Level 6: Quantifier-Free First-Order Theories (Decidable SMT — *Satisfiability Modulo Theories*)

* **What Changes:** Replaces opaque boolean atoms with structured domain predicates—**Equality with Uninterpreted Functions (EUF)** and **Linear Integer Arithmetic (Presburger Arithmetic)**—while strictly banning non-linear multiplication (`x ⋅ y`).
* **Syntactic Axioms (Form):**
  * **Congruence:** `x = y → f(x) = f(y)`
  * **Linear Addition / Difference Constraints:** `x + 0 = x`, `x - y ≤ c`.
* **Semantic World (Meaning):** Unbounded integers (`ℤ, +`) and algebraic term algebras without multiplication.
* **Stratification Shift:** Specialized meta-level theory solvers (Union-Find congruence closure and shortest-path negative-cycle detection).
* **Decidability:** **Decidable** (Polynomial for Difference Logic via Bellman-Ford; double-exponential worst-case for full Presburger Arithmetic).

```typescript
// ============================================================================
// LEVEL 6: Decidable SMT Theory (Difference Logic: x - y <= c via Bellman-Ford)
// ============================================================================

interface DiffConstraint {
  readonly x: number; // Variable index x
  readonly y: number; // Variable index y
  readonly c: number; // Constraint: x - y <= c
}

function solveDifferenceLogic(
  numVars: number,
  constraints: readonly DiffConstraint[]
): number[] | null {
  // Rewrites (x - y <= c) as shortest-path edge y -> x with weight c
  const dist = new Array<number>(numVars).fill(0);

  for (let i = 0; i < numVars; i++) {
    let updated = false;
    for (const { x, y, c } of constraints) {
      if (dist[y] + c < dist[x]) {
        dist[x] = dist[y] + c;
        updated = true;
        // Negative cycle on iteration numVars proves constraints are contradictory
        if (i === numVars - 1) return null;
      }
    }
    if (!updated) break;
  }
  return dist;
}
```

---

### Level 7: First-Order Predicate Logic (FOL)

* **What Changes:** Adds **Universal (`∀`) and Existential (`∃`) Quantifiers** ranging over individual objects in an infinite domain.
* **Syntactic Axioms (Form):**
  * **Universal Instantiation:** `(∀x. P(x)) → P(t)` *(Read aloud: "If rule `P` holds for EVERY item `x`, then it definitely holds for this specific item `t`.")*
  * **Existential Generalization:** `P(t) → (∃x. P(x))` *(Read aloud: "If rule `P` holds for this specific item `t`, then THERE EXISTS at least one item where `P` holds.")*
* **Semantic World (Meaning):** Tarskian first-order structures `M = (D, I)` consisting of a domain set `D` and interpretation function `I` for relations and functions.
* **Stratification Shift:** Meta-level term instantiation—substituting concrete object terms `t` into quantified templates can generate infinitely many ground instances.
* **Decidability:** **Semi-Decidable** (Gödel's Completeness Theorem: halts if a statement is valid, but may search forever if invalid).

```typescript
// ============================================================================
// LEVEL 7: First-Order Logic (Finite Domain Tarskian Model Evaluator)
// ============================================================================

type FOLFormula<D> =
  | { readonly kind: "Pred"; readonly eval: (env: Record<string, D>) => boolean }
  | { readonly kind: "Not"; readonly body: FOLFormula<D> }
  | { readonly kind: "Imp"; readonly from: FOLFormula<D>; readonly to: FOLFormula<D> }
  | { readonly kind: "ForAll"; readonly varName: string; readonly body: FOLFormula<D> }
  | { readonly kind: "Exists"; readonly varName: string; readonly body: FOLFormula<D> };

function evalFOL<D>(
  formula: FOLFormula<D>,
  domain: readonly D[],
  env: Record<string, D> = {}
): boolean {
  switch (formula.kind) {
    case "Pred":
      return formula.eval(env);
    case "Not":
      return !evalFOL(formula.body, domain, env);
    case "Imp":
      return !evalFOL(formula.from, domain, env) || evalFOL(formula.to, domain, env);
    case "ForAll":
      return domain.every((val) =>
        evalFOL(formula.body, domain, { ...env, [formula.varName]: val })
      );
    case "Exists":
      return domain.some((val) =>
        evalFOL(formula.body, domain, { ...env, [formula.varName]: val })
      );
  }
}
```

---

### Level 8: Peano Arithmetic, Higher-Order Logic & Dependent Type Theory

* **What Changes:** Adds **Multiplication (`x ⋅ y`)**, **Mathematical Induction**, and **Dependent Types (`Π` and `Σ`)** where types can depend on runtime values. Crucially, with `+` and `⋅`, arithmetic can **arithmetize** its own meta-level syntax (Gödel numbering).
* **Syntactic Axioms (Form):**
  * **Multiplication:** `x ⋅ 0 = 0`, `x ⋅ S(y) = (x ⋅ y) + x` *(Read aloud: "Multiplying by 0 gives 0; multiplying by `y + 1` is `x * y` plus one more `x`.")*
  * **Induction Schema:** `(P(0) ∧ ∀n. (P(n) → P(n + 1))) → ∀n. P(n)` *(Read aloud: "If domino `0` falls, AND every falling domino `n` knocks over `n + 1`, then ALL dominoes fall.")*
  * **Dependent Function Type (`Π`):** `(x : A) → B(x)` *(Read aloud: "Takes a value `x` of type `A` and returns a result whose type `B(x)` depends on `x` — e.g., `makeArray(5)` returns a `Vec<5>`.")*
* **Semantic World (Meaning):** The Standard Model of Arithmetic (`ℕ, +, ⋅`) and Homotopy / Martin-Löf Type Theory universes.
* **Stratification Shift:** **Self-Reflection / Arithmetization**—meta-level proofs and syntax trees are encoded as object-level numbers (`ℕ`), collapsing the boundary between meta-level provability and object-level truth.
* **Decidability:** **Undecidable & Incomplete** for Peano Arithmetic (Gödel's Incompleteness Theorem); **Type Checking is Decidable** while **Proof Search is Undecidable** in Dependent Type Theory (Lean / Coq / Agda).

```typescript
// ============================================================================
// LEVEL 8: Peano Induction & Type-Level Dependent Vectors
// ============================================================================

// Peano Natural Numbers & Constructive Induction Principle
type Nat = { readonly kind: "Zero" } | { readonly kind: "Succ"; readonly prev: Nat };
const Zero: Nat = { kind: "Zero" };
const Succ = (prev: Nat): Nat => ({ kind: "Succ", prev });

function natInduction<P>(base: P, step: (n: Nat, ih: P) => P, target: Nat): P {
  if (target.kind === "Zero") return base;
  return step(target.prev, natInduction(base, step, target.prev));
}

// Type-Level Peano Addition & Length-Indexed Vector Vec<T, N>
type TZero = { readonly tag: "0" };
type TSucc<N> = { readonly tag: "S"; readonly prev: N };

type Add<A, B> = A extends TZero
  ? B
  : A extends TSucc<infer P>
    ? TSucc<Add<P, B>>
    : never;

type Vec<T, N> = N extends TZero
  ? readonly []
  : N extends TSucc<infer P>
    ? readonly [T, ...Vec<T, P>]
    : never;

function appendVec<T, N, M>(xs: Vec<T, N>, ys: Vec<T, M>): Vec<T, Add<N, M>> {
  return [...xs, ...ys] as unknown as Vec<T, Add<N, M>>;
}
```

#### Level 8b: Total Coupled Registries — Spans vs. Cospans/Pullbacks & Closed-World Domain Closure (Lean 4 Bridge)

* **Plain-Word Definition:** *(Colloquially: "one shared key ring for every paired table.")* Suppose a system maintains two lookup tables that must stay in lockstep—for example, a table of `routes` and a table of `loaders`, or a table of `errorCodes` and a table of `httpStatuses`. Instead of letting each table invent its own string keys independently (which lets keys drift apart), you lock **both** tables to one sealed, finite key type `K` so every key is guaranteed to have an entry on both sides.
* **Concrete Anchor First:** Imagine 3 API error codes (`"AUTH_EXPIRED"`, `"NOT_FOUND"`, `"RATE_LIMITED"`).
  * **Separate String Maps (Drift Risk):** `httpStatusMap` has 3 entries, while `retryPolicyMap` has only 2 entries (`"RATE_LIMITED"` was forgotten). A runtime lookup for `"RATE_LIMITED"` in `retryPolicyMap` returns `undefined` and crashes in production.
  * **Total Coupled Registry (Zero Drift):** Both tables are total functions from the exact same finite union `K = "AUTH_EXPIRED" | "NOT_FOUND" | "RATE_LIMITED"`. Forgetting `"RATE_LIMITED"` in either table is a compile-time error.

##### Spans vs. Cospans & Pullbacks (Why Arrow Direction Matters)

* **Span (`A ← K → B`) — The Coupled-Registry Pattern:**
  * **Formal Definition:** A **span** over objects `A` and `B` is a single apex object `K` equipped with two total projection functions `a : K → A` and `b : K → B`.
  * *(Read aloud: "One central key set `K` points outward into `A` and outward into `B`, giving every key `k` in `K` both an `a(k)` and a `b(k)`.")*
  * Because `a` and `b` are **total** functions on `K`, there is no such thing as a key in `K` with a missing `A` or a missing `B`.
* **Cospan (`A → K ← B`) & Pullback (`A ×_K B`) — The Drift-Repair Pattern:**
  * **Formal Definition:** A **cospan** is two independent morphisms `f : A → K` and `g : B → K` pointing *into* a shared key space `K`. Its **pullback** is the fibered product `A ×_K B = { (x, y) ∈ A × B | f(x) = g(y) }` (where `∈`, pronounced *"in"*, marks set membership and `×`, pronounced *"cross"*, forms ordered pairs).
  * *(Read aloud: "Two separate tables `A` and `B` each tag their rows with keys in `K`; the pullback joins only the pairs `(x, y)` whose keys match, dropping or exposing unmatched orphans.")*
  * In practice, two separate `Map<string, ...>` registries form a cospan: you only discover missing handlers when a runtime lookup fails or a CI script computes the pullback join `O(|A| + |B|)` to flag orphans.

```mermaid
flowchart LR
  subgraph Span["Span (Total Coupled Registry): Missing Handlers Unrepresentable"]
    SA["Table A (e.g., Routes)"]
    SK["Closed Key Type K"]
    SB["Table B (e.g., Loaders)"]
    SK -->|"a : K -> A (total)"| SA
    SK -->|"b : K -> B (total)"| SB
  end

  subgraph Cospan["Cospan + Pullback: Independent Tables Can Drift"]
    CA["Table A (f : A -> K)"]
    CK["Open Key Space K (strings)"]
    CB["Table B (g : B -> K)"]
    CA -->|"f (may miss keys)"| CK
    CB -->|"g (may miss keys)"| CK
  end
```

##### Closed-World Domain Closure (CWA vs. OWA)

* **Open-World Assumption (OWA):** Unlisted keys mean *"unknown / might exist elsewhere."* A `Map<string, Handler>` is open-world—the type system cannot tell whether `"BILLING_TIMEOUT"` is intentionally omitted or accidentally forgotten.
* **Closed-World Domain Closure (CWA):** The key type `K` is **sealed and exhaustive**—every legal key in the domain is enumerated in `K`, and every coupled table must cover `100%` of `K`.
* **Quantitative Payoff:** Replacing `O(|A| + |B|)` runtime/CI pullback reconciliation with a closed-world span shifts missing-handler detection from **post-deploy incident debugging** to **`O(1)` compile-time type-checking**, reducing unhandled-key production failures for registered variants to **0**.
* **Callsite Semantic Provenance:** Sealing key domain `K` and referencing members through `K` (rather than raw literals) embeds domain membership, closed cardinality, and canonical provenance directly at every callsite, eliminating cross-module symbol lookup for both human readers and automated agents.

##### Cross-Domain Software Engineering Map

| Domain | Coupled Pair (`A <-> B`) | Closed Key `K` | Failure Prevented by Span + Closure |
| :--- | :--- | :--- | :--- |
| **Frontend** | `routes <-> loaders` | `RouteId` union | Navigating to a route whose data loader was never registered |
| **Frontend** | `nav <-> routes` | `NavItemId` / `RouteId` | Dead sidebar links pointing to removed or renamed routes |
| **Backend / Distributed** | `error codes <-> recovery/HTTP` | `DomainErrorCode` enum | Returning `500` or guessing retryability on an unmapped error |
| **Backend / Distributed** | `events <-> decoders` | `EventType` tag union | Dropping or crashing on wire events lacking a schema decoder |
| **Backend / Distributed** | `IAM actions <-> scopes` | `ActionId` enum | Deploying an endpoint action without a least-privilege scope |
| **Databases** | `child.fk <-> parent.pk` | Referenced primary key set | Orphaned foreign-key rows violating referential integrity |
| **CLIs** | `subcommands <-> parsers & handlers` | `CommandName` union | Help text advertising a subcommand with no parser or handler |
| **State Machines** | `(state, event) <-> transition & view` | `State × Event` pairs | Reachable state `q ∈ Q` with no `δ` handler or UI renderer |

##### Dependent-Type Lean 4 Bridge (Making Missing Handlers Unrepresentable)

In **Level 8 Dependent Type Theory** (such as Lean 4), we pair a finite closed-world key type `K` (witnessed by `[Fintype K]`) with two total functions `(a : K → A)` and `(b : K → B)` inside a single dependent record:

```lean
-- Level 8 Lean 4 Bridge: Total Coupled Registry as a Span over Fintype K
-- Locking both tables to one closed key type K makes missing handlers unrepresentable.
structure CoupledRegistry (K A B : Type) [Fintype K] where
  a : K → A
  b : K → B

-- Equivalence of domains holds by construction: every k : K has both (a k) and (b k).
def lookupPair {K A B : Type} [Fintype K]
    (reg : CoupledRegistry K A B) (k : K) : A × B :=
  (reg.a k, reg.b k)
```

* *(Read aloud: "Given a finite type `K` (`[Fintype K]`) and total maps `a : K -> A` and `b : K -> B`, every key `k` of type `K` produces a guaranteed `(A, B)` pair—so omitting any key in either table fails type-checking.")*
* **TypeScript Approximation (`Record<K, A>` + `Record<K, B>`):** While TypeScript lacks full dependent `[Fintype K]` witnesses, locking both tables to a finite string-literal union `K` via `Record<K, A>` and `Record<K, B>` enforces the same **span** invariant at compile time, whereas `Map<string, A>` and `Map<string, B>` fall back to a **cospan** requiring runtime pullback reconciliation:

```typescript
// ============================================================================
// LEVEL 8b: Total Coupled Registry (Span) vs. Cospan Pullback Reconciliation
// ============================================================================

type CoupledSpan<K extends string, A, B> = {
  readonly a: Readonly<Record<K, A>>;
  readonly b: Readonly<Record<K, B>>;
};

function lookupSpanPair<K extends string, A, B>(
  span: CoupledSpan<K, A, B>,
  key: K
): readonly [A, B] {
  return [span.a[key], span.b[key]];
}

function reconcileCospanPullback<A, B>(
  tableA: ReadonlyMap<string, A>,
  tableB: ReadonlyMap<string, B>
): {
  readonly matched: ReadonlyMap<string, readonly [A, B]>;
  readonly missingInB: readonly string[];
  readonly missingInA: readonly string[];
} {
  const matched = new Map<string, readonly [A, B]>();
  const missingInB: string[] = [];
  const missingInA: string[] = [];

  for (const [key, valA] of tableA.entries()) {
    const valB = tableB.get(key);
    if (valB !== undefined) {
      matched.set(key, [valA, valB]);
    } else {
      missingInB.push(key);
    }
  }
  for (const key of tableB.keys()) {
    if (!tableA.has(key)) {
      missingInA.push(key);
    }
  }
  return { matched, missingInB, missingInA };
}
```

#### Level 8c: Stratification Hierarchies & Stage-2 Bootstrapping Fixed Points (Tarski, Russell, Lean 4)

* **Plain-Word Definition:** *(Colloquially: "a rulebook cannot grade itself—and a new compiler must prove it can compile and pass its own checks.")* **Stratification** splits logic, types, and tools into numbered shelves (`0, 1, 2, …`) so a lower shelf never tries to contain or validate itself. **Stage-2 Bootstrapping** applies that same discipline across time: a trusted old tool (`Stage 0`) builds a new tool (`Stage 1`), and the new tool must then validate its own source (`Stage 2`) to reach a **fixed point**.
* **Concrete Anchor First:** Why can a single flat level break?
  * **Liar Paradox (Natural Language):** Consider the sentence `S = "This sentence is false."` If `S` is true, then what it says is right, so `S` is false. If `S` is false, then it is true. The bug is **self-reference**—allowing a sentence to talk about its own truth value on the same level.
  * **Russell's Paradox (Naive Sets):** Define the set `R = { x | x ∉ x }` (where `∉`, pronounced *"not in"*, means non-membership: *"the set of all sets that do not contain themselves"*). Asking *"is `R ∈ R`?"* yields `R ∈ R ⟺ R ∉ R`—an instant contradiction.

##### Tarski, Russell & Lean 4 Universe Stratification (`Type 0 : Type 1 : Type 2`)

* **Tarski's Object / Metalanguage Hierarchy:** Alfred Tarski resolved the Liar Paradox by banning any language `L₀` from containing its own truth predicate `True₀`. Truth for `L₀` can only be defined in a strictly higher **metalanguage** `L₁`, truth for `L₁` in `L₂`, and so on (`L₀ ⊂ L₁ ⊂ L₂ …`).
* **Russell's Type Hierarchy:** Bertrand Russell resolved `R = { x | x ∉ x }` by assigning every value a **type level**: individuals at `Level 0`, sets of individuals at `Level 1`, sets of sets at `Level 2`. Asking `x ∈ x` becomes a **type error** before it can ever become a paradox.
* **Lean 4 Universe Hierarchy (`Type 0 : Type 1 : Type 2`):** Dependent type theories such as Lean 4 generalize Russell's levels into an infinite, acyclic tower of **universes** (`Type u : Type (u + 1)`):
  * `Nat : Type 0` *(ordinary data types live in `Type 0`)*
  * `Type 0 : Type 1` *(the type of all small types lives one shelf up in `Type 1`)*
  * `Type 1 : Type 2` *(and so on—preventing `Type : Type`, which is inconsistent via Girard's Paradox)*

```lean
-- Level 8c Lean 4 Example: Acyclic Universe Stratification
-- Every universe lives strictly one level below its parent: Type 0 : Type 1 : Type 2
def smallValue : Nat := 42              -- 42 : Nat, and Nat : Type 0
def smallType  : Type 0 := Nat          -- Type 0 : Type 1
def metaType   : Type 1 := Type 0       -- Type 1 : Type 2

-- Polymorphic identity across any universe level u (never Type u : Type u)
def idUniverse.{u} {A : Type u} (x : A) : A := x
```

* *(Read aloud: "`Nat` sits in `Type 0`, `Type 0` sits in `Type 1`, and `Type 1` sits in `Type 2`—each shelf only holds items from lower shelves, so no type can ever contain itself.")*

##### Stage-0 / Stage-1 / Stage-2 Bootstrapping Fixed Points

How do you upgrade a **self-hosting compiler, linter, or code generator** without circular trust? You climb a 3-stage **bootstrapping ladder** until the new tool validates its own source and outputs:

1. **Stage 0 (Trusted Seed):** An existing, already-verified tool `Check_old` compiles or validates the new source `Source_new` to produce `Tool_new` (`Check_new`).
2. **Stage 1 (Self-Host):** Run the newly built `Tool_new` on `Source_new` to produce `Tool_new'`, and run `Check_new` on `Source_new`.
3. **Stage 2 (Fixed-Point Verification):** Confirm two invariants hold with **zero drift**:
   * **Self-Validation Fixed Point:** `Check_new(Source_new) = PASS` *(Read aloud: "The new checker accepts its own source code.")*
   * **Generator / Validator Fixed Point:** `Validate(Generate(x)) = PASS` *(Read aloud: "Every artifact emitted by the new generator passes the new validator.")*
   * For deterministic compilers, `Tool_new'` and `Tool_new` are bit-for-bit identical (`Tool_new' ≡ Tool_new`), proving the build has reached a stable fixed point.

```mermaid
flowchart LR
  S0["Stage 0 (Trusted Seed): Check_old(Source_new) -> Check_new"]
  S1["Stage 1 (Self-Host): Check_new(Source_new) -> Check_new'"]
  S2["Stage 2 (Fixed Point): Check_new(Source_new) = PASS and Validate(Generate(x)) = PASS"]
  S0 -->|"Produces new checker/generator"| S1 -->|"Reaches stable fixed point"| S2
```

* **Quantitative Payoff:** Skipping Stage-2 fixed-point verification leaves a **1-release blind spot** where `Tool_new` can pass `Check_old` yet reject its own source or emit outputs that fail `Validate`—breaking the very next build. Enforcing `Check_new(Source_new) = PASS` and `Validate(Generate(x)) = PASS` catches self-hosting regressions in **`O(1)` CI gate** before merge rather than after release.

```typescript
// ============================================================================
// LEVEL 8c: Stage-0/1/2 Bootstrapping Fixed-Point Verification
// ============================================================================

interface BootstrapTool {
  readonly version: string;
  readonly check: (source: string) => boolean;
  readonly generate: (input: string) => string;
  readonly validate: (artifact: string) => boolean;
}

interface BootstrapReport {
  readonly stage0Passed: boolean;
  readonly stage1CheckPassed: boolean; // Check_new(Source_new) = PASS
  readonly stage2GenerateValidated: boolean; // Validate(Generate(x)) = PASS
  readonly fixedPointReached: boolean;
}

function verifyStage2Bootstrap(
  checkOld: (source: string) => boolean,
  sourceNew: string,
  buildTool: (source: string) => BootstrapTool,
  sampleInput: string
): BootstrapReport {
  const stage0Passed = checkOld(sourceNew);
  if (!stage0Passed) {
    return {
      stage0Passed: false,
      stage1CheckPassed: false,
      stage2GenerateValidated: false,
      fixedPointReached: false,
    };
  }

  const toolNew = buildTool(sourceNew);
  const stage1CheckPassed = toolNew.check(sourceNew);
  const generatedArtifact = toolNew.generate(sampleInput);
  const stage2GenerateValidated = toolNew.validate(generatedArtifact);

  return {
    stage0Passed,
    stage1CheckPassed,
    stage2GenerateValidated,
    fixedPointReached: stage0Passed && stage1CheckPassed && stage2GenerateValidated,
  };
}
```

---

### Level 9: Unrestricted Computation (Turing-Complete Languages)

* **What Changes:** Drops termination/totality restrictions and adds the **Unrestricted Fixed-Point Combinator (`fix`)**, allowing arbitrary self-referential loops and partial functions.
* **Syntactic Axioms (Form):** Fixed-Point Combinator `fix : (A → A) → A` (or untyped self-application `λx. x x`).
* **Semantic World (Meaning):** Scott Domains (partially ordered domains with a bottom element `⊥` representing non-termination) and Universal Turing Machines.
* **Stratification Shift:** **Full Meta-Circularity**—programs can treat code as data (`eval` / `quote`), inspect and rewrite their own transition rules on an infinite tape, or diverge (`⊥`).
* **Decidability:** **Undecidable for All Non-Trivial Semantic Properties** (Turing's Halting Problem and Rice's Theorem).

```typescript
// ============================================================================
// LEVEL 9: Turing-Complete Computation (Fixed-Point Combinator & Turing Machine)
// ============================================================================

// 1. Z-Combinator (Strict Call-by-Value Fixed-Point Combinator)
type SelfApp<A, B> = (self: SelfApp<A, B>) => (arg: A) => B;

const fix = <A, B>(f: (rec: (a: A) => B) => (a: A) => B): ((a: A) => B) => {
  const g: SelfApp<A, B> = (self) => (arg) => f((a) => self(self)(a))(arg);
  return g(g);
};

// Using `fix` to define general recursion without named recursive bindings
const factorial = fix<number, number>((rec) => (n) => (n <= 1 ? 1 : n * rec(n - 1)));

// 2. Why Unrestricted `fix` Breaks Logical Soundness (Curry-Howard Explosion):
// Any type `P` (including `never` / False) can be inhabited via non-termination:
function unsoundProofOfFalse(): never {
  return unsoundProofOfFalse(); // Compiles in TypeScript, runs forever (⊥)
}

// 3. Minimal Turing Machine Simulator (Unbounded Read/Write Tape)
type Direction = "L" | "R";
interface TMTransition {
  readonly nextState: string;
  readonly writeSymbol: string;
  readonly move: Direction;
}

function runTuringMachine(
  initialTape: readonly string[],
  startState: string,
  haltStates: ReadonlySet<string>,
  delta: ReadonlyMap<string, TMTransition>,
  maxSteps = 10_000
): { state: string; tape: string[]; head: number; halted: boolean; steps: number } {
  const tape = [...initialTape];
  let head = 0;
  let state = startState;
  let steps = 0;

  for (; steps < maxSteps && !haltStates.has(state); steps++) {
    if (head < 0) {
      tape.unshift("_");
      head = 0;
    } else if (head >= tape.length) {
      tape.push("_");
    }
    const symbol = tape[head];
    const rule = delta.get(`${state}:${symbol}`);
    if (!rule) break;
    tape[head] = rule.writeSymbol;
    state = rule.nextState;
    head += rule.move === "R" ? 1 : -1;
  }
  return { state, tape, head, halted: haltStates.has(state), steps };
}
```

---

## Part 3: Master Reference Table (Levels 0–9 Across All Three Axes)

| Level | Required Axioms & Rules (Form) | Axiom Delta (What Changes) | Semantic World (Meaning) | Stratification Shift (Object → Meta) | Concepts Unlocked | Decidability |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **0. Object-Level State Ontology** | `s ∈ Q`, `q₀ ∈ Q`, `s = s` | *(Baseline: pure Object-Level at `t = 0`)* | Finite discrete state set `Q` | Pure **Object-Level** (zero meta-rules) | Illegal states unrepresentable, discriminated unions | **Trivial (`O(1)`)** |
| **1. External Meta-Transitions** | Level 0 + `δ: Q × Σ → Q` or `X = Y` | **+ External Meta-Rule `δ`**<br>**+ Algebraic Replacement** | DFAs / Regular Languages (Type-3) | Strict **Object vs. Meta** separation (`t₀ → t₁`) | State machines, bidirectional rewriting | **Decidable (`O(n)`)** for DFAs; **Undecidable** for general rewriting |
| **2. Pure Implicational Logic** | Level 1 + `K`, `S`, β-reduction | **+ Internalized Arrow (`→`)**<br>**+ Deduction Theorem** | Cartesian Closed Categories (CCCs) | Meta-transitions reified into object values | Lambdas, combinators, currying | **Decidable** (PSPACE-complete provability) |
| **3. Positive Horn Logic** | Level 2 + Conjunction (`∧`) | **+ ∧-Intro / Elim** | Least Herbrand Models & Relations | Multi-premise joins over object facts | Datalog rules, Hindley-Milner *(automated ML-style)* type inference | **Decidable (`O(N)`)** (Propositional Horn-SAT) |
| **4. Intuitionistic Logic** | Level 3 + Disjunction (`∨`), `⊥` | **+ Tagged Unions (`∨`)**<br>**+ `¬A ≡ (A → ⊥)`**<br>**+ Ex Falso (`⊥ → A`)** | Topological Open Sets & Kripke Worlds | Eager union tags vs. lazy contradiction closures | Constructive proofs, forward contrapositive | **Decidable (PSPACE-complete)** |
| **5. Classical Propositional** | Level 4 + Classical Negation | **+ LEM (`A ∨ ¬A`)**<br>**+ Double Negation (`¬¬A → A`)** | 2-Element Boolean Algebra `{0, 1}` | Bidirectional constraint propagation | Truth tables, symmetric contrapositives, NAND | **Decidable (`O(V+E)`)** for 2-SAT; **NP-Complete** for 3-SAT+ |
| **6. Decidable SMT Theories** | Level 5 + Equality + Linear `+` | **+ Congruence (`x=y → fx=fy`)**<br>**+ Linear Addition** *(no `⋅`)* | Unbounded Integers (`ℤ, +`) & Term Algebras | Specialized meta-level theory solvers | Array bounds checks, difference constraints | **Decidable** (Poly for diff-logic; **2-EXP** *[`2^(2^poly)`]* for Presburger) |
| **7. First-Order Logic (FOL)** | Level 5 + Congruence + `∀, ∃` | **+ Universal Instantiation**<br>**+ Existential Generalization** | Tarskian Structures `M = (D, I)` | Meta-level term instantiation over infinite `D` | Relational calculus, groups, rings, ontologies | **Semi-Decidable** (Complete; halts if valid) |
| **8. Arithmetic & Dependent Types** | FOL / Level 4 + `⋅`, Induction, `Π/Σ` | **+ Multiplication (`x ⋅ y`)**<br>**+ Induction Schema**<br>**+ Dependent `Π/Σ` Types** | Standard Model (`ℕ, +, ⋅`) & Type Universes | **Arithmetization** (meta-syntax encoded in `ℕ`) | Number theory, `Vec<T, N>`, verified compilers | **Undecidable & Incomplete** (Gödel); **Decidable Type-Check** |
| **9. Unrestricted Computation** | Level 2 (untyped) + `fix` | **− Totality / Termination**<br>**+ Fixed-Point `fix`** | Scott Domains (`⊥`) & Universal TMs | **Full Meta-Circularity** (`eval` / self-modifying tape) | General-purpose programming, interpreters, OS | **Undecidable** (Halting Problem & Rice's Theorem) |

---

## Part 4: Three Architectural Takeaways for Software Engineers

1. **Separate Object-Level Data from Meta-Level Rules (Respect Level 0 → Level 1):** Never tangle passive state representations with transition logic, and never model mutually exclusive lifecycle phases with independent boolean flags. Define an exact object-level discriminated union (`Q`) and an explicit meta-level transition function (`δ`).
2. **Pull Verification Down the Expression Axis:** Every time you replace an arbitrary `while` loop or dynamic `eval` with a finite state machine (Level 1), a Horn rule set (Level 3), or a linear arithmetic invariant (Level 6), you move your system out of **Rice's Theorem undecidability** and back into **automated, polynomial-time verification**.
3. **Use Static Types to Bridge Form and Meaning:** A strong type system acts as a lightweight meta-level proof checker (`⊢`) sitting directly inside your compiler—catching contradictions in **Form** before your code ever executes in **Meaning**.

---

## Part 5: Active-Recall Diagnostic Drills & Executable Verification — Closing the Loop

### 5.1 Active-Recall Diagnostic Drills — Classify Before You Peek (6 Unlabeled Scenarios)

For each prompt below, pause and identify **before expanding**: **(1)** its exact **2D coordinate** (Reference × Stratification) or **Expression Level (0–9)**, **(2)** its **Decidability Regime**, and **(3)** the key structural trap or engineering move.

#### Drill 1 — The Notebook Paradox
> *"A config store holds JSON entries `flagA: true` and `rule: "if flagA then enableFeature"`, yet `enableFeature` never turns on. Which axis and pole explains why adding more conditional strings to the JSON can never fix it?"*

<details>
<summary>Reveal Classification &amp; First-Principles Diagnosis</summary>

* **Axes & Poles:** **Stratification Axis** — trapped in **Object-Level × Form** (Lewis Carroll's Tortoise Regress, Part 1.3).
* **Diagnosis:** Both `flagA` and `"if flagA then enableFeature"` are passive object-level data (`→`). Adding more conditional rules only grows passive state; you must run a **Meta-Level evaluator** (`⊢` / Modus Ponens) to consume those entries and materialize `enableFeature`.

</details>

#### Drill 2 — Pulling Verification Down the Expression Axis
> *"Your team lets enterprise customers write arbitrary JavaScript routing scripts that must be statically verified to never infinite-loop before deployment."*

<details>
<summary>Reveal Classification &amp; First-Principles Diagnosis</summary>

* **Expression Level & Decidability:** **Level 9 (Turing-Complete)** — **Undecidable** (Halting Problem & Rice's Theorem). No static verifier can decide termination for arbitrary JavaScript.
* **Engineering Move:** Pull the DSL *(Domain-Specific Language)* **down the Expression Axis** to **Level 1 (Finite State Machine)** or **Level 3 (Positive Horn / Datalog Rules)**—restoring guaranteed termination and `O(N)` decidable verification.

</details>

#### Drill 3 — Why Generic Constructive De Morgan Fails
> *"In TypeScript with `type Not<T> = (x: T) => never`, you easily implement `(nand: (a: A, b: B) => never) => (a: A) => Not<B>`, yet cannot write `(nand: (a: A, b: B) => never) => Either<Not<A>, Not<B>>` for generic `<A, B>` without casting."*

<details>
<summary>Reveal Classification &amp; First-Principles Diagnosis</summary>

* **Expression Level:** **Level 4 (Intuitionistic / Constructive Logic)** vs. **Level 5 (Classical Logic)**.
* **Diagnosis:** Returning `Either<Not<A>, Not<B>>` demands an eager tag (`"left"` or `"right"`) upfront—requiring the **Law of Excluded Middle (`A ∨ ¬A`)** to know *which* branch fails without seeing an `A` or `B` value. Currying `(a: A) => (b: B) => never` stays lazy and constructive.

</details>

#### Drill 4 — Pairwise Feature-Flag Conflicts
> *"A release tool has `N = 10,000` boolean feature flags and `M = 50,000` pairwise constraints of the form 'at least one of `x` or `¬y` must hold' or 'cannot enable both `a` and `b`'. Can you find a valid configuration in linear time?"*

<details>
<summary>Reveal Classification &amp; First-Principles Diagnosis</summary>

* **Expression Level & Decidability:** **Level 5a (Classical 2-SAT / Krom Fragment)** — **Decidable in `O(V + E)` Linear Time** via `TwoSATSolver` (Kosaraju/Tarjan SCCs).
* **Trap:** If even one rule requires **3-way disjunction** (`a ∨ b ∨ c`), the problem jumps across the Phase Transition to **Level 5b (3-SAT, `NP`-Complete)**.

</details>

#### Drill 5 — Job-Scheduling Deadline Offsets
> *"A build pipeline has `V = 400` tasks with timing rules of the form 'Task `x` must start no later than `c` seconds after Task `y`' (`start[x] - start[y] ≤ c`, where `c` may be negative for 'at least `|c|` seconds before'). Find valid start times or prove the schedule is impossible."*

<details>
<summary>Reveal Classification &amp; First-Principles Diagnosis</summary>

* **Expression Level & Decidability:** **Level 6a (Quantifier-Free Difference Logic SMT)** — **Decidable in `O(V · E)` Polynomial Time** via `solveDifferenceLogic` (Bellman–Ford on edge `y → x` with weight `c`).
* **Core Invariant:** A negative-weight cycle on the `V`-th relaxation pass proves the timing inequalities sum to `0 < 0` (contradiction → `null`).

</details>

#### Drill 6 — Why Lean/Coq Can Type-Check Level 8 While Proof Search Is Undecidable
> *"Gödel's Incompleteness Theorem says Peano Arithmetic (Level 8) is undecidable—yet proof assistants like Lean 4 and Coq check arithmetic proofs deterministically in finite time. Why is there no contradiction?"*

<details>
<summary>Reveal Classification &amp; First-Principles Diagnosis</summary>

* **Expression Level:** **Level 8 (Peano Arithmetic & Dependent Type Theory)** — **Finding** a proof (`∃ proof`) is undecidable, whereas **verifying** a supplied proof term (`Γ ⊢ proof : Theorem`) is **decidable** (provided unrestricted `fix` from Level 9 is banned so all proof terms terminate!).
* **Bridge to Study Guide:** This is the exact *Finding vs. Verifying* asymmetry from Study Guide [Section 1.2 #2](./algorithmic_problem_structures_study_guide.md#12-computational-problem-formulation--the-ten-anatomy-components) and [Part 9.6](./algorithmic_problem_structures_study_guide.md#part-9-expanding-the-perspective-iii--fundamental-limits-duality--unifying-theory-reasoning-about-computation-itself).

</details>

---

### 5.2 Executable Verification — Proving Every Level Compiles & Holds

Every TypeScript block in Parts 1–2 (12 executable implementations from the Tortoise Allegory through Levels 0–9) is extracted directly from this Markdown document, compiled, and verified by [__tests__/computational_theory_from_first_principles.md.test.ts](./__tests__/computational_theory_from_first_principles.md.test.ts):
1. **Markdown, TOC, Mermaid & Cross-File Parity:** validates table column counts, forbids HTML entities inside backticks, verifies every internal TOC `#anchor` and cross-file link into the companion guides, guards all 3 Mermaid diagrams against GitHub-breaking syntax, and checks all 6 `<details>` drills are balanced.
2. **Executable Oracles Across Levels 0–9:** tests Part 1.3 Tortoise vs. Achilles, Part 1.5 Soundness (`verifyProof` + `semanticallyValid`), Level 1 DFA `step` & `simplifyZero`, Level 2 SKI combinators & currying, Level 3 `O(N)` Dowling–Gallier `solveHornSAT` against a naive fixed-point oracle, Level 4 constructive NAND/contrapositive, Level 5 `TwoSATSolver` against a randomized truth-table oracle, Level 6 `solveDifferenceLogic` against randomized constraint verifiers, Level 7 `evalFOL` quantifier dualities, Level 8 `natInduction` & `appendVec`, and Level 9 `fix` + a real binary-increment Turing Machine.

```bash
npx jest __tests__/computational_theory_from_first_principles.md.test.ts
```
