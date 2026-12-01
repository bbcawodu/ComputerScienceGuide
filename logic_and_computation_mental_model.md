# From First Principles to Turing Completeness: A State-First Mental Model of Logic & Computation

This guide builds a unified mental model of formal logic and computer science from the ground up. Rather than starting with classical Boolean truth tables or negation, it starts from **true first principles**: an inert initial state ($q_0$) sitting in memory before any action occurs, paired with an external engine that advances state—mapped simultaneously across **Syntax** (symbols and proof rules) and **Semantics** (mathematical worlds and meaning).

---

## Part 1: The Irreducible Bedrock

### 1.1 Lewis Carroll's Tortoise & Achilles: State Transitions vs. Passive Data

In 1895, Lewis Carroll published *"What the Tortoise Said to Achilles"*, a short dialogue that exposes the single most important boundary in logic and computer science: **passive state cannot execute itself—an external transition engine is required to materialize new facts.**

Imagine Achilles and the Tortoise looking at a notebook containing an initial state $S_0 = \{A, B\}$ of two verified premises, where a third statement $Z$ is **missing** from the verified facts:

* **Premise A:** Things that are equal to the same are equal to each other.
* **Premise B:** The two sides of this Triangle are things that are equal to the same.
* **Therefore (Conclusion Z):** The two sides of this Triangle are equal to each other.

**What Achilles is asking the Tortoise to do:**
Achilles is asking the Tortoise to **execute a state transition**—to take the current state $\{A, B\}$, apply the meta-level rule of **Modus Ponens**, and **materialize $Z$ as a brand-new, standalone verified object** inside the notebook:

$$\text{step}(\{A, B\}) \longrightarrow \{A, B, Z\}$$

**The Tortoise's Delay Tactic (Infinite Regress):**
The Tortoise accepts $A$ and $B$ as true, yet refuses to execute the transition that creates $Z$. Instead, the Tortoise says: *"If you want me to accept $Z$, you must first write down the rule connecting them as a new premise in the notebook:"*

* **Premise C:** If $A$ and $B$ are true, **therefore** $Z$ must be true. $\quad (A \land B) \to Z$

Achilles writes **Premise C** down, expanding the notebook's state to $S_1 = \{A, B, C\}$. Notice what happened: **Premise C explicitly calls for Modus Ponens to fire, yet $Z$ is still missing as a standalone object.** The Tortoise has turned an *action* into an *unevaluated conditional rule* (a thunk).

When Achilles says, *"Now you have $A$, $B$, and $C$—so you must accept $Z$!"*, the Tortoise replies: *"That's another rule! Write down **Premise D**: If $A$, $B$, and $C$ are true, therefore $Z$ is true."*

```
State S₀: { A, B }                         <-- Z is missing
   │  (Tortoise refuses to run Modus Ponens; appends Premise C instead)
   ▼
State S₁: { A, B, (A ∧ B) → Z }            <-- Z is STILL unmaterialized!
   │  (Tortoise appends Premise D instead of executing C)
   ▼
State S₂: { A, B, C, (A ∧ B ∧ C) → Z }     <-- Infinite Regress (C, D, E, ...)
```

#### Why This Happens: Logical Implication ($\vdash$) vs. Material Implication ($\to$)

1. **Material Implication ($\to$) is Passive Data:** Premise C, written $(A \land B) \to Z$, is an **object-level connective** inside propositional logic. By itself, it is just an inert string of symbols or a truth-table entry—it has zero power to reach out and create $Z$.
2. **Logical Implication ($\vdash$) is Active Execution:** When Achilles says *"From $A$ and $B$, **therefore** $Z$"* ($A, B \vdash Z$), he is invoking **logical implication** (meta-level inference). It is the external execution engine (Modus Ponens) that consumes $A$, $B$, and $(A \land B) \to Z$ to materialize $Z$.
3. **Tautologies and Context-Free Truth:** Notice that Premise C—$((A \land B) \land ((A \land B) \to Z)) \to Z$—is a **tautology**: a formula that is true solely because of its grammatical skeleton, regardless of what $A$, $B$, or $Z$ actually mean in the real world (**context-free truth**). Yet even a tautology sitting inside the notebook remains powerless until a meta-level rule executes it.

```typescript
// Modeling the Tortoise vs. Achilles in TypeScript

type Proposition = string;
type ThunkRule = () => Proposition;

interface NotebookState {
  readonly facts: ReadonlySet<Proposition>;     // Materialized objects (A, B, Z)
  readonly rules: ReadonlyArray<ThunkRule>;     // Unevaluated implications (C, D, E...)
}

// 1. What the Tortoise does (Level 0 data accumulation):
// Appends Premise C as an unevaluated function without ever calling it.
// Z is NEVER added to `facts`.
function tortoiseAppendRule(state: NotebookState): NotebookState {
  const premiseC: ThunkRule = () => {
    if (state.facts.has("A") && state.facts.has("B")) return "Z";
    throw new Error("Premises missing");
  };
  return {
    facts: state.facts,
    rules: [...state.rules, premiseC], // Infinite regress: rules grows, facts stays {A, B}
  };
}

// 2. What Achilles demands (Level 1 meta-level transition):
// The external runtime actually invokes Modus Ponens to materialize Z into `facts`.
function achillesExecuteStep(state: NotebookState): NotebookState {
  const nextFacts = new Set(state.facts);
  for (const rule of state.rules) {
    nextFacts.add(rule()); // Meta-level execution materializes "Z" as a new object!
  }
  return { facts: nextFacts, rules: state.rules };
}
```

---

### 1.2 Four Distinct Concepts That Bridge Syntax and Execution

When building a mental model of logic, it is critical not to collapse these four connected—but fundamentally distinct—mechanisms into one:

| Concept | Symbol | Layer | Direction & Scope | What It Actually Does |
| :--- | :--- | :--- | :--- | :--- |
| **Material Implication** | $A \to B$ | **Object Level** (Passive Syntax) | One-way conditional value | A static proposition or function type inside the language (`!A \|\| B` or `(a: A) => B`). Cannot fire on its own. |
| **Logical Implication** | $A \vdash B$ | **Meta Level** (Active Judgment) | Directed derivability | The external proof engine's verdict that $B$ is derivable from $A$ using the system's inference rules. |
| **Modus Ponens** | $A, A \to B \vdash B$ | **Bridge Rule** (Directed Eliminator) | **One-way**, top-level consumption | The specific inference rule that lets logical implication ($\vdash$) unpack and execute a material implication ($\to$) to materialize $B$. |
| **Algebraic Replacement** | $X = Y$ | **Meta / Equational Rule** | **Bidirectional**, context-free substitution | Replaces equals with equals anywhere inside an expression tree ($X \leftrightarrow Y$), regardless of surrounding context. |

**Why Modus Ponens $\neq$ Algebraic Replacement:**
* **Algebraic Replacement is symmetric and context-free:** If $x + 0 = x$, you can replace $x + 0$ with $x$—or expand $x$ into $x + 0$—deep inside any nested sub-expression without changing its truth value.
* **Modus Ponens is directed and monotonic:** Having $A$ and $A \to B$ lets you materialize $B$, **but you cannot run it backward** (having $B$ does not let you replace $B$ with $A$), and you cannot blindly swap $A$ for $B$ inside a negated context like $\neg A$.

---

### 1.3 The Second Fundamental Division: Syntax vs. Semantics

Alongside the split between **Passive State** and **Active Execution**, every level of logic and computer science is divided along a second, orthogonal axis: **Syntax vs. Semantics**.

* **Syntax (Proof Theory — $\Gamma \vdash \varphi$):** The purely mechanical manipulation of symbols, types, and grammar trees according to fixed rewrite rules. Syntax knows **nothing** about what symbols "mean"—it only checks shapes (like a TypeScript compiler checking types or a CPU executing opcodes without knowing what the program represents).
* **Semantics (Model Theory — $\Gamma \models \varphi$):** The mathematical **world** (or runtime environment) that gives those symbols meaning—such as the set of natural numbers $\mathbb{N}$, Boolean truth values $\{\text{true}, \text{false}\}$, topological open sets, or actual values in RAM at runtime.

#### The 2×2 Mental Map of Logic & Computation

| | **Passive (Static)** | **Active (Dynamic)** |
| :--- | :--- | :--- |
| **Syntax** *(Form & Symbols)* | **Formulas, Types & ASTs** (`A → B`, `Vector<T, N>`) | **Inference Rules & Compilers** (`⊢`, Modus Ponens, $\beta$-reduction, type checking) |
| **Semantics** *(Meaning & Worlds)* | **Mathematical Worlds & Models** ($\mathbb{N}$, Boolean truth tables, open sets, heap state) | **Semantic Evaluation & Runtime** (`⊨`, `eval()`, physical state transitions in a machine) |

#### How Syntax and Semantics Judge a System (Soundness & Completeness)

Because syntax (what you can **prove** via $\vdash$) and semantics (what is actually **true in the world** via $\models$) live in separate realms, we measure every logical system by how well they align:

1. **Soundness ($\Gamma \vdash \varphi \implies \Gamma \models \varphi$):** *Your syntax never lies.* Everything your proof rules or type checker accepts is genuinely true in the semantic world (e.g., a well-typed program will not crash at runtime).
2. **Completeness ($\Gamma \models \varphi \implies \Gamma \vdash \varphi$):** *Your syntax has no blind spots.* Every truth that holds in the semantic world can be captured by a finite syntactic proof.

As you climb the hierarchy from Level 0 to Level 9, **expressibility** increases—meaning your syntactic language can describe richer, more complex semantic worlds (from finite switches up to infinite sets and arbitrary programs). Eventually, at **Level 7 (Peano Arithmetic)**, the semantic world $\mathbb{N}$ becomes so rich that **Completeness breaks permanently** (Gödel's Incompleteness Theorem): semantic truth outruns syntactic provability.

---

### 1.4 TypeScript Demonstration: Syntax (`⊢`) vs. Semantics (`⊨`)

To make Soundness and Completeness concrete, we can build a tiny propositional logic engine in TypeScript with two completely independent modules:
1. **A Semantic Evaluator (`models` / `⊨`):** Checks whether a formula is true across all Boolean truth-table worlds (a model checker).
2. **A Syntactic Proof Checker (`proves` / `⊢`):** Checks formal derivations using purely mechanical symbol rules (Axioms K & S + Modus Ponens), with **zero access to truth tables**.

```typescript
// ============================================================================
// SYNTAX vs. SEMANTICS: Soundness & Completeness in TypeScript
// ============================================================================

// 1. OBJECT-LEVEL SYNTAX (Passive AST nodes — no meaning attached)
type Formula =
  | { kind: "atom"; name: string }
  | { kind: "imp"; from: Formula; to: Formula };

const Atom = (name: string): Formula => ({ kind: "atom", name });
const Imp = (from: Formula, to: Formula): Formula => ({ kind: "imp", from, to });

const eqFormula = (a: Formula, b: Formula): boolean =>
  a.kind === "atom" && b.kind === "atom"
    ? a.name === b.name
    : a.kind === "imp" && b.kind === "imp" && eqFormula(a.from, b.from) && eqFormula(a.to, b.to);

// ============================================================================
// 2. SEMANTIC WORLD (⊨): Truth-table evaluation across all Boolean worlds
// ============================================================================
type World = Record<string, boolean>; // Assigns meaning (true/false) to atoms

function evalInWorld(f: Formula, world: World): boolean {
  switch (f.kind) {
    case "atom":
      return Boolean(world[f.name]);
    case "imp":
      // Material implication semantics: !from || to
      return !evalInWorld(f.from, world) || evalInWorld(f.to, world);
  }
}

function collectAtoms(f: Formula, out = new Set<string>()): Set<string> {
  if (f.kind === "atom") out.add(f.name);
  else {
    collectAtoms(f.from, out);
    collectAtoms(f.to, out);
  }
  return out;
}

// Semantic Entailment (⊨ f): Is `f` true in EVERY possible Boolean world?
function semanticallyValid(f: Formula): boolean {
  const atoms = Array.from(collectAtoms(f));
  const totalWorlds = 1 << atoms.length;

  for (let mask = 0; mask < totalWorlds; mask++) {
    const world: World = {};
    atoms.forEach((name, idx) => {
      world[name] = Boolean((mask >> idx) & 1);
    });
    if (!evalInWorld(f, world)) return false; // Found a counterexample world!
  }
  return true;
}

// ============================================================================
// 3. SYNTACTIC PROOF ENGINE (⊢): Pure symbol manipulation (zero truth tables)
// ============================================================================
type ProofStep =
  | { rule: "axiomK"; a: Formula; b: Formula }                        // A → (B → A)
  | { rule: "axiomS"; a: Formula; b: Formula; c: Formula }            // (A → (B → C)) → ((A → B) → (A → C))
  | { rule: "modusPonens"; premiseIdx: number; impIdx: number };      // From A and A → B, derive B

// Syntactic Verification (⊢ f): Verifies a Hilbert-style proof purely by shape
function verifyProof(steps: ProofStep[]): Formula[] {
  const derived: Formula[] = [];

  for (const step of steps) {
    switch (step.rule) {
      case "axiomK":
        derived.push(Imp(step.a, Imp(step.b, step.a)));
        break;
      case "axiomS":
        derived.push(
          Imp(
            Imp(step.a, Imp(step.b, step.c)),
            Imp(Imp(step.a, step.b), Imp(step.a, step.c))
          )
        );
        break;
      case "modusPonens": {
        const premise = derived[step.premiseIdx];
        const imp = derived[step.impIdx];
        if (!premise || !imp || imp.kind !== "imp" || !eqFormula(premise, imp.from)) {
          throw new Error("Invalid syntactic shape for Modus Ponens");
        }
        derived.push(imp.to); // Materializes `imp.to` purely via symbol matching!
        break;
      }
    }
  }
  return derived;
}

// ============================================================================
// 4. CHECKING SOUNDNESS & COMPLETENESS ON IDENTITY (P → P)
// ============================================================================
const P = Atom("P");
const Q = Imp(P, P);
const identityFormula = Imp(P, P); // Target theorem: P → P

// Syntactic proof of P → P using ONLY K, S, and Modus Ponens (5 mechanical steps):
const proofOfIdentity: ProofStep[] = [
  { rule: "axiomS", a: P, b: Q, c: P },                   // 0: (P → ((P → P) → P)) → ((P → (P → P)) → (P → P))
  { rule: "axiomK", a: P, b: Q },                         // 1: P → ((P → P) → P)
  { rule: "modusPonens", premiseIdx: 1, impIdx: 0 },      // 2: (P → (P → P)) → (P → P)
  { rule: "axiomK", a: P, b: P },                         // 3: P → (P → P)
  { rule: "modusPonens", premiseIdx: 3, impIdx: 2 },      // 4: P → P  (Derived!)
];

const theorems = verifyProof(proofOfIdentity);
const provedFormula = theorems[theorems.length - 1];

// Soundness check: Did our syntactic derivation produce a semantically valid formula?
const isSound = eqFormula(provedFormula, identityFormula) && semanticallyValid(provedFormula);
// -> true! Syntax (⊢) and Semantics (⊨) agree without ever touching each other's internals.
```

#### What Breaks Soundness or Completeness?
* **Breaking Soundness:** If we add an unsound axiom—like `AxiomBoom: A → B` for arbitrary `A, B`—`verifyProof` will derive `P → R`, which fails `semanticallyValid(P → R)` when `P = true` and `R = false`.
* **Breaking Completeness:** If we delete `axiomS` from `verifyProof`, `semanticallyValid(P → P)` is still `true` in every Boolean world, **but no sequence of `ProofStep`s can ever derive `P → P`**—meaning semantic truth now outruns syntactic provability!

---

### 1.5 Why State Precedes Action: Breaking the Chicken-and-Egg Loop

Before any transition $\delta(\text{state}, \text{input})$ can occur, **an initial state $q_0$ must already exist**.

1. **Existence precedes interaction ($q_0$ comes first):** In the formal definition of every state machine—from a Deterministic Finite Automaton $(Q, \Sigma, \delta, q_0, F)$ to a Turing Machine—you must declare the **initial state $q_0 \in Q$** before any input symbol is read. At $t = 0$, state exists without action.
2. **State interprets input:** An input signal is meaningless in a vacuum; it is a perturbation acting on an existing configuration. Switching on `state` first (`switch (state.status)`) mirrors mathematical reality: **the current state sits in memory and defines how incoming signals are absorbed.**

---

## Part 2: Step-by-Step Construction (Levels 0 to 9)

### Level 0: Pure Passive State Ontology (The Inert Universe at $t = 0$)

* **Syntactic Baseline:** Set of valid state symbols $Q$, a distinguished initial state $q_0 \in Q$, and reflexivity/identity ($s = s$). Zero transitions, zero inputs, zero connectives.
* **Semantic World:** A discrete, static set of valid configurations $Q$ at $t = 0$ (no time dimension, no causal evolution).
* **Axioms / Rules That Change:** *(True baseline—nothing moves yet.)*
* **Concepts Explainable:** Existence, identity, valid vs. invalid configurations, making illegal states unrepresentable.
* **Decidability:** **Trivial / Constant Time ($O(1)$)** — membership check $s \in Q$.

```typescript
// LEVEL 0: Pure Passive State (t = 0)
// Compare tangled booleans (2^3 = 8 states, 4 illegal) vs. exact state ontology Q:

type User = { readonly id: string; readonly name: string };

// Exact state set Q: only valid configurations can be constructed
type FetchState =
  | { readonly status: "idle" }
  | { readonly status: "loading" }
  | { readonly status: "success"; readonly data: User }
  | { readonly status: "error"; readonly error: string };

// Distinguished initial state q₀ ∈ Q (exists before any event occurs)
const q0: FetchState = { status: "idle" };

// Identity check (s = s): static structural comparison
function isSameState(a: FetchState, b: FetchState): boolean {
  return a.status === b.status;
}
```

---

### Level 1: Meta-Level Transition Systems & Rewriting (DFAs & Semi-Thue)

* **Syntactic Baseline:** Level 0 + input alphabet $\Sigma$ + hardcoded meta-level transition rule $\delta: Q \times \Sigma \to Q$ (or string/term rewrite rules $u \to v$ and bidirectional algebraic replacement $X = Y$).
* **Semantic World:** Directed state-transition graphs (labeled transition systems / DFAs) and formal language traces $\Sigma^*$ over discrete time steps $t_0, t_1, t_2, \dots$.
* **Axioms / Rules That Change:** **+ Meta-Level Transition Rule ($\delta$ / $dash$)** and **+ Context-Free Substitution ($X = Y$)**. This is the exact mechanism Achilles needed to materialize $Z$.
* **Concepts Explainable:** Time evolution, state machines, regular expressions, string rewriting, algebraic simplification.
* **Decidability:** **Decidable in Linear Time ($O(n)$)** for DFAs; **Undecidable** for unrestricted multi-rule string rewriting (Word Problem for Semi-Thue systems).

```typescript
// LEVEL 1A: Deterministic Finite Automaton (State-First Dispatch)
type Event =
  | { readonly type: "FETCH" }
  | { readonly type: "RESOLVE"; readonly data: User }
  | { readonly type: "REJECT"; readonly error: string };

// Meta-level transition engine δ: Q × Σ → Q
// Switching on `state` first reflects how state governs valid transitions from q₀.
function transition(state: FetchState, event: Event): FetchState {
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

// Execute a trace of inputs starting from initial state q₀
function runDFA(initial: FetchState, events: ReadonlyArray<Event>): FetchState {
  return events.reduce(transition, initial);
}

// LEVEL 1B: Bidirectional Algebraic Replacement (Context-Free Rewriting)
type Expr =
  | { kind: "var"; name: string }
  | { kind: "zero" }
  | { kind: "add"; left: Expr; right: Expr };

// Replaces equals with equals (x + 0 = x) symmetrically inside nested subtrees
function simplifyAlgebraic(expr: Expr): Expr {
  if (expr.kind !== "add") return expr;
  const left = simplifyAlgebraic(expr.left);
  const right = simplifyAlgebraic(expr.right);
  if (right.kind === "zero") return left; // x + 0 -> x
  if (left.kind === "zero") return right; // 0 + x -> x
  return { kind: "add", left, right };
}
```

---

### Level 2: Pure Implicational Logic & Simply Typed $\lambda$-Calculus (Internalization)

* **Syntactic Baseline:** Level 1 + object-level implication ($A \to B$) + **Identity** ($A \to A$), **Weakening ($K$)** ($A \to (B \to A)$), **Distribution ($S$)** ($(A \to (B \to C)) \to ((A \to B) \to (A \to C))$), and **Modus Ponens / $\beta$-reduction** ($A, A \to B \vdash B$).
* **Semantic World:** **Cartesian Closed Categories (CCCs) / Function Spaces** — propositions denote sets/types, and proofs denote total mathematical functions $f: A \to B$.
* **Axioms / Rules That Change:** **+ Internalization ($\to$)** and **+ Directed Modus Ponens / $\beta$-reduction**. Meta-level transitions ($A \vdash B$) are packaged into first-class values ($A \to B$) that can be passed around and composed.
* **Concepts Explainable:** Higher-order functions, currying, variable substitution, forward pipelines, **Deduction Theorem** ($A \vdash B \iff \vdash A \to B$).
* **Decidability:** **Decidable** (PSPACE-complete for intuitionistic implicational provability; linear/polynomial for basic type checking).

```typescript
// LEVEL 2: SKI Combinators, Currying, and Modus Ponens as Function Application

// K Combinator: A → (B → A) (Weakening: ignores second argument)
const K = <A, B>(a: A) => (_b: B): A => a;

// S Combinator: (A → (B → C)) → ((A → B) → (A → C)) (Distribution)
const S = <A, B, C>(f: (a: A) => (b: B) => C) => (g: (a: A) => B) => (a: A): C =>
  f(a)(g(a));

// I Combinator derived purely from S and K: I = S K K : A → A
const I = <A>(a: A): A => S<A, (b: A) => A, A>(K)(K)(a);

// Currying Equivalence: ((A, B) → C) ↔ (A → (B → C))
const curry = <A, B, C>(fn: (a: A, b: B) => C) => (a: A) => (b: B): C => fn(a, b);
const uncurry = <A, B, C>(fn: (a: A) => (b: B) => C) => (a: A, b: B): C => fn(a)(b);

// Modus Ponens: given `a: A` and `imp: A → B`, materialize `B`
const modusPonens = <A, B>(a: A, imp: (a: A) => B): B => imp(a);
```

---

### Level 3: Positive Horn Logic (Prolog / Datalog Core)

* **Syntactic Baseline:** Level 2 + conjunction ($A \land B$) restricted to definite Horn clauses $(A_1 \land \dots \land A_n) \to C$.
* **Semantic World:** **Least Herbrand Models / Relational Fixpoints** — the minimal set of ground facts closed under forward rule application.
* **Axioms / Rules That Change:** **+ Conjunction Introduction & Elimination** (tupling multiple premises into a single antecedent).
* **Concepts Explainable:** Multi-premise inference rules, relational database joins, transitive closure, Hindley-Milner type inference, build-system dependency resolution.
* **Decidability:** **Decidable in Linear Time ($O(N)$)** for propositional Horn-SAT via forward chaining.

```typescript
// LEVEL 3: Linear-Time Propositional Horn-SAT Forward Chaining
interface HornClause {
  readonly premises: ReadonlyArray<string>; // A₁ ∧ A₂ ∧ ... ∧ Aₙ
  readonly conclusion: string;              // → C
}

function solveHornSAT(
  initialFacts: ReadonlyArray<string>,
  clauses: ReadonlyArray<HornClause>
): Set<string> {
  const known = new Set<string>(initialFacts);
  let changed = true;

  // Monotonic forward chaining until fixed point (least Herbrand model)
  while (changed) {
    changed = false;
    for (const clause of clauses) {
      if (!known.has(clause.conclusion) && clause.premises.every((p) => known.has(p))) {
        known.add(clause.conclusion);
        changed = true;
      }
    }
  }
  return known;
}
```

---

### Level 4: Minimal & Intuitionistic Logic (Constructive Proof Theory)

* **Syntactic Baseline:** Level 3 + disjunction ($A \lor B$) + absurdity ($\bot$) + **Ex Falso Quodlibet** ($\bot \to A$), with negation defined constructively as $\neg A \equiv (A \to \bot)$.
* **Semantic World:** **Heyting Algebras, Topological Open Sets, and Kripke Worlds** — truth is continuous local verifiability or concrete algorithmic evidence (witnesses), not abstract binary switches.
* **Axioms / Rules That Change:** **+ Disjunction ($\lor$)** (eager tagged unions) and **+ Falsity ($\bot$)**. Drops classical Law of Excluded Middle ($A \lor \neg A$) and Double Negation Elimination ($\neg\neg A \to A$).
* **Concepts Explainable:** Constructive witnesses, error propagation, **forward contrapositive** ($(A \to B) \to (\neg B \to \neg A)$), **NAND as curried mutual exclusion** ($\neg(A \land B) \equiv A \to \neg B$ without passing through $\neg A \lor \neg B$).
* **Decidability:** **Decidable (PSPACE-complete)** for propositional intuitionistic logic (requires branching across Kripke trees rather than flat truth tables).

```typescript
// LEVEL 4: Constructive Logic & Curry-Howard Proof Terms
type False = never;
type Not<A> = (a: A) => False;

// Disjunction (A ∨ B) requires an eager upfront tag ("left" or "right")
type Or<A, B> =
  | { readonly side: "left"; readonly value: A }
  | { readonly side: "right"; readonly value: B };

// Ex Falso Quodlibet: ⊥ → A
const exFalso = <A>(contradiction: False): A => contradiction;

// Forward Contrapositive holds constructively via function composition:
// (A → B) → ((B → ⊥) → (A → ⊥))
const contrapositive = <A, B>(f: (a: A) => B) => (notB: Not<B>): Not<A> =>
  (a: A) => notB(f(a));

// Constructive NAND bridge: ¬(A ∧ B) → (A → ¬B) AND (B → ¬A)
// Compiles cleanly as lazy closures without needing ¬A ∨ ¬B!
const nandToForwardImp = <A, B>(nand: (pair: readonly [A, B]) => False) =>
  (a: A): Not<B> => (b: B) => nand([a, b]);

const nandToReverseImp = <A, B>(nand: (pair: readonly [A, B]) => False) =>
  (b: B): Not<A> => (a: A) => nand([a, b]);
```

---

### Level 5: Classical Propositional Logic (2-SAT $\to$ Full SAT)

* **Syntactic Baseline:** Level 4 + **Law of Excluded Middle ($A \lor \neg A$)** + **Double Negation Elimination ($\neg\neg A \to A$)** + unrestricted clause resolution.
* **Semantic World:** **Two-Valued Boolean Algebras ($\{0, 1\}$)** — every boundary point snaps to `true` or `false`; semantic truth tables completely determine validity.
* **Axioms / Rules That Change:** **+ Classical Negation (LEM / DNE)**. Unlocks the **reverse contrapositive** ($(\neg B \to \neg A) \to (A \to B)$) and full De Morgan's Laws ($\neg(A \land B) \equiv \neg A \lor \neg B$).
* **Concepts Explainable:** Boolean logic gates (NAND/NOR), **symmetric implication graphs** in 2-SAT, proof by contradiction, arbitrary finite combinatorics.
* **Decidability:** **Decidable in Linear Time ($O(V + E)$)** for 2-SAT (Krom fragment); **Decidable, NP-Complete** for 3-SAT and full propositional SAT.

```typescript
// LEVEL 5: Classical 2-SAT Solver via Implication Graph & Strongly Connected Components
// Each clause (x ∨ y) splits via classical contrapositive into (¬x → y) and (¬y → x).
class TwoSAT {
  private readonly n: number;
  private readonly adj: number[][];
  private readonly revAdj: number[][];

  constructor(numVars: number) {
    this.n = numVars;
    this.adj = Array.from({ length: 2 * numVars }, () => []);
    this.revAdj = Array.from({ length: 2 * numVars }, () => []);
  }

  // Literal encoding: var v (0..n-1) -> 2*v (true), 2*v + 1 (false)
  private lit(v: number, isTrue: boolean): number {
    return isTrue ? 2 * v : 2 * v + 1;
  }

  private neg(node: number): number {
    return node ^ 1;
  }

  // Adds clause (u ∨ v) as two symmetric directed implications: ¬u → v and ¬v → u
  addOr(v1: number, val1: boolean, v2: number, val2: boolean): void {
    const u = this.lit(v1, val1);
    const v = this.lit(v2, val2);
    this.adj[this.neg(u)].push(v);
    this.adj[this.neg(v)].push(u);
    this.revAdj[v].push(this.neg(u));
    this.revAdj[u].push(this.neg(v));
  }

  // Adds NAND constraint ¬(v1 ∧ v2) ≡ (¬v1 ∨ ¬v2)
  addNand(v1: number, v2: number): void {
    this.addOr(v1, false, v2, false);
  }

  solve(): boolean[] | null {
    const visited = new Uint8Array(2 * this.n);
    const order: number[] = [];

    const dfs1 = (u: number) => {
      visited[u] = 1;
      for (const w of this.adj[u]) if (!visited[w]) dfs1(w);
      order.push(u);
    };

    for (let i = 0; i < 2 * this.n; i++) if (!visited[i]) dfs1(i);

    const comp = new Int32Array(2 * this.n).fill(-1);
    let cid = 0;

    const dfs2 = (u: number) => {
      comp[u] = cid;
      for (const w of this.revAdj[u]) if (comp[w] === -1) dfs2(w);
    };

    for (let i = order.length - 1; i >= 0; i--) {
      const u = order[i];
      if (comp[u] === -1) {
        dfs2(u);
        cid++;
      }
    }

    const assignment = new Array<boolean>(this.n);
    for (let v = 0; v < this.n; v++) {
      // Contradiction check: x and ¬x in the same Strongly Connected Component
      if (comp[2 * v] === comp[2 * v + 1]) return null;
      assignment[v] = comp[2 * v] > comp[2 * v + 1];
    }
    return assignment;
  }
}
```

---

### Level 6: Quantifier-Free First-Order Theories (Decidable SMT)

* **Syntactic Baseline:** Level 5 + **Equality & Congruence** ($x = y \to f(x) = f(y)$) + domain-specific axioms such as **Linear Integer Arithmetic** ($x + 0 = x$, $x + S(y) = S(x + y)$, explicitly excluding multiplication $x \cdot y$).
* **Semantic World:** **Structured Algebraic Domains** — infinite integers $(\mathbb{Z}, +, <)$, fixed-width bitvectors, and functional arrays, queried without quantifiers.
* **Axioms / Rules That Change:** **+ Congruence Closure** and **+ Linear Arithmetic / Theory Axioms** (Presburger arithmetic / Difference Logic).
* **Concepts Explainable:** Unbounded integer inequalities ($2x + 3y \le 10$), array out-of-bounds verification, uninterpreted functions, linear scheduling.
* **Decidability:** **Decidable** (Double-exponential worst-case for full Presburger arithmetic; polynomial/fast in practice via Simplex and Nelson-Oppen theory combination).

```typescript
// LEVEL 6: Decidable SMT Theory — Difference Logic (x - y ≤ c) via Bellman-Ford
// Solves systems of linear inequalities over infinite integers without bit-blasting.
interface DiffConstraint {
  readonly x: string;
  readonly y: string;
  readonly c: number; // Represents: x - y ≤ c
}

function solveDifferenceLogic(
  vars: ReadonlyArray<string>,
  constraints: ReadonlyArray<DiffConstraint>
): Record<string, number> | null {
  const dist: Record<string, number> = {};
  for (const v of vars) dist[v] = 0; // Virtual source connected to all vars with weight 0

  // Relax edges |V| - 1 times: x - y ≤ c  <=>  dist[x] ≤ dist[y] + c
  for (let i = 0; i < vars.length - 1; i++) {
    for (const { x, y, c } of constraints) {
      if (dist[y] + c < dist[x]) {
        dist[x] = dist[y] + c;
      }
    }
  }

  // Negative cycle check: detects mathematical contradictions like (x - y ≤ 2) ∧ (y - x ≤ -3)
  for (const { x, y, c } of constraints) {
    if (dist[y] + c < dist[x]) return null; // UNSAT in integer theory!
  }
  return dist;
}
```

---

### Level 7: First-Order Predicate Logic (FOL)

* **Syntactic Baseline:** Level 5 + congruence + **Universal Instantiation** ($(\forall x.\, P(x)) \to P(t)$) + **Existential Generalization** ($P(t) \to (\exists x.\, P(x))$).
* **Semantic World:** **Tarskian Structures $(D, I)$** — an arbitrary non-empty domain of discourse $D$ paired with an interpretation function $I$ mapping predicates to relations on $D^n$.
* **Axioms / Rules That Change:** **+ First-Order Quantifiers ($\forall, \exists$)** ranging over individual elements of infinite domains.
* **Concepts Explainable:** Relational schemas, SQL relational calculus, group/ring/field axioms, graph properties, automated theorem proving.
* **Decidability:** **Semi-Decidable (Recursively Enumerable)** — Gödel's **Completeness Theorem** guarantees every valid FOL formula has a finite proof (halts if valid), but invalid formulas over infinite domains may cause search to loop forever.

```typescript
// LEVEL 7: First-Order Logic (FOL) AST & Finite Tarskian Model Evaluator
type Term =
  | { kind: "var"; name: string }
  | { kind: "const"; value: number };

type FOLFormula =
  | { kind: "pred"; name: string; args: Term[] }
  | { kind: "not"; inner: FOLFormula }
  | { kind: "and"; left: FOLFormula; right: FOLFormula }
  | { kind: "forall"; variable: string; body: FOLFormula }
  | { kind: "exists"; variable: string; body: FOLFormula };

interface TarskianModel {
  readonly domain: ReadonlyArray<number>;
  readonly predicates: Record<string, (args: number[]) => boolean>;
}

function evalFOL(
  formula: FOLFormula,
  model: TarskianModel,
  env: Record<string, number> = {}
): boolean {
  const evalTerm = (t: Term): number => (t.kind === "const" ? t.value : env[t.name]);

  switch (formula.kind) {
    case "pred":
      return model.predicates[formula.name](formula.args.map(evalTerm));
    case "not":
      return !evalFOL(formula.inner, model, env);
    case "and":
      return evalFOL(formula.left, model, env) && evalFOL(formula.right, model, env);
    case "forall":
      return model.domain.every((d) => evalFOL(formula.body, model, { ...env, [formula.variable]: d }));
    case "exists":
      return model.domain.some((d) => evalFOL(formula.body, model, { ...env, [formula.variable]: d }));
  }
}
```

---

### Level 8: Peano Arithmetic, Higher-Order Logic & Dependent Type Theory

* **Syntactic Baseline:**
  * *Classical Branch (PA / HOL):* Level 7 + **Multiplication** ($x \cdot 0 = 0, x \cdot S(y) = (x \cdot y) + x$) + **Mathematical Induction Schema** + **Higher-Order Comprehension** ($\exists P.\, \forall x.\, (P(x) \leftrightarrow \varphi(x))$).
  * *Constructive Branch (Dependent Type Theory — Lean/Coq):* Level 4 + **Dependent Function Types ($\Pi$)** + **Dependent Pair Types ($\Sigma$)** + **Structural Induction**.
* **Semantic World:** **The Standard Model of Natural Numbers $(\mathbb{N}, 0, S, +, \cdot)$**, Set-Theoretic Hierarchies, and **Homotopy / Topological Spaces** where types vary dynamically over values.
* **Axioms / Rules That Change:** **+ Non-Linear Multiplication & Induction** (PA) or **+ Types Indexed by Runtime Terms** (Dependent Types).
* **Concepts Explainable:** Number theory, prime distribution, Gödel numbering, **proof-carrying code** (`Vector<T, N>`), verified compilers.
* **Decidability:** **Undecidable & Incomplete** (Gödel's Incompleteness Theorem); in Dependent Type Theory, **Proof Checking is Decidable**, while **Proof Search is Undecidable**.

```typescript
// LEVEL 8: Constructive Peano Induction & Length-Indexed Vectors in TypeScript

// 1. Peano Natural Numbers & Structural Induction
type Nat = { readonly kind: "zero" } | { readonly kind: "succ"; readonly prev: Nat };
const zero: Nat = { kind: "zero" };
const succ = (prev: Nat): Nat => ({ kind: "succ", prev });

function natInduction<P>(base: P, step: (n: Nat, ih: P) => P, n: Nat): P {
  return n.kind === "zero" ? base : step(n.prev, natInduction(base, step, n.prev));
}

const add = (a: Nat, b: Nat): Nat => natInduction<Nat>(b, (_n, ih) => succ(ih), a);
const mult = (a: Nat, b: Nat): Nat => natInduction<Nat>(zero, (_n, ih) => add(b, ih), a);

// 2. Type-Level Length-Indexed Vectors (Dependent Type Simulation)
type TZero = { readonly _tag: "0" };
type TSucc<N> = { readonly _tag: "S"; readonly _prev: N };

type Vec<T, N> = N extends TZero
  ? readonly []
  : N extends TSucc<infer P>
  ? readonly [T, ...Vec<T, P>]
  : never;

const vNil: Vec<never, TZero> = [];
const vCons = <T, N>(head: T, tail: Vec<T, N>): Vec<T, TSucc<N>> => [head, ...tail];

// Compiler statically guarantees `vHead` can NEVER be called on an empty `Vec<T, TZero>`!
const vHead = <T, N>(vec: Vec<T, TSucc<N>>): T => vec[0];
```

---

### Level 9: Unrestricted Computation (Turing-Complete Languages)

* **Syntactic Baseline:** Level 2 (Untyped $\lambda$-calculus) or Level 1 (Unbounded-tape Turing Machine) + **Unrestricted Fixed-Point Combinator (`fix`)** ($\text{fix}: (A \to A) \to A$).
* **Semantic World:** **Scott Domains ($D_\infty$) & Partial Recursive Functions** — programs denote partial functions $f: \mathbb{N} \rightharpoonup \mathbb{N} \cup \{\bot_{\text{loop}}\}$ where non-termination ($\bot_{\text{loop}}$) is an explicit semantic outcome.
* **Axioms / Rules That Change:** **− Termination / Totality Restrictions (Dropped)** and **+ General Recursion (`fix` / `while (true)`)**.
* **Concepts Explainable:** Arbitrary algorithms, self-hosting compilers, operating systems, universal Turing simulation, non-terminating event loops.
* **Decidability:** **Undecidable for All Non-Trivial Semantic Properties** (Turing's Halting Problem and **Rice's Theorem**). Note: Adding `fix` destroys logical soundness because an infinite loop inhabits `False` (`never`).

```typescript
// LEVEL 9: General Recursion (`fix`), Logical Inconsistency, and Turing Completeness

// 1. Z-Combinator (Strict Fixed-Point Combinator for Turing-Complete Recursion)
type Rec<A, B> = (self: Rec<A, B>) => (x: A) => B;
const fix = <A, B>(f: (rec: (x: A) => B) => (x: A) => B): ((x: A) => B) =>
  ((x: Rec<A, B>) => f((v: A) => x(x)(v)))((x: Rec<A, B>) => f((v: A) => x(x)(v)));

// Unbounded factorial (no structural termination guarantee required by compiler)
const factorial = fix<number, number>((rec) => (n) => (n <= 1 ? 1 : n * rec(n - 1)));

// 2. Why Level 9 breaks Level 4–8 as a Logic:
// An infinite loop satisfies return type `never` (False), making every proposition "provable"!
function unsoundProofOfFalse(): never {
  while (true) {
    // Never terminates -> satisfies `never` -> destroys Curry-Howard soundness
  }
}
```

---

## Part 3: Master Reference Table (Levels 0 to 9)

| Level | Syntactic Baseline & Axiom Delta | Semantic World | Concepts Explainable (Delta) | Decidability | Examples |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **0. Passive State Ontology** | State set $Q$, initial state $q_0 \in Q$, identity ($s = s$). *(Zero transitions)* | Static set of valid configurations $Q$ at $t = 0$ | Existence, identity, making illegal states unrepresentable | **Trivial ($O(1)$)** | Discriminated unions, $q_0 = \text{idle}$ |
| **1. Meta-Level Transitions** | **+ Transition engine $\delta: Q \times \Sigma \to Q$**<br>**+ Bidirectional equality ($X = Y$)** | Directed state graphs, formal traces $\Sigma^*$ | Time evolution, DFAs, string & algebraic rewriting | **$O(n)$** (DFA); **Undecidable** (Semi-Thue) | State machines, regexes, algebra simplifiers |
| **2. Pure Implication & $\lambda$-Calculus** | **+ Internalized implication ($\to$)**<br>**+ $S, K$ combinators & Modus Ponens ($\beta$)** | Cartesian Closed Categories (total function spaces) | Currying, higher-order functions, Deduction Theorem | **Decidable** (PSPACE-complete provability) | Simply typed $\lambda$-calculus, SKI combinators |
| **3. Positive Horn Logic** | **+ Conjunction ($\land$)** in definite clauses $(A_1 \land \dots \land A_n) \to C$ | Least Herbrand models / relational fixpoints | Multi-premise rules, relational joins, type inference | **Decidable in $O(N)$** (Horn-SAT) | Datalog, Hindley-Milner inference |
| **4. Minimal & Intuitionistic Logic** | **+ Disjunction ($\lor$), Falsity ($\bot$), Ex Falso ($\bot \to A$)** *(No LEM)* | Heyting algebras, topological open sets, Kripke worlds | Constructive witnesses, forward contrapositive, lazy NAND | **Decidable** (PSPACE-complete) | Rust `Result<T, E>`, constructive proofs |
| **5. Classical Propositional Logic** | **+ Law of Excluded Middle ($A \lor \neg A$)**<br>**+ Double Negation Elim ($\neg\neg A \to A$)** | Two-valued Boolean algebras ($\{0, 1\}$) | Reverse contrapositive, full De Morgan's, 2-SAT symmetry | **$O(V+E)$** (2-SAT); **NP-Complete** (SAT) | Hardware gates, 2-SAT SCCs, CDCL solvers |
| **6. Quantifier-Free SMT Theories** | **+ Congruence ($x=y \to f(x)=f(y)$)**<br>**+ Linear arithmetic ($+$)** *(no $\cdot$)* | Structured algebraic domains ($\mathbb{Z}$ with $+, <$, arrays) | Unbounded linear inequalities, array bounds | **Decidable** (Simplex / Nelson-Oppen) | Z3 / CVC5 linear integer & array checks |
| **7. First-Order Predicate Logic** | **+ Quantifiers ($\forall, \exists$)** over domain elements | Tarskian structures $(D, I)$ over arbitrary domains | Relational calculus, groups/rings, unbounded graphs | **Semi-Decidable** (Complete; Gödel) | SQL semantics, Vampire theorem prover |
| **8. Peano Arithmetic / HOL / Dep. Types** | **+ Multiplication ($\cdot$) & Induction** *(PA)* OR **+ Dependent $\Pi / \Sigma$ types** | Standard naturals $\mathbb{N}$, sets, homotopy spaces | Number theory, Gödel numbering, `Vec<T, N>` | **Undecidable & Incomplete** (Checking decidable) | Lean, Coq, Agda, CompCert |
| **9. Unrestricted Computation** | **− Termination dropped**<br>**+ Fixed-point combinator (`fix`)** | Scott domains ($D_\infty$) & partial recursive functions | Arbitrary loops, interpreters, operating systems | **Undecidable** (Halting / Rice's Theorem) | Turing machines, TypeScript, Rust, C++ |

---

## Part 4: Software Engineering Takeaways

1. **Separate passive data from execution engines (Level 0 vs. Level 1):** Never model workflows with tangled boolean flags (`isLoading && isError`). Define an explicit discriminated union $Q$, start at $q_0$, and centralize all mutations inside a pure `transition(state, event)` reducer.
2. **Stay as low on the ladder as your domain allows:** Every rung you climb trades automated verification for expressive power. If a dependency check can be modeled as **2-SAT (Level 5)** or **Difference Logic (Level 6)** instead of arbitrary Turing-complete code **(Level 9)**, you gain guaranteed polynomial-time conflict detection.
3. **Keep Soundness and Completeness in mind when designing types:** TypeScript's type system aims for **Soundness** (catching invalid transitions at compile time) while intentionally remaining **Incomplete** (occasionally rejecting valid dynamic patterns so type checking stays fast and decidable).
