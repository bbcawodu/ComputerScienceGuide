# From First Principles to Universal Computation: A Mental Model (Levels -1 to 8)

## Part 1: The Irreducible Bedrock (Before Level 0)

Before we write a single boolean, function, or axiom, we have to confront a fundamental question: **What is the absolute minimum required for logic or computation to happen at all?**

### 1. The Tortoise and Achilles Paradox (Why Syntax Alone Is Dead)
In 1895, Lewis Carroll published *"What the Tortoise Said to Achilles,"* exposing a fatal trap in formal reasoning:
* Suppose you accept Premise $A$ and Premise $A \to B$.
* You refuse to accept Conclusion $B$ until someone writes down the rule *"If $A$ and $A \to B$ are true, then $B$ is true"* as a new Premise $C$.
* Once $C$ is written down, you demand Premise $D$: *"If $A, B,$ and $C$ are true, then $B$ is true."*

This triggers an infinite regress. The lesson for both mathematics and computer science is absolute: **you cannot turn an active execution rule into passive data.** Static symbols on a page—or bits sitting in memory—cannot execute themselves.

### 2. The Universal Two-Layer Architecture
Every formal system, proof assistant, and physical CPU must split the universe into two strict layers:
1. **Object Level (Passive State):** Static strings, syntax trees, types, or electrical charges in registers.
2. **Meta Level (Active Transition Engine):** At least one hardcoded transition rule ($\text{State}_1 \vdash \text{State}_2$) baked into the runtime/universe that physically transforms one state into the next.

### 3. Why State Machines Are the Purest Embodiment
A Finite State Machine (FSM) is the cleanest mathematical model of this two-part split:
* **Passive State ($S$):** The current configuration (and why explicit discriminated unions beat tangled boolean flags—eliminating $2^n$ invalid states).
* **Meta-Level Transition ($\delta$):** The external transition function $\delta(\text{State}, \text{Input}) \to \text{NextState}$ that advances the machine without needing extra axioms.

```typescript
// Level -1 Bedrock in TypeScript: Passive State + Meta-Level Transition Engine
type State = "IDLE" | "RUNNING" | "HALTED";
type Signal = "START" | "STOP" | "RESET";

// The meta-level transition rule (δ): cannot be reduced to static data alone
function step(state: State, signal: Signal): State {
  switch (state) {
    case "IDLE":
      return signal === "START" ? "RUNNING" : state;
    case "RUNNING":
      return signal === "STOP" ? "HALTED" : state;
    case "HALTED":
      return signal === "RESET" ? "IDLE" : state;
  }
}
```

Climbing from **Level -1** to **Level 8** is simply the story of **upgrading the passive state's structure and adding new axiom schemas** to this foundational engine—and watching how every gain in **expressibility** trades off against **decidability**.

---

## Part 2: Step-by-Step Construction (Levels -1 to 8)

---

### Level -1: Pure Formal & Rewriting Systems (Pre-Logical Engine)
At Level -1, there are **no logical connectives** ($\to, \land, \lor, \neg$), **no booleans**, and **no Modus Ponens**. There is only symbol manipulation driven by a meta-level pattern-match-and-replace rule.

* **Required Axioms & Meta-Rules:**
  * **Meta-Level Transition Rule:** $\text{State}_1 \vdash \text{State}_2$ (arbitrary string or term rewriting, e.g., Semi-Thue systems, Post canonical systems, or cut-free structural decomposition).
  * **Identity / Reflexivity:** $A \vdash A$.
* **Axioms / Rules That Change (Delta):** *(Absolute starting baseline)*
* **Concepts Explainable:** Symbol manipulation, formal grammars (Chomsky hierarchy), state transitions, structural pattern matching.
* **Concepts Explainable That Change (Delta):** *(Absolute starting baseline)*
* **Decidability:** **Varies by rule structure.** Decidable for finite/monadic systems (regular languages); **Undecidable** for unrestricted string rewriting (the Word Problem for Semi-Thue systems).

#### TypeScript Examples (Level -1)
```typescript
// 1. Semi-Thue String Rewriting Engine (Pure symbol transformation)
type RewriteRule = readonly [pattern: string, replacement: string];

function rewriteStep(word: string, rules: readonly RewriteRule[]): string | null {
  for (const [pattern, replacement] of rules) {
    const idx = word.indexOf(pattern);
    if (idx !== -1) {
      return word.slice(0, idx) + replacement + word.slice(idx + pattern.length);
    }
  }
  return null; // Normal form reached (no rules apply)
}

// Example: Rewriting balanced parentheses pairs "()" -> ""
const parenRules: RewriteRule[] = [["()", ""]];
let expr = "((()))";
while (true) {
  const next = rewriteStep(expr, parenRules);
  if (next === null) break;
  expr = next;
}
// expr === "" (verified balanced without booleans or logic)

// 2. Type-Level String Rewriting in TypeScript (Compile-time meta-engine)
type TrimParens<S extends string> =
  S extends `${infer Left}()${infer Right}`
    ? TrimParens<`${Left}${Right}`>
    : S;

type IsBalanced = TrimParens<"((()))">; // Evaluates at compile time to ""
```

---

### Level 0: Pure Implicational Logic (Minimal Core / Simply Typed $\lambda$-Calculus)
Here we make the first great leap: **internalization**. Instead of keeping transitions locked outside the language as meta-rules ($A \vdash B$), we introduce **object-level implication ($A \to B$)** so rules become first-class values you can pass around, return, and compose.

* **Required Axioms & Meta-Rules:** Level -1 + object-level implication ($\to$) and function application.
* **Axioms / Rules That Change (Delta):**
  * **+ Implication ($\to$) & Combinators ($S, K$):**
    * **Identity ($I$):** $A \to A$
    * **Weakening ($K$):** $A \to (B \to A)$
    * **Distribution ($S$):** $(A \to (B \to C)) \to ((A \to B) \to (A \to C))$
  * **+ Application / $\beta$-Reduction:** $A, A \to B \vdash B$ (*Modus Ponens*) **or** $((\lambda x.\, e)\, a) \longrightarrow_\beta e[x := a]$.
* **Concepts Explainable:** Function definition, function application, currying, variable substitution, higher-order functions, forward composition pipelines.
* **Concepts Explainable That Change (Delta):**
  * **+ Higher-order abstraction:** Transitions are now first-class nouns (`A -> B`) inside the language.
* **Decidability:** **Decidable.** Type checking is linear/polynomial; provability (inhabitation in minimal implicational logic) is **PSPACE-complete**.

#### TypeScript Examples (Level 0)
```typescript
// 1. The S, K, I Combinators (Complete basis for pure implicational logic)
// Identity (I): A -> A
const I = <A>(a: A): A => a;

// Weakening (K): A -> (B -> A)
const K = <A>(a: A) => <B>(_b: B): A => a;

// Distribution (S): (A -> (B -> C)) -> ((A -> B) -> (A -> C))
const S =
  <A, B, C>(f: (a: A) => (b: B) => C) =>
  (g: (a: A) => B) =>
  (a: A): C =>
    f(a)(g(a));

// Deriving I from S and K (Proof that SKK = I):
const derivedI = <A>(a: A): A => S<A, (b: A) => A, A>(K)(K)(a);

// 2. Modus Ponens & Function Composition (Chaining implications)
const modusPonens = <A, B>(a: A, impl: (a: A) => B): B => impl(a);

const compose =
  <A, B, C>(ab: (a: A) => B, bc: (b: B) => C) =>
  (a: A): C =>
    bc(ab(a));
```

---

### Level 1: Positive Horn Logic (Prolog / Datalog Core)
Single-input implications ($A \to B$) can only form linear chains. By adding **conjunction ($\land$)**, a rule can require **multiple simultaneous premises** before firing: $(A \land B) \to C$.

* **Required Axioms & Meta-Rules:** Level 0 + conjunction ($\land$).
* **Axioms / Rules That Change (Delta):**
  * **+ Conjunction Introduction:** $A, B \vdash A \land B$ (pairing).
  * **+ Conjunction Elimination:** $A \land B \vdash A$ and $A \land B \vdash B$ (projection).
* **Concepts Explainable:** Multi-premise rules, relational joins, transitive reachability, dependency graphs, Hindley-Milner type inference, currying equivalence ($(A \land B) \to C \equiv A \to (B \to C)$).
* **Concepts Explainable That Change (Delta):**
  * **+ Multi-input dependencies:** Rules can join multiple independent facts together.
* **Decidability:** **Decidable in Linear/Polynomial Time.** Propositional Horn-SAT is solvable in $O(N)$ time via pure forward chaining (unit propagation).

#### TypeScript Examples (Level 1)
```typescript
// 1. Conjunction as Product Types (Tuples) & Currying Equivalence
type And<A, B> = readonly [A, B];

const pair = <A, B>(a: A, b: B): And<A, B> => [a, b];
const fst = <A, B>(p: And<A, B>): A => p[0];
const snd = <A, B>(p: And<A, B>): B => p[1];

// Currying proves (A ∧ B -> C) is equivalent to (A -> B -> C)
const curry =
  <A, B, C>(fn: (p: And<A, B>) => C) =>
  (a: A) =>
  (b: B): C =>
    fn([a, b]);

const uncurry =
  <A, B, C>(fn: (a: A) => (b: B) => C) =>
  (p: And<A, B>): C =>
    fn(p[0])(p[1]);

// 2. Linear-Time Propositional Horn-SAT Forward Chaining Engine
type HornClause = {
  readonly premises: readonly string[];
  readonly conclusion: string;
};

function solveHornSAT(facts: readonly string[], rules: readonly HornClause[]): Set<string> {
  const derived = new Set(facts);
  let changed = true;

  // Pure forward Modus Ponens: never needs backtracking or negation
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

### Level 2: Minimal & Intuitionistic (Constructive) Logic
Up to Level 1, everything is purely positive—there is no concept of "false" or "choice." At Level 2, we add **disjunction ($\lor$)** (tagged choices) and **absurdity ($\bot$)** (the uninhabited empty type). Remarkably, **negation ($\neg A$) is not added as a primitive**—it is defined as $A \to \bot$ (*"assuming $A$ lets me construct a contradiction"*).

* **Required Axioms & Meta-Rules:** Level 1 + disjunction ($\lor$) + falsity ($\bot$).
* **Axioms / Rules That Change (Delta):**
  * **+ Disjunction ($\lor$):** Tagged sum types (`Left(a)` or `Right(b)`) and exhaustive case analysis.
  * **+ Falsity ($\bot$) & Defined Negation:** $\neg A \equiv (A \to \bot)$.
  * **+ Ex Falso Quodlibet (Intuitionistic):** $\bot \to A$ (from a contradiction, anything follows).
* **Concepts Explainable:** Constructive proofs (witnesses), tagged unions (`Result<T, E>`), mutual exclusion ($\neg(A \land B)$), **forward contrapositive** ($(A \to B) \to (\neg B \to \neg A)$), topological open-set semantics.
* **Concepts Explainable That Change (Delta):**
  * **+ Explicit contradiction & negation:** Refuting claims by constructing functions to $\bot$.
  * **+ Eager branching:** Disjunctions require an explicit tag telling you *which* branch holds.
* **Decidability:** **Decidable (Propositional), PSPACE-Complete.** Harder than classical SAT because truth depends on branching Kripke worlds rather than a single flat truth table.

#### TypeScript Examples (Level 2)
```typescript
// 1. Disjunction (Sum Type) & Absurdity (never)
type Or<A, B> =
  | { readonly tag: "left"; readonly value: A }
  | { readonly tag: "right"; readonly value: B };

type Bottom = never;
type Not<A> = (a: A) => Bottom;

// Ex Falso Quodlibet: ⊥ -> A
const exFalso = <A>(bot: Bottom): A => bot;

// 2. Constructive Forward Contrapositive: (A -> B) -> (¬B -> ¬A)
// Notice: Pure function composition! No classical axioms needed.
const forwardContrapositive =
  <A, B>(ab: (a: A) => B) =>
  (notB: Not<B>): Not<A> =>
  (a: A): Bottom =>
    notB(ab(a));

// 3. NAND as Symmetric Constructive Implication (without De Morgan's OR)
type Nand<A, B> = (a: A, b: B) => Bottom;

const nandToLeftImpl =
  <A, B>(nand: Nand<A, B>) =>
  (a: A): Not<B> =>
  (b: B): Bottom =>
    nand(a, b);

const nandToRightImpl =
  <A, B>(nand: Nand<A, B>) =>
  (b: B): Not<A> =>
  (a: A): Bottom =>
    nand(a, b);

// Double Negation Introduction holds constructively: A -> ¬¬A
const doubleNegIntro =
  <A>(a: A): Not<Not<A>> =>
  (notA: Not<A>): Bottom =>
    notA(a);
```

---

### Level 3: Classical Propositional Logic (2-SAT $\to$ Full SAT)
In Level 2, $\neg\neg A \to A$ fails because refuting $\neg A$ doesn't hand you a concrete witness for $A$. Level 3 injects the **Law of Excluded Middle ($A \lor \neg A$)**, collapsing all truth values into binary `true`/`false` switches and unlocking proof by contradiction.

* **Required Axioms & Meta-Rules:** Level 2 + classical negation.
* **Axioms / Rules That Change (Delta):**
  * **+ Law of Excluded Middle (LEM):** $A \lor \neg A$ (every proposition is either true or false).
  * **+ Double Negation Elimination:** $\neg\neg A \to A$ (unlocks **reverse contrapositive** $(\neg B \to \neg A) \to (A \to B)$ and full **De Morgan's Laws** $\neg(A \land B) \leftrightarrow \neg A \lor \neg B$).
* **Concepts Explainable:** Two-valued truth tables, boolean logic gates (NAND/NOR/XOR), symmetric 2-SAT implication graphs, proof by contradiction, finite combinatorics.
* **Concepts Explainable That Change (Delta):**
  * **+ Non-constructive existence:** Proving $A$ by assuming $\neg A$ and deriving $\bot$, without constructing $A$.
  * **+ Bidirectional implication graphs:** Rewriting $x \lor y$ as both $\neg x \to y$ and $\neg y \to x$.
* **Decidability:** **Decidable.** **Linear time $O(V + E)$** for 2-SAT (via Strongly Connected Components); **NP-Complete** for full SAT (3-SAT and beyond).

#### TypeScript Examples (Level 3)
```typescript
// 1. Classical Escape Hatch (LEM as an unimplemented axiom)
declare function lem<A>(): Or<A, Not<A>>;

// Using LEM to prove Double Negation Elimination: ¬¬A -> A
function doubleNegElim<A>(notNotA: Not<Not<A>>): A {
  const choice = lem<A>();
  if (choice.tag === "left") {
    return choice.value;
  }
  return exFalso(notNotA(choice.value));
}

// 2. Linear-Time 2-SAT Solver (Exploiting Classical Contrapositive Symmetry)
// Variables are 0..n-1; literal +x is 2*x, literal ¬x is 2*x + 1
class TwoSAT {
  private adj: number[][];
  constructor(private n: number) {
    this.adj = Array.from({ length: 2 * n }, () => []);
  }

  // Adds clause (u ∨ v) as two contrapositive implications: (¬u -> v) and (¬v -> u)
  addClause(u: number, v: number): void {
    this.adj[u ^ 1].push(v);
    this.adj[v ^ 1].push(u);
  }

  // Adds NAND(a, b) = (¬a ∨ ¬b): symmetric mutual exclusion
  addNand(aVar: number, bVar: number): void {
    this.addClause(2 * aVar + 1, 2 * bVar + 1);
  }

  solve(): boolean[] | null {
    const total = 2 * this.n;
    const comp = new Array<number>(total).fill(-1);
    const order: number[] = [];
    const visited = new Array<boolean>(total).fill(false);

    const rev: number[][] = Array.from({ length: total }, () => []);
    for (let u = 0; u < total; u++) {
      for (const v of this.adj[u]) rev[v].push(u);
    }

    const dfs1 = (u: number) => {
      visited[u] = true;
      for (const v of this.adj[u]) if (!visited[v]) dfs1(v);
      order.push(u);
    };

    const dfs2 = (u: number, c: number) => {
      comp[u] = c;
      for (const v of rev[u]) if (comp[v] === -1) dfs2(v, c);
    };

    for (let i = 0; i < total; i++) if (!visited[i]) dfs1(i);
    let c = 0;
    for (let i = total - 1; i >= 0; i--) {
      if (comp[order[i]] === -1) dfs2(order[i], c++);
    }

    const assignment = new Array<boolean>(this.n);
    for (let i = 0; i < this.n; i++) {
      // Contradiction check: x and ¬x in same SCC -> UNSAT
      if (comp[2 * i] === comp[2 * i + 1]) return null;
      assignment[i] = comp[2 * i] > comp[2 * i + 1];
    }
    return assignment;
  }
}
```

---

### Level 4: Quantifier-Free First-Order Theories (Decidable SMT)
Propositional SAT only understands isolated boolean atoms (`p1`, `p2`). If you want to reason about integers or arrays in SAT, you have to "bit-blast" them into thousands of boolean wires. Level 4 adds **equality** and **domain-specific theory axioms** (like linear addition) while carefully **forbidding quantifiers and multiplication** to keep the solver decidable.

* **Required Axioms & Meta-Rules:** Level 3 + equality + domain theory axioms.
* **Axioms / Rules That Change (Delta):**
  * **+ Equality & Congruence:** $x = x$, $x = y \to y = x$, $(x = y \land y = z) \to x = z$, and $x = y \to f(x) = f(y)$.
  * **+ Linear Arithmetic (Presburger):** $x + 0 = x$, $x + S(y) = S(x + y)$, order axioms ($<$) *(strictly excludes non-linear multiplication $x \cdot y$)*.
* **Concepts Explainable:** Unbounded integers, linear inequalities ($2x + 3y \le 10$), array read-over-write axioms, fixed-width bitvectors, uninterpreted functions.
* **Concepts Explainable That Change (Delta):**
  * **+ Infinite domains without bit-blasting:** Reasoning natively over arbitrary integers and arrays.
  * **+ Exact linear bounds checking:** Proving array indices never go out of bounds.
* **Decidability:** **Decidable.** Presburger arithmetic is decidable (double-exponential worst-case; fast in practice via Simplex and Nelson-Oppen theory combination in SMT solvers like Z3).

#### TypeScript Examples (Level 4)
```typescript
// 1. Congruence Closure (Equality Theory: x = y -> f(x) = f(y))
class CongruenceClosure {
  private parent = new Map<string, string>();

  find(x: string): string {
    if (!this.parent.has(x)) this.parent.set(x, x);
    const p = this.parent.get(x)!;
    if (p === x) return x;
    const root = this.find(p);
    this.parent.set(x, root);
    return root;
  }

  union(a: string, b: string): void {
    const ra = this.find(a);
    const rb = this.find(b);
    if (ra !== rb) this.parent.set(ra, rb);
  }

  areEqual(a: string, b: string): boolean {
    return this.find(a) === this.find(b);
  }
}

// Example: Given x = y, congruence propagates f(x) = f(y)
const cc = new CongruenceClosure();
cc.union("x", "y");
if (cc.areEqual("x", "y")) cc.union("f(x)", "f(y)");
// cc.areEqual("f(x)", "f(y)") === true

// 2. Difference Logic Solver (Decidable Linear Fragment: x - y <= c)
// Used in compilers and SMT solvers for array bounds & scheduling checks
type DiffConstraint = { readonly x: string; readonly y: string; readonly c: number };

function isDifferenceLogicSAT(vars: readonly string[], constraints: readonly DiffConstraint[]): boolean {
  const dist = new Map<string, number>();
  for (const v of vars) dist.set(v, 0);

  // Bellman-Ford checks for negative-weight cycles (which correspond to contradictions)
  for (let i = 0; i < vars.length; i++) {
    let updated = false;
    for (const { x, y, c } of constraints) {
      // x - y <= c  <=>  x <= y + c
      if (dist.get(y)! + c < dist.get(x)!) {
        dist.set(x, dist.get(y)! + c);
        updated = true;
        if (i === vars.length - 1) return false; // Negative cycle = UNSAT
      }
    }
    if (!updated) break;
  }
  return true; // SAT
}
```

---

### Level 5: First-Order Predicate Logic (FOL)
Level 4 could only talk about specific named variables (`x`, `y`). Level 5 introduces **quantifiers ($\forall$ "for all" and $\exists$ "there exists")** and arbitrary **predicates**, allowing a single finite sentence to assert properties across infinitely many objects at once.

* **Required Axioms & Meta-Rules:** Level 3 + congruence + quantifiers.
* **Axioms / Rules That Change (Delta):**
  * **+ Universal Instantiation:** $(\forall x.\, P(x)) \to P(t)$ (for any valid term $t$).
  * **+ Existential Generalization:** $P(t) \to (\exists x.\, P(x))$.
* **Concepts Explainable:** Arbitrary relational structures (graphs, trees, social networks), algebraic structures (groups, rings, fields), database schemas, SQL relational calculus.
* **Concepts Explainable That Change (Delta):**
  * **+ Quantification over infinite sets:** Expressing universal laws ($\forall x$) and existence claims ($\exists y$) without unrolling elements.
  * **+ Lindström's Sweet Spot:** Strongest logic that preserves both Compactness and Löwenheim-Skolem properties.
* **Decidability:** **Semi-Decidable (Recursively Enumerable).** By Gödel's Completeness Theorem, if a formula is valid, a proof search will halt and find it; if it is invalid over an infinite domain, the search may instantiate terms forever without halting.

#### TypeScript Examples (Level 5)
```typescript
// 1. First-Order Logic AST & Substitution Engine
type Term =
  | { readonly kind: "var"; readonly name: string }
  | { readonly kind: "fn"; readonly symbol: string; readonly args: readonly Term[] };

type Formula =
  | { readonly kind: "pred"; readonly name: string; readonly args: readonly Term[] }
  | { readonly kind: "not"; readonly inner: Formula }
  | { readonly kind: "impl"; readonly left: Formula; readonly right: Formula }
  | { readonly kind: "forall"; readonly variable: string; readonly body: Formula }
  | { readonly kind: "exists"; readonly variable: string; readonly body: Formula };

// Universal Instantiation: (∀x. P(x)) -> P(t)
function instantiateTerm(term: Term, v: string, replacement: Term): Term {
  if (term.kind === "var") return term.name === v ? replacement : term;
  return { kind: "fn", symbol: term.symbol, args: term.args.map((a) => instantiateTerm(a, v, replacement)) };
}

function universalInstantiation(formula: Formula, replacement: Term): Formula {
  if (formula.kind !== "forall") throw new Error("Expected universal quantifier");
  const subst = (f: Formula): Formula => {
    switch (f.kind) {
      case "pred":
        return { kind: "pred", name: f.name, args: f.args.map((a) => instantiateTerm(a, formula.variable, replacement)) };
      case "not":
        return { kind: "not", inner: subst(f.inner) };
      case "impl":
        return { kind: "impl", left: subst(f.left), right: subst(f.right) };
      case "forall":
      case "exists":
        return f.variable === formula.variable ? f : { ...f, body: subst(f.body) };
    }
  };
  return subst(formula.body);
}

// 2. Finite-Model FOL Evaluator (Checking truth in a concrete relational world)
interface DomainWorld<T> {
  readonly elements: readonly T[];
  readonly predicates: Record<string, (...args: T[]) => boolean>;
}

function evalFOL<T>(world: DomainWorld<T>, f: Formula, env: Record<string, T> = {}): boolean {
  switch (f.kind) {
    case "pred": {
      const vals = f.args.map((a) => {
        if (a.kind === "var") return env[a.name];
        throw new Error("Function symbols require term interpretation");
      });
      return world.predicates[f.name](...vals);
    }
    case "not":
      return !evalFOL(world, f.inner, env);
    case "impl":
      return !evalFOL(world, f.left, env) || evalFOL(world, f.right, env);
    case "forall":
      return world.elements.every((el) => evalFOL(world, f.body, { ...env, [f.variable]: el }));
    case "exists":
      return world.elements.some((el) => evalFOL(world, f.body, { ...env, [f.variable]: el }));
  }
}
```

---

### Level 6: Peano Arithmetic & Higher-Order Logic (HOL)
Adding **multiplication ($x \cdot y$)** alongside addition and **mathematical induction** crosses the most famous threshold in logic. The system becomes expressive enough to encode its own syntax as numbers (Gödel numbering) and simulate Turing machines—shattering decidability and completeness forever.

* **Required Axioms & Meta-Rules:** Level 5 + multiplication + mathematical induction.
* **Axioms / Rules That Change (Delta):**
  * **+ Multiplication Axioms:** $x \cdot 0 = 0$ and $x \cdot S(y) = (x \cdot y) + x$.
  * **+ Induction Axiom Schema:** $(P(0) \land \forall n.\,(P(n) \to P(n+1))) \to \forall n.\,P(n)$.
  * **+ Higher-Order Comprehension (HOL):** $\exists P.\,\forall x.\,(P(x) \leftrightarrow \varphi(x))$ (quantifying over predicates and sets themselves).
* **Concepts Explainable:** Standard number theory, prime numbers, Diophantine equations, finite sequences (via Gödel's $\beta$-function), computability itself, ZFC set theory foundations.
* **Concepts Explainable That Change (Delta):**
  * **+ Non-linear arithmetic ($x \cdot y = z$):** Polynomial equations over integers.
  * **+ Universal proofs over all $\mathbb{N}$:** Proving properties hold for infinitely many numbers via induction.
  * **+ Self-reference & Gödel encoding:** Programs and proofs represented as integers inside the arithmetic.
* **Decidability:** **Undecidable & Incomplete.** **Gödel's Incompleteness Theorem** proves no consistent computable axiom system can prove all true statements of arithmetic; **Hilbert's 10th Problem** proves integer polynomial solvability is undecidable.

#### TypeScript Examples (Level 6)
```typescript
// 1. Peano Arithmetic Defined Constructively via Zero, Successor, and Induction
type Nat = { readonly kind: "zero" } | { readonly kind: "succ"; readonly pred: Nat };

const zero: Nat = { kind: "zero" };
const succ = (n: Nat): Nat => ({ kind: "succ", pred: n });

// The Induction Principle as a Higher-Order Function:
// Given base case P(0) and step ∀n. P(n) -> P(S(n)), produces ∀n. P(n)
function natInduction<P>(base: P, step: (n: Nat, prev: P) => P, n: Nat): P {
  if (n.kind === "zero") return base;
  return step(n.pred, natInduction(base, step, n.pred));
}

// Addition defined via Peano Axioms (x + 0 = x; x + S(y) = S(x + y))
const add = (x: Nat, y: Nat): Nat =>
  natInduction<Nat>(x, (_n, acc) => succ(acc), y);

// Multiplication defined via Peano Axioms (x * 0 = 0; x * S(y) = (x * y) + x)
const mult = (x: Nat, y: Nat): Nat =>
  natInduction<Nat>(zero, (_n, acc) => add(acc, x), y);

// 2. Higher-Order Logic (HOL): Quantifying over Predicates (Leibniz Equality)
// Two values x and y are equal iff they satisfy all the exact same predicates P: ∀P. P(x) <-> P(y)
type Predicate<T> = (x: T) => boolean;

function leibnizEqual<T>(x: T, y: T, allPredicates: readonly Predicate<T>[]): boolean {
  return allPredicates.every((P) => P(x) === P(y));
}

// 3. Gödel Numbering Sketch (Encoding syntax as natural numbers via prime powers)
function godelEncode(symbols: readonly number[]): bigint {
  const primes = [2n, 3n, 5n, 7n, 11n, 13n, 17n, 19n];
  return symbols.reduce((acc, sym, idx) => acc * primes[idx] ** BigInt(sym + 1), 1n);
}
```

---

### Level 7: Dependent Type Theory (Lean / Coq / Agda)
Level 7 unifies logic and programming completely (the **Curry-Howard-Lambek Correspondence**). Instead of keeping logic (Level 6) separate from code, types are allowed to **depend on runtime values** ($\Pi$-types and $\Sigma$-types). To keep the logic sound so you cannot prove `False`, every function must be **structurally recursive (guaranteed to terminate)**.

* **Required Axioms & Meta-Rules:** Level 2 (Intuitionistic core) + dependent types + structural induction.
* **Axioms / Rules That Change (Delta):**
  * **− Classical LEM:** Dropped by default to preserve constructive witnesses *(can be added as an optional axiom)*.
  * **+ Dependent Function Types ($\Pi$-types):** $(x : A) \to B(x)$ (generalizes both $A \to B$ and $\forall x.\, P(x)$).
  * **+ Dependent Pair Types ($\Sigma$-types):** $(x : A) \times B(x)$ (generalizes both $A \land B$ and $\exists x.\, P(x)$).
  * **+ Universe Hierarchy & Structural Recursion:** $\text{Type}_0 : \text{Type}_1 : \dots$ and mandatory termination checking.
* **Concepts Explainable:** Proofs-as-programs, length-indexed vectors (`Vector<T, n>`), verified compilers, homotopical and topological spaces (Homotopy Type Theory).
* **Concepts Explainable That Change (Delta):**
  * **+ Types indexed by values:** Return types can change shape based on input values.
  * **+ Proof-carrying code:** Data structures bundle both a value and a compile-time proof of its invariants.
* **Decidability:** **Split Decidability.** **Type checking (verifying a proof) is decidable** (because all terms terminate); **proof search (automatically finding a proof) is undecidable**.

#### TypeScript Examples (Level 7)
```typescript
// TypeScript approximates Dependent Types via Type-Level Arithmetic & Branded Proofs

// 1. Type-Level Natural Numbers & Length-Indexed Vectors: Vector<T, N>
type Z = { readonly _tag: "Z" };
type S<N> = { readonly _tag: "S"; readonly _prev: N };

type Add<A, B> = A extends Z ? B : A extends S<infer P> ? S<Add<P, B>> : never;

class Vec<T, N> {
  private constructor(readonly items: readonly T[]) {}

  static empty<T>(): Vec<T, Z> {
    return new Vec<T, Z>([]);
  }

  // Cons increments the type-level length from N to S<N>
  static cons<T, N>(head: T, tail: Vec<T, N>): Vec<T, S<N>> {
    return new Vec<T, S<N>>([head, ...tail.items]);
  }

  // Concatenation type signature encodes the theorem: len(xs ++ ys) = len(xs) + len(ys)
  concat<M>(other: Vec<T, M>): Vec<T, Add<N, M>> {
    return new Vec<T, Add<N, M>>([...this.items, ...other.items]);
  }
}

// 2. Σ-Type (Dependent Pair): { x: number // proof that x is even }
// You cannot construct an EvenNumber without running the constructive witness check
declare const EvenProofBrand: unique symbol;
type EvenNumber = {
  readonly value: number;
  readonly [EvenProofBrand]: true;
};

function makeEven(n: number): EvenNumber | null {
  if (n % 2 === 0) {
    return { value: n, [EvenProofBrand]: true } as EvenNumber;
  }
  return null;
}

// Functions requiring EvenNumber get a compile-time guarantee without runtime re-checks
function half(even: EvenNumber): number {
  return even.value / 2;
}
```

---

### Level 8: Unrestricted Computation (Turing-Complete Languages)
To go from Level 7 (a sound logic where every program halts) to Level 8 (general-purpose programming), you make one dramatic move: **you drop the termination requirement and add unrestricted recursion (`fix` / `while (true)`)**. This unlocks arbitrary algorithms and operating systems—at the cost of destroying the system's soundness as a logic.

* **Required Axioms & Meta-Rules:** Level -1 / Level 0 + unbounded recursion.
* **Axioms / Rules That Change (Delta):**
  * **− Termination / Totality:** Dropped completely; functions may diverge (loop forever).
  * **+ Unrestricted Fixed-Point Combinator (`fix`):** $\text{fix} : (A \to A) \to A$ (the Y-combinator / general recursion).
* **Concepts Explainable:** Arbitrary partial functions, universal interpreters, operating systems, event loops, non-terminating servers, self-modifying / universal simulation.
* **Concepts Explainable That Change (Delta):**
  * **+ Partial functions & non-termination:** Modeling processes that run indefinitely.
  * **+ Universal self-interpretation:** Writing a Turing machine / TypeScript interpreter inside itself.
* **Decidability:** **Undecidable for All Semantic Properties.** **Turing's Halting Problem** proves no algorithm can decide if an arbitrary program terminates; **Rice's Theorem** proves *every* non-trivial semantic property of program behavior is undecidable.

#### TypeScript Examples (Level 8)
```typescript
// 1. The Fixed-Point Combinator (fix): The exact axiom that separates Level 7 from Level 8
// Signature: ((A -> B) -> (A -> B)) -> (A -> B)
const fix =
  <A, B>(f: (self: (a: A) => B) => (a: A) => B): ((a: A) => B) =>
  (a: A): B =>
    f(fix(f))(a);

// Factorial defined without named recursion—purely via fix
const factorial = fix<number, number>((self) => (n) => (n <= 1 ? 1 : n * self(n - 1)));

// 2. Why `fix` Destroys Logical Soundness (Curry-Howard Explosion)
// In Level 7, inhabiting `never` (Bottom) is impossible.
// In Level 8, an infinite loop inhabits ANY type T—including `never`!
const loopForever = <T>(): T => loopForever<T>();

// This function compiles cleanly in TypeScript, "proving" `never` (False):
function unsoundProof(): never {
  return loopForever<never>();
}

// 3. Universal Computation: A Minimal Turing Machine Simulator
type Direction = "L" | "R";
type TMTransition = {
  readonly nextState: string;
  readonly write: string;
  readonly move: Direction;
};

function runTuringMachine(
  initialState: string,
  haltStates: ReadonlySet<string>,
  transitions: ReadonlyMap<string, TMTransition>,
  tapeInput: readonly string[]
): string[] {
  const tape = new Map<number, string>(tapeInput.map((sym, i) => [i, sym]));
  let head = 0;
  let state = initialState;

  // Unbounded loop: because this loop has no guaranteed bound,
  // predicting whether `runTuringMachine` ever returns is the Halting Problem.
  while (!haltStates.has(state)) {
    const symbol = tape.get(head) ?? "_";
    const rule = transitions.get(`${state},${symbol}`);
    if (!rule) break;
    tape.set(head, rule.write);
    head += rule.move === "R" ? 1 : -1;
    state = rule.nextState;
  }

  const keys = [...tape.keys()].sort((a, b) => a - b);
  return keys.map((k) => tape.get(k)!);
}
```

---

## Part 3: Master Reference Table (Levels -1 to 8)

| Level | Required Axioms & Meta-Rules | Axioms / Rules That Change (Delta) | Concepts Explainable | Concepts Explainable That Change (Delta) | Decidability | Examples |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **-1. Pure Formal / Rewriting Systems** | • **Meta-Rule:** `State₁ ⊢ State₂`<br>• **Identity:** `A ⊢ A` | *(Absolute baseline: zero connectives, zero booleans, zero Modus Ponens)* | Symbol manipulation, grammars, finite state machines, structural decomposition | *(Absolute baseline)* | Decidable for regular/finite systems; **Undecidable** for unrestricted rewriting | Semi-Thue systems, Chomsky grammars, FSMs, cut-free rules |
| **0. Pure Implicational Logic** | Level -1 + implication (`→`) & application | **+ `→` & Combinators (`S`, `K`)**<br>**+ β-Reduction / Modus Ponens** | Functions, application, currying, substitution, forward pipelines | **+ Internalization:** Rules become first-class values (`A → B`) | **Decidable** (PSPACE-complete provability; linear type checking) | Simply typed $\lambda$-calculus, `S`/`K` combinators, pipelines |
| **1. Positive Horn Logic** | Level 0 + conjunction (`∧`) | **+ Conjunction Intro/Elim:** `(A ∧ B) → C` | Multi-premise rules, relational joins, reachability, type inference | **+ Multi-input dependencies** | **Decidable in Polynomial Time** (`O(N)` Horn-SAT) | Datalog, Prolog core, Hindley-Milner inference |
| **2. Minimal & Intuitionistic Logic** | Level 1 + disjunction (`∨`) + absurdity (`⊥`) | **+ Disjunction (`∨`)**<br>**+ Falsity (`⊥`):** `¬A ≡ (A → ⊥)`<br>**+ Ex Falso:** `⊥ → A` | Constructive proofs, tagged unions, forward contrapositive, mutual exclusion | **+ Explicit contradiction**<br>**+ Eager branching** (`Either<A, B>`) | **Decidable (Propositional)** (PSPACE-complete) | Rust `Result<T, E>`, Kripke models, topological open sets |
| **3. Classical Propositional Logic** | Level 2 + classical negation | **+ Law of Excluded Middle:** `A ∨ ¬A`<br>**+ Double Negation Elim:** `¬¬A → A` | Truth tables, boolean gates (NAND), symmetric contrapositives, De Morgan's Laws | **+ Proof by contradiction**<br>**+ Two-way 2-SAT graphs** | **Decidable:** `O(V + E)` (2-SAT); **NP-Complete** (3-SAT+) | Hardware logic gates, 2-SAT SCC solvers, CDCL SAT solvers |
| **4. Decidable SMT Theories** | Level 3 + equality + domain axioms | **+ Congruence:** `x = y → f(x) = f(y)`<br>**+ Linear Arithmetic** *(no `*`)* | Infinite integers, linear inequalities, array bounds, bitvectors | **+ Unbounded domains without bit-blasting** | **Decidable** (Double-exponential worst-case; fast via Simplex) | Z3 / CVC5 linear arithmetic, difference logic, array checks |
| **5. First-Order Logic (FOL)** | Level 3 + congruence + quantifiers | **+ Universal Instantiation:** `(∀x.P(x)) → P(t)`<br>**+ Existential Gen:** `P(t) → (∃x.P(x))` | Relational structures, graphs, groups, rings, database schemas | **+ Quantification over infinite sets** (`∀`, `∃`) | **Semi-Decidable** (Complete: halts if valid, may loop if invalid) | SQL relational calculus, group axioms, Vampire prover |
| **6. Peano Arithmetic & HOL** | Level 5 + multiplication + induction | **+ Multiplication (`x * y`)**<br>**+ Induction Schema**<br>**+ Comprehension (`∀P`)** | Number theory, primes, Diophantine equations, computability | **+ Non-linear arithmetic**<br>**+ Universal proofs over all $\mathbb{N}$** | **Undecidable & Incomplete** (Gödel's Incompleteness) | Number theory, ZFC set theory, Gödel numbering |
| **7. Dependent Type Theory** | Level 2 + dependent types + structural induction | **− Classical LEM** *(optional)*<br>**+ `Π` & `Σ` Types**<br>**+ Structural Recursion** | Proofs-as-programs, verified compilers, length-indexed vectors | **+ Types indexed by runtime values**<br>**+ Proof-carrying code** | **Type Check: Decidable**<br>**Proof Search: Undecidable** | Lean, Coq, Agda, CompCert verified C compiler |
| **8. Unrestricted Computation** | Level -1 / Level 0 + unbounded recursion | **− Termination / Totality**<br>**+ Fixed-Point Combinator (`fix`)** | Arbitrary algorithms, interpreters, operating systems, event loops | **+ Partial functions**<br>**+ Universal simulation** | **Undecidable for All Semantic Properties** (Halting / Rice's) | Turing machines, untyped $\lambda$-calculus, TypeScript, Rust, C++ |

---

## Part 4: Practical Engineering Takeaways

1. **Pull Problems Down the Ladder Whenever Possible:**
   Every time you replace a general `while` loop (Level 8) with a finite state machine (Level -1), a Datalog query (Level 1), or a 2-SAT solver (Level 3), you trade unnecessary Turing-completeness for **guaranteed termination and linear/polynomial verification**.
2. **Make Illegal States Unrepresentable:**
   Modeling state with $N$ independent booleans creates a $2^N$ classical truth table (Level 3) filled with contradictory combinations. Using discriminated unions (`Or<A, B>`) collapses the state space down to exact constructive witnesses (Level 2).
3. **Separate Static Verification from Proof Search:**
   Like Dependent Type Theory (Level 7), design APIs using branded types and type-level invariants so that **checking** invariants happens automatically at compile time, while **constructing** the witness happens once at the system boundary.
