# From First Principles to Turing Completeness: A Mental Model of Logic and Computation

This guide constructs a unified mental model of formal logic, type theory, and computation from absolute first principles. Rather than starting with truth tables, booleans, or negation, it starts at the true irreducible bedrock: **passive state** paired with an **external transition rule**.

---

## Part 1: The Irreducible Bedrock & The Tortoise Allegory

Before we can discuss boolean logic (`AND`, `OR`, `NAND`), quantifiers (`∀`, `∃`), or programming languages, we must answer a foundational question: **What is the absolute minimum required for any logical deduction or computation to happen?**

### 1. Lewis Carroll's Tortoise & Achilles (The State Transition Problem)
In his 1895 dialogue *"What the Tortoise Said to Achilles"*, Lewis Carroll exposed a critical flaw in thinking that static axioms alone can produce conclusions.

Imagine a notebook representing the current **state** of verified objects/facts. At the start ($t = 0$), the notebook contains two premises, **A** and **B**, and is **missing** the conclusion **Z**:

* **Premise A:** Things that are equal to the same are equal to each other.
* **Premise B:** The two sides of this Triangle are things that are equal to the same.
* **Therefore (Conclusion Z):** The two sides of this Triangle are equal to each other. *(Not yet in the notebook!)*

**What Achilles is asking for:** Achilles is asking the Tortoise to **execute a state transition**—to take the existing state `{ A, B }`, apply an active inference rule, and **materialize `Z` as a brand-new verified object** in the notebook (`{ A, B, Z }`).

**The Tortoise's Delay Tactic (Infinite Regress):**
The Tortoise accepts **A** and **B** as valid objects in the state, yet refuses to emit **Z**. When Achilles insists that accepting A and B forces Z, the Tortoise replies: *"Write that rule down in the notebook as **Premise C**: 'If A and B are true, therefore Z must be true.' I will accept C into our state as well."*

1. Achilles writes **Premise C**: `(A ∧ B) → Z`. The notebook state is now `{ A, B, C }`.
2. Notice that **`Z` is still missing** as a standalone object! Premise C is just a passive conditional rule sitting in memory.
3. To extract `Z` from `{ A, B, C }`, Achilles must apply **Modus Ponens**—which the Tortoise immediately demands be written down as **Premise D**: `(A ∧ B ∧ C) → Z`.
4. This triggers an **infinite regress** (`{ A, B, C, D, E, ... }`). By continually appending unevaluated rules to the passive state while refusing to execute a transition, `Z` is never materialized.

```typescript
// The Tortoise's Infinite Regress vs. Achilles' Meta-Level Transition

interface NotebookState {
  readonly facts: ReadonlySet<string>;
  readonly unevaluatedRules: ReadonlyArray<string>;
}

// 1. The Tortoise's Approach (Level 0 Data Accumulation):
// Appends passive rules (thunks) to the state without ever executing a step.
// 'Z' is never materialized as a standalone fact.
function tortoiseAppendRule(state: NotebookState): NotebookState {
  const premiseChain = [...state.facts, ...state.unevaluatedRules].join(" ∧ ");
  const nextRule = `(${premiseChain}) → Z`;
  return {
    facts: state.facts,
    unevaluatedRules: [...state.unevaluatedRules, nextRule],
  };
}

// 2. Achilles' Approach (Level 1 Meta-Level Execution):
// The runtime engine inspects the state and physically emits 'Z' as a new object.
function achillesExecuteStep(state: NotebookState): NotebookState {
  const hasA = state.facts.has("A");
  const hasB = state.facts.has("B");
  const hasBridgeRule = state.unevaluatedRules.includes("(A ∧ B) → Z");

  if (hasA && hasB && hasBridgeRule) {
    const nextFacts = new Set(state.facts);
    nextFacts.add("Z"); // Materializes Z into the state!
    return { facts: nextFacts, unevaluatedRules: state.unevaluatedRules };
  }
  return state;
}
```

### 2. Four Distinct Concepts That Bridge Syntax and Execution
Carroll's paradox reveals that four closely related concepts—often blurred together in everyday reasoning—actually play completely distinct roles across the **object level** (passive data) and the **meta level** (active execution):

| Concept | Symbol | Layer | Role & Behavior | Key Limitation / Boundary |
| :--- | :--- | :--- | :--- | :--- |
| **Material Implication** | `A → B` | **Object Level** *(Passive Syntax)* | A truth-functional connective (`¬A ∨ B`) or function type inside the language. Can be stored in arrays, nested (`(A → B) → C`), and negated. | **Inert:** Cannot materialize `B` by itself. In classical logic, trivially true whenever `A` is false, regardless of relevance. |
| **Logical Implication** | `A ⊢ B` *(or `A ⊨ B`)* | **Meta Level** *(Active Judgment)* | The compiler/runtime verdict that state `B` is derivable from state `A` across *all* valid interpretations using baked-in inference rules. | **Not a first-class value:** Lives outside the language; cannot be stored in a variable, negated, or nested inside formulas. |
| **Modus Ponens** | `A, A → B ⊢ B` | **Bridge Rule** *(Directed Reduction)* | A **one-way, directed elimination rule** that lets the meta-level engine (`⊢`) consume an object-level material implication (`→`) alongside `A` to materialize `B`. | **Asymmetric & Monotonic:** Cannot run backward (having `B` does not yield `A`) and cannot rewrite sub-expressions inside negated contexts. |
| **Algebraic Replacement** | `X = Y` *(Rewrite)* | **Equational Rule** *(Bidirectional Swap)* | A **two-way, context-free substitution** (`x + 0 = x`). Allows swapping `X` and `Y` interchangeably anywhere inside a larger expression tree. | **Requires strict equivalence:** Only valid for symmetric identities (`=` or `↔`), not one-way causal/logical implications (`→`). |

### 3. Tautologies & Context-Free Truth
When Achilles writes down **Premise C** (`(A ∧ B) → Z`)—or more generally, the rule of Modus Ponens as an object-level formula `((A ∧ (A → B)) → B)`—he introduces two foundational ideas:

* **Tautology (Structural Validity):** A statement that evaluates to `true` under *every* possible assignment of truth values to its atomic parts. Whether `A` is about triangles, prime numbers, or nonsense, `((A ∧ (A → B)) → B)` is always true.
* **Context-Free Truth (Syntactic Form over Content):** Because tautologies hold purely by virtue of their logical connectives (`∧`, `→`) and parenthesis structure, a machine can verify validity **without knowing what `A` or `B` mean in the real world**. This separation of syntactic form from semantic content is what makes automated theorem proving, compilers, and static type checkers possible.

### 4. Why State Comes First (Breaking the Chicken-and-Egg Loop)
Every formal system divides reality into two layers:
1. **Passive State ($Q$ and $q_0$):** The inert configuration sitting in memory at $t = 0$ before any transition occurs.
2. **Meta-Level Transition Engine ($\delta$ or $dash$):** The hardcoded execution rule that reads the current state and produces the next state.

An input signal has no meaning in a vacuum—it is a perturbation acting on a pre-existing configuration. Without an **initial state ($q_0$)** already existing at $t = 0$, there is nothing for a transition rule to transform. That is why our hierarchy begins at **Level 0 (Pure Passive State)** before introducing **Level 1 (Meta-Level Transitions)**.

---

## Part 2: Step-by-Step Construction (Levels 0 to 9)

### Level 0: Pure Passive State Ontology
* **Required Axioms (Baseline):**
  * **Existence of State Space ($Q$) & Initial State ($q_0 \in Q$):** At $t = 0$, a concrete configuration exists prior to any input or action.
  * **Identity / Reflexivity ($s = s$):** A state is equal to itself; there are zero transition rules ($\delta = \emptyset$).
* **Axioms That Change (Delta):** *(True first-principles baseline—zero transitions, zero connectives, zero booleans).*
* **Concepts Explainable:** State representation, legal vs. illegal state spaces, sum types (discriminated unions), invariant boundaries.
* **Decidability:** **Trivial / Static (`O(1)`).** Nothing executes; properties are inspected directly on the data structure.

```typescript
// Level 0: Defining the exact state space Q and initial state q0.
// Using a discriminated union makes contradictory states (e.g., loading AND error) unrepresentable.

type User = { readonly id: string; readonly name: string };

type FetchState =
  | { readonly status: "idle" }
  | { readonly status: "loading" }
  | { readonly status: "success"; readonly data: User }
  | { readonly status: "error"; readonly error: string };

// At t = 0, q0 exists before any input signal has ever occurred:
const initialState: FetchState = { status: "idle" };

// Contrast with tangled boolean flags (2^3 = 8 states, 4 of which are illegal):
// interface BrokenState { isLoading: boolean; isSuccess: boolean; isError: boolean; }
```

---

### Level 1: Meta-Level Transition Systems (DFAs & Term Rewriting)
* **Required Axioms (Baseline):** Level 0 ($Q, q_0$) + an external alphabet of signals ($\Sigma$) and a meta-level transition judgment ($S_1 dash S_2$).
* **Axioms That Change (Delta):**
  * **+ Deterministic Transition Function ($\delta : Q 	imes \Sigma 	o Q$):** Hardcoded meta-level step that maps `(currentState, input) -> nextState`.
  * **+ Algebraic / String Replacement ($u 	o v$):** Context-free pattern-match and substitution over strings or ASTs (Semi-Thue systems).
* **Concepts Explainable:** Deterministic Finite Automata (DFAs), state-first event dispatch, regular languages, bidirectional algebraic replacement vs. directed state steps.
* **Concepts Explainable That Change (Delta):** **+ Time & Execution** (states can now evolve); **+ Reachability** (can state $q_k$ be reached from $q_0$?).
* **Decidability:** **Decidable in `O(n)`** for DFAs (one step per input symbol); **Undecidable** for unrestricted multi-rule string rewriting (Post's Word Problem).

```typescript
// Level 1A: State-First Deterministic Finite Automaton (DFA)
// Switching on `state` first reflects that the current state interprets incoming signals.

type FetchEvent =
  | { readonly type: "FETCH" }
  | { readonly type: "RESOLVE"; readonly data: User }
  | { readonly type: "REJECT"; readonly error: string }
  | { readonly type: "RESET" };

function transition(state: FetchState, event: FetchEvent): FetchState {
  switch (state.status) {
    case "idle":
      return event.type === "FETCH" ? { status: "loading" } : state;

    case "loading":
      if (event.type === "RESOLVE") return { status: "success", data: event.data };
      if (event.type === "REJECT") return { status: "error", error: event.error };
      return state;

    case "success":
    case "error":
      return event.type === "RESET" ? { status: "idle" } : state;
  }
}

// Level 1B: Meta-Level Algebraic / String Rewriting (No booleans or Modus Ponens)
function rewriteToFixpoint(input: string, rules: ReadonlyArray<readonly [string, string]>): string {
  let current = input;
  let changed = true;
  while (changed) {
    changed = false;
    for (const [pattern, replacement] of rules) {
      if (current.includes(pattern)) {
        current = current.replace(pattern, replacement);
        changed = true;
      }
    }
  }
  return current;
}

// Example: Simplifying algebraic/symbol expressions purely via replacement
const simplified = rewriteToFixpoint("((x + 0) + 0)", [
  ["(x + 0)", "x"],
  ["(x)", "x"],
]); // -> "x"
```

---

### Level 2: Pure Implicational Logic & Simply Typed $\lambda$-Calculus
* **Required Axioms (Baseline):** Level 1 + object-level implication (`→`) and function application.
* **Axioms That Change (Delta):**
  * **+ Material Implication (`A → B`):** Internalizes a meta-level transition (`A ⊢ B`) as a first-class object inside the language.
  * **+ Combinators (`K` and `S`):**
    * `K : A → (B → A)` *(Weakening / constant function)*
    * `S : (A → (B → C)) → ((A → B) → (A → C))` *(Distribution)*
  * **+ Modus Ponens / $eta$-Reduction:** `A, A → B ⊢ B` and `(λx. body) a →β body[x := a]`.
* **Concepts Explainable:** Higher-order functions, closures, currying, variable substitution, forward pipelines, tautologies of pure implication.
* **Concepts Explainable That Change (Delta):** **+ First-Class Rules** (functions can accept and return other functions); **+ Currying** (`(A, B) → C` is isomorphic to `A → (B → C)`).
* **Decidability:** **Decidable** (PSPACE-complete for intuitionistic implicational provability; linear/polynomial for basic type checking).

```typescript
// Level 2: SKI Combinators & Currying (Pure Implicational Logic)
// Zero booleans, zero negation—purely functions transforming functions.

const I = <A>(a: A): A => a; // Identity: A -> A
const K = <A>(a: A) => <B>(_b: B): A => a; // Weakening: A -> (B -> A)
const S = <A, B, C>(f: (a: A) => (b: B) => C) =>
  (g: (a: A) => B) =>
  (a: A): C =>
    f(a)(g(a)); // Distribution: (A -> B -> C) -> (A -> B) -> A -> C

// Deriving Identity from S and K alone (SKK = I):
const derivedI = <A>(x: A): A => S<A, A, A>(K)(K)(x);

// Currying: Bridging multi-premise rules to nested material implications
const curry = <A, B, C>(fn: (a: A, b: B) => C) => (a: A) => (b: B): C => fn(a, b);
const uncurry = <A, B, C>(fn: (a: A) => (b: B) => C) => (a: A, b: B): C => fn(a)(b);
```

---

### Level 3: Positive Horn Logic (Prolog / Datalog Core)
* **Required Axioms (Baseline):** Level 2 + conjunction (`∧`).
* **Axioms That Change (Delta):**
  * **+ Conjunction Introduction & Elimination:** `A, B ⊢ A ∧ B` and `A ∧ B ⊢ A`, `A ∧ B ⊢ B`.
  * **+ Horn Clause Restriction:** Rules restricted to `(P₁ ∧ P₂ ∧ ... ∧ Pₙ) → Q` (at most one positive conclusion).
* **Concepts Explainable:** Multi-premise dependency rules, relational joins, transitive closure, Hindley-Milner type inference, build-system dependency graphs.
* **Concepts Explainable That Change (Delta):** **+ Multi-Input Synchronization** (requiring multiple simultaneous facts to trigger a single transition).
* **Decidability:** **Decidable in Linear Time (`O(N)`)** for propositional Horn-SAT via forward chaining.

```typescript
// Level 3: Linear-Time Horn-SAT Forward Chaining Solver
// Evaluates rules of the form (P1 ∧ P2 ∧ ... ∧ Pn) -> Q without backtracking.

interface HornRule {
  readonly premises: ReadonlyArray<string>;
  readonly conclusion: string;
}

function solveHornSAT(
  initialFacts: ReadonlyArray<string>,
  rules: ReadonlyArray<HornRule>
): Set<string> {
  const derived = new Set<string>(initialFacts);
  let addedNewFact = true;

  while (addedNewFact) {
    addedNewFact = false;
    for (const rule of rules) {
      if (!derived.has(rule.conclusion) && rule.premises.every((p) => derived.has(p))) {
        derived.add(rule.conclusion);
        addedNewFact = true;
      }
    }
  }
  return derived;
}

const facts = solveHornSAT(["hasSource", "hasCompiler"], [
  { premises: ["hasSource", "hasCompiler"], conclusion: "hasBinary" },
  { premises: ["hasBinary"], conclusion: "canDeploy" },
]); // -> Set { "hasSource", "hasCompiler", "hasBinary", "canDeploy" }
```

---

### Level 4: Minimal & Intuitionistic (Constructive) Logic
* **Required Axioms (Baseline):** Level 3 + disjunction (`∨`) + absurdity/bottom type (`⊥` / `never`).
* **Axioms That Change (Delta):**
  * **+ Disjunction (`∨`):** Tagged union (`Either<A, B>`), requiring an explicit witness tag (`left` or `right`).
  * **+ Constructive Negation:** Defined as `¬A ≡ (A → ⊥)` (a function proving `A` leads to contradiction).
  * **+ Ex Falso Quodlibet (`⊥ → A`):** From a contradiction, anything follows *(separates Intuitionistic from Minimal logic)*.
* **Concepts Explainable:** Constructive proofs-as-programs, error handling (`Result<T, E>`), **forward contrapositive** (`(A → B) → (¬B → ¬A)`), NAND as curried contradiction (`(A, B) → ⊥` $\equiv$ `A → ¬B`).
* **Concepts Explainable That Change (Delta):** **+ Explicit Contradiction (`⊥`)**; **+ Case-Splitting on Witnesses**; **− Classical De Morgan Shortcut** (`¬(A ∧ B)` does *not* yield `¬A ∨ ¬B` because neither branch has an eager witness).
* **Decidability:** **Decidable (Propositional)** (PSPACE-complete; requires branching Kripke semantics rather than 2-row truth tables).

```typescript
// Level 4: Constructive Logic & Curry-Howard Proof Combinators

type Absurd = never; // ⊥ (the uninhabited type)
type Not<A> = (a: A) => Absurd; // ¬A ≡ A → ⊥

type Or<A, B> =
  | { readonly side: "left"; readonly value: A }
  | { readonly side: "right"; readonly value: B };

// 1. Constructive Forward Contrapositive: (A → B) → (¬B → ¬A)
// Compiles cleanly via simple function composition!
const contrapositive = <A, B>(f: (a: A) => B) =>
  (notB: Not<B>): Not<A> =>
  (a: A): Absurd =>
    notB(f(a));

// 2. NAND as Symmetric Curried Implications (without needing ¬A ∨ ¬B):
// ¬(A ∧ B) ≡ (A → ¬B) ≡ (B → ¬A)
type Nand<A, B> = (pair: readonly [A, B]) => Absurd;

const nandToForward = <A, B>(nand: Nand<A, B>) =>
  (a: A): Not<B> =>
  (b: B): Absurd =>
    nand([a, b]);

const nandToReverse = <A, B>(nand: Nand<A, B>) =>
  (b: B): Not<A> =>
  (a: A): Absurd =>
    nand([a, b]);

// 3. Double Negation Introduction: A → ¬¬A (Always valid constructively)
const doubleNegIntro = <A>(a: A): Not<Not<A>> => (notA: Not<A>) => notA(a);
```

---

### Level 5: Classical Propositional Logic (2-SAT → Full SAT)
* **Required Axioms (Baseline):** Level 4 + classical two-valued negation.
* **Axioms That Change (Delta):**
  * **+ Law of Excluded Middle (LEM):** `A ∨ ¬A` (every proposition snaps to `true` or `false` without needing a constructive witness).
  * **+ Double Negation Elimination (`¬¬A → A`):** Unlocks proof by contradiction and the **reverse contrapositive** (`(¬B → ¬A) → (A → B)`).
* **Concepts Explainable:** Boolean truth tables, universal gates (`NAND` / `NOR`), full De Morgan's Laws (`¬(A ∧ B) ↔ ¬A ∨ ¬B`), bidirectional 2-SAT implication graphs, NP-complete constraint solving.
* **Concepts Explainable That Change (Delta):** **+ Non-Constructive Case Splitting**; **+ Symmetric Implication Graphs** (every clause `x ∨ y` becomes two edges `¬x → y` and `¬y → x`).
* **Decidability:** **Decidable:** **`O(V + E)`** for 2-SAT (via Strongly Connected Components); **NP-Complete** for 3-SAT and general SAT.

```typescript
// Level 5: Linear-Time 2-SAT Solver using Kosaraju's Strongly Connected Components (SCC)
// Variables are 0..n-1. Literal encoding: +x -> 2*x, ¬x -> 2*x + 1.

class TwoSAT {
  private readonly n: number;
  private readonly adj: number[][];
  private readonly revAdj: number[][];

  constructor(numVars: number) {
    this.n = numVars;
    this.adj = Array.from({ length: 2 * numVars }, () => []);
    this.revAdj = Array.from({ length: 2 * numVars }, () => []);
  }

  private lit(varIdx: number, isTrue: boolean): number {
    return isTrue ? 2 * varIdx : 2 * varIdx + 1;
  }

  private neg(l: number): number {
    return l ^ 1;
  }

  private addEdge(u: number, v: number): void {
    this.adj[u].push(v);
    this.revAdj[v].push(u);
  }

  // Adds clause (x ∨ y) as two symmetric contrapositive edges: ¬x → y and ¬y → x
  addClause(xVar: number, xVal: boolean, yVar: number, yVal: boolean): void {
    const x = this.lit(xVar, xVal);
    const y = this.lit(yVar, yVal);
    this.addEdge(this.neg(x), y);
    this.addEdge(this.neg(y), x);
  }

  // Encodes NAND(x, y) ≡ (¬x ∨ ¬y) ≡ (x → ¬y) ∧ (y → ¬x)
  addNand(xVar: number, yVar: number): void {
    this.addClause(xVar, false, yVar, false);
  }

  solve(): boolean[] | null {
    const totalNodes = 2 * this.n;
    const visited = new Array<boolean>(totalNodes).fill(false);
    const order: number[] = [];

    const dfs1 = (u: number) => {
      visited[u] = true;
      for (const v of this.adj[u]) if (!visited[v]) dfs1(v);
      order.push(u);
    };

    for (let i = 0; i < totalNodes; i++) if (!visited[i]) dfs1(i);

    const comp = new Array<number>(totalNodes).fill(-1);
    let cid = 0;

    const dfs2 = (u: number) => {
      comp[u] = cid;
      for (const v of this.revAdj[u]) if (comp[v] === -1) dfs2(v);
    };

    for (let i = totalNodes - 1; i >= 0; i--) {
      const u = order[i];
      if (comp[u] === -1) {
        dfs2(u);
        cid++;
      }
    }

    const assignment = new Array<boolean>(this.n).fill(false);
    for (let i = 0; i < this.n; i++) {
      // Contradiction check: x and ¬x in the same SCC means x ↔ ¬x (UNSAT)
      if (comp[2 * i] === comp[2 * i + 1]) return null;
      // Reverse topological order: higher SCC ID is closer to sink
      assignment[i] = comp[2 * i] > comp[2 * i + 1];
    }
    return assignment;
  }
}
```

---

### Level 6: Quantifier-Free First-Order Theories (Decidable SMT)
* **Required Axioms (Baseline):** Level 5 + equality axioms + domain-specific theory axioms (without unrestricted quantifiers).
* **Axioms That Change (Delta):**
  * **+ Congruence Closure:** `x = y → f(x) = f(y)` (replacing equals with equals inside uninterpreted functions).
  * **+ Linear Arithmetic (Presburger / Difference Logic):** `x + 0 = x`, `x + S(y) = S(x + y)`, `x - y ≤ c` *(explicitly excludes non-linear multiplication `x * y`)*.
* **Concepts Explainable:** Infinite integer domains, array read-over-write axioms, bitvectors, linear inequalities, compiler alias analysis.
* **Concepts Explainable That Change (Delta):** **+ Unbounded Numeric Domains** (reasoning over all integers without bit-blasting into finite boolean circuits).
* **Decidability:** **Decidable** (Double-exponential worst-case for full Presburger arithmetic; polynomial `O(V · E)` for difference logic via Bellman-Ford).

```typescript
// Level 6: SMT Difference Logic Solver (x - y <= c) via Bellman-Ford Negative Cycle Detection
// Used in compilers and SMT solvers (like Z3) to verify array bounds and scheduling constraints.

interface DiffConstraint {
  readonly x: string; // x - y <= c
  readonly y: string;
  readonly c: number;
}

function solveDifferenceLogic(
  variables: ReadonlyArray<string>,
  constraints: ReadonlyArray<DiffConstraint>
): Record<string, number> | null {
  // Initialize all distances to 0 (equivalent to a virtual source connected to all nodes with weight 0)
  const dist: Record<string, number> = {};
  for (const v of variables) dist[v] = 0;

  // Constraint x - y <= c becomes directed edge y -> x with weight c
  for (let i = 0; i < variables.length - 1; i++) {
    for (const { x, y, c } of constraints) {
      if (dist[y] + c < dist[x]) {
        dist[x] = dist[y] + c;
      }
    }
  }

  // Negative cycle check: if any edge can still relax, constraints are contradictory (UNSAT)
  for (const { x, y, c } of constraints) {
    if (dist[y] + c < dist[x]) return null;
  }

  return dist;
}

// Example: Verify 0 <= i < len and len <= 10 (rewritten as difference constraints)
const model = solveDifferenceLogic(["zero", "i", "len"], [
  { x: "zero", y: "i", c: 0 },    // zero - i <= 0  =>  i >= 0
  { x: "i", y: "len", c: -1 },    // i - len <= -1  =>  i < len
  { x: "len", y: "zero", c: 10 }, // len - zero <= 10 => len <= 10
]);
```

---

### Level 7: First-Order Predicate Logic (FOL)
* **Required Axioms (Baseline):** Level 5 + equality + universal and existential quantifiers over domain individuals.
* **Axioms That Change (Delta):**
  * **+ Universal Instantiation:** `(∀x. P(x)) → P(t)` (for any term `t`).
  * **+ Existential Generalization:** `P(t) → (∃x. P(x))`.
* **Concepts Explainable:** Relational database schemas, graphs, algebraic structures (groups, rings, fields), ontologies, arbitrary predicates `P(x, y)`.
* **Concepts Explainable That Change (Delta):** **+ Quantification Over Infinite Domains** (`∀`, `∃`); **+ Internal Structure of Objects** (predicates and functions inspect individuals rather than treating propositions as opaque atoms).
* **Decidability:** **Semi-Decidable (Recursively Enumerable).** By Gödel's Completeness Theorem, a proof search is guaranteed to halt if a formula is valid, but may run forever over infinite domains if invalid.

```typescript
// Level 7: First-Order Logic (FOL) AST, Capture-Avoiding Substitution & Finite Model Evaluator

type Term =
  | { readonly kind: "var"; readonly name: string }
  | { readonly kind: "const"; readonly value: string };

type Formula =
  | { readonly kind: "pred"; readonly name: string; readonly args: ReadonlyArray<Term> }
  | { readonly kind: "not"; readonly inner: Formula }
  | { readonly kind: "implies"; readonly left: Formula; readonly right: Formula }
  | { readonly kind: "forall"; readonly variable: string; readonly body: Formula }
  | { readonly kind: "exists"; readonly variable: string; readonly body: Formula };

interface FiniteModel {
  readonly domain: ReadonlyArray<string>;
  readonly predicates: Record<string, (args: ReadonlyArray<string>) => boolean>;
}

function evalFOL(
  formula: Formula,
  model: FiniteModel,
  env: Readonly<Record<string, string>> = {}
): boolean {
  switch (formula.kind) {
    case "pred": {
      const resolvedArgs = formula.args.map((t) =>
        t.kind === "const" ? t.value : env[t.name]
      );
      return model.predicates[formula.name](resolvedArgs);
    }
    case "not":
      return !evalFOL(formula.inner, model, env);
    case "implies":
      return !evalFOL(formula.left, model, env) || evalFOL(formula.right, model, env);
    case "forall":
      return model.domain.every((d) =>
        evalFOL(formula.body, model, { ...env, [formula.variable]: d })
      );
    case "exists":
      return model.domain.some((d) =>
        evalFOL(formula.body, model, { ...env, [formula.variable]: d })
      );
  }
}
```

---

### Level 8: Peano Arithmetic, Higher-Order Logic & Dependent Type Theory
* **Required Axioms (Baseline):** Level 7 (or Level 4 Intuitionistic Core) + induction + non-linear arithmetic or dependent types.
* **Axioms That Change (Delta):**
  * **+ Peano Multiplication & Induction:** `x * 0 = 0`, `x * S(y) = (x * y) + x`, and `(P(0) ∧ ∀n.(P(n) → P(n+1))) → ∀n.P(n)`.
  * **+ Higher-Order Comprehension (`∀P`):** Quantifying over predicates and functions themselves.
  * **+ Dependent Types (`Π` and `Σ`):** Types indexed by runtime values (`(x : A) → B(x)`), paired with **structural recursion** (enforcing termination).
* **Concepts Explainable:** Number theory, prime numbers, sequences (via Gödel's $eta$-function), length-indexed vectors (`Vec<T, N>`), verified compilers (CompCert), topological/homotopical spaces.
* **Concepts Explainable That Change (Delta):** **+ Non-Linear Arithmetic (`x * y = z`)**; **+ Universal Proofs Over All $\mathbb{N}$**; **+ Value-Dependent Types**.
* **Decidability:**
  * **Peano Arithmetic / HOL:** **Undecidable & Incomplete** (Gödel's Incompleteness Theorem; Hilbert's 10th Problem).
  * **Dependent Type Theory (Lean / Coq):** **Type Checking is Decidable** (via structural termination); **Proof Search is Undecidable**.

```typescript
// Level 8A: Constructive Peano Arithmetic & Structural Induction
type Nat = { readonly kind: "zero" } | { readonly kind: "succ"; readonly pred: Nat };

const zero: Nat = { kind: "zero" };
const succ = (pred: Nat): Nat => ({ kind: "succ", pred });

// Structural Induction Principle: (P(0) ∧ (∀n. P(n) → P(S(n)))) → ∀n. P(n)
function natInduction<P>(base: P, step: (n: Nat, prev: P) => P, target: Nat): P {
  if (target.kind === "zero") return base;
  return step(target.pred, natInduction(base, step, target.pred));
}

const add = (a: Nat, b: Nat): Nat => natInduction(a, (_n, acc) => succ(acc), b);
const mult = (a: Nat, b: Nat): Nat => natInduction(zero, (_n, acc) => add(acc, a), b);

// Level 8B: Type-Level Length-Indexed Vectors (Dependent Type Simulation in TypeScript)
type TupleOf<T, N extends number, Acc extends T[] = []> =
  Acc["length"] extends N ? Acc : TupleOf<T, N, [...Acc, T]>;

class Vec<T, N extends number> {
  private constructor(readonly items: TupleOf<T, N>) {}

  static empty<T>(): Vec<T, 0> {
    return new Vec([] as TupleOf<T, 0>);
  }

  static from<T, N extends number>(items: TupleOf<T, N>): Vec<T, N> {
    return new Vec(items);
  }

  // Type signature guarantees non-empty vector (N cannot be 0)
  head(this: Vec<T, Exclude<N, 0>>): T {
    return this.items[0];
  }
}
```

---

### Level 9: Unrestricted Computation (Turing-Complete Languages)
* **Required Axioms (Baseline):** Level 2 ($\lambda$-calculus) or Level 1 (state transitions) + unbounded memory/recursion.
* **Axioms That Change (Delta):**
  * **− Termination / Totality Guarantees** *(dropped)*.
  * **+ Unrestricted Fixed-Point Combinator (`fix`):** `fix : (A → A) → A` (general recursion / `while (true)`).
  * **+ Unbounded Read/Write Tape:** Turing Machine tape extending infinitely in both directions.
* **Concepts Explainable:** Arbitrary algorithms, operating systems, interpreters, universal self-simulation (Universal Turing Machine), non-terminating servers.
* **Concepts Explainable That Change (Delta):** **+ Partial Functions** (computations that may loop forever); **− Logical Soundness** (an infinite loop `fix(id)` inhabits `Absurd` / `never`, exploding the system as a logic).
* **Decidability:** **Completely Undecidable for All Non-Trivial Semantic Properties** (Turing's Halting Problem & Rice's Theorem).

```typescript
// Level 9: Unrestricted Fixed-Point Combinator (fix) & Logical Explosion

// 1. General Recursion via Fixed-Point Combinator: fix : ((A -> B) -> (A -> B)) -> (A -> B)
const fix = <A, B>(f: (rec: (a: A) => B) => (a: A) => B): ((a: A) => B) =>
  (a: A): B =>
    f(fix(f))(a);

const factorial = fix<number, number>((rec) => (n) => (n <= 1 ? 1 : n * rec(n - 1)));

// 2. Why Unrestricted Recursion Breaks Logical Soundness (Curry-Howard Explosion):
// Because non-termination is allowed, we can write a well-typed function that proves `never` (⊥):
function proveFalseByInfiniteLoop(): never {
  while (true) {
    // Never terminates, satisfying TypeScript's `never` return type!
  }
}
// Proof assistants (Lean, Coq, Agda) ban unbounded loops specifically to prevent this explosion.
```

---

## Part 3: Master Reference Table

| Level | System Name | Required Axioms (Baseline) | Axioms / Rules That Change (Delta) | Concepts Explainable | Concepts That Change (Delta) | Decidability |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **0** | **Passive State Ontology** | State space $Q$, initial state $q_0 \in Q$, identity $s = s$ | *(Absolute baseline: zero transitions, zero connectives)* | State representation, sum types, illegal state elimination | *(Absolute baseline)* | **Trivial / Static** (`O(1)`) |
| **1** | **Meta-Level Transition Systems** | Level 0 + input alphabet $\Sigma$ + meta-rule $S_1 dash S_2$ | **+ Transition $\delta : Q 	imes \Sigma 	o Q$**<br>**+ Algebraic Replacement ($u = v$)** | DFAs, state-first dispatch, regular languages, bidirectional rewriting | **+ Execution over time**<br>**+ State reachability** | **Decidable (`O(n)`)** for DFAs; **Undecidable** for general rewriting |
| **2** | **Pure Implicational Logic / STLC** | Level 1 + object-level `→` and application | **+ Material Implication (`A → B`)**<br>**+ Combinators (`S`, `K`)**<br>**+ Modus Ponens / $eta$-reduction** | Closures, currying, higher-order functions, implicational tautologies | **+ Internalized rules** (`→` as first-class data) | **Decidable** (PSPACE-complete provability; linear type check) |
| **3** | **Positive Horn Logic** | Level 2 + conjunction (`∧`) | **+ Conjunction Intro/Elim**<br>**+ Horn Clause Form** (`∧Pᵢ → Q`) | Relational joins, Datalog, Hindley-Milner type inference | **+ Multi-premise synchronization** | **Decidable in Linear Time (`O(N)`)** |
| **4** | **Minimal & Intuitionistic Logic** | Level 3 + disjunction (`∨`) + absurdity (`⊥`) | **+ Disjunction (`Either<A, B>`)**<br>**+ Negation (`¬A ≡ A → ⊥`)**<br>**+ Ex Falso (`⊥ → A`)** | Constructive witnesses, `Result<T, E>`, forward contrapositive, curried NAND | **+ Explicit contradiction**<br>**+ Eager union witnesses** | **Decidable (Propositional)** (PSPACE-complete) |
| **5** | **Classical Propositional Logic** | Level 4 + classical negation | **+ Law of Excluded Middle (`A ∨ ¬A`)**<br>**+ Double Negation Elim (`¬¬A → A`)** | Truth tables, `NAND`/`NOR`, full De Morgan, symmetric 2-SAT graphs | **+ Proof by contradiction**<br>**+ Reverse contrapositive** | **`O(V + E)`** for 2-SAT; **NP-Complete** for 3-SAT+ |
| **6** | **Quantifier-Free SMT Theories** | Level 5 + equality + linear theory axioms | **+ Congruence (`x=y → f(x)=f(y)`)**<br>**+ Linear Arithmetic (`+`, `<`)** *(no `*`)* | Infinite integers, array bounds, bitvectors, difference logic | **+ Unbounded numeric domains** | **Decidable** (Double-exp general; `O(VE)` diff logic) |
| **7** | **First-Order Predicate Logic** | Level 5 + congruence + quantifiers | **+ Universal Instantiation (`∀`)**<br>**+ Existential Generalization (`∃`)** | Graphs, groups, relational calculus, arbitrary predicates `P(x, y)` | **+ Quantification over infinite sets** | **Semi-Decidable** (Complete; may loop if invalid) |
| **8** | **Peano Arithmetic, HOL & Dependent Types** | Level 7 (or Level 4) + induction + `*` or `Π`/`Σ` | **+ Multiplication (`x * y`) & Induction**<br>**+ Dependent `Π`/`Σ` Types + Totality** | Number theory, `Vec<T, N>`, verified compilers, topological models | **+ Non-linear math (`*`)**<br>**+ Value-indexed types** | **Undecidable** (Gödel); **Decidable Type Check** (Lean/Coq) |
| **9** | **Turing-Complete Computation** | Level 1 / Level 2 + unbounded recursion | **− Totality / Termination**<br>**+ Fixed-Point Combinator (`fix`)** | Arbitrary algorithms, interpreters, Universal Turing Machines | **+ Partial functions**<br>**− Logical soundness** | **Completely Undecidable** (Halting & Rice's Theorem) |

---

## Part 4: Architectural Takeaways for Software Engineers

1. **Pull Business Logic Down the Ladder:** Every rung you climb trades away static guarantees. Modeling workflows as **Level 0/1 explicit state machines** eliminates exponential boolean flag bugs and makes deadlocks verifiable in `O(V + E)` time.
2. **Separate Passive Data from Active Execution:** Just as Achilles had to distinguish object-level rules (`→`) from meta-level execution (`⊢`), clean architectures separate **declarative data/ASTs** from the **interpreter/reducer engine** that advances state.
3. **Use Type Systems as Constructive Proof Checkers:** Leveraging discriminated unions (`Level 4`), branded types, and length-indexed tuples (`Level 8`) shifts invariants from runtime assertions into compile-time type checks—turning the compiler into a decidable theorem prover for your domain.
