# From Bedrock to Turing Completeness: A First-Principles Mental Model of Logic and Computation

This guide constructs a complete mental model of formal logic and computation from first principles—starting with pure passive state at rest (`Level 0`) and climbing step-by-step up to Turing-complete languages (`Level 9`).

---

## Part 1: The Irreducible Bedrock & The 3D Conceptual Space

### 1.1 The Three Orthogonal Axes (3D Conceptual Space)
To understand how logic, proof theory, and computer science fit together without conflating separate concepts, organize the domain as a **3-dimensional conceptual space** spanned by **three orthogonal axes**:

* **X-Axis — The Form–Meaning Axis (Syntax $\longleftrightarrow$ Semantics):**
  * **Form (Syntax):** Mechanical symbol manipulation, grammar rules, type signatures, and formal proof steps ($\Gamma \vdash \varphi$)—computed without knowing what the symbols *mean*.
  * **Meaning (Semantics):** Mathematical worlds, truth values, sets, topological open sets, and runtime behavior ($\Gamma \models \varphi$)—what the symbols actually *denote* or *do*.
* **Y-Axis — The Statics–Dynamics Axis (Passive $\longleftrightarrow$ Active):**
  * **Statics (Passive):** Structures at rest—types, state schemas, ASTs, propositions, and mathematical sets before any step occurs.
  * **Dynamics (Active):** State transitions, evaluation steps ($\beta$-reduction), and inference rules that move the system from one configuration to the next.
* **Z-Axis — The Expressive Power Axis (Level 0 $\longrightarrow$ Level 9):**
  * The vertical ladder of axioms and memory structures—tracking how adding expressive power trades away algorithmic decidability.

#### Horizontal Slice: The 2D Coordinate Plane (At a Fixed Expressive Level)
Slicing horizontally at any fixed level on the Z-axis yields a single **2D plane** divided into four distinct quadrants:

| | **Form (Syntax / Proof Theory)** | **Meaning (Semantics / Model Theory)** |
| :--- | :--- | :--- |
| **Statics (Passive at Rest)** | **Syntactic Statics**<br>Grammars, type signatures, ASTs, passive formulas (`A → B`) | **Semantic Statics**<br>State spaces ($Q$), mathematical worlds ($\mathbb{N}$), truth tables, open sets |
| **Dynamics (Active Execution)** | **Syntactic Dynamics**<br>Turnstile inference rules (`⊢`), $\beta$-reduction, string rewriting, compilers | **Semantic Dynamics**<br>State transitions ($\delta$), operational runtime evaluation, model satisfaction (`⊨`) |

> **Why Soundness and Completeness Bridge the Plane:**
> * **Soundness (`⊢` implies `⊨`):** Every transition produced by **Syntactic Dynamics** preserves truth in **Semantic Meaning** (your compiler/proof rules never invent false conclusions).
> * **Completeness (`⊨` implies `⊢`):** Every truth in **Semantic Meaning** can be reached by a finite path in **Syntactic Dynamics**.

---

### 1.2 Lewis Carroll's Tortoise & Achilles: Why Statics Alone Cannot Execute
In his 1895 dialogue *"What the Tortoise Said to Achilles"*, Lewis Carroll exposed what happens when you try to collapse **Dynamics** into **Statics** on the Form side of the plane.

Achilles and the Tortoise examine a classic Euclidean deduction:
* **Premise A:** Things that are equal to the same are equal to each other.
* **Premise B:** The two sides of this Triangle are things that are equal to the same.
* **Therefore (Conclusion Z):** The two sides of this Triangle are equal to each other.

#### The Core Conflict: Materializing `Z` as a New Object
At the start of the conversation, the notebook holds an initial passive state in **Syntactic Statics**:
$$S_0 = \{A, B\}$$

Notice that **`Z` does not yet exist** as an object in the notebook. Achilles wants the Tortoise to execute a **Syntactic Dynamics** step: take $\{A, B\}$, apply an active inference rule, and **materialize `Z` as a brand-new verified fact** ($S_1 = \{A, B, Z\}$).

The Tortoise refuses to execute the transition. Instead, he traps Achilles inside **Syntactic Statics**:
1. **The Tortoise's Delay Tactic:** *"I accept $A$ and $B$, but not $Z$. Write down a new rule **Premise C**: 'If $A$ and $B$ are true, therefore $Z$ must be true.' I will accept $C$ as well."*
2. **State Remains Inert:** The notebook now holds $S_1 = \{A, B, C\}$. Because Premise $C$ is just another passive string in **Syntactic Statics**, **`Z` is still unmaterialized**—it sits inside $C$ as an unevaluated conditional thunk.
3. **Infinite Regress:** Every time Achilles demands $Z$, the Tortoise appends another static premise ($D$: *"If $A, B, C$, then $Z$"*, $E$, $F$, ...) without ever firing the transition engine.

#### Tautologies and Context-Free Truth
Premise $C$—written formally as $(A \land B) \to Z$—introduces two foundational ideas:
* **Tautology:** A formula whose structural shape guarantees truth under *every* possible truth assignment, regardless of what $A$, $B$, or $Z$ stand for.
* **Context-Free Truth (Syntactic Validity):** Because a tautology holds purely by its syntactic form, a mechanical engine can validate it without inspecting real-world context (geometry, physics, or word meanings).

```typescript
// Demonstrating the Tortoise's Infinite Regress vs. Meta-Level Execution

type Fact = string;

interface NotebookState {
  readonly facts: ReadonlySet<Fact>;
}

// 1. THE TORTOISE (Stuck in Syntactic Statics):
// Appends new conditional strings without ever materializing "Z".
function tortoiseAppendRule(state: NotebookState, step: number): NotebookState {
  const premiseChain = Array.from(state.facts).join(" AND ");
  const newRule: Fact = `Rule_${step}: IF (${premiseChain}) THEN Z`;
  const nextFacts = new Set(state.facts);
  nextFacts.add(newRule);
  return { facts: nextFacts }; // "Z" is NEVER added to facts!
}

// 2. ACHILLES (Firing Syntactic Dynamics / Meta-Level Transition):
// The hardcoded engine inspects the static state and materializes "Z".
function achillesExecuteStep(state: NotebookState): NotebookState {
  const nextFacts = new Set(state.facts);
  if (nextFacts.has("A") && nextFacts.has("B")) {
    nextFacts.add("Z"); // Transition fires: "Z" is now a first-class fact!
  }
  return { facts: nextFacts };
}

let notebook: NotebookState = { facts: new Set(["A", "B"]) };
notebook = tortoiseAppendRule(notebook, 1); // { "A", "B", "Rule_1: IF (A AND B) THEN Z" }
notebook = tortoiseAppendRule(notebook, 2); // Infinite regress: "Z" still missing!
notebook = achillesExecuteStep(notebook);   // { ..., "Z" } -> Materialized!
```

---

### 1.3 Mapping the Four Implication & Replacement Concepts onto the 2D Plane
Four closely related concepts sit at distinct coordinates on the **Form–Meaning** and **Statics–Dynamics** axes:

| Concept | Notation | 2D Plane Coordinate | Directionality & Scope | Role in the Mental Model |
| :--- | :--- | :--- | :--- | :--- |
| **Material Implication** | $A \to B$ | **Syntactic Statics** *(Form × Statics)* | **One-way** ($A$ to $B$); local truth-functional (`!A || B`) | A passive object-level formula or function type (`(a: A) => B`). Inert until invoked. |
| **Logical Implication** | $A \vdash B$ | **Syntactic Dynamics** *(Form × Dynamics)* | **One-way**; structural meta-level derivability | The compiler/proof-system verdict that $B$ is reachable from $A$ via valid inference steps. |
| **Semantic Entailment** | $A \models B$ | **Semantic Dynamics** *(Meaning × Dynamics)* | **One-way**; universal across all models | Asserts that in *every* mathematical world where $A$ holds, $B$ is guaranteed to hold. |
| **Modus Ponens** | $A, A \to B \vdash B$ | **Bridge: Statics $\to$ Dynamics** *(Form)* | **One-way**; consumes `(A, A → B)` to emit `B` | The directed operational rule that unpacks a passive `A → B` formula into an active step. |
| **Algebraic Replacement** | $X = Y$ | **Syntactic & Semantic Dynamics** | **Two-way** ($X \leftrightarrow Y$); context-free | Bidirectional substitution: replaces equals with equals anywhere inside an expression tree. |

---

### 1.4 TypeScript Demonstration: Form (`⊢`) vs. Meaning (`⊨`)
To make the **Form–Meaning axis** concrete, the code below implements two completely isolated engines for propositional logic:
1. **Meaning Engine (`semanticallyValid` / `⊨`):** Evaluates formulas across all boolean truth-table worlds without knowing any proof rules.
2. **Form Engine (`verifyProof` / `⊢`):** Verifies step-by-step Hilbert proofs using only symbol pattern-matching (`K`, `S`, and `Modus Ponens`) without knowing what `true` or `false` mean.

```typescript
// ============================================================================
// SHARED AST (Syntactic Statics)
// ============================================================================
type Prop =
  | { readonly kind: "Atom"; readonly name: string }
  | { readonly kind: "Imp"; readonly left: Prop; readonly right: Prop };

const Atom = (name: string): Prop => ({ kind: "Atom", name });
const Imp = (left: Prop, right: Prop): Prop => ({ kind: "Imp", left, right });

function propEquals(a: Prop, b: Prop): boolean {
  if (a.kind === "Atom" && b.kind === "Atom") return a.name === b.name;
  if (a.kind === "Imp" && b.kind === "Imp") {
    return propEquals(a.left, b.left) && propEquals(a.right, b.right);
  }
  return false;
}

// ============================================================================
// 1. MEANING AXIS (Semantics: Γ ⊨ φ via Truth-Table Worlds)
// ============================================================================
type Valuation = Record<string, boolean>;

function evalSemantics(p: Prop, env: Valuation): boolean {
  switch (p.kind) {
    case "Atom":
      return env[p.name] ?? false;
    case "Imp":
      // Material implication semantics: !left || right
      return !evalSemantics(p.left, env) || evalSemantics(p.right, env);
  }
}

function collectAtoms(p: Prop, acc = new Set<string>()): Set<string> {
  if (p.kind === "Atom") acc.add(p.name);
  else {
    collectAtoms(p.left, acc);
    collectAtoms(p.right, acc);
  }
  return acc;
}

// Semantic Entailment (⊨ φ): True in ALL possible boolean worlds
function semanticallyValid(formula: Prop): boolean {
  const atoms = Array.from(collectAtoms(formula));
  const totalWorlds = 1 << atoms.length;

  for (let mask = 0; mask < totalWorlds; mask++) {
    const env: Valuation = {};
    atoms.forEach((atom, idx) => {
      env[atom] = Boolean((mask >> idx) & 1);
    });
    if (!evalSemantics(formula, env)) return false; // Counterexample world found!
  }
  return true;
}

// ============================================================================
// 2. FORM AXIS (Syntax: ⊢ φ via Hilbert Axioms + Modus Ponens)
// ============================================================================
// Axiom K: A → (B → A)
function isAxiomK(p: Prop): boolean {
  if (p.kind !== "Imp" || p.right.kind !== "Imp") return false;
  return propEquals(p.left, p.right.right);
}

// Axiom S: (A → (B → C)) → ((A → B) → (A → C))
function isAxiomS(p: Prop): boolean {
  if (p.kind !== "Imp" || p.left.kind !== "Imp" || p.right.kind !== "Imp") return false;
  const lhs = p.left;
  const rhs = p.right;
  if (lhs.right.kind !== "Imp" || rhs.left.kind !== "Imp" || rhs.right.kind !== "Imp") {
    return false;
  }
  const A = lhs.left;
  const B = lhs.right.left;
  const C = lhs.right.right;
  return (
    propEquals(rhs.left.left, A) &&
    propEquals(rhs.left.right, B) &&
    propEquals(rhs.right.left, A) &&
    propEquals(rhs.right.right, C)
  );
}

// Syntactic Proof Checker (⊢): Pure symbol manipulation, zero truth tables!
function verifyProof(steps: readonly Prop[], goal: Prop): boolean {
  const proven: Prop[] = [];

  for (const step of steps) {
    const byAxiom = isAxiomK(step) || isAxiomS(step);
    // Modus Ponens: Check if proven already contains X and (X → step)
    const byModusPonens = proven.some(
      (imp) =>
        imp.kind === "Imp" &&
        propEquals(imp.right, step) &&
        proven.some((antecedent) => propEquals(antecedent, imp.left))
    );

    if (!byAxiom && !byModusPonens) return false; // Illegal syntactic jump!
    proven.push(step);
  }
  return proven.some((p) => propEquals(p, goal));
}

// ============================================================================
// DEMONSTRATION: Proving Identity (P → P) on Both Axes Independently
// ============================================================================
const P = Atom("P");
const pImpliesP = Imp(P, P);

// Classic 5-line Hilbert derivation of P → P using only K, S, and Modus Ponens:
const step1 = Imp(P, Imp(pImpliesP, P));                                     // Axiom K
const step2 = Imp(Imp(P, Imp(pImpliesP, P)), Imp(Imp(P, pImpliesP), Imp(P, P))); // Axiom S
const step3 = Imp(Imp(P, pImpliesP), Imp(P, P));                             // MP(step1, step2)
const step4 = Imp(P, pImpliesP);                                             // Axiom K
const step5 = Imp(P, P);                                                     // MP(step4, step3)

console.log("Semantic Validity (⊨ P → P):", semanticallyValid(pImpliesP));           // true
console.log("Syntactic Proof   (⊢ P → P):", verifyProof([step1, step2, step3, step4, step5], pImpliesP)); // true
```

---

## Part 2: Climbing the Z-Axis — Step-by-Step Construction (Levels 0 to 9)

Every rung up the **Expressive Power axis (Z-axis)** introduces a new structural capability across **Statics**, **Dynamics**, **Form**, and **Meaning**—trading away automated decidability in exchange for richer expressiveness.

---

### Level 0: Pure Passive State Ontology (The Ground Floor)
* **Statics vs. Dynamics:** Pure **Statics** ($t = 0$). There are zero transitions, zero inputs, and zero rules of inference—only the existence of a valid state space $Q$ and an initial state $q_0 \in Q$.
* **Form vs. Meaning:**
  * **Form:** Distinct type constructors / state labels (`"idle"`, `"loading"`, `"success"`, `"error"`).
  * **Meaning:** A discrete set of mutually exclusive configurations where illegal states are unrepresentable.
* **Required Axioms:** Existence of initial state ($q_0 \in Q$) and Reflexive Identity ($s = s$).
* **Decidability:** Trivially decidable in $O(1)$ time (static schema inspection).

```typescript
// Level 0: Pure Passive State at t = 0 (Zero transitions yet)
interface User {
  readonly id: string;
  readonly name: string;
}

// Explicit discriminated union eliminates impossible boolean combinations
type FetchState =
  | { readonly status: "idle" }
  | { readonly status: "loading" }
  | { readonly status: "success"; readonly data: User }
  | { readonly status: "error"; readonly error: string };

// Initial state q0 exists before any input signal arrives
const initialState: FetchState = { status: "idle" };
```

---

### Level 1: Meta-Level Transition Systems (DFA & Term Rewriting)
* **Axiom / Rule Delta:** Introduces **Syntactic & Semantic Dynamics** via an external meta-level transition function $\delta : Q \times \Sigma \to Q$ (for Deterministic Finite Automata) or bidirectional **Algebraic Replacement** ($X = Y$).
* **Why State Comes First:** An external signal $\sigma \in \Sigma$ has no meaning in a vacuum; the current state $q \in Q$ sits in memory and dictates how incoming signals are interpreted (`switch (state.status)`).
* **Form vs. Meaning:**
  * **Form:** State transition tables, Semi-Thue string rewrite rules ($u \to v$), and algebraic identities.
  * **Meaning:** Deterministic trajectories through state space; regular languages recognized by finite memory ($O(1)$ space).
* **Decidability:** Decidable in linear time $O(n)$ for DFAs; undecidable in general for unrestricted string rewriting (Post's Word Problem).

```typescript
// Level 1: State-First Transition Function δ : Q × Σ → Q
type FetchEvent =
  | { readonly type: "FETCH" }
  | { readonly type: "RESOLVE"; readonly data: User }
  | { readonly type: "REJECT"; readonly error: string };

function transition(state: FetchState, event: FetchEvent): FetchState {
  // Current state interprets the incoming signal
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

// Bidirectional Algebraic Replacement (X = Y) via AST Rewriting
type Expr =
  | { readonly kind: "Num"; readonly val: number }
  | { readonly kind: "Var"; readonly name: string }
  | { readonly kind: "Add"; readonly left: Expr; readonly right: Expr };

function simplifyAlgebra(e: Expr): Expr {
  if (e.kind !== "Add") return e;
  const left = simplifyAlgebra(e.left);
  const right = simplifyAlgebra(e.right);
  // Identity replacement rules: x + 0 = x and 0 + x = x
  if (right.kind === "Num" && right.val === 0) return left;
  if (left.kind === "Num" && left.val === 0) return right;
  return { kind: "Add", left, right };
}
```

---

### Level 2: Pure Implicational Logic & Simply Typed $\lambda$-Calculus
* **Axiom / Rule Delta:** Internalizes transitions into **Syntactic Statics** as first-class object-level types ($A \to B$), paired with **Combinators** (`K`, `S`) and **$\beta$-reduction / Modus Ponens** as the execution rule. Zero negation or booleans exist yet.
* **Form vs. Meaning:**
  * **Form:** Function types (`A -> B`), lambda abstractions (`(x) => body`), and substitution (`body[x := a]`).
  * **Meaning:** Mathematical functions between sets (Cartesian Closed Categories).
* **Decidability:** Type checking is linear $O(n)$; propositional implicational provability is PSPACE-complete.

```typescript
// Level 2: Internalized Implication (A → B) and SKI Combinators
type Fn<A, B> = (a: A) => B;

// Axiom K (Weakening): A → (B → A)
const K = <A, B>(a: A): Fn<B, A> => (_b: B) => a;

// Axiom S (Distribution): (A → (B → C)) → ((A → B) → (A → C))
const S =
  <A, B, C>(f: Fn<A, Fn<B, C>>) =>
  (g: Fn<A, B>) =>
  (a: A): C =>
    f(a)(g(a));

// Identity derived purely from S and K: I = S K K : A → A
const I = <A>(a: A): A => S<A, Fn<A, A>, A>(K)(K)(a);

// Currying proves ((A × B) → C) ↔ (A → (B → C))
const curry =
  <A, B, C>(fn: (pair: readonly [A, B]) => C): Fn<A, Fn<B, C>> =>
  (a: A) =>
  (b: B) =>
    fn([a, b]);
```

---

### Level 3: Positive Horn Logic (Prolog / Datalog Core)
* **Axiom / Rule Delta:** Adds **Conjunction** ($A \land B$) to combine multiple premises into multi-input rules: $(A \land B) \to C$.
* **Form vs. Meaning:**
  * **Form:** Horn clauses with at most one positive conclusion literal; forward-chaining unit propagation.
  * **Meaning:** Least fixed-point models (minimal sets of derived facts over relational databases).
* **Decidability:** Decidable in linear/polynomial time $O(N)$ for propositional Horn-SAT.

```typescript
// Level 3: Linear-Time Forward-Chaining Horn-SAT Engine
interface HornClause {
  readonly premises: readonly string[]; // A ∧ B ∧ ...
  readonly conclusion: string;          // → C
}

function solveHornSat(facts: readonly string[], rules: readonly HornClause[]): Set<string> {
  const derived = new Set<string>(facts);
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
```

---

### Level 4: Minimal & Intuitionistic Logic (Constructive Proof Theory)
* **Axiom / Rule Delta:** Adds **Disjunction** ($A \lor B$, eager tagged unions) and **Absurdity** ($\bot$, `never`), defining negation as $\neg A \equiv (A \to \bot)$ plus *Ex Falso Quodlibet* ($\bot \to A$). Explicitly **omits** the Law of Excluded Middle ($A \lor \neg A$).
* **Form vs. Meaning:**
  * **Form:** Tagged union constructors (`Left`/`Right`) and contradiction functions (`(a: A) => never`).
  * **Meaning:** **Topological open sets** (Heyting algebras) and computable witnesses—where boundary points can remain undecided without breaking truth.
* **Decidability:** Propositional intuitionistic validity is decidable (PSPACE-complete).

```typescript
// Level 4: Constructive Logic & NAND Symmetry Without Double Negation Elimination
type Not<A> = (a: A) => never;

type Either<A, B> =
  | { readonly tag: "left"; readonly value: A }
  | { readonly tag: "right"; readonly value: B };

// Constructive Forward Contrapositive: (A → B) → (¬B → ¬A)
// Implemented purely via function composition—no classical axioms needed!
const contrapositive =
  <A, B>(f: (a: A) => B): ((notB: Not<B>) => Not<A>) =>
  (notB: Not<B>) =>
  (a: A): never =>
    notB(f(a));

// NAND defined as ¬(A ∧ B) ≡ (A, B) → never
type Nand<A, B> = (a: A, b: B) => never;

// Constructively equivalent to BOTH symmetric implications (A → ¬B) and (B → ¬A)
const nandToForward = <A, B>(nand: Nand<A, B>): ((a: A) => Not<B>) => (a) => (b) => nand(a, b);
const nandToReverse = <A, B>(nand: Nand<A, B>): ((b: B) => Not<A>) => (b) => (a) => nand(a, b);
```

---

### Level 5: Classical Propositional Logic (2-SAT $\to$ Full SAT)
* **Axiom / Rule Delta:** Adds the **Law of Excluded Middle** ($A \lor \neg A$) and **Double Negation Elimination** ($\neg\neg A \to A$), unlocking full De Morgan's Laws and bidirectional contrapositives.
* **Form vs. Meaning:**
  * **Form:** Conjunctive Normal Form (CNF) clauses, resolution cut rules, and Strongly Connected Components (SCCs) in implication graphs.
  * **Meaning:** Discrete two-valued Boolean algebras (`{true, false}`).
* **Decidability:** **2-SAT** is decidable in linear time $O(V + E)$; **Full SAT (3-SAT+)** is decidable but **NP-Complete**.

```typescript
// Level 5: O(V + E) 2-SAT Solver Using Kosaraju's Strongly Connected Components
class TwoSatSolver {
  private readonly n: number;
  private readonly adj: number[][];
  private readonly revAdj: number[][];

  constructor(numVars: number) {
    this.n = numVars;
    this.adj = Array.from({ length: 2 * numVars }, () => []);
    this.revAdj = Array.from({ length: 2 * numVars }, () => []);
  }

  // Literal encoding: +x -> 2*x, -x -> 2*x + 1
  private litNode(v: number, isNeg: boolean): number {
    return 2 * v + (isNeg ? 1 : 0);
  }

  private negNode(node: number): number {
    return node ^ 1;
  }

  // Adds clause (A ∨ B) as two symmetric implications: (¬A → B) and (¬B → A)
  addOr(v1: number, neg1: boolean, v2: number, neg2: boolean): void {
    const a = this.litNode(v1, neg1);
    const b = this.litNode(v2, neg2);
    this.addEdge(this.negNode(a), b);
    this.addEdge(this.negNode(b), a);
  }

  // NAND(a, b) is just (¬a ∨ ¬b)
  addNand(v1: number, v2: number): void {
    this.addOr(v1, true, v2, true);
  }

  private addEdge(u: number, v: number): void {
    this.adj[u].push(v);
    this.revAdj[v].push(u);
  }

  solve(): boolean[] | null {
    const total = 2 * this.n;
    const visited = new Array<boolean>(total).fill(false);
    const order: number[] = [];

    const dfs1 = (u: number): void => {
      visited[u] = true;
      for (const v of this.adj[u]) if (!visited[v]) dfs1(v);
      order.push(u);
    };

    for (let i = 0; i < total; i++) if (!visited[i]) dfs1(i);

    const comp = new Array<number>(total).fill(-1);
    let cid = 0;

    const dfs2 = (u: number): void => {
      comp[u] = cid;
      for (const v of this.revAdj[u]) if (comp[v] === -1) dfs2(v);
    };

    for (let i = total - 1; i >= 0; i--) {
      const u = order[i];
      if (comp[u] === -1) {
        dfs2(u);
        cid++;
      }
    }

    const assignment = new Array<boolean>(this.n).fill(false);
    for (let v = 0; v < this.n; v++) {
      const pos = this.litNode(v, false);
      const neg = this.litNode(v, true);
      // Contradiction cycle x ↔ ¬x detected!
      if (comp[pos] === comp[neg]) return null;
      // Topological order determines consistent assignment
      assignment[v] = comp[pos] > comp[neg];
    }
    return assignment;
  }
}
```

---

### Level 6: Quantifier-Free First-Order Theories (Decidable SMT)
* **Axiom / Rule Delta:** Adds **Equality Congruence** ($x = y \to f(x) = f(y)$) and **Linear Arithmetic** ($x + 0 = x$, $x - y \le c$) while explicitly banning non-linear multiplication ($x \cdot y$).
* **Form vs. Meaning:**
  * **Form:** Difference constraints, Simplex tableaux, and Union-Find congruence graphs.
  * **Meaning:** Unbounded integers ($\mathbb{Z}$), real numbers ($\mathbb{R}$), and fixed-width bitvectors without bit-blasting.
* **Decidability:** **Decidable** (polynomial for difference logic via Bellman-Ford; double-exponential worst-case for full Presburger arithmetic).

```typescript
// Level 6: Decidable SMT Difference Logic Solver (Constraints of form x - y ≤ weight)
interface DiffConstraint {
  readonly x: string;
  readonly y: string;
  readonly weight: number; // x - y ≤ weight
}

function solveDifferenceLogic(
  vars: readonly string[],
  constraints: readonly DiffConstraint[]
): Record<string, number> | null {
  const dist: Record<string, number> = {};
  for (const v of vars) dist[v] = 0;

  // Bellman-Ford relaxation detects negative cycles (unsatisfiable inequalities)
  for (let i = 0; i < vars.length; i++) {
    let updated = false;
    for (const { x, y, weight } of constraints) {
      if (dist[y] + weight < dist[x]) {
        if (i === vars.length - 1) return null; // Negative cycle => UNSAT!
        dist[x] = dist[y] + weight;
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
* **Axiom / Rule Delta:** Adds **Universal Instantiation** ($(\forall x. P(x)) \to P(t)$) and **Existential Generalization** ($P(t) \to (\exists x. P(x))$), allowing quantification over individual elements of an infinite domain.
* **Form vs. Meaning:**
  * **Form:** Predicate symbols (`Edge(x, y)`), function terms, and quantifier variable binding.
  * **Meaning:** Tarskian structures—arbitrary graphs, algebraic groups, rings, and relational databases.
* **Decidability:** **Semi-Decidable** (Gödel's Completeness Theorem: halts if a statement is valid, but may search infinitely if invalid).

```typescript
// Level 7: First-Order Logic AST & Finite-Model Tarskian Evaluator
type FolTerm =
  | { readonly kind: "Var"; readonly name: string }
  | { readonly kind: "Const"; readonly val: string };

type FolFormula =
  | { readonly kind: "Pred"; readonly name: string; readonly args: readonly FolTerm[] }
  | { readonly kind: "Not"; readonly inner: FolFormula }
  | { readonly kind: "Imp"; readonly left: FolFormula; readonly right: FolFormula }
  | { readonly kind: "ForAll"; readonly variable: string; readonly body: FolFormula }
  | { readonly kind: "Exists"; readonly variable: string; readonly body: FolFormula };

interface FolModel {
  readonly domain: readonly string[];
  readonly predicates: Record<string, (args: readonly string[]) => boolean>;
}

function evalFol(
  formula: FolFormula,
  model: FolModel,
  env: Record<string, string> = {}
): boolean {
  const resolve = (t: FolTerm): string => (t.kind === "Const" ? t.val : env[t.name]);

  switch (formula.kind) {
    case "Pred":
      return model.predicates[formula.name](formula.args.map(resolve));
    case "Not":
      return !evalFol(formula.inner, model, env);
    case "Imp":
      return !evalFol(formula.left, model, env) || evalFol(formula.right, model, env);
    case "ForAll":
      return model.domain.every((d) =>
        evalFol(formula.body, model, { ...env, [formula.variable]: d })
      );
    case "Exists":
      return model.domain.some((d) =>
        evalFol(formula.body, model, { ...env, [formula.variable]: d })
      );
  }
}
```

---

### Level 8: Peano Arithmetic, Higher-Order Logic & Dependent Type Theory
* **Axiom / Rule Delta:**
  * **Peano / HOL:** Adds **Multiplication** ($x \cdot S(y) = (x \cdot y) + x$), **Mathematical Induction** ($P(0) \land \forall n.(P(n) \to P(n+1)) \to \forall n. P(n)$), and **Higher-Order Comprehension** ($\forall P$).
  * **Dependent Type Theory (Lean / Coq / Agda):** Upgrades quantifiers into **Dependent Function ($\Pi$) and Pair ($\Sigma$) Types** where types depend on runtime values, enforced by **Structural Recursion** (termination checking).
* **Form vs. Meaning:**
  * **Form:** Inductive eliminators, universe hierarchies (`Type₀ : Type₁`), and value-indexed types (`Vec<T, N>`).
  * **Meaning:** The standard model of natural numbers ($\mathbb{N}$), non-standard models, and Homotopy Type Theory spaces.
* **Decidability:** **Peano/HOL** is **Undecidable & Incomplete** (Gödel's Incompleteness Theorem). In **Dependent Type Theory**, **proof checking** is decidable, while **automated proof search** is undecidable.

```typescript
// Level 8: Peano Induction & Type-Level Length-Indexed Vectors
type Nat = { readonly tag: "Zero" } | { readonly tag: "Succ"; readonly prev: Nat };

const Zero: Nat = { tag: "Zero" };
const Succ = (prev: Nat): Nat => ({ tag: "Succ", prev });

// Structural Induction Principle on Nat (Termination Guaranteed)
function natInduction<T>(base: T, step: (n: Nat, acc: T) => T, target: Nat): T {
  if (target.tag === "Zero") return base;
  return step(target.prev, natInduction(base, step, target.prev));
}

// Addition defined constructively via induction
const add = (a: Nat, b: Nat): Nat => natInduction(a, (_n, acc) => Succ(acc), b);

// Type-Level Dependent Vector (Length tracked statically in the type)
type TupleOf<T, N extends number, Acc extends readonly T[] = []> =
  Acc["length"] extends N ? Acc : TupleOf<T, N, readonly [...Acc, T]>;

function concatVec<T, A extends readonly T[], B extends readonly T[]>(
  a: A,
  b: B
): readonly [...A, ...B] {
  return [...a, ...b];
}

const v2: TupleOf<number, 2> = [10, 20];
const v3: TupleOf<number, 3> = [30, 40, 50];
const v5: TupleOf<number, 5> = concatVec(v2, v3); // Statically verified length 5!
```

---

### Level 9: Unrestricted Computation (Turing-Complete Languages)
* **Axiom / Rule Delta:** Drops type and termination restrictions by adding the **Unrestricted Fixed-Point Combinator (`fix : (A → A) → A`)** or an unbounded read/write tape.
* **Why Logical Soundness Collapses:** Adding `fix` makes every type inhabited (`fix(id) : never`), meaning any proposition—including `False`—can be "proven" via an infinite loop.
* **Form vs. Meaning:**
  * **Form:** Untyped $\lambda$-calculus, Turing machine transition tables, and general-purpose programming languages (TypeScript, Rust, C++).
  * **Meaning:** Partial computable functions (Scott domains) that may halt with a value or diverge forever ($\bot$).
* **Decidability:** **Undecidable for All Non-Trivial Semantic Properties** (Turing's Halting Problem and Rice's Theorem).

```typescript
// Level 9: Unrestricted Fixed-Point Combinator (Z-Combinator for Strict Evaluation)
type SelfApp<A, B> = (self: SelfApp<A, B>) => (x: A) => B;

const fix = <A, B>(f: (rec: (x: A) => B) => (x: A) => B): ((x: A) => B) => {
  const self: SelfApp<A, B> = (s) => (x) => f((y) => s(s)(y))(x);
  return self(self);
};

// Enables arbitrary unbounded recursion (e.g., factorial)
const factorial = fix<number, number>((rec) => (n) => (n <= 1 ? 1 : n * rec(n - 1)));
console.log("5! =", factorial(5)); // 120

// Soundness Collapse: `fix` inhabits `never` (False) via non-termination
const proveFalse = (): never => fix<void, never>((loop) => () => loop())();
```

---

## Part 3: Master Reference Table Across All Three Axes

| Level (Z-Axis) | Statics vs. Dynamics Delta | Form (Syntax) vs. Meaning (Semantics) | Decidability | Representative Examples |
| :--- | :--- | :--- | :--- | :--- |
| **0. Passive State Ontology** | **Statics only:** Initial state $q_0 \in Q$, identity $s = s$ | **Form:** Tagged union schemas<br>**Meaning:** Discrete valid states | **Trivial** ($O(1)$) | Initial state $q_0$, TypeScript discriminated unions |
| **1. Meta-Level Transitions** | **+ Dynamics:** $\delta : Q \times \Sigma \to Q$ and algebraic replacement $X = Y$ | **Form:** Transition tables, rewrite rules<br>**Meaning:** Regular languages, trajectories | **$O(n)$ for DFAs**; Undecidable for general rewriting | Finite State Machines, regex lexers, AST constant folding |
| **2. Pure Implicational / $\lambda$** | **+ Internalized Statics:** $A \to B$, `K`, `S`, and $\beta$-reduction | **Form:** $\lambda$-terms, currying<br>**Meaning:** Set-theoretic functions | **Type check:** $O(n)$<br>**Provability:** PSPACE | Simply typed $\lambda$-calculus, SKI combinators |
| **3. Positive Horn Logic** | **+ Multi-premise Statics:** Conjunction $(A \land B) \to C$ | **Form:** Horn clauses, unit propagation<br>**Meaning:** Minimal fixed-point relations | **Decidable in $O(N)$** | Datalog, Prolog core, Hindley-Milner type inference |
| **4. Intuitionistic Logic** | **+ Eager Unions & $\bot$:** $A \lor B$, $\neg A \equiv A \to \bot$ *(no LEM)* | **Form:** Tagged unions, closures<br>**Meaning:** **Topological open sets** (Heyting) | **Decidable** (PSPACE-complete) | Constructive proofs, NAND closures, Kripke models |
| **5. Classical Propositional** | **+ Classical Axioms:** LEM ($A \lor \neg A$) & $\neg\neg A \to A$ | **Form:** CNF clauses, SCC graphs<br>**Meaning:** Two-valued Boolean algebra | **2-SAT:** $O(V + E)$<br>**3-SAT+:** NP-Complete | Hardware NAND/NOR gates, 2-SAT solvers, CDCL SAT |
| **6. Decidable SMT Theories** | **+ Theory Axioms:** Congruence & linear `+` *(no `*`)* | **Form:** Simplex, Bellman-Ford graphs<br>**Meaning:** Infinite $\mathbb{Z}, \mathbb{R}$, bitvectors | **Decidable** (Double-Exp worst-case) | Z3 / CVC5 linear bounds checking, difference logic |
| **7. First-Order Logic (FOL)** | **+ Quantifiers:** $\forall x. P(x)$ and $\exists x. P(x)$ | **Form:** Predicates, term instantiation<br>**Meaning:** Tarskian structures (groups, graphs) | **Semi-Decidable** (Complete, not decidable) | SQL relational calculus, group theory, Vampire ATP |
| **8. Peano / HOL / Dependent Types** | **+ Multiplication, Induction & $\Pi/\Sigma$ Types** *(structural recursion)* | **Form:** Inductive eliminators, `Vec<T, N>`<br>**Meaning:** Standard $\mathbb{N}$, HoTT spaces | **PA/HOL:** Undecidable<br>**Type Check:** Decidable | Gödel incompleteness, Lean, Coq, Agda, CompCert |
| **9. Turing-Complete Languages** | **+ Unrestricted `fix`:** Drops termination/totality checks | **Form:** Untyped $\lambda$, Turing machines<br>**Meaning:** Partial functions (Scott domains) | **Undecidable** (Halting Problem, Rice's Theorem) | TypeScript, Rust, C++, Python, Turing machines |

---

## Part 4: Practical Software Engineering Takeaways

1. **Always Separate Statics from Dynamics (`Level 0` before `Level 1`):** Define an explicit, impossible-state-free data schema ($q_0 \in Q$) before writing transition handlers, and structure transitions state-first (`switch (state)`) so the current configuration governs how external inputs are interpreted.
2. **Pull Systems Down the Z-Axis When Possible:** Every step down the Z-axis buys back automated verification. Modeling workflows as finite state machines (`Level 1`), linear constraints (`Level 6`), or type-level invariants (`Level 8`) catches bugs at compile time instead of leaving them in the undecidable runtime zone (`Level 9`).
3. **Never Confuse Syntactic Validity (`⊢`) with Semantic Truth (`⊨`):** A type checker or SAT solver guarantees *internal consistency* (no broken constraints), not that your domain assumptions accurately reflect the real world.
