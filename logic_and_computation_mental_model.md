# From First Principles to Turing Completeness: A Mental Model of Logic & Computation

This guide constructs a complete mental model of formal logic and computation from absolute first principles—starting with pure, inert **State** at `t = 0`, separating passive data from active **Meta-Level Transition Rules** (as proven by Lewis Carroll's Tortoise and Achilles), and layering logical axioms, type systems, and computational power step by step up to Turing completeness.

---

## Part 1: The Irreducible Bedrock

### 1. Existence Precedes Action ($q_0$ Before $\delta$)
Before a system can transition, compute, or deduce anything, **something must exist to be transformed**. 

In formal automata theory (such as a Deterministic Finite Automaton, $(Q, \Sigma, \delta, q_0, F)$) as well as physical systems, you cannot define a transition function $\delta : Q \times \Sigma \to Q$ in a vacuum:
* An input signal $\sigma \in \Sigma$ has no standalone meaning; it is a perturbation acting upon an existing configuration.
* At $t = 0$, the **initial state $q_0 \in Q$** exists before a single input arrives or a single inference step fires.
* Furthermore, the current state acts as the **interpreter** of incoming signals—the exact same signal produces different outcomes depending on which state is currently in memory.

### 2. Lewis Carroll's Paradox: *What the Tortoise Said to Achilles* (1895)
Once you have passive states (or written axioms) in memory, how does a system actually move from one state to the next?

In Lewis Carroll's famous dialogue, Achilles and the Tortoise examine a simple deduction:
* **Premise $A$:** Things that are equal to the same are equal to each other.
* **Premise $B$:** The two sides of this Triangle are things that are equal to the same.
* **Conclusion $Z$:** The two sides of this Triangle are equal to each other.

The Tortoise accepts $A$ and $B$ as true, yet refuses to accept $Z$. When Achilles protests that accepting $A$ and $B$ forces him to accept $Z$, the Tortoise replies: *"Write that rule down as **Premise $C$**: 'If $A$ and $B$ are true, then $Z$ must be true.' I will accept $C$ as well."*

Once $C$ is written into the notebook, the Tortoise still refuses to accept $Z$, demanding **Premise $D$**: *"If $A$, $B$, and $C$ are true, then $Z$ must be true."* This repeats forever ($E, F, G, \dots$), and Achilles never reaches $Z$.

#### How the Tortoise Connects Directly to the Hierarchy
Carroll's allegory exposes the structural fault line that drives the bottom three rungs of our hierarchy (**Levels 0 → 1 → 2**):
1. **Level 0 (Pure State / Passive Data):** Premise $A$, Premise $B$, and Premise $C$ are all **object-level states** sitting inertly in memory. Writing more formulas into the notebook (adding more states to $Q$) never causes movement on its own.
2. **Level 1 (The Meta-Level Engine):** To escape the Tortoise's infinite regress, the universe or runtime must hardcode an external **meta-level transition rule** ($\delta$ or the turnstile $\vdash$) that is *not* just another string in the notebook. Level 1 is the "CPU clock cycle" that reads $(A, B)$ and physically writes $Z$ into the next state.
3. **Level 2 (Internalization — Why the Tortoise Was Almost Right):** Once Level 1's active transition engine exists, Level 2 introduces **object-level implication ($A \to B$)** so we can talk *about* transitions inside our data (like Premise $C$). However, because Level 1's $\beta$-reduction / Modus Ponens engine is already baked into the meta-level runtime, the regress terminates immediately instead of spiraling infinitely.

```
Object Level (Data / Notebook):   Premise A, Premise B, (A ∧ B) → Z   [Inert at Level 0]
                                           │
Meta Level (Engine / Runtime):             ▼  Hardcoded Transition (⊢ / β-reduction) [Level 1]
                                     Conclusion Z
```

### 3. Why State-First Dispatch Reflects First Principles
In software engineering, a transition function $\delta(q, \sigma) \to q'$ is a 2D matrix over `(State, Input)`. While event-driven architectures often switch on `input` first, **switching on `state` first** mirrors the foundational order of the hierarchy:
1. $q_0$ exists before any input occurs.
2. Each state defines its own contract for which signals are legal and how they are interpreted.
3. Illegal states are made unrepresentable at Level 0 before any transition logic is even written.

---

## Part 2: Step-by-Step Construction (Levels 0 to 9)

### Level 0: Pure Passive State Ontology (Inert Existence)
* **Required Axioms:**
  * **State Space ($Q$):** A non-empty collection of distinct configurations.
  * **Initial State ($q_0 \in Q$):** A designated starting configuration at $t = 0$.
  * **Identity / Reflexivity ($s = s$):** A state is distinguishable from other states and equal to itself.
* **Axioms That Change (Delta):** *Absolute baseline.* Zero transitions, zero inputs, zero logical connectives ($\to, \land, \lor, \neg$), zero computation.
* **Concepts Explainable:** Existence, identity, discrete invariants, making illegal states unrepresentable, static data modeling.
* **Concepts Explainable That Change (Delta):** *Absolute baseline.*
* **Decidability:** **Trivial / Static ($O(1)$).** Nothing moves; structural validity is verified purely by type/schema inspection.
* **TypeScript Example:** Contrast tangled boolean flags (which allow contradictory configurations like loading and succeeding simultaneously) against an explicit discriminated union anchored at $q_0$.

```typescript
// ❌ Tangled Boolean Flags: 2^3 = 8 states, half of which are contradictory
interface BrokenFetchState {
  isLoading: boolean;
  isSuccess: boolean;
  isError: boolean;
  data?: string;
  error?: Error;
}

// ✅ Level 0: Exact State Space (Q) with Initial State (q0)
type FetchState =
  | { readonly status: "idle" }
  | { readonly status: "loading" }
  | { readonly status: "success"; readonly data: string }
  | { readonly status: "error"; readonly error: Error };

// q0 ∈ Q: Exists at t = 0 before any input signal arrives
const initialState: FetchState = { status: "idle" };

// Identity check (s = s)
const isInitial = (s: FetchState): boolean => s.status === initialState.status;
```

---

### Level 1: Meta-Level Transition Systems (State Machines & Rewriting)
* **Required Axioms & Meta-Rules:** Level 0 ($Q, q_0$) + an external alphabet of signals ($\Sigma$) and a hardcoded meta-level transition rule ($\delta : Q \times \Sigma \to Q$ or $State_1 \vdash State_2$).
* **Axioms / Rules That Change (Delta):**
  * **+ Meta-Level Transition Rule ($\delta$ / $\vdash$):** An external execution step that reads the current state and an input perturbation to produce a successor state.
  * *(Note: Solves Lewis Carroll's Tortoise paradox by baking the step into the runtime rather than storing it as passive data in $Q$.)*
* **Concepts Explainable:** Time/causality ($t \to t+1$), Deterministic Finite Automata (DFAs), state-dependent signal interpretation, string rewriting, formal grammars.
* **Concepts Explainable That Change (Delta):** **+ Dynamic state evolution** (the system can now move, parse input streams, and recognize regular languages).
* **Decidability:** **Decidable in $O(n)$** for DFAs (one step per input symbol, $O(1)$ space); **Undecidable** in general for unrestricted string rewriting (Word Problem for Semi-Thue systems).
* **TypeScript Example:** State-first dispatch (`switch (state.status)`), demonstrating how the current state dictates how incoming signals are interpreted, alongside a minimal Semi-Thue rewriting engine.

```typescript
type FetchEvent =
  | { readonly type: "FETCH" }
  | { readonly type: "RESOLVE"; readonly data: string }
  | { readonly type: "REJECT"; readonly error: Error };

// Meta-level transition engine δ : Q × Σ → Q (State-first dispatch)
function transition(state: FetchState, event: FetchEvent): FetchState {
  switch (state.status) {
    case "idle":
      // Idle only responds to FETCH; all other signals are meaningless here
      return event.type === "FETCH" ? { status: "loading" } : state;

    case "loading":
      // Loading interprets RESOLVE and REJECT into terminal data states
      if (event.type === "RESOLVE") return { status: "success", data: event.data };
      if (event.type === "REJECT") return { status: "error", error: event.error };
      return state;

    case "success":
    case "error":
      // Terminal states allow restarting via FETCH
      return event.type === "FETCH" ? { status: "loading" } : state;
  }
}

// Run from q0 across a sequence of signals
const trace = [
  { type: "RESOLVE", data: "ignored because idle" } as const,
  { type: "FETCH" } as const,
  { type: "RESOLVE", data: "payload" } as const,
].reduce(transition, initialState);

// Minimal Semi-Thue Rewriting Engine (State1 ⊢ State2)
type RewriteRule = readonly [pattern: string, replacement: string];

function rewriteStep(state: string, rules: readonly RewriteRule[]): string | null {
  for (const [pattern, replacement] of rules) {
    if (state.includes(pattern)) {
      return state.replace(pattern, replacement);
    }
  }
  return null;
}
```

---

### Level 2: Pure Implicational Logic & Simply Typed $\lambda$-Calculus (Internalizing Transitions)
* **Required Axioms & Meta-Rules:** Level 1 + object-level implication ($\to$) + function application / $\beta$-reduction.
* **Axioms / Rules That Change (Delta):**
  * **+ Internalized Implication ($A \to B$):** Turns a meta-level transition ($A \vdash B$) into a first-class object inside the language (via the Deduction Theorem).
  * **+ Combinator Axioms ($K$ and $S$):**
    * Weakening ($K$): $A \to (B \to A)$
    * Distribution ($S$): $(A \to (B \to C)) \to ((A \to B) \to (A \to C))$
  * **+ Modus Ponens / $\beta$-Reduction:** $A, A \to B \vdash B$ and $((\lambda x.\, e)\, a) \to_\beta e[x := a]$.
  * *(Note: This gives us Premise $C$ from Carroll's Tortoise as a real function type `(A, A -> B) -> B`, while Level 1's $\beta$-reduction engine executes it without infinite regress.)*
* **Concepts Explainable:** Higher-order functions, currying, variable substitution, function composition, type checking, forward pipelines.
* **Concepts Explainable That Change (Delta):** **+ Higher-order abstraction** (rules can now accept other rules as inputs and return new rules as outputs).
* **Decidability:** **Decidable** (PSPACE-complete for inhabitedness/provability; linear time for basic type checking).
* **TypeScript Example:** The $S$, $K$, and $I$ combinators (from which $I = S\,K\,K$ is derived) plus currying/uncurrying.

```typescript
// K Combinator: A -> (B -> A)
const K = <A>(a: A) => <B>(_b: B): A => a;

// S Combinator: (A -> (B -> C)) -> ((A -> B) -> (A -> C))
const S =
  <A, B, C>(f: (a: A) => (b: B) => C) =>
  (g: (a: A) => B) =>
  (a: A): C =>
    f(a)(g(a));

// Identity (A -> A) derived purely from S and K: I = S K K
const I = <A>(a: A): A => S<A, unknown, A>(K)(K)(a);

// Currying: ((A, B) -> C) <-> (A -> (B -> C))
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
* **Required Axioms & Meta-Rules:** Level 2 + Conjunction ($\land$).
* **Axioms / Rules That Change (Delta):**
  * **+ Conjunction Introduction & Elimination:** Combining multiple facts into a tuple $(A \land B)$ and projecting them back out, enabling multi-premise rules $(A \land B) \to C$.
* **Concepts Explainable:** Multi-premise inference rules, relational database joins, transitive graph reachability, build-system dependency resolution, Hindley-Milner type inference.
* **Concepts Explainable That Change (Delta):** **+ Multi-input dependencies** (requiring multiple simultaneous facts to hold before a transition fires).
* **Decidability:** **Decidable in Linear Time ($O(N)$)** for propositional Horn-SAT via forward chaining.
* **TypeScript Example:** A linear-time propositional Horn-SAT solver using forward chaining (Modus Ponens over conjunctions).

```typescript
interface HornClause {
  readonly premises: readonly string[]; // A ∧ B ∧ ...
  readonly conclusion: string;          // -> C
}

function solveHornSAT(facts: readonly string[], rules: readonly HornClause[]): Set<string> {
  const derived = new Set<string>(facts);
  let changed = true;

  // Pure forward chaining: no negation, no contrapositives, no backtracking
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

### Level 4: Minimal & Intuitionistic (Constructive) Logic
* **Required Axioms & Meta-Rules:** Level 3 + Disjunction ($\lor$) + Falsity ($\bot$) + Ex Falso Quodlibet.
* **Axioms / Rules That Change (Delta):**
  * **+ Disjunction ($A \lor B$):** Eager tagged unions requiring a concrete witness (`Left` or `Right`) at construction time.
  * **+ Falsity ($\bot$ / `never`):** Defines negation as a function into contradiction: $\neg A \equiv (A \to \bot)$.
  * **+ Ex Falso Quodlibet:** $\bot \to A$ (from a contradiction, any type can be produced).
* **Concepts Explainable:** Constructive proofs, error propagation, **forward contrapositive** ($(A \to B) \to (\neg B \to \neg A)$), mutual exclusion / NAND as a lazy closure ($\neg(A \land B) \equiv A \to \neg B$).
* **Concepts Explainable That Change (Delta):** **+ Explicit contradiction & branching case-analysis**, while preserving computational witnesses (refusing non-constructive guessing).
* **Decidability:** **Decidable (PSPACE-complete)** for propositional intuitionistic logic (harder than classical SAT because truth requires Kripke/topological verification across branching futures).
* **TypeScript Example:** Constructive contrapositive via function composition, and NAND curried into symmetric lazy implications without needing De Morgan's disjunction.

```typescript
type Not<A> = (a: A) => never;

type Or<A, B> =
  | { readonly side: "left"; readonly value: A }
  | { readonly side: "right"; readonly value: B };

// Ex Falso Quodlibet: ⊥ -> A
const absurd = <A>(bottom: never): A => bottom;

// Forward Contrapositive: (A -> B) -> (¬B -> ¬A) is just function composition!
const contrapositive =
  <A, B>(f: (a: A) => B) =>
  (notB: Not<B>): Not<A> =>
  (a: A): never =>
    notB(f(a));

// Constructive NAND: ¬(A ∧ B) <-> (A -> ¬B) <-> (B -> ¬A)
type Nand<A, B> = (a: A, b: B) => never;

const nandToLeftImp =
  <A, B>(nand: Nand<A, B>) =>
  (a: A): Not<B> =>
  (b: B): never =>
    nand(a, b);

const nandToRightImp =
  <A, B>(nand: Nand<A, B>) =>
  (b: B): Not<A> =>
  (a: A): never =>
    nand(a, b);
```

---

### Level 5: Classical Propositional Logic (2-SAT $\to$ Full SAT)
* **Required Axioms & Meta-Rules:** Level 4 + Law of Excluded Middle ($A \lor \neg A$) / Double Negation Elimination ($\neg\neg A \to A$).
* **Axioms / Rules That Change (Delta):**
  * **+ Law of Excluded Middle (LEM):** $A \lor \neg A$ (every proposition snaps to `true` or `false`).
  * **+ Double Negation Elimination (DNE):** $\neg\neg A \to A$ (unlocks proof by contradiction, full De Morgan's Laws $\neg(A \land B) \equiv \neg A \lor \neg B$, and the reverse contrapositive).
* **Concepts Explainable:** Two-valued Boolean algebra, NAND/NOR universal hardware gates, bidirectional 2-SAT implication graphs, arbitrary NP-complete combinatorial search (3-SAT).
* **Concepts Explainable That Change (Delta):** **+ Non-constructive proof by contradiction** and **symmetric 2-way implication graphs** (at the cost of losing computational witnesses for `OR` statements).
* **Decidability:** **Decidable:** $O(V + E)$ linear time for 2-SAT (Krom fragment); **NP-Complete** (exponential worst-case) for full SAT (3-SAT+).
* **TypeScript Example:** Classical `lem` escape hatch and a complete $O(V + E)$ 2-SAT solver using Kosaraju's Strongly Connected Components (SCC) algorithm on the skew-symmetric implication graph.

```typescript
// Classical Law of Excluded Middle (unsafe in constructive logic; axiomatic in classical)
declare function lem<A>(): Or<A, Not<A>>;

function doubleNegationElim<A>(notNotA: Not<Not<A>>): A {
  const branch = lem<A>();
  return branch.side === "left" ? branch.value : absurd<A>(notNotA(branch.value));
}

// 2-SAT Solver using Kosaraju's SCC Algorithm on Implication Graph
// Variable i (0..n-1): positive literal = 2*i, negated literal = 2*i + 1
class TwoSAT {
  private readonly adj: number[][];
  private readonly rev: number[][];

  constructor(private readonly numVars: number) {
    this.adj = Array.from({ length: 2 * numVars }, () => []);
    this.rev = Array.from({ length: 2 * numVars }, () => []);
  }

  private neg(lit: number): number {
    return lit ^ 1;
  }

  // Adds clause (x ∨ y) as two symmetric implications: (¬x -> y) and (¬y -> x)
  addClause(x: number, y: number): void {
    this.addEdge(this.neg(x), y);
    this.addEdge(this.neg(y), x);
  }

  // Adds NAND(a, b) = (¬a ∨ ¬b) -> symmetric exclusions (a -> ¬b) and (b -> ¬a)
  addNand(varA: number, varB: number): void {
    this.addClause(2 * varA + 1, 2 * varB + 1);
  }

  private addEdge(u: number, v: number): void {
    this.adj[u].push(v);
    this.rev[v].push(u);
  }

  solve(): boolean[] | null {
    const n2 = 2 * this.numVars;
    const visited = new Array<boolean>(n2).fill(false);
    const order: number[] = [];

    const dfs1 = (u: number) => {
      visited[u] = true;
      for (const v of this.adj[u]) if (!visited[v]) dfs1(v);
      order.push(u);
    };
    for (let i = 0; i < n2; i++) if (!visited[i]) dfs1(i);

    const comp = new Array<number>(n2).fill(-1);
    const dfs2 = (u: number, c: number) => {
      comp[u] = c;
      for (const v of this.rev[u]) if (comp[v] === -1) dfs2(v, c);
    };

    let cid = 0;
    for (let i = n2 - 1; i >= 0; i--) {
      const u = order[i];
      if (comp[u] === -1) dfs2(u, cid++);
    }

    const assignment = new Array<boolean>(this.numVars).fill(false);
    for (let i = 0; i < this.numVars; i++) {
      // If x and ¬x share an SCC, a contradiction cycle x -> ... -> ¬x -> ... -> x exists
      if (comp[2 * i] === comp[2 * i + 1]) return null;
      assignment[i] = comp[2 * i] > comp[2 * i + 1];
    }
    return assignment;
  }
}
```

---

### Level 6: Quantifier-Free First-Order Theories (Decidable SMT)
* **Required Axioms & Meta-Rules:** Level 5 + Equality + Domain-Specific Theory Axioms (e.g., Linear Arithmetic).
* **Axioms / Rules That Change (Delta):**
  * **+ Congruence Closure:** Reflexivity, symmetry, transitivity, and substitution ($x = y \to f(x) = f(y)$).
  * **+ Linear Addition Axioms (Presburger Arithmetic):** $x + 0 = x$, $x + S(y) = S(x + y)$, and order axioms ($<, \le$), **strictly excluding non-linear multiplication ($x \cdot y$)**.
* **Concepts Explainable:** Unbounded integer domains, linear inequalities ($2x + 3y \le 10$), array bounds verification, bitvectors, uninterpreted functions.
* **Concepts Explainable That Change (Delta):** **+ Reasoning over infinite sets of numbers and data structures** without unrolling them into finite boolean circuits.
* **Decidability:** **Decidable** (Double-exponential worst-case for full Presburger arithmetic; polynomial $O(V \cdot E)$ via Bellman-Ford for difference logic $x - y \le c$).
* **TypeScript Example:** A Difference Logic SMT solver ($x - y \le c$) using Bellman-Ford negative-cycle detection.

```typescript
interface DiffConstraint {
  readonly x: string; // x - y <= c
  readonly y: string;
  readonly c: number;
}

// Decidable SMT Theory: Difference Logic (x - y <= c) via Shortest Paths
function solveDifferenceLogic(
  vars: readonly string[],
  constraints: readonly DiffConstraint[]
): Record<string, number> | null {
  const dist: Record<string, number> = {};
  for (const v of vars) dist[v] = 0; // Virtual source connected to all vars with weight 0

  // Relax edges |V| - 1 times: x - y <= c  <=>  dist[x] <= dist[y] + c
  for (let i = 0; i < vars.length - 1; i++) {
    for (const { x, y, c } of constraints) {
      if (dist[y] + c < dist[x]) {
        dist[x] = dist[y] + c;
      }
    }
  }

  // Negative cycle check: if a constraint still relaxes, the system is UNSAT
  for (const { x, y, c } of constraints) {
    if (dist[y] + c < dist[x]) return null;
  }
  return dist;
}
```

---

### Level 7: First-Order Predicate Logic (FOL)
* **Required Axioms & Meta-Rules:** Level 5 + Congruence + Universal & Existential Quantifiers.
* **Axioms / Rules That Change (Delta):**
  * **+ Universal Instantiation:** $(\forall x.\, P(x)) \to P(t)$ for any term $t$.
  * **+ Existential Generalization:** $P(t) \to (\exists x.\, P(x))$.
* **Concepts Explainable:** Arbitrary relations ($Parent(x, y)$), algebraic structures (groups, rings, fields), graphs, relational database calculus (SQL).
* **Concepts Explainable That Change (Delta):** **+ Quantification over infinite domains** (stating laws that hold for *all* elements or assert the existence of elements inside an unbounded universe).
* **Decidability:** **Semi-Decidable (Recursively Enumerable)** — Gödel's Completeness Theorem guarantees that every valid FOL formula has a finite proof (a solver halts if valid, but may loop forever if invalid).
* **TypeScript Example:** A First-Order Logic AST with capture-avoiding term substitution and a finite-model semantics evaluator.

```typescript
type Term =
  | { readonly kind: "var"; readonly name: string }
  | { readonly kind: "const"; readonly value: unknown }
  | { readonly kind: "app"; readonly fn: string; readonly args: readonly Term[] };

type Formula =
  | { readonly kind: "pred"; readonly name: string; readonly args: readonly Term[] }
  | { readonly kind: "not"; readonly inner: Formula }
  | { readonly kind: "and"; readonly left: Formula; readonly right: Formula }
  | { readonly kind: "forall"; readonly v: string; readonly body: Formula }
  | { readonly kind: "exists"; readonly v: string; readonly body: Formula };

interface Model<D> {
  readonly domain: readonly D[];
  readonly funcs: Record<string, (args: readonly D[]) => D>;
  readonly preds: Record<string, (args: readonly D[]) => boolean>;
}

function evalTerm<D>(t: Term, env: Record<string, D>, m: Model<D>): D {
  if (t.kind === "var") return env[t.name];
  if (t.kind === "const") return t.value as D;
  return m.funcs[t.fn](t.args.map((a) => evalTerm(a, env, m)));
}

function evalFOL<D>(f: Formula, env: Record<string, D>, m: Model<D>): boolean {
  switch (f.kind) {
    case "pred":
      return m.preds[f.name](f.args.map((a) => evalTerm(a, env, m)));
    case "not":
      return !evalFOL(f.inner, env, m);
    case "and":
      return evalFOL(f.left, env, m) && evalFOL(f.right, env, m);
    case "forall":
      return m.domain.every((val) => evalFOL(f.body, { ...env, [f.v]: val }, m));
    case "exists":
      return m.domain.some((val) => evalFOL(f.body, { ...env, [f.v]: val }, m));
  }
}
```

---

### Level 8: Peano Arithmetic, Higher-Order Logic & Dependent Type Theory
* **Required Axioms & Meta-Rules:**
  * *Classical Branch (Peano / HOL):* Level 7 + Multiplication + Mathematical Induction + Higher-Order Comprehension.
  * *Constructive Branch (Dependent Type Theory — Lean / Coq / Agda):* Level 4 + $\Pi$-types + $\Sigma$-types + Structural Induction (with LEM optional).
* **Axioms / Rules That Change (Delta):**
  * **+ Multiplication Axioms:** $x \cdot 0 = 0$ and $x \cdot S(y) = (x \cdot y) + x$.
  * **+ Mathematical Induction Schema:** $(P(0) \land \forall n.\,(P(n) \to P(n+1))) \to \forall n.\,P(n)$.
  * **+ Dependent Types ($\Pi$ and $\Sigma$):** Types indexed by runtime values, unifying quantifiers and programs ($(x : A) \to B(x)$).
* **Concepts Explainable:** Number theory, prime numbers, Diophantine equations, Gödel numbering, verified compilers, length-indexed data structures (`Vector<T, n>`), homotopical/topological spaces.
* **Concepts Explainable That Change (Delta):** **+ Non-linear arithmetic ($x \cdot y = z$)** and **self-referential syntax encoding** (the system can now reason about its own proofs and computation).
* **Decidability:**
  * *Peano / HOL:* **Undecidable & Incomplete** (Gödel's Incompleteness Theorems; Hilbert's 10th Problem).
  * *Dependent Type Theory:* **Proof Checking is Decidable**, while **Proof Search is Undecidable**.
* **TypeScript Example:** Peano natural numbers with structural induction (`natInduction`) and type-level length-indexed vectors (`Vec<T, N>`) whose concatenation proves length addition at compile time.

```typescript
// Peano Natural Numbers & Structural Induction
type Nat = { readonly tag: "zero" } | { readonly tag: "succ"; readonly pred: Nat };
const Zero: Nat = { tag: "zero" };
const Succ = (pred: Nat): Nat => ({ tag: "succ", pred });

function natInduction<P>(base: P, step: (n: Nat, prev: P) => P, n: Nat): P {
  return n.tag === "zero" ? base : step(n.pred, natInduction(base, step, n.pred));
}

const add = (a: Nat, b: Nat): Nat => natInduction<Nat>(b, (_n, acc) => Succ(acc), a);
const mult = (a: Nat, b: Nat): Nat => natInduction<Nat>(Zero, (_n, acc) => add(b, acc), a);

// Type-Level Peano Arithmetic & Dependent Length-Indexed Vectors
type TZero = { readonly _tag: "0" };
type TSucc<N> = { readonly _tag: "S"; readonly prev: N };
type TAdd<A, B> = A extends TZero ? B : A extends TSucc<infer P> ? TSucc<TAdd<P, B>> : never;

type Vec<T, N> = N extends TZero
  ? readonly []
  : N extends TSucc<infer P>
  ? readonly [T, ...Vec<T, P>]
  : never;

// Type signature acts as a theorem: concat(Vec<T, A>, Vec<T, B>) : Vec<T, A + B>
function concatVec<T, A, B>(xs: Vec<T, A>, ys: Vec<T, B>): Vec<T, TAdd<A, B>> {
  return [...xs, ...ys] as unknown as Vec<T, TAdd<A, B>>;
}
```

---

### Level 9: Unrestricted Computation (Turing-Complete Languages)
* **Required Axioms & Meta-Rules:** Level 1 / Level 2 + unbounded read/write memory or unrestricted recursion.
* **Axioms / Rules That Change (Delta):**
  * **− Termination / Totality Restrictions** *(dropped)*.
  * **+ Unrestricted Fixed-Point Combinator (`fix`):** $\text{fix} : (A \to A) \to A$ (allows arbitrary self-application and unbounded `while (true)` loops).
* **Concepts Explainable:** Universal Turing Machines, operating systems, interpreters, arbitrary partial functions, non-terminating event loops.
* **Concepts Explainable That Change (Delta):** **+ General partial computation** (programs that may run forever without producing a value) and **universal self-simulation**.
* **Decidability:** **Undecidable for All Non-Trivial Semantic Properties** (Turing's Halting Problem; Rice's Theorem).
* **TypeScript Example:** The applicative-order `fix` combinator (which breaks logical soundness by inhabiting `never` via infinite recursion) and a Universal Turing Machine simulator.

```typescript
// Fixed-Point Combinator: fix : ((A -> B) -> (A -> B)) -> (A -> B)
const fix =
  <A, B>(f: (rec: (a: A) => B) => (a: A) => B) =>
  (a: A): B =>
    f(fix(f))(a);

// ⚠️ Curry-Howard Explosion: Dropping termination allows proving `never` (False)!
const unsoundProofOfFalse = (): never => fix<void, never>((loop) => () => loop())();

// Universal Turing Machine Simulator (Unbounded Tape + Meta-Level Transition δ)
type Direction = "L" | "R" | "S";
interface TMTransition {
  readonly nextState: string;
  readonly write: string;
  readonly move: Direction;
}

function runTuringMachine(
  initialTape: readonly string[],
  q0: string,
  haltStates: ReadonlySet<string>,
  delta: Record<string, Record<string, TMTransition>>,
  maxSteps = 10_000
): { state: string; tape: string[]; halted: boolean } {
  const tape = initialTape.length > 0 ? [...initialTape] : ["_"];
  let head = 0;
  let state = q0;

  for (let step = 0; step < maxSteps; step++) {
    if (haltStates.has(state)) return { state, tape, halted: true };

    const symbol = tape[head] ?? "_";
    const rule = delta[state]?.[symbol];
    if (!rule) return { state, tape, halted: true };

    tape[head] = rule.write;
    state = rule.nextState;

    if (rule.move === "R") {
      head++;
      if (head >= tape.length) tape.push("_");
    } else if (rule.move === "L") {
      if (head === 0) tape.unshift("_");
      else head--;
    }
  }
  return { state, tape, halted: false }; // Bounded timeout (Halting Problem is undecidable)
}
```

---

## Part 3: Master Reference Table

| Level | Required Axioms & Meta-Rules | Axioms / Rules That Change (Delta) | Concepts Explainable | Concepts Explainable That Change (Delta) | Decidability | Examples |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **0. Pure Passive State** | • State space $Q$<br>• Initial state $q_0 \in Q$<br>• Identity $s = s$ | *(Absolute baseline: zero transitions, zero inputs, zero logic)* | Existence, identity, discrete invariants, unrepresentable invalid states | *(Absolute baseline)* | **Trivial / Static** ($O(1)$ schema check) | Discriminated unions at $t=0$, passive notebook premises ($A, B$) |
| **1. Meta-Level Transitions** | Level 0 + alphabet $\Sigma$ + external transition rule $\delta$ / $\vdash$ | **+ Meta-Level Transition:** $\delta : Q \times \Sigma \to Q$ or $S_1 \vdash S_2$ *(solves Tortoise regress)* | Causality ($t \to t+1$), DFAs, state-first signal dispatch, string rewriting | **+ Dynamic evolution** across time/steps | **$O(n)$** for DFAs; **Undecidable** for general rewriting | Finite state machines, lexers, Semi-Thue systems |
| **2. Pure Implicational / Typed $\lambda$** | Level 1 + object-level implication ($\to$) + $\beta$-reduction | **+ Implication ($\to$)**<br>**+ $K$ & $S$ Combinators**<br>**+ Modus Ponens / $\beta$** | Higher-order functions, currying, substitution, type checking | **+ Internalized rules** (rules as first-class values) | **Decidable** (PSPACE-complete provability) | Simply typed $\lambda$-calculus, $S/K/I$ combinators |
| **3. Positive Horn Logic** | Level 2 + Conjunction ($\land$) | **+ Conjunction Intro/Elim:** $(A \land B) \to C$ | Multi-premise rules, relational joins, reachability, type inference | **+ Multi-input dependencies** | **Decidable in $O(N)$** (Forward chaining) | Datalog, Prolog core, Hindley-Milner inference |
| **4. Minimal / Intuitionistic** | Level 3 + Disjunction ($\lor$) + Falsity ($\bot$) | **+ Disjunction ($A \lor B$)**<br>**+ $\neg A \equiv (A \to \bot)$**<br>**+ Ex Falso:** $\bot \to A$ | Constructive proofs, forward contrapositive, lazy NAND closures | **+ Contradiction & eager case-splitting** | **Decidable** (PSPACE-complete) | Constructive type checking, `Result<T, E>` |
| **5. Classical Propositional** | Level 4 + Classical Negation | **+ LEM:** $A \lor \neg A$<br>**+ DNE:** $\neg\neg A \to A$ | Truth tables, symmetric 2-SAT graphs, De Morgan's Laws, 3-SAT | **+ Proof by contradiction** & 2-way edges | **$O(V+E)$** (2-SAT); **NP-Complete** (3-SAT+) | NAND/NOR gates, 2-SAT SCCs, CDCL solvers |
| **6. Decidable SMT Theories** | Level 5 + Equality + Linear Arithmetic | **+ Congruence:** $x=y \to f(x)=f(y)$<br>**+ Linear `+` & `<`** *(no `*`)* | Unbounded integers, linear inequalities, array bounds, bitvectors | **+ Infinite numeric domains** without bit-blasting | **Decidable** ($O(VE)$ difference logic) | Z3 / CVC5 linear integer checks, Bellman-Ford |
| **7. First-Order Logic (FOL)** | Level 5 + Congruence + Quantifiers | **+ Universal Instantiation:** $(\forall x. P(x)) \to P(t)$<br>**+ Existential Gen:** $P(t) \to \exists x. P(x)$ | Relations, graphs, groups, rings, relational database calculus | **+ Quantification over infinite sets** ($\forall, \exists$) | **Semi-Decidable** (Complete; may loop if invalid) | SQL relational calculus, Vampire theorem prover |
| **8. Peano / HOL / Dependent Types** | Level 7 + Multiplication + Induction *(or Level 4 + $\Pi/\Sigma$)* | **+ Multiplication ($x \cdot y$)**<br>**+ Induction Schema**<br>**+ $\Pi$ & $\Sigma$ Types** | Number theory, Gödel numbering, verified compilers, `Vec<T, N>` | **+ Non-linear math & self-encoding** | **Undecidable** (Gödel); **Decidable type-check** | Peano arithmetic, Lean, Coq, Agda, CompCert |
| **9. Turing-Complete Languages** | Level 1 / Level 2 + unbounded memory / recursion | **− Totality / Termination**<br>**+ Fixed-Point (`fix`):** $(A \to A) \to A$ | Universal Turing Machines, OS kernels, partial functions | **+ Unbounded loops & self-simulation** | **Undecidable** (Halting Problem; Rice's Theorem) | TypeScript, Rust, C++, untyped $\lambda$-calculus |

---

## Part 4: Core Engineering & Architectural Takeaways

1. **Design State Before Events (Level 0 $\to$ Level 1):** Always model your passive state space $Q$ and initial state $q_0$ using discriminated unions *before* writing transition handlers. Make contradictory states unrepresentable at compile time.
2. **Respect the Object/Meta Boundary (Carroll's Tortoise):** Never confuse data representations of rules (config files, ASTs, function types) with the active interpreter that executes them.
3. **Pull Problems Down the Ladder Whenever Possible:** Expressibility trades off directly against decidability. Whenever you can model a business rule or verification check at **Level 1 (FSM)**, **Level 3 (Horn-SAT)**, **Level 5 (2-SAT)**, or **Level 6 (Linear SMT)** instead of **Level 9 (Turing-complete code)**, you gain guaranteed termination and automated static verification.
