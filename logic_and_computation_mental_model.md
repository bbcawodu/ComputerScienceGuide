# From First Principles to Turing Completeness: A 3D Mental Model of Logic & Computation

This guide constructs a unified mental model of formal logic and computation from the ground up. Rather than treating logic and programming as separate subjects, it maps them onto a single **3-dimensional conceptual space** spanned by three orthogonal axes: **Meaning**, **Causality**, and **Expression**.

---

## Part 1: The 3-Dimensional Conceptual Space

Every concept in formal logic, type theory, and computer science can be located using three independent coordinate directions:

### 1.1 The Three Orthogonal Axes

1. **X-Axis — Meaning (Form $\longleftrightarrow$ Meaning / Syntax $\longleftrightarrow$ Semantics):**
   * **Form (Syntax):** Pure symbolic structure, grammar rules, proof trees, and mechanical symbol manipulation ($\Gamma \vdash \varphi$).
   * **Meaning (Semantics):** Interpretation, truth conditions, mathematical worlds (such as $\mathbb{N}$ or topological spaces), and runtime behavior ($\Gamma \models \varphi$).
2. **Y-Axis — Causality (Statics $\longleftrightarrow$ Dynamics):**
   * **Statics (At Rest, $t = 0$):** Passive state configurations, types, propositions, and inert facts sitting in memory.
   * **Dynamics (Causal Progression, $t_0 \to t_1 \to t_2$):** Active transition engines ($\delta$), inference steps ($\vdash$), $\beta$-reduction, and state evolution where one state causes the next.
3. **Z-Axis — Expression (Expressive Power, Level 0 $\longrightarrow$ Level 9):**
   * Measures the richness of structures, relationships, and abstractions a system can describe—climbing from pure passive state up through state machines, combinators, boolean SAT, arithmetic, dependent types, and Turing-complete computation—at the direct cost of automated decidability.

```text
                Z-Axis: EXPRESSION (Expressive Power: Level 0 -> Level 9)
                   ^
                   |      [ Level 9: Turing-Complete Computation ]
                   |             ...
                   |      [ Level 2: Implication & Combinators ]
                   |      [ Level 1: Meta-Level Transitions ]
                   |      [ Level 0: Pure Passive State (q0) ]
                   |
                   +-----------------------------------------> X-Axis: MEANING
                  /                                            (Form <-> Meaning)
                 /
                v
   Y-Axis: CAUSALITY
   (Statics <-> Dynamics)
```

#### Slicing Horizontally: The 2D Meaning $\times$ Causality Plane
If you hold the **Expression axis (Z)** fixed at a single level, the remaining two axes (**Meaning** and **Causality**) span a **single 2D plane** divided into four distinct quadrants:

| | **Form / Syntax** *(Proof Theory & Symbols)* | **Meaning / Semantics** *(Model Theory & Worlds)* |
| :--- | :--- | :--- |
| **Statics** *(At Rest, $t = 0$)* | **1. Syntactic Statics**<br>Well-formed formulas, ASTs, types, passive premises in a notebook (`A`, `A -> B`). | **2. Semantic Statics**<br>Mathematical universes, state spaces ($Q$), initial state ($q_0$), sets, topological open sets. |
| **Dynamics** *(Causal Steps, $t_n \to t_{n+1}$)* | **3. Syntactic Dynamics**<br>Mechanical inference rules ($\vdash$), string rewriting, Modus Ponens, $\beta$-reduction. | **4. Semantic Dynamics**<br>Runtime state transitions ($\delta$), truth preservation across models ($\models$), operational behavior. |

> **Why Soundness & Completeness Live Between Form and Meaning:**
> * **Soundness ($\Gamma \vdash \varphi \implies \Gamma \models \varphi$):** Your causal symbol engine (Syntactic Dynamics) never derives a falsehood in the target world (Semantic Dynamics).
> * **Completeness ($\Gamma \models \varphi \implies \Gamma \vdash \varphi$):** Every truth in the world can be reached by a finite causal chain of syntactic steps.

---

### 1.2 Why Causality Requires an Engine: Lewis Carroll's Tortoise Allegory

Before climbing the **Expression (Z)** axis, we must understand why **Causality (Y)** cannot be collapsed into **Statics**. In 1895, Lewis Carroll published *"What the Tortoise Said to Achilles"*, exposing the irreducible boundary between passive data and active causal execution.

#### The Setup: State $S_0 = \{A, B\}$ (With Conclusion $Z$ Missing)
Achilles and the Tortoise examine a basic Euclidean deduction stored in a notebook at rest ($t = 0$):
* **Premise A:** *Things that are equal to the same are equal to each other.*
* **Premise B:** *The two sides of this Triangle are things that are equal to the same.*
* **Therefore, Conclusion Z:** *The two sides of this Triangle are equal to each other.*

Notice that at $t = 0$, the notebook only holds the static state $S_0 = \{A, B\}$. **Conclusion $Z$ does not exist yet as a standalone verified object.** Achilles is asking the Tortoise to execute a **causal transition**—to apply a meta-level rule so that the state advances from $\{A, B\}$ to $\{A, B, Z\}$, materializing $Z$ as a new object in the notebook.

#### The Tortoise's Delay Tactic (Infinite Regress)
The Tortoise accepts $A$ and $B$, yet refuses to materialize $Z$:
1. **Achilles demands a causal step:** *"If you accept $A$ and $B$, you must execute the transition and accept $Z$!"*
2. **The Tortoise converts causality into static data:** *"If that is a rule, write it down in the notebook as **Premise C**: '$(A \land B) \to Z$'. I accept $A$, $B$, and $C$."*
3. **The Trap:** The state is now $S_1 = \{A, B, C\}$. By writing Premise $C$ into the notebook, the Tortoise introduced a **material implication ($\to$)**—an unevaluated conditional sitting inside **Syntactic Statics**. Firing Premise $C$ to materialize $Z$ *still* requires **Modus Ponens** (an active causal step in **Syntactic Dynamics**).
4. **Infinite Regress:** Every time Achilles tries to force the causal step, the Tortoise demands another written premise ($D, E, F, \dots$), growing the static notebook forever while $Z$ never materializes.

#### Tautologies, Context-Free Truth, and the Hierarchy
Premise $C$ ($(A \land B) \to Z$) introduces two foundational concepts:
* **Tautology & Context-Free Truth:** A statement like $(A \land (A \to Z)) \to Z$ is true purely by its syntactic shape, independent of what $A$ or $Z$ mean in the world. However, **context-free syntactic truth is still static**—it cannot push a system forward in time without an external causal engine.
* **Mapping to the Z-Axis:**
  * **Level 0 (Pure Passive State):** The Tortoise's notebook $\{A, B\}$ at $t = 0$—pure **Statics** with zero causal transitions.
  * **Level 1 (Meta-Level Causal Engine):** The external transition engine ($\delta$ or $\vdash$) hardcoded into the runtime/compiler that materializes $Z$ and breaks the infinite regress.
  * **Level 2 (Internalized Implication):** Where Premise $C$ ($A \to B$) becomes a first-class higher-order object inside the language, executed safely by Level 1's causal engine.

```typescript
// TypeScript Demonstration: The Tortoise's Infinite Regress vs. Achilles' Causal Step

type Fact = "A" | "B" | "Z";

interface StaticNotebook {
  readonly facts: ReadonlySet<Fact>;
  readonly unevaluatedRules: ReadonlyArray<string>; // Passive syntax (Statics)
}

// 1. The Tortoise's move (Stays in Statics): Appends Premise C, D, E... without materializing Z
function tortoiseAppendRule(state: StaticNotebook, ruleText: string): StaticNotebook {
  return {
    facts: state.facts, // Z is STILL missing!
    unevaluatedRules: [...state.unevaluatedRules, ruleText],
  };
}

// 2. Achilles' move (Crosses into Dynamics): Executes a causal transition to materialize Z
function achillesCausalStep(state: StaticNotebook): StaticNotebook {
  if (state.facts.has("A") && state.facts.has("B")) {
    const nextFacts = new Set(state.facts);
    nextFacts.add("Z"); // Z is now materialized as a standalone object
    return { facts: nextFacts, unevaluatedRules: state.unevaluatedRules };
  }
  return state;
}

const s0: StaticNotebook = { facts: new Set(["A", "B"]), unevaluatedRules: [] };
const s1Tortoise = tortoiseAppendRule(s0, "(A && B) -> Z"); // facts: {A, B} (No Z)
const s1Achilles = achillesCausalStep(s0);                    // facts: {A, B, Z} (Z materialized!)
```

---

### 1.3 Plotting Four Core Concepts on the 2D Meaning $\times$ Causality Plane

Because people often conflate **arrows** and **replacement rules**, plotting these four distinct concepts onto the 2D plane reveals their exact roles:

| Concept | 2D Coordinate | Role in the Mental Model | Directionality & Scope |
| :--- | :--- | :--- | :--- |
| **1. Material Implication (`A -> B`)** | **Statics $\times$ Form** *(Quadrant 1)* | Passive object-level formula or boolean truth-table operator (`!A || B`). Inert data inside the notebook. | **One-way syntactic connective.** True whenever `A` is false; cannot materialize `B` alone. |
| **2. Logical Implication (`A |- B`)** | **Dynamics $\times$ Form** *(Quadrant 3)* | Meta-level causal judgment stating that a finite sequence of valid inference steps leads from `A` to `B`. | **One-way causal derivation.** Lives in the compiler/proof engine; cannot be nested inside formulas. |
| **3. Modus Ponens (`A, A -> B |- B`)** | **Dynamics $\times$ Form** *(Bridge Rule)* | Directed inference rule that allows **Syntactic Dynamics (`|-`)** to consume **Material Implication (`->`)** and materialize `B`. | **One-way directed elimination.** Cannot run backward from `B` to `A`. |
| **4. Algebraic Replacement (`X = Y`)** | **Dynamics $\times$ Form / Meaning** | Context-free substitution rule allowing identical terms to be swapped anywhere inside an expression. | **Bidirectional & context-free.** Can rewrite `X` to `Y` or `Y` to `X` inside any nested sub-tree. |

---

### 1.4 TypeScript Demonstration: Form (`|-`) vs. Meaning (`|=`)

To see the **Meaning axis (X)** in action, we can build two completely independent engines in TypeScript for Propositional Implicational Logic:
1. **A Meaning Engine (`|=`):** Evaluates truth tables across all possible boolean worlds (Semantics).
2. **A Form Engine (`|-`):** Checks a step-by-step Hilbert proof using only syntactic pattern-matching (`axiomK`, `axiomS`, `modusPonens`), completely blind to what `true` or `false` mean.

```typescript
// ============================================================================
// PART 1.4: FORM (SYNTAX |-) VS. MEANING (SEMANTICS |=) IN TYPESCRIPT
// ============================================================================

type Expr =
  | { kind: "Var"; name: string }
  | { kind: "Imp"; from: Expr; to: Expr };

const v = (name: string): Expr => ({ kind: "Var", name });
const imp = (from: Expr, to: Expr): Expr => ({ kind: "Imp", from, to });

function exprEquals(a: Expr, b: Expr): boolean {
  if (a.kind !== b.kind) return false;
  if (a.kind === "Var" && b.kind === "Var") return a.name === b.name;
  if (a.kind === "Imp" && b.kind === "Imp") {
    return exprEquals(a.from, b.from) && exprEquals(a.to, b.to);
  }
  return false;
}

// ----------------------------------------------------------------------------
// 1. MEANING AXIS (SEMANTICS |=): Truth across all possible boolean worlds
// ----------------------------------------------------------------------------
type Valuation = Record<string, boolean>;

function evalMeaning(expr: Expr, world: Valuation): boolean {
  switch (expr.kind) {
    case "Var":
      return Boolean(world[expr.name]);
    case "Imp":
      // Material implication semantics: !A || B
      return !evalMeaning(expr.from, world) || evalMeaning(expr.to, world);
  }
}

function semanticallyValid(expr: Expr, vars: string[]): boolean {
  // Check every possible world (2^n truth assignments)
  const totalWorlds = 1 << vars.length;
  for (let mask = 0; mask < totalWorlds; mask++) {
    const world: Valuation = {};
    vars.forEach((name, idx) => {
      world[name] = Boolean((mask >> idx) & 1);
    });
    if (!evalMeaning(expr, world)) return false; // Found a counterexample world!
  }
  return true; // Holds in all worlds (|- expr is semantically valid |= expr)
}

// ----------------------------------------------------------------------------
// 2. FORM AXIS (SYNTAX |-): Pure mechanical symbol manipulation (no booleans!)
// ----------------------------------------------------------------------------
type ProofStep =
  | { rule: "AxiomK"; a: Expr; b: Expr } // A -> (B -> A)
  | { rule: "AxiomS"; a: Expr; b: Expr; c: Expr } // (A -> (B -> C)) -> ((A -> B) -> (A -> C))
  | { rule: "ModusPonens"; premiseIdx: number; impIdx: number }; // A, A -> B |- B

function verifySyntacticProof(steps: ProofStep[], goal: Expr): boolean {
  const derived: Expr[] = [];

  for (const step of steps) {
    if (step.rule === "AxiomK") {
      derived.push(imp(step.a, imp(step.b, step.a)));
    } else if (step.rule === "AxiomS") {
      const lhs = imp(step.a, imp(step.b, step.c));
      const rhs = imp(imp(step.a, step.b), imp(step.a, step.c));
      derived.push(imp(lhs, rhs));
    } else if (step.rule === "ModusPonens") {
      const premise = derived[step.premiseIdx];
      const conditional = derived[step.impIdx];
      if (!premise || !conditional || conditional.kind !== "Imp") return false;
      // Pure structural pattern match: does conditional.from match premise?
      if (!exprEquals(conditional.from, premise)) return false;
      derived.push(conditional.to);
    }
  }

  const last = derived[derived.length - 1];
  return last !== undefined && exprEquals(last, goal);
}

// Prove P -> P in BOTH worlds independently:
const P = v("P");
const identityGoal = imp(P, P);

// Proof of P -> P using only S, K, and Modus Ponens (zero truth tables!):
const hilbertProofOfIdentity: ProofStep[] = [
  // 0: P -> ((P -> P) -> P)  [Axiom K]
  { rule: "AxiomK", a: P, b: imp(P, P) },
  // 1: (P -> ((P -> P) -> P)) -> ((P -> (P -> P)) -> (P -> P))  [Axiom S]
  { rule: "AxiomS", a: P, b: imp(P, P), c: P },
  // 2: (P -> (P -> P)) -> (P -> P)  [Modus Ponens on 0, 1]
  { rule: "ModusPonens", premiseIdx: 0, impIdx: 1 },
  // 3: P -> (P -> P)  [Axiom K]
  { rule: "AxiomK", a: P, b: P },
  // 4: P -> P  [Modus Ponens on 3, 2]
  { rule: "ModusPonens", premiseIdx: 3, impIdx: 2 },
];

const isValidInMeaning = semanticallyValid(identityGoal, ["P"]); // true (|= P -> P)
const isValidInForm = verifySyntacticProof(hilbertProofOfIdentity, identityGoal); // true (|- P -> P)
```

* **What happens if you add an unsound axiom** (e.g., `AxiomFake: A -> B`)? `verifySyntacticProof` (`|-`) returns `true` for `P -> Q`, while `semanticallyValid` (`|=`) returns `false` when `P = true, Q = false`. **Soundness breaks.**
* **What happens if you delete `AxiomS`?** `P -> P` remains `true` in `semanticallyValid` (`|=`), but `verifySyntacticProof` (`|-`) can no longer reach it. **Completeness breaks.**

---

## Part 2: Climbing the Expression Axis (Levels 0 to 9)

With the **Meaning** and **Causality** axes established, we can climb the **Expression (Z)** axis step by step. Each rung specifies:
* **Required Axioms & Rules (Form):** The baseline syntactic rules plus the exact delta introduced at this rung.
* **Semantic World (Meaning):** The mathematical universe that interprets the syntax.
* **Causality Shift (Statics $\to$ Dynamics):** How state and transitions behave at this level.
* **Decidability:** What an algorithm can automatically guarantee.

---

### Level 0: Pure Passive State Ontology (Frozen Statics, $t = 0$)

* **Required Axioms & Rules:** Identity / Reflexivity ($s = s$). Zero transition rules, zero input signals, zero logical connectives.
* **Axiom Delta:** *(Absolute baseline — pure Statics).*
* **Semantic World (Meaning):** A discrete set of states $Q$ with a designated initial state $q_0 \in Q$ existing at $t = 0$.
* **Causality Shift:** **Pure Statics.** Existence precedes interaction: before a transition function $\delta(\text{state}, \text{input})$ can run, an initial state $q_0$ must already exist in memory.
* **Decidability:** **Trivial ($O(1)$).** Checking identity ($s = q_0$) is instantaneous.

```typescript
// Level 0: Pure Passive State Ontology (Statics only, t = 0)
// Explicit discriminated unions make illegal states unrepresentable.

type User = { readonly id: string; readonly name: string };

type FetchState =
  | { readonly status: "idle" }
  | { readonly status: "loading" }
  | { readonly status: "success"; readonly data: User }
  | { readonly status: "error"; readonly error: string };

// The initial state q0 exists before any external input arrives:
const q0: FetchState = { status: "idle" };

// Contrast with tangled boolean flags (2^3 = 8 combinations, 4 of which are contradictory):
interface TangledFlags {
  isLoading: boolean;
  isSuccess: boolean;
  isError: boolean;
}
```

---

### Level 1: Meta-Level Causal Transition Systems (DFAs & Term Rewriting)

* **Required Axioms & Rules:** Level 0 + an external transition rule $\delta : Q \times \Sigma \to Q$ (or structural rewrite rule $S_1 \vdash S_2$).
* **Axiom Delta:** **+ Meta-Level Transition Rule ($\delta / \vdash$)** and **Bidirectional Algebraic Replacement ($X = Y$)**.
* **Semantic World (Meaning):** Deterministic Finite Automata (DFAs), Semi-Thue string rewriting systems, and state transition graphs.
* **Causality Shift:** **Introduces Dynamics.** The external runtime engine reads the current state $q_t$ and an external signal $\sigma \in \Sigma$, advancing the world to $q_{t+1}$. Switching on `state` first reflects that the current state acts as the interpreter of incoming signals.
* **Decidability:** **Decidable in $O(n)$** for DFAs (one step per input character); **Undecidable** for unrestricted string rewriting (the Word Problem).

```typescript
// Level 1A: State-First DFA Transition Engine (δ : Q × Σ -> Q)
type FetchEvent =
  | { readonly type: "FETCH" }
  | { readonly type: "RESOLVE"; readonly data: User }
  | { readonly type: "REJECT"; readonly error: string };

function delta(state: FetchState, event: FetchEvent): FetchState {
  // State-first dispatch: current state determines how signals are interpreted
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

// Level 1B: Bidirectional Algebraic Replacement (Context-Free Rewriting)
type ArithTerm =
  | { kind: "Num"; val: number }
  | { kind: "Var"; name: string }
  | { kind: "Add"; left: ArithTerm; right: ArithTerm };

function simplifyAlgebra(term: ArithTerm): ArithTerm {
  if (term.kind !== "Add") return term;
  const left = simplifyAlgebra(term.left);
  const right = simplifyAlgebra(term.right);
  // Symmetric identity replacement: x + 0 = x and 0 + x = x
  if (right.kind === "Num" && right.val === 0) return left;
  if (left.kind === "Num" && left.val === 0) return right;
  return { kind: "Add", left, right };
}
```

---

### Level 2: Pure Implicational Logic & Simply Typed $\lambda$-Calculus

* **Required Axioms & Rules:** Level 1 + object-level implication ($\to$), abstraction ($\lambda$), and directed elimination (Modus Ponens / $\beta$-reduction).
* **Axiom Delta:** **+ Internalized Implication ($A \to B$)**, **Combinators $K$ ($A \to (B \to A)$) & $S$ ($(A \to (B \to C)) \to ((A \to B) \to (A \to C))$)**, and **Modus Ponens / $\beta$-Reduction**.
* **Semantic World (Meaning):** Cartesian Closed Categories (sets and functions between them).
* **Causality Shift:** **Internalizes Causality into Form.** A causal transition ($A \vdash B$) is packaged into a first-class noun ($A \to B$) that can be passed as an argument, returned as a value, and curried—unpacking back into causal execution via $\beta$-reduction.
* **Decidability:** **Decidable** (PSPACE-complete for propositional provability; linear time for basic type checking).

```typescript
// Level 2: SKI Combinators & Currying (Pure Implicational Logic, zero booleans!)
const I = <A>(a: A): A => a;
const K = <A>(a: A) => <B>(_b: B): A => a;
const S =
  <A, B, C>(f: (a: A) => (b: B) => C) =>
  (g: (a: A) => B) =>
  (a: A): C =>
    f(a)(g(a));

// Currying bridges conjunction-like pairs (A, B) -> C with nested implications A -> (B -> C)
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

### Level 3: Positive Horn Logic (Prolog / Datalog Core)

* **Required Axioms & Rules:** Level 2 + Conjunction ($\land$) introduction and elimination.
* **Axiom Delta:** **+ Conjunction ($A \land B$)**, enabling multi-premise rules of the form $(A_1 \land A_2 \land \dots \land A_k) \to C$.
* **Semantic World (Meaning):** Least Herbrand Models (minimal fixed-point sets of derived facts).
* **Causality Shift:** **Multi-Input Forward Chaining.** A transition fires only when *all* required premises in a rule are simultaneously present in the state set.
* **Decidability:** **Decidable in Linear/Polynomial Time ($O(N)$)** for propositional Horn-SAT.

```typescript
// Level 3: Linear-Time Horn-SAT Forward-Chaining Solver
interface HornRule {
  readonly premises: ReadonlyArray<string>;
  readonly conclusion: string;
}

function solveHornSAT(initialFacts: string[], rules: HornRule[]): Set<string> {
  const known = new Set(initialFacts);
  let changed = true;

  // Monotonic fixed-point iteration: accumulates facts until no new rules fire
  while (changed) {
    changed = false;
    for (const rule of rules) {
      if (!known.has(rule.conclusion) && rule.premises.every((p) => known.has(p))) {
        known.add(rule.conclusion);
        changed = true;
      }
    }
  }
  return known;
}
```

---

### Level 4: Minimal & Intuitionistic Logic (Constructive Type Theory Core)

* **Required Axioms & Rules:** Level 3 + Disjunction ($\lor$), Absurdity ($\bot$), and *Ex Falso Quodlibet* ($\bot \to A$).
* **Axiom Delta:** **+ Disjunction ($A \lor B$)** (tagged unions), **Negation as Refutation ($\neg A \equiv A \to \bot$)**, and **Ex Falso ($\bot \to A$)**.
* **Semantic World (Meaning):** Heyting Algebras, Topological Open Sets, and Kripke Worlds (growing states of knowledge).
* **Causality Shift:** **Witness-Preserving Dynamics.** Every proof of $A \lor B$ must eagerly supply a concrete tag (`left` or `right`). Forward contrapositive ($(A \to B) \to (\neg B \to \neg A)$) and NAND-to-implication currying work constructively, while Double Negation Elimination ($\neg\neg A \to A$) is rejected.
* **Decidability:** **Decidable (PSPACE-complete)** for propositional intuitionistic logic.

```typescript
// Level 4: Constructive Logic & NAND Currying in TypeScript
type Not<T> = (proof: T) => never;

type Either<A, B> =
  | { readonly side: "left"; readonly value: A }
  | { readonly side: "right"; readonly value: B };

// Constructive Forward Contrapositive: (A -> B) -> (Not<B> -> Not<A>)
const contrapositive =
  <A, B>(f: (a: A) => B) =>
  (notB: Not<B>): Not<A> =>
  (a: A): never =>
    notB(f(a));

// Constructive NAND: Not<[A, B]> directly yields both symmetric implications
// without ever passing through Not<A> | Not<B> (which requires an eager witness!)
type Nand<A, B> = (pair: readonly [A, B]) => never;

const nandToForwardImp =
  <A, B>(nand: Nand<A, B>) =>
  (a: A): Not<B> =>
  (b: B): never =>
    nand([a, b]);

const nandToReverseImp =
  <A, B>(nand: Nand<A, B>) =>
  (b: B): Not<A> =>
  (a: A): never =>
    nand([a, b]);
```

---

### Level 5: Classical Propositional Logic (2-SAT $\to$ Full SAT)

* **Required Axioms & Rules:** Level 4 + Classical Negation.
* **Axiom Delta:** **+ Law of Excluded Middle ($A \lor \neg A$)** and **Double Negation Elimination ($\neg\neg A \to A$)**.
* **Semantic World (Meaning):** Two-Valued Boolean Algebras ($\{\text{true}, \text{false}\}$).
* **Causality Shift:** **Bidirectional Constraint Propagation.** Because $\neg\neg A \equiv A$, contrapositives become symmetric ($A \to \neg B \iff B \to \neg A$), turning binary clauses into two-way implication graphs solvable via Strongly Connected Components (2-SAT), while general 3-literal clauses require backtracking search (CDCL).
* **Decidability:** **Decidable in $O(V + E)$** for 2-SAT (Krom fragment); **Decidable, NP-Complete** for full SAT (3-SAT+).

```typescript
// Level 5: O(V + E) 2-SAT Solver via Kosaraju's Strongly Connected Components
// Variable x (0..n-1) is encoded as node 2*x (true) and 2*x + 1 (false).
class TwoSATSolver {
  private readonly n: number;
  private readonly adj: number[][];
  private readonly revAdj: number[][];

  constructor(numVars: number) {
    this.n = numVars;
    this.adj = Array.from({ length: 2 * numVars }, () => []);
    this.revAdj = Array.from({ length: 2 * numVars }, () => []);
  }

  private addEdge(u: number, v: number): void {
    this.adj[u].push(v);
    this.revAdj[v].push(u);
  }

  // Adds clause (litA OR litB), expanding to (~litA -> litB) AND (~litB -> litA)
  addClause(litA: number, litB: number): void {
    this.addEdge(litA ^ 1, litB);
    this.addEdge(litB ^ 1, litA);
  }

  solve(): boolean[] | null {
    const totalNodes = 2 * this.n;
    const visited = new Uint8Array(totalNodes);
    const order: number[] = [];

    const dfs1 = (u: number) => {
      visited[u] = 1;
      for (const v of this.adj[u]) if (!visited[v]) dfs1(v);
      order.push(u);
    };
    for (let i = 0; i < totalNodes; i++) if (!visited[i]) dfs1(i);

    const comp = new Int32Array(totalNodes).fill(-1);
    let compId = 0;
    const dfs2 = (u: number) => {
      comp[u] = compId;
      for (const v of this.revAdj[u]) if (comp[v] === -1) dfs2(v);
    };
    for (let i = totalNodes - 1; i >= 0; i--) {
      const u = order[i];
      if (comp[u] === -1) {
        dfs2(u);
        compId++;
      }
    }

    const assignment: boolean[] = new Array(this.n);
    for (let x = 0; x < this.n; x++) {
      // If x and ~x lie in the same SCC, a bidirectional contradiction cycle exists!
      if (comp[2 * x] === comp[2 * x + 1]) return null;
      assignment[x] = comp[2 * x] > comp[2 * x + 1];
    }
    return assignment;
  }
}
```

---

### Level 6: Quantifier-Free First-Order Theories (Decidable SMT)

* **Required Axioms & Rules:** Level 5 + Equality ($=$) and domain-specific background theories (without arbitrary quantifiers or non-linear multiplication).
* **Axiom Delta:** **+ Congruence Closure ($x = y \to f(x) = f(y)$)** and **Linear Arithmetic ($x + 0 = x$, $x + S(y) = S(x + y)$)**.
* **Semantic World (Meaning):** Unbounded structures over $\mathbb{Z}$, $\mathbb{R}$, arrays, and fixed-width bitvectors.
* **Causality Shift:** **Theory-Aware Propagation (DPLL(T)).** A boolean SAT solver cooperates with specialized algebraic decision procedures (Union-Find, Simplex, Bellman-Ford) to prune contradictory paths over infinite domains without bit-blasting.
* **Decidability:** **Decidable** (Double-exponential worst-case for full Presburger arithmetic; polynomial for difference logic $x - y \le c$).

```typescript
// Level 6: Decidable SMT Theory Solver — Difference Logic (x - y <= c) via Bellman-Ford
interface DiffConstraint {
  readonly x: string;
  readonly y: string;
  readonly c: number; // Represents: x - y <= c
}

function solveDifferenceLogic(
  vars: string[],
  constraints: DiffConstraint[]
): Record<string, number> | null {
  const dist: Record<string, number> = {};
  for (const v of vars) dist[v] = 0;

  // Relax edges |V| - 1 times; a negative cycle implies an unsatisfiable inequality loop
  for (let i = 0; i < vars.length; i++) {
    let updated = false;
    for (const { x, y, c } of constraints) {
      if (dist[y] + c < dist[x]) {
        if (i === vars.length - 1) return null; // Negative cycle -> UNSAT!
        dist[x] = dist[y] + c;
        updated = true;
      }
    }
    if (!updated) break;
  }
  return dist;
}
```

---

### Level 7: First-Order Predicate Logic (FOL)

* **Required Axioms & Rules:** Level 5 + Equality + Universal ($\forall$) and Existential ($\exists$) quantifier rules.
* **Axiom Delta:** **+ Universal Instantiation ($(\forall x.\, P(x)) \to P(t)$)** and **Existential Generalization ($P(t) \to (\exists x.\, P(x))$)**.
* **Semantic World (Meaning):** Tarskian Structures $(D, I)$ consisting of an arbitrary domain $D$ and an interpretation function $I$ mapping predicates and functions to relations on $D$.
* **Causality Shift:** **Unbounded Term Instantiation.** Substituting arbitrary terms $t$ into quantified rules can generate infinitely many ground instances.
* **Decidability:** **Semi-Decidable (Complete).** By Gödel's Completeness Theorem, every valid FOL formula has a finite proof that a theorem prover will eventually find—but if a formula is invalid over an infinite domain, the search may run forever.

```typescript
// Level 7: First-Order Logic (FOL) Evaluator over a Finite Tarskian Model
type FOLFormula =
  | { kind: "Pred"; name: string; arg: string }
  | { kind: "Imp"; left: FOLFormula; right: FOLFormula }
  | { kind: "ForAll"; variable: string; body: FOLFormula }
  | { kind: "Exists"; variable: string; body: FOLFormula };

interface TarskianModel<D> {
  readonly domain: ReadonlyArray<D>;
  readonly predicates: Record<string, (val: D) => boolean>;
}

function evalFOL<D>(
  formula: FOLFormula,
  model: TarskianModel<D>,
  env: Record<string, D> = {}
): boolean {
  switch (formula.kind) {
    case "Pred":
      return model.predicates[formula.name](env[formula.arg]);
    case "Imp":
      return !evalFOL(formula.left, model, env) || evalFOL(formula.right, model, env);
    case "ForAll":
      return model.domain.every((d) =>
        evalFOL(formula.body, model, { ...env, [formula.variable]: d })
      );
    case "Exists":
      return model.domain.some((d) =>
        evalFOL(formula.body, model, { ...env, [formula.variable]: d })
      );
  }
}
```

---

### Level 8: Peano Arithmetic, Higher-Order Logic & Dependent Type Theory

* **Required Axioms & Rules:** Level 7 + Non-Linear Multiplication + Mathematical Induction (or Level 4 Intuitionistic Core + Dependent $\Pi / \Sigma$ Types + Structural Recursion).
* **Axiom Delta:**
  * **Peano / HOL:** **+ Multiplication ($x \cdot S(y) = (x \cdot y) + x$)**, **+ Induction Schema ($P(0) \land \forall n.(P(n) \to P(n+1)) \to \forall n.P(n)$)**, **+ Higher-Order Comprehension ($\forall P$)**.
  * **Dependent Type Theory (Lean / Coq / Agda):** **+ Dependent Function Types ($\Pi x:A.\, B(x)$)** and **Structural Recursion** (enforcing termination).
* **Semantic World (Meaning):** The Standard Model $\mathbb{N}$ (and non-standard impostor models), Toposes, and Homotopy Type Theory spaces.
* **Causality Shift:** **Compile-Time Evaluation Inside Types.** In dependent type theory, **Syntactic Dynamics ($\beta$-reduction)** runs *inside* the static type checker so that types can depend on computed values (such as `Vector<T, n + m>`).
* **Decidability:**
  * **Peano Arithmetic / HOL:** **Undecidable & Incomplete** (Gödel's Incompleteness Theorems — truth in $\mathbb{N}$ permanently outruns finite syntactic proof).
  * **Dependent Type Theory:** **Type Checking is Decidable** (because structural recursion guarantees termination); **Proof Search is Undecidable**.

```typescript
// Level 8: Peano Structural Induction & Type-Level Dependent Vectors
type Nat = { readonly kind: "Zero" } | { readonly kind: "Succ"; readonly prev: Nat };

const Zero: Nat = { kind: "Zero" };
const Succ = (prev: Nat): Nat => ({ kind: "Succ", prev });

// Structural recursion corresponds directly to Mathematical Induction over Nat
function natInduction<P>(base: P, step: (n: Nat, acc: P) => P, n: Nat): P {
  if (n.kind === "Zero") return base;
  return step(n.prev, natInduction(base, step, n.prev));
}

const addNat = (a: Nat, b: Nat): Nat => natInduction<Nat>(a, (_n, acc) => Succ(acc), b);
const multNat = (a: Nat, b: Nat): Nat => natInduction<Nat>(Zero, (_n, acc) => addNat(acc, a), b);

// Type-level length-indexed tuple (simulating dependent Vector<T, N>)
type Vec<T, N extends number, Acc extends T[] = []> = Acc["length"] extends N
  ? Acc
  : Vec<T, N, [...Acc, T]>;

const pairOfStrings: Vec<string, 2> = ["hello", "world"];
// const invalidVec: Vec<string, 2> = ["only one"]; // Compile-time type error!
```

---

### Level 9: Unrestricted Computation (Turing-Complete Languages)

* **Required Axioms & Rules:** Level 2 (Untyped $\lambda$-calculus) or Level 1 (State machine + unbounded tape) + unrestricted general recursion.
* **Axiom Delta:** **$- \text{Termination / Totality Restrictions}$** and **+ Unrestricted Fixed-Point Combinator (`fix : (A -> A) -> A`)**.
* **Semantic World (Meaning):** Scott Domains (partial functions that may return a value or diverge to $\bot_{\text{loop}}$) and Universal Turing Machines.
* **Causality Shift:** **Unbounded Self-Referential Dynamics.** A Universal Turing Machine stores its own transition table as passive data on its tape and interprets it dynamically—blurring the boundary between Statics and Dynamics, at the cost of non-termination.
* **Decidability:** **Undecidable for All Non-Trivial Semantic Properties** (Turing's Halting Problem and **Rice's Theorem**). Furthermore, adding `fix` destroys logical soundness because an infinite loop inhabits the empty type `never` (`False`).

```typescript
// Level 9A: Unrestricted Fixed-Point Combinator (Z-Combinator for strict evaluation)
type RecursiveFn<A, B> = (f: (a: A) => B) => (a: A) => B;

const fix = <A, B>(fn: RecursiveFn<A, B>): ((a: A) => B) =>
  ((x: (y: any) => (a: A) => B) => fn((a: A) => x(x)(a)))(
    (x: (y: any) => (a: A) => B) => fn((a: A) => x(x)(a))
  );

const factorial = fix<number, number>((self) => (n) => (n <= 1 ? 1 : n * self(n - 1)));

// Level 9B: Why Turing Completeness Breaks Logical Soundness (Inhabiting `never`)
function unsoundProofOfFalse(): never {
  while (true) {
    // Non-termination satisfies `never` in TypeScript, breaking Curry-Howard soundness!
  }
}
```

---

## Part 3: Master 3D Reference Table (Meaning, Causality & Expression)

| Level (Z-Axis) | Required Axioms & Rules (Form) | Axioms That Change (Delta) | Semantic World (Meaning) | Causality Shift (Statics $\to$ Dynamics) | Decidability | Examples |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **0. Passive State Ontology** | Identity ($s = s$) | *(Baseline: pure Statics at $t = 0$)* | Discrete state space $Q$ with initial state $q_0 \in Q$ | Pure Statics; no transitions exist yet | **Trivial ($O(1)$)** | Tagged unions at rest, $q_0$ initialization |
| **1. Meta-Level Transitions** | Level 0 + transition rule $\delta / \vdash$ | **+ $\delta : Q \times \Sigma \to Q$**<br>**+ Algebraic Replacement ($X = Y$)** | DFAs, Semi-Thue rewriting systems | Introduces external Dynamics; state interprets input | **$O(n)$** for DFAs; **Undecidable** for general rewriting | State machines (`switch (state)`), regex lexers |
| **2. Pure Implicational Logic** | Level 1 + implication ($\to$) & $\beta$-reduction | **+ $A \to B$**, **$K$ & $S$ combinators**, **Modus Ponens** | Cartesian Closed Categories (Sets & Functions) | Internalizes transitions into first-class values | **Decidable** (PSPACE-complete; linear type check) | Simply typed $\lambda$-calculus, currying, SKI |
| **3. Positive Horn Logic** | Level 2 + Conjunction ($\land$) | **+ Conjunction ($A \land B$)** (`(A ∧ B) -> C`) | Least Herbrand Models | Multi-input forward chaining to fixed point | **Decidable in $O(N)$** (Polynomial time) | Datalog, Prolog core, Hindley-Milner inference |
| **4. Intuitionistic Logic** | Level 3 + Disjunction ($\lor$) & Falsity ($\bot$) | **+ $A \lor B$**, **$\neg A \equiv A \to \bot$**, **Ex Falso ($\bot \to A$)** | Heyting Algebras, Topological Open Sets, Kripke Worlds | Eager witnesses required for `OR`; forward contrapositive | **Decidable** (PSPACE-complete) | Constructive proofs, Rust `Result<T, E>`, NAND currying |
| **5. Classical Propositional Logic** | Level 4 + Classical Negation | **+ LEM ($A \lor \neg A$)**<br>**+ Double Negation ($\neg\neg A \to A$)** | Two-Valued Boolean Algebras ($\{\text{true}, \text{false}\}$) | Bidirectional contrapositive & two-way implication graphs | **$O(V+E)$** for 2-SAT; **NP-Complete** for 3-SAT+ | NAND/NOR gates, 2-SAT (SCCs), CDCL SAT solvers |
| **6. Decidable SMT Theories** | Level 5 + Equality + Linear Theories | **+ Congruence ($x=y \to f(x)=f(y)$)**<br>**+ Linear Addition** *(no `*`)* | $\mathbb{Z}$, $\mathbb{R}$, Arrays, Bitvectors | Theory-guided pruning (DPLL(T)) over infinite domains | **Decidable** (Polynomial for diff logic; 2-EXP Presburger) | Z3 / CVC5, array bounds checks, Bellman-Ford |
| **7. First-Order Logic (FOL)** | Level 5 + Equality + Quantifiers | **+ $\forall$ Instantiation**<br>**+ $\exists$ Generalization** | Tarskian Structures $(D, I)$ | Unbounded term substitution over infinite domains | **Semi-Decidable** (Complete; may loop if invalid) | SQL relational calculus, group theory, Vampire |
| **8. Peano Arithmetic / HOL / Dependent Types** | FOL + Multiplication + Induction (or Intuitionistic + $\Pi / \Sigma$ Types) | **+ Multiplication (`*`) & Induction**<br>**+ Dependent $\Pi / \Sigma$ Types** & **Structural Recursion** | Standard $\mathbb{N}$, Toposes, Homotopy Type Theory | $\beta$-reduction runs *inside* static type checking | **Undecidable & Incomplete** (PA/HOL); **Decidable Type Check** (Dependent Types) | Number theory, Lean, Coq, Agda, `Vec<T, N>` |
| **9. Unrestricted Computation** | Level 1 / Level 2 + General Recursion | **$- \text{Termination}$**<br>**+ Fixed-Point Combinator (`fix`)** | Scott Domains & Universal Turing Machines | Self-referential Dynamics; code and data unify on tape | **Undecidable** (Halting Problem & Rice's Theorem) | Turing machines, untyped $\lambda$-calculus, TypeScript |

---

## Part 4: Architectural Takeaways for Software Engineers

1. **Always Separate Statics from Dynamics (Causality Axis):** Never encode state transitions as passive boolean flags. Define an explicit initial state $q_0$ (Level 0) and a deterministic transition function $\delta(\text{state}, \text{event})$ (Level 1) so illegal states cannot exist at rest.
2. **Pull Verification Down the Z-Axis:** Whenever possible, model business rules as finite state machines (Level 1), Horn rules (Level 3), 2-SAT implication graphs (Level 5), or linear SMT constraints (Level 6) rather than arbitrary Turing-complete code (Level 9). Every rung you step down buys back **automated decidability**.
3. **Use Types to Bridge Form and Meaning:** In languages like TypeScript and Rust, static types act as a lightweight **Form** layer that checks structural invariants before **Meaning** (runtime execution) ever begins—preventing the Tortoise's infinite regress by baking verification directly into the compiler.
