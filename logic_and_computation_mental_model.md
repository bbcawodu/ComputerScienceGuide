# From First Principles to Turing Completeness: A Mental Model of Logic & Computation

This guide builds a unified mental model of formal logic and computation from absolute first principles. Rather than starting with complex boolean truth tables or arbitrary logical axioms, it starts at the bare minimum required for anything to exist (**Level 0: Pure Passive State**) and adds one structural capability at a time up to general-purpose computation (**Level 9**).

Every system in mathematics, logic, and software engineering sits on two **orthogonal axes**:

1. **Axis 1 — Statics vs. Dynamics (Passive State vs. Active Execution):** Separates *what exists at rest* (states, types, formulas, data structures) from *what happens over time* (meta-level transitions $\delta$, inference engines $\vdash$, $\beta$-reduction, and evaluation).
2. **Axis 2 — Form vs. Meaning (Syntax vs. Semantics):** Separates *symbolic structure and mechanical manipulation* (grammars, proof theory, ASTs, rewrite rules) from *interpretation and truth in mathematical worlds* (model theory, sets, $\mathbb{N}$, topological open sets, and runtime behavior).

---

## Part 1: The Two Orthogonal Axes & The Irreducible Bedrock

### 1.1 The Two Orthogonal Axes (2×2 Mental Map)

A common source of confusion in logic and computer science is collapsing **Syntax vs. Semantics (Form vs. Meaning)** and **Statics vs. Dynamics (Passive vs. Active)** onto a single line—treating "syntax" as static and "semantics" as active execution. In reality, **both Form and Meaning have a Static side and a Dynamic side**:

| | **Form (Syntax / Proof Theory)**<br>*Symbols, structural rules, & mechanical manipulation* | **Meaning (Semantics / Model Theory)**<br>*Worlds, truth conditions, & denotational values* |
| :--- | :--- | :--- |
| **Statics**<br>*(Passive State at Rest)* | **Syntactic Statics (Well-Formed Form)**<br>• Grammar rules & ASTs<br>• Type annotations (`A -> B`)<br>• Written axioms & propositions (`P ∨ ¬P`)<br>• Premise strings sitting in a notebook | **Semantic Statics (Ontology & Domain)**<br>• Mathematical worlds & sets ($Q$, $\mathbb{N}$, $\mathbb{R}$)<br>• Topological open sets & Kripke worlds<br>• Truth values (`true` / `false`)<br>• Passive data values in memory |
| **Dynamics**<br>*(Active Execution & Inference)* | **Syntactic Dynamics (Proof & Operational Rules)**<br>• Meta-level turnstile transitions ($\Gamma \vdash \varphi$)<br>• Modus Ponens & Resolution cancellation<br>• $\beta$-reduction (`((x) => e)(a) -> e[x := a]`)<br>• String/term rewriting (`State₁ ⊢ State₂`) | **Semantic Dynamics (Evaluation & Entailment)**<br>• Semantic entailment ($\Gamma \models \varphi$)<br>• State machine transitions ($\delta: Q \times \Sigma \to Q$)<br>• Denotational evaluation of functions<br>• Physical runtime state mutation |

#### How Soundness and Completeness Bridge the Form–Meaning Axis
Because **Form** and **Meaning** are independent dimensions, every logical system needs a guarantee that its syntactic dynamics match its semantic dynamics:
* **Soundness ($\Gamma \vdash \varphi \implies \Gamma \models \varphi$):** Your syntactic engine never proves a lie. Every conclusion derived by mechanical symbol rules is genuinely true in the semantic world.
* **Completeness ($\Gamma \models \varphi \implies \Gamma \vdash \varphi$):** Your syntactic engine is strong enough to prove every truth. Anything true across all semantic models can be reached by a finite syntactic proof.
* **Gödel's Incompleteness (The Limit at Level 7):** Once a system's **Semantic Statics** include the natural numbers $\mathbb{N}$ with addition and multiplication, no consistent **Syntactic Dynamics** can ever be both sound and complete—semantic truth permanently outruns syntactic provability.

---

### 1.2 Lewis Carroll's Tortoise & Achilles: Why Dynamics Cannot Be Reduced to Statics

In his 1895 dialogue *"What the Tortoise Said to Achilles,"* Lewis Carroll proved that **Dynamics cannot be flattened into Statics**—you can never replace an active transition engine with passive written rules.

#### The Setup: Initial State ($S_0$) vs. Materialized Object ($Z$)
Achilles and the Tortoise examine a two-step Euclidean deduction. At the start of the dialogue, their notebook is at **Syntactic Static State $S_0 = \{A, B\}$**:
* **Premise $A$:** Things that are equal to the same are equal to each other.
* **Premise $B$:** The two sides of this Triangle are things that are equal to the same.
* **Therefore (Conclusion $Z$):** The two sides of this Triangle are equal to each other.

Notice that **$Z$ is not yet in the notebook**. Achilles is asking the Tortoise to execute a **Dynamic Transition**: take the static state $\{A, B\}$, fire the inference engine ($\vdash$), and **materialize $Z$ as a brand-new standalone object** in the notebook ($S_1 = \{A, B, Z\}$).

#### The Tortoise's Delay Tactic (Infinite Regress)
The Tortoise accepts $A$ and $B$ as static entries, yet refuses to execute the transition to materialize $Z$:
1. Achilles insists: *"If you accept $A$ and $B$, you must accept $Z$!"*
2. The Tortoise replies: *"That is a hypothetical rule! Write it down as **Premise $C$**: 'If $A$ and $B$ are true, then $Z$ must be true' ($(A \land B) \to Z$). I accept $C$ as well."*
3. Now the notebook holds $S_1 = \{A, B, C\}$—and **$Z$ is still missing**. Premise $C$ is merely a passive **Syntactic Static** string (a material implication). To actually extract $Z$ from $\{A, B, C\}$, the Tortoise must invoke **Modus Ponens** (a **Syntactic Dynamic** inference step).
4. Instead of firing Modus Ponens, the Tortoise asks Achilles to write down **Premise $D$**: *"If $A$, $B$, and $C$ are true, then $Z$ must be true."* This repeats infinitely ($C, D, E, \dots$). By trapping every rule inside **Statics**, the Tortoise prevents **Dynamics** from ever running.

#### Tautologies and Context-Free Truth
Premise $C$ ($(A \land B) \to Z$) highlights a crucial property of **Form (Syntax)**:
* **Context-Free Truth (Syntactic Validity):** Regardless of whether $A$, $B$, or $Z$ talk about triangles, numbers, or unicorns, the *shape* of the conditional rule $(A \land (A \to Z)) \to Z$ is a **tautology**—it holds purely by structural form without inspecting semantic context.
* **Why Form Alone Still Needs Dynamics:** Even when a conditional is a tautology, **Syntactic Statics** cannot self-execute. In software terms, the Tortoise keeps appending unevaluated closures (`() => Z`) to an array while refusing to call `.eval()` to materialize `Z`.

```typescript
// ============================================================================
// PART 1.2 CODE: The Tortoise's Static Trap vs. Achilles' Dynamic Execution
// ============================================================================

type Fact = string;

interface NotebookState {
  readonly facts: ReadonlySet<Fact>;
  readonly rules: ReadonlyArray<{
    readonly name: string;
    readonly premises: readonly Fact[];
    readonly conclusion: Fact;
  }>;
}

// THE TORTOISE (Stuck in Syntactic Statics):
// Appends material implications (C, D, E...) as passive data.
// Notice that "Z" is NEVER materialized into `state.facts`.
function tortoiseAppendRule(state: NotebookState, target: Fact): NotebookState {
  const currentFacts = Array.from(state.facts);
  const nextRuleName = `Rule_${state.rules.length + 1}`;
  const newRule = {
    name: nextRuleName,
    premises: currentFacts,
    conclusion: target,
  };
  return {
    facts: state.facts, // Unchanged! Z is still missing.
    rules: [...state.rules, newRule],
  };
}

// ACHILLES (Firing Syntactic Dynamics — Modus Ponens):
// Hardcoded meta-level transition engine that inspects state and materializes Z.
function achillesExecuteStep(state: NotebookState): NotebookState {
  const nextFacts = new Set(state.facts);
  for (const rule of state.rules) {
    const allPremisesHold = rule.premises.every((p) => nextFacts.has(p));
    if (allPremisesHold) {
      nextFacts.add(rule.conclusion); // Materializes Z as a standalone object!
    }
  }
  return { ...state, facts: nextFacts };
}

// Demonstration:
let notebook: NotebookState = {
  facts: new Set(["A", "B"]),
  rules: [{ name: "Premise_C", premises: ["A", "B"], conclusion: "Z" }],
};

// Tortoise keeps adding rules D, E, F... Z never appears in `facts`:
notebook = tortoiseAppendRule(notebook, "Z");
notebook = tortoiseAppendRule(notebook, "Z");
console.log("After Tortoise (Z materialized?):", notebook.facts.has("Z")); // false

// Achilles fires the meta-level transition once -> Z is materialized:
notebook = achillesExecuteStep(notebook);
console.log("After Achilles (Z materialized?):", notebook.facts.has("Z")); // true
```

---

### 1.3 Four Distinct Concepts That Bridge the Axes

To keep the two axes crisp, separate four mechanisms that everyday language often blurs together:

| Concept | Position on Axes | Symbol | Role & Direction |
| :--- | :--- | :--- | :--- |
| **1. Material Implication** | **Form + Statics** *(Object-Level)* | `A → B` | **Passive conditional syntax / truth table** (`¬A ∨ B`). A static value or function type sitting in memory; inert on its own. |
| **2. Logical Implication** | **Form + Dynamics** ($\vdash$)<br>**Meaning + Dynamics** ($\models$) | `A ⊢ B` / `A ⊨ B` | **Meta-level consequence.** Asserts that `B` follows from `A` via valid syntactic transitions ($\vdash$) or across all semantic worlds ($\models$). |
| **3. Modus Ponens** | **Form + Dynamics** *(Bridge Rule)* | `A, A → B ⊢ B` | **Directed one-way eliminator.** Consumes a static fact `A` and a static material implication `A → B` to materialize `B`. Cannot run backward. |
| **4. Algebraic Replacement** | **Form + Dynamics** *(Equational)* | `X = Y` | **Bidirectional, context-free substitution.** Replaces `X` with `Y` (or `Y` with `X`) inside any sub-expression without directional restriction. |

---

### 1.4 TypeScript Demonstration: Form ($\vdash$) vs. Meaning ($\models$)

To see why **Form (Syntax)** and **Meaning (Semantics)** are genuinely orthogonal, we can build two completely independent engines in TypeScript for pure implicational logic (`P → Q`) and verify the tautology `P → P`:

1. **The Semantic Engine (`⊨`):** Knows nothing about proof rules or axioms. It builds a truth-table **Semantic World** and checks whether a formula evaluates to `true` under every possible assignment of boolean meanings.
2. **The Syntactic Engine (`⊢`):** Knows nothing about `true`, `false`, or truth tables. It manipulates AST strings purely by **Syntactic Statics** (Axioms `K` and `S`) and **Syntactic Dynamics** (`Modus Ponens`).

```typescript
// ============================================================================
// PART 1.4 CODE: Dual-Engine Demonstration — Syntax (⊢) vs. Semantics (⊨)
// ============================================================================

type Prop =
  | { readonly kind: "Var"; readonly name: string }
  | { readonly kind: "Imp"; readonly from: Prop; readonly to: Prop };

const V = (name: string): Prop => ({ kind: "Var", name });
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
// ENGINE A: SEMANTICS (Meaning / Model Theory — Γ ⊨ φ)
// Evaluates truth inside a mathematical world. Zero awareness of axioms.
// ----------------------------------------------------------------------------
type Valuation = Record<string, boolean>;

function evalSemantics(p: Prop, world: Valuation): boolean {
  switch (p.kind) {
    case "Var":
      return world[p.name] ?? false;
    case "Imp":
      // Material implication truth condition in Boolean semantics:
      return !evalSemantics(p.from, world) || evalSemantics(p.to, world);
  }
}

function semanticallyValid(p: Prop, vars: string[]): boolean {
  const totalWorlds = 1 << vars.length;
  for (let mask = 0; mask < totalWorlds; mask++) {
    const world: Valuation = {};
    vars.forEach((v, idx) => {
      world[v] = Boolean((mask >> idx) & 1);
    });
    if (!evalSemantics(p, world)) return false; // Countermodel found!
  }
  return true; // Holds in all semantic worlds (⊨ p)
}

// ----------------------------------------------------------------------------
// ENGINE B: SYNTAX (Form / Proof Theory — Γ ⊢ φ)
// Pure symbol manipulation. Zero awareness of booleans or truth values.
// ----------------------------------------------------------------------------

// Syntactic Static Schema K: A -> (B -> A)
function isAxiomK(p: Prop): boolean {
  if (p.kind !== "Imp" || p.to.kind !== "Imp") return false;
  return propEquals(p.from, p.to.to);
}

// Syntactic Static Schema S: (A -> (B -> C)) -> ((A -> B) -> (A -> C))
function isAxiomS(p: Prop): boolean {
  if (p.kind !== "Imp" || p.from.kind !== "Imp" || p.from.to.kind !== "Imp") return false;
  if (p.to.kind !== "Imp" || p.to.from.kind !== "Imp" || p.to.to.kind !== "Imp") return false;
  const [A, B, C] = [p.from.from, p.from.to.from, p.from.to.to];
  return (
    propEquals(p.to.from.from, A) &&
    propEquals(p.to.from.to, B) &&
    propEquals(p.to.to.from, A) &&
    propEquals(p.to.to.to, C)
  );
}

type ProofStep =
  | { readonly kind: "Axiom"; readonly formula: Prop }
  | { readonly kind: "MP"; readonly formula: Prop; readonly premiseIdx: number; readonly impIdx: number };

// Syntactic Dynamic Verifier (⊢): checks each step using K, S, and Modus Ponens
function verifyProof(steps: ProofStep[]): Prop | null {
  const verified: Prop[] = [];
  for (const step of steps) {
    if (step.kind === "Axiom") {
      if (!isAxiomK(step.formula) && !isAxiomS(step.formula)) return null;
      verified.push(step.formula);
    } else {
      const premise = verified[step.premiseIdx];
      const imp = verified[step.impIdx];
      if (!premise || !imp || imp.kind !== "Imp") return null;
      if (!propEquals(imp.from, premise) || !propEquals(imp.to, step.formula)) return null;
      verified.push(step.formula);
    }
  }
  return verified[verified.length - 1] ?? null;
}

// Classic 5-line Hilbert proof of P -> P (using zero truth tables!):
const P = V("P");
const P_to_P = Imp(P, P);

const step0 = Imp(P, Imp(P_to_P, P)); // K: P -> ((P -> P) -> P)
const step1 = Imp(
  Imp(P, Imp(P_to_P, P)),
  Imp(Imp(P, P_to_P), Imp(P, P))
); // S: (P -> ((P -> P) -> P)) -> ((P -> (P -> P)) -> (P -> P))
const step2 = Imp(Imp(P, P_to_P), P_to_P); // MP(0, 1)
const step3 = Imp(P, P_to_P); // K: P -> (P -> P)
const step4 = P_to_P; // MP(3, 2): P -> P!

const proved = verifyProof([
  { kind: "Axiom", formula: step0 },
  { kind: "Axiom", formula: step1 },
  { kind: "MP", formula: step2, premiseIdx: 0, impIdx: 1 },
  { kind: "Axiom", formula: step3 },
  { kind: "MP", formula: step4, premiseIdx: 3, impIdx: 2 },
]);

console.log("Syntactic Proof (⊢ P -> P):", proved !== null); // true
console.log("Semantic Truth  (⊨ P -> P):", semanticallyValid(P_to_P, ["P"])); // true
```

---

## Part 2: Step-by-Step Construction (Levels 0 to 9)

Each level below specifies:
1. **What Changes on Both Axes:** The exact delta in **Statics vs. Dynamics** and **Form vs. Meaning**.
2. **Concepts & Decidability:** What becomes expressible and what automated verification guarantees remain intact.
3. **TypeScript Implementation:** How that rung looks in executable code.

---

### Level 0: Pure Passive State Ontology (Static Existence at $t = 0$)

* **Position on Axes:** Pure **Statics** (both Form and Meaning at rest). Zero **Dynamics**.
* **Form (Syntax) & Meaning (Semantics):**
  * **Form:** A vocabulary of distinct symbols $Q = \{s_0, s_1, \dots\}$ and an initial marker $q_0$.
  * **Meaning:** A discrete ontology of valid configurations at $t = 0$. Existence precedes interaction: before any input signal arrives or any inference fires, an initial state $q_0 \in Q$ must already exist in memory.
* **Decidability:** Trivially decidable ($O(1)$ identity check: $s_1 = s_2$).
* **Why This Comes First:** Modeling state with explicit discriminated unions collapses an exponential $2^n$ space of tangled boolean flags into the exact set of legal configurations $Q$.

```typescript
// ============================================================================
// LEVEL 0: Pure Passive State Ontology (Statics Only, t = 0)
// ============================================================================

interface User {
  readonly id: string;
  readonly name: string;
}

// Explicit State Space Q: Only 4 states exist in the universe.
// Illegal combinations (e.g., loading AND error simultaneously) are unrepresentable.
type FetchState =
  | { readonly status: "idle" }
  | { readonly status: "loading" }
  | { readonly status: "success"; readonly data: User }
  | { readonly status: "error"; readonly message: string };

// Initial State q0 ∈ Q: Must exist before any input signal can arrive.
const initialState: FetchState = { status: "idle" };
```

---

### Level 1: Meta-Level Transition Systems (Automata & Rewriting)

* **Axiom & Rule Delta (Introducing Dynamics):**
  * **+ Semantic Dynamics (State Transition Function):** $\delta : Q \times \Sigma \to Q$ (Deterministic Finite Automaton / DFA).
  * **+ Syntactic Dynamics (String & Algebraic Rewriting):** Pattern-match and replace rules ($u \to v$ in Semi-Thue systems; bidirectional $X = Y$ in equational logic).
* **Form vs. Meaning:**
  * **Form:** String grammars (Chomsky hierarchy) and rewrite rules operating purely on symbol sequences.
  * **Meaning:** State trajectories over finite memory ($O(1)$ space). Because the current state determines how incoming signals are interpreted, state-first dispatch (`switch (state.status)`) directly mirrors the mathematical definition $\delta(q, \sigma)$.
* **Decidability:** **Decidable in $O(n)$** for DFAs; **Undecidable** for unrestricted string rewriting (Post's Word Problem).

```typescript
// ============================================================================
// LEVEL 1: Meta-Level Transition Systems (DFA & Term Rewriting)
// ============================================================================

type FetchEvent =
  | { readonly type: "FETCH" }
  | { readonly type: "RESOLVE"; readonly data: User }
  | { readonly type: "REJECT"; readonly message: string }
  | { readonly type: "RESET" };

// Semantic Dynamics δ(state, event) -> nextState:
// State-first dispatch reflects that existing state interprets incoming signals.
function transition(state: FetchState, event: FetchEvent): FetchState {
  switch (state.status) {
    case "idle":
      return event.type === "FETCH" ? { status: "loading" } : state;

    case "loading":
      if (event.type === "RESOLVE") return { status: "success", data: event.data };
      if (event.type === "REJECT") return { status: "error", message: event.message };
      return state;

    case "success":
    case "error":
      if (event.type === "RESET") return { status: "idle" };
      if (event.type === "FETCH") return { status: "loading" };
      return state;
  }
}

// Syntactic Dynamics (Bidirectional Algebraic Rewriting):
type Expr =
  | { readonly kind: "Num"; readonly val: number }
  | { readonly kind: "Var"; readonly name: string }
  | { readonly kind: "Add"; readonly left: Expr; readonly right: Expr };

// Replaces (x + 0) <-> x anywhere inside an AST:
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

### Level 2: Pure Implicational Logic & Simply Typed $\lambda$-Calculus

* **Axiom & Rule Delta (Internalizing Dynamics into Statics):**
  * **+ Syntactic Statics (Material Implication):** $A \to B$ turns a meta-level transition ($A \vdash B$) into a first-class noun inside the language.
  * **+ Combinator / Abstraction Schemas:** Identity ($I: A \to A$), Weakening ($K: A \to (B \to A)$), Distribution ($S: (A \to (B \to C)) \to ((A \to B) \to (A \to C))$).
  * **+ Syntactic Dynamics ($\beta$-Reduction / Modus Ponens):** `((\x. body) a) ->β body[x := a]`.
* **Form vs. Meaning:**
  * **Form:** Simply typed $\lambda$-terms and implicational proof trees.
  * **Meaning:** **Cartesian Closed Categories (CCCs)** and pure mathematical functions ($B^A$). You still need **zero booleans, zero negation, and zero contrapositives** to compute or deduce.
* **Decidability:** **Decidable** (Linear-time type checking; PSPACE-complete inhabitation/provability).

```typescript
// ============================================================================
// LEVEL 2: Pure Implicational Logic & SKI Combinators (No Booleans Needed)
// ============================================================================

// K Combinator (Weakening: A -> (B -> A))
const K = <A, B>(a: A) => (_b: B): A => a;

// S Combinator (Distribution: (A -> (B -> C)) -> ((A -> B) -> (A -> C)))
const S =
  <A, B, C>(f: (a: A) => (b: B) => C) =>
  (g: (a: A) => B) =>
  (a: A): C =>
    f(a)(g(a));

// Identity derived purely from S and K: I = S K K
const I = <A>(a: A): A => S<A, (a: A) => A, A>(K)(K)(a);

// Currying & Uncurrying: ((A, B) -> C) <=> (A -> (B -> C))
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

### Level 3: Positive Horn Logic (Forward Chaining & Relational Joins)

* **Axiom & Rule Delta:**
  * **+ Conjunction ($\land$):** Intro ($A, B \vdash A \land B$) and Elimination ($A \land B \vdash A$, $A \land B \vdash B$), enabling multi-premise rules $(A_1 \land \dots \land A_k) \to B$.
* **Form vs. Meaning:**
  * **Form:** Definite Horn clauses (at most one positive literal per clause).
  * **Meaning:** **Least Fixed Points (Minimal Models)** over relational databases. Every Horn theory has a *unique* minimal semantic model computed purely by forward chaining—still with zero negation.
* **Decidability:** **Decidable in Linear Time** ($O(N)$ via forward unit propagation).

```typescript
// ============================================================================
// LEVEL 3: Positive Horn Logic (Linear-Time Forward Chaining Engine)
// ============================================================================

interface HornRule {
  readonly premises: readonly string[];
  readonly conclusion: string;
}

// Computes the unique minimal semantic model in O(N) time:
function solveHorn(initialFacts: string[], rules: HornRule[]): Set<string> {
  const derived = new Set<string>(initialFacts);
  let changed = true;

  while (changed) {
    changed = false;
    for (const rule of rules) {
      if (!derived.has(rule.conclusion) && rule.premises.every((p) => derived.has(p))) {
        derived.add(rule.conclusion);
        changed = true;
      }
    }
  }
  return derived;
}

const reachable = solveHorn(
  ["edge_a_b", "edge_b_c"],
  [
    { premises: ["edge_a_b", "edge_b_c"], conclusion: "path_a_c" },
    { premises: ["path_a_c"], conclusion: "connected" },
  ]
);
console.log("Derived minimal model:", Array.from(reachable));
```

---

### Level 4: Minimal & Intuitionistic Logic (Constructive Proof & Witnesses)

* **Axiom & Rule Delta:**
  * **+ Disjunction ($\lor$):** Tagged sum types (`Left(a) | Right(b)`), demanding an **eager upfront witness** of which branch holds.
  * **+ Falsity ($\bot$ / `never`):** Defines negation constructively as **$\neg A \equiv (A \to \bot)$** (*"assuming $A$ leads to a contradiction"*).
  * **+ Ex Falso Quodlibet:** $\bot \to A$ (a contradiction proves anything).
  * **− Classical Shortcuts Blocked:** Rejects Law of Excluded Middle ($A \lor \neg A$) and Double Negation Elimination ($\neg\neg A \to A$).
* **Form vs. Meaning:**
  * **Form:** Intuitionistic Natural Deduction / Sequent Calculus.
  * **Meaning:** **Topological Open Sets & Heyting Algebras** (and Kripke branching worlds of growing knowledge). In topological semantics, a proposition is an open set $U \subseteq \mathbb{R}$, negation $\neg U$ is the interior of the complement, and boundary points (like $x = 0$ between $x > 0$ and $x < 0$) explain why $P \lor \neg P$ does not cover the whole space.
* **Decidability:** **Decidable** for propositional intuitionistic logic (PSPACE-complete).

```typescript
// ============================================================================
// LEVEL 4: Intuitionistic Logic (Constructive Witnesses & Curried NAND)
// ============================================================================

type Not<A> = (a: A) => never;

type Or<A, B> =
  | { readonly side: "left"; readonly value: A }
  | { readonly side: "right"; readonly value: B };

// 1. Forward Contrapositive HOLDS constructively via function composition:
//    (A -> B) -> ((B -> never) -> (A -> never))
const constructiveContrapositive =
  <A, B>(f: (a: A) => B) =>
  (notB: Not<B>): Not<A> =>
  (a: A): never =>
    notB(f(a));

// 2. NAND as negated conjunction: (A, B) -> never
//    Directly equivalent to BOTH symmetric implications via currying,
//    without ever needing De Morgan's Law (Not<A> | Not<B>):
type Nand<A, B> = (a: A, b: B) => never;

const nandToForwardImp =
  <A, B>(nand: Nand<A, B>) =>
  (a: A): Not<B> =>
  (b: B): never =>
    nand(a, b);

const nandToContrapositiveImp =
  <A, B>(nand: Nand<A, B>) =>
  (b: B): Not<A> =>
  (a: A): never =>
    nand(a, b);

// 3. Double Negation Introduction (A -> Not<Not<A>>) HOLDS constructively:
const doubleNegIntro =
  <A>(a: A): Not<Not<A>> =>
  (notA: Not<A>): never =>
    notA(a);
```

---

### Level 5: Classical Propositional Logic (2-SAT $\to$ Full SAT)

* **Axiom & Rule Delta:**
  * **+ Law of Excluded Middle (LEM):** $A \lor \neg A$ (forces every proposition to snap to `true` or `false`, erasing topological boundary points).
  * **+ Double Negation Elimination:** $\neg\neg A \to A$ (unlocks proof by contradiction, the reverse contrapositive $(\neg B \to \neg A) \to (A \to B)$, and full De Morgan's Laws $\neg(A \land B) \leftrightarrow (\neg A \lor \neg B)$).
  * **+ General Resolution:** Arbitrary clause lengths ($A \lor B \lor C$).
* **Form vs. Meaning:**
  * **Form:** Conjunctive Normal Form (CNF) clauses and Resolution proofs.
  * **Meaning:** **Two-Valued Boolean Algebras** ($\{0, 1\}^n$ truth assignments).
* **Decidability:**
  * **2-SAT (Krom Fragment):** **Decidable in Linear Time $O(V + E)$** via Strongly Connected Components (SCCs) in the skew-symmetric implication graph.
  * **Full SAT (3-SAT+):** **Decidable, NP-Complete** (Schaefer's Dichotomy Theorem).

```typescript
// ============================================================================
// LEVEL 5: Classical Propositional Logic — Linear-Time 2-SAT Solver (SCCs)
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

  // Variable v (0..n-1): true literal = 2*v, false literal (¬v) = 2*v + 1
  private litNode(v: number, isTrue: boolean): number {
    return isTrue ? 2 * v : 2 * v + 1;
  }

  private negNode(node: number): number {
    return node ^ 1;
  }

  private addEdge(u: number, v: number): void {
    this.adj[u].push(v);
    this.revAdj[v].push(u);
  }

  // Clause (x ∨ y) splits into two symmetric implications: (¬x -> y) and (¬y -> x)
  public addClause(v1: number, val1: boolean, v2: number, val2: boolean): void {
    const a = this.litNode(v1, val1);
    const b = this.litNode(v2, val2);
    this.addEdge(this.negNode(a), b);
    this.addEdge(this.negNode(b), a);
  }

  // NAND(v1, v2) === (¬v1 ∨ ¬v2) === (v1 -> ¬v2) ∧ (v2 -> ¬v1)
  public addNand(v1: number, v2: number): void {
    this.addClause(v1, false, v2, false);
  }

  // Kosaraju's SCC algorithm: O(V + E)
  public solve(): boolean[] | null {
    const total = 2 * this.n;
    const visited = new Uint8Array(total);
    const order: number[] = [];

    const dfs1 = (u: number): void => {
      visited[u] = 1;
      for (const w of this.adj[u]) if (!visited[w]) dfs1(w);
      order.push(u);
    };
    for (let i = 0; i < total; i++) if (!visited[i]) dfs1(i);

    const comp = new Int32Array(total).fill(-1);
    let cid = 0;
    const dfs2 = (u: number): void => {
      comp[u] = cid;
      for (const w of this.revAdj[u]) if (comp[w] === -1) dfs2(w);
    };
    for (let i = total - 1; i >= 0; i--) {
      const u = order[i];
      if (comp[u] === -1) {
        dfs2(u);
        cid++;
      }
    }

    // If x and ¬x share an SCC, a contradiction cycle x -> ... -> ¬x -> ... -> x exists
    const assignment = new Array<boolean>(this.n);
    for (let v = 0; v < this.n; v++) {
      if (comp[2 * v] === comp[2 * v + 1]) return null; // UNSAT
      assignment[v] = comp[2 * v] > comp[2 * v + 1]; // Reverse topological assignment
    }
    return assignment;
  }
}

const solver = new TwoSATSolver(2); // 0 = a, 1 = b
solver.addNand(0, 1); // ¬a ∨ ¬b
solver.addClause(0, true, 0, true); // Force a = true
console.log("2-SAT Model (a=true forces b=false):", solver.solve()); // [true, false]
```

---

### Level 6: Quantifier-Free First-Order Theories (Decidable SMT)

* **Axiom & Rule Delta:**
  * **+ Equality & Congruence:** $x = y \to f(x) = f(y)$.
  * **+ Domain Theory Axioms (without quantifiers):** Linear integer arithmetic ($x + 0 = x$, $x + S(y) = S(x + y)$, explicitly **excluding non-linear multiplication** $x \cdot y$), arrays, or fixed-width bitvectors.
* **Form vs. Meaning:**
  * **Form:** Boolean combinations of theory atoms (`(x - y <= 3) ∧ (f(x) != f(y))`).
  * **Meaning:** **Structured Infinite Domains** ($\mathbb{Z}$, $\mathbb{R}$, algebraic term algebras) checked via Nelson-Oppen theory combination without bit-blasting.
* **Decidability:** **Decidable** (e.g., Presburger Arithmetic is decidable; Difference Logic $x - y \le c$ solves in $O(V \cdot E)$ via Bellman-Ford).

```typescript
// ============================================================================
// LEVEL 6: Decidable SMT Theories — Difference Logic (x - y <= c) & Congruence
// ============================================================================

interface DiffConstraint {
  readonly x: string;
  readonly y: string;
  readonly c: number; // x - y <= c
}

// Solves systems of linear inequalities (x - y <= c) over infinite integers Z:
function solveDifferenceLogic(
  vars: string[],
  constraints: DiffConstraint[]
): Record<string, number> | null {
  const dist: Record<string, number> = {};
  for (const v of vars) dist[v] = 0;

  // Bellman-Ford relaxation: negative cycle === UNSAT inequality system
  for (let i = 0; i < vars.length; i++) {
    let updated = false;
    for (const { x, y, c } of constraints) {
      if (dist[y] + c < dist[x]) {
        if (i === vars.length - 1) return null; // Contradictory bounds!
        dist[x] = dist[y] + c;
        updated = true;
      }
    }
    if (!updated) break;
  }
  return dist;
}

console.log(
  "SMT Linear Model:",
  solveDifferenceLogic(["x", "y"], [
    { x: "x", y: "y", c: 5 },  // x - y <= 5
    { x: "y", y: "x", c: -2 }, // y - x <= -2  (so x - y >= 2)
  ])
);
```

---

### Level 7: First-Order Predicate Logic (FOL)

* **Axiom & Rule Delta:**
  * **+ Universal Instantiation:** $(\forall x.\, P(x)) \to P(t)$ for any well-formed term $t$.
  * **+ Existential Generalization:** $P(t) \to (\exists x.\, P(x))$.
* **Form vs. Meaning:**
  * **Form:** Quantified formulas over predicates, functions, and variables.
  * **Meaning:** **Tarskian Structures** $\mathcal{M} = (D, I)$ consisting of a non-empty domain set $D$ and an interpretation function $I$ mapping predicates to relations on $D^n$.
* **Decidability:** **Semi-Decidable (Recursively Enumerable)** — Gödel's Completeness Theorem guarantees every valid FOL formula has a finite proof, but invalid formulas over infinite domains may cause search to run forever (Church's Theorem).

```typescript
// ============================================================================
// LEVEL 7: First-Order Logic (Quantifiers ∀, ∃ over a Tarskian Structure)
// ============================================================================

type FOLFormula<T> =
  | { readonly kind: "Pred"; readonly check: (env: Record<string, T>) => boolean }
  | { readonly kind: "Imp"; readonly from: FOLFormula<T>; readonly to: FOLFormula<T> }
  | { readonly kind: "ForAll"; readonly varName: string; readonly body: FOLFormula<T> }
  | { readonly kind: "Exists"; readonly varName: string; readonly body: FOLFormula<T> };

// Tarskian Model Evaluator over a finite domain D:
function evalFOL<T>(
  formula: FOLFormula<T>,
  domain: readonly T[],
  env: Record<string, T> = {}
): boolean {
  switch (formula.kind) {
    case "Pred":
      return formula.check(env);
    case "Imp":
      return !evalFOL(formula.from, domain, env) || evalFOL(formula.to, domain, env);
    case "ForAll":
      return domain.every((val) => evalFOL(formula.body, domain, { ...env, [formula.varName]: val }));
    case "Exists":
      return domain.some((val) => evalFOL(formula.body, domain, { ...env, [formula.varName]: val }));
  }
}

// ∀x. ∃y. (y > x)
const noMaximum: FOLFormula<number> = {
  kind: "ForAll",
  varName: "x",
  body: {
    kind: "Exists",
    varName: "y",
    body: { kind: "Pred", check: (env) => env["y"] > env["x"] },
  },
};

console.log("Holds in finite domain {1, 2, 3}:", evalFOL(noMaximum, [1, 2, 3])); // false
```

---

### Level 8: Peano Arithmetic, Higher-Order Logic & Dependent Type Theory

* **Axiom & Rule Delta:**
  * **+ Non-Linear Multiplication:** $x \cdot 0 = 0$, $x \cdot S(y) = (x \cdot y) + x$.
  * **+ Mathematical Induction Schema:** $(P(0) \land \forall n.\, (P(n) \to P(n+1))) \to \forall n.\, P(n)$.
  * **+ Dependent $\Pi$ & $\Sigma$ Types (Type Theory):** Types indexed by runtime values `(x : A) -> B(x)`, paired with **structural termination** (keeping LEM optional).
* **Form vs. Meaning:**
  * **Form:** Peano axioms, Calculus of Inductive Constructions (Lean / Coq / Agda).
  * **Meaning:** **The Standard Model $\mathbb{N}$** (plus unintended non-standard models via Löwenheim–Skolem) and **Homotopy / Type Universes**.
* **Decidability:**
  * **Arithmetic Truth:** **Undecidable & Incomplete** (Gödel's Incompleteness Theorems; Hilbert's 10th Problem).
  * **Dependent Type Checking:** **Proof Checking is Decidable** (via structural normalization), while **Proof Search is Undecidable**.

```typescript
// ============================================================================
// LEVEL 8: Peano Induction & Type-Level Dependent Length Vectors
// ============================================================================

type Nat = { readonly tag: "Zero" } | { readonly tag: "Succ"; readonly prev: Nat };

const Zero: Nat = { tag: "Zero" };
const Succ = (prev: Nat): Nat => ({ tag: "Succ", prev });

// Peano Structural Induction (Total Recursion over Nat):
function natInduction<R>(base: R, step: (n: Nat, acc: R) => R, n: Nat): R {
  if (n.tag === "Zero") return base;
  return step(n.prev, natInduction(base, step, n.prev));
}

const add = (a: Nat, b: Nat): Nat => natInduction<Nat>(a, (_n, acc) => Succ(acc), b);
const mult = (a: Nat, b: Nat): Nat => natInduction<Nat>(Zero, (_n, acc) => add(acc, a), b);

// Type-Level Peano Numbers & Length-Indexed Vectors (Dependent Type Pattern):
type Z = { readonly _nat: "Z" };
type S<N> = { readonly _nat: "S"; readonly _prev: N };

type Vec<T, N> = N extends Z
  ? readonly []
  : N extends S<infer P>
  ? readonly [T, ...Vec<T, P>]
  : never;

// Safe head: Type system statically forbids calling head() on Vec<T, Z>!
function head<T, N>(vec: Vec<T, S<N>>): T {
  return vec[0];
}

const twoItems: Vec<string, S<S<Z>>> = ["alpha", "beta"];
console.log("Verified non-empty head:", head(twoItems)); // "alpha"
// head([] as Vec<string, Z>); // ❌ Compile-time error!
```

---

### Level 9: Unrestricted Computation (Turing-Complete Languages)

* **Axiom & Rule Delta:**
  * **− Termination / Totality Restrictions (Dropped):** Removes structural recursion limits.
  * **+ Unrestricted Fixed-Point Combinator (`fix`):** `fix : (A -> A) -> A`, allowing arbitrary self-referential loops and partial functions.
* **Form vs. Meaning:**
  * **Form:** Untyped $\lambda$-calculus, Turing machines, TypeScript/Rust/C++ source code.
  * **Meaning:** **Scott Domains & Partial Recursive Functions** (including $\bot_{\text{div}}$ for non-termination).
* **Decidability:** **Undecidable for All Non-Trivial Semantic Properties** (Turing's Halting Problem and **Rice's Theorem**). Because `fix(id)` inhabits `never` (`False`), the system ceases to be a sound logic and becomes a general-purpose programming language.

```typescript
// ============================================================================
// LEVEL 9: Unrestricted Computation (Fixed-Point Combinator & Turing Machine)
// ============================================================================

// The Fixed-Point Combinator (Z-combinator for strict call-by-value evaluation):
// Unlocks arbitrary general recursion (Turing completeness).
type RecursiveFn<A, B> = (self: (a: A) => B) => (a: A) => B;

const fix = <A, B>(f: RecursiveFn<A, B>): ((a: A) => B) => {
  const g = (x: (y: unknown) => (a: A) => B) => f((a: A) => x(x)(a));
  return g(g as (y: unknown) => (a: A) => B);
};

const factorial = fix<number, number>((self) => (n) => (n <= 1 ? 1 : n * self(n - 1)));
console.log("5! via fix combinator:", factorial(5)); // 120

// Why Level 9 breaks logical soundness:
// Passing the identity function into `fix` inhabits `never` (False) via non-termination!
// const unsoundProofOfFalse = (): never => fix<never, never>((loop) => loop)(undefined as never);
```

---

## Part 3: Master Reference Table Across Both Axes

| Level | Statics vs. Dynamics Delta | Form (Syntax) vs. Meaning (Semantics) | Concepts Unlocked | Decidability |
| :--- | :--- | :--- | :--- | :--- |
| **0. Passive State Ontology** | **Statics only** ($Q$, $q_0 \in Q$ at $t=0$); zero Dynamics | **Form:** State labels<br>**Meaning:** Discrete legal ontology | Explicit state spaces, illegal states unrepresentable | **Decidable** ($O(1)$ identity) |
| **1. Meta-Level Transitions** | **+ Dynamics:** $\delta: Q \times \Sigma \to Q$ & rewrite rules | **Form:** Grammars & AST rewrites<br>**Meaning:** State trajectories | DFAs, algebraic replacement ($X = Y$), state-first dispatch | **Decidable $O(n)$** (DFA); **Undecidable** (general Thue) |
| **2. Pure Implicational / $\lambda$-Core** | **+ Internalized Statics:** $A \to B$ & $\beta$-reduction | **Form:** $S, K, I$ & $\lambda$-terms<br>**Meaning:** Cartesian Closed Categories | Currying, higher-order functions, forward pipelines | **Decidable** (PSPACE-complete provability) |
| **3. Positive Horn Logic** | **+ Conjunction ($\land$)** for multi-premise rules | **Form:** Definite Horn clauses<br>**Meaning:** Unique minimal models | Relational joins, Datalog, type inference | **Decidable in Linear Time** ($O(N)$) |
| **4. Intuitionistic Logic** | **+ Disjunction ($\lor$) & $\bot$** (`never`); $\neg A \equiv A \to \bot$ | **Form:** Constructive proofs<br>**Meaning:** Topological open sets / Heyting algebras | Eager witnesses, constructive contrapositive, curried NAND | **Decidable** (PSPACE-complete propositional) |
| **5. Classical Propositional SAT** | **+ LEM ($A \lor \neg A$)** & $\neg\neg A \to A$ | **Form:** CNF & Resolution<br>**Meaning:** Two-valued Boolean algebras | Two-way 2-SAT implication graphs, full De Morgan's Laws | **$O(V+E)$** (2-SAT); **NP-Complete** (3-SAT+) |
| **6. Decidable SMT Theories** | **+ Congruence & Linear Arithmetic** (no multiplication) | **Form:** Quantifier-free theory atoms<br>**Meaning:** Structured $\mathbb{Z}, \mathbb{R}$, arrays | Unbounded linear bounds without bit-blasting | **Decidable** (Presburger / Difference Logic) |
| **7. First-Order Logic (FOL)** | **+ Quantifiers ($\forall, \exists$)** & instantiation rules | **Form:** Predicate calculus<br>**Meaning:** Tarskian structures $(D, I)$ | Infinite relational structures, groups, rings, SQL | **Semi-Decidable** (Complete, not decidable) |
| **8. Peano & Dependent Types** | **+ Multiplication, Induction & $\Pi/\Sigma$ types** | **Form:** Inductive type theory<br>**Meaning:** $\mathbb{N}$ & Type Universes | Standard math, length-indexed `Vec<T, N>`, verified code | **Undecidable Truth** (Gödel); **Decidable Type-Check** |
| **9. Unrestricted Computation** | **− Termination**; **+ `fix` combinator** | **Form:** Untyped $\lambda$ / Turing code<br>**Meaning:** Scott domains & partial functions | General recursion, OS kernels, universal interpreters | **Undecidable** (Halting Problem & Rice's Theorem) |

---

## Part 4: Practical Engineering Takeaways

1. **Keep Data and Control Separate (Statics vs. Dynamics):** Whenever you model a workflow, define the **Level 0** passive state union (`Q` and `q0`) first, and isolate all state mutations inside a pure **Level 1** state-first transition function `step(state, event)`.
2. **Pull Verification Down the Ladder for Decidability:** General **Level 9** code is undecidable (Rice's Theorem). Modeling configuration rules as **Level 3** Horn clauses or **Level 5** 2-SAT graphs buys back guaranteed $O(N)$ verification.
3. **Separate Syntax Checking from Runtime Meaning (Form vs. Meaning):** TypeScript's type system acts as a **Syntactic Static** verifier that catches structural contradictions at compile time before **Semantic Dynamics** ever execute at runtime—provided you avoid unsound escape hatches (`as any`, `throw`, or infinite loops) that collapse logical soundness.
