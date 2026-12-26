import * as fs from "fs";
import * as path from "path";
import * as vm from "vm";
import { transformSync } from "@babel/core";

const THEORY_PATH = path.join(__dirname, "..", "computational_theory_from_first_principles.md");
const STUDY_GUIDE_PATH = path.join(__dirname, "..", "algorithmic_problem_structures_study_guide.md");
const ANTI_FREEZE_PATH = path.join(__dirname, "..", "anti-freeze-interview-prep-guide.md");

const THEORY_TEXT = fs.readFileSync(THEORY_PATH, "utf8");
const STUDY_GUIDE_TEXT = fs.readFileSync(STUDY_GUIDE_PATH, "utf8");
const ANTI_FREEZE_TEXT = fs.readFileSync(ANTI_FREEZE_PATH, "utf8");

function slugify(title: string): string {
  return title
    .trim()
    .toLowerCase()
    .replace(/`/g, "")
    .replace(/[^\w\s-]/g, "")
    .replace(/ /g, "-");
}

function collectSlugs(markdown: string): Set<string> {
  const slugs = new Set<string>();
  for (const line of markdown.split(/\r?\n/)) {
    const m = line.match(/^#{1,6}\s+(.*)$/);
    if (m) slugs.add(slugify(m[1]));
  }
  return slugs;
}

interface DynamicModuleValue {
  (...args: readonly unknown[]): unknown;
  new (...args: readonly unknown[]): DynamicModuleValue;
  readonly [key: string]: DynamicModuleValue;
}

function loadTheoryExports(): Record<string, DynamicModuleValue> {
  const blocks = Array.from(THEORY_TEXT.matchAll(/```typescript\n([\s\S]*?)```/g), (m) => m[1]);
  const combinedSource =
    blocks.join("\n\n") +
    `\n\nmodule.exports = {
      initialState,
      tortoiseAppendRule,
      achillesExecuteStep,
      Var,
      Imp,
      propEquals,
      semanticallyValid,
      verifyProof,
      identityProof,
      provenFormula,
      isSound,
      q0,
      step,
      simplifyZero,
      K,
      S,
      I,
      curry,
      uncurry,
      solveHornSAT,
      contrapositive,
      nandToForwardImp,
      nandToReverseImp,
      TwoSATSolver,
      solveDifferenceLogic,
      evalFOL,
      Zero,
      Succ,
      natInduction,
      appendVec,
      fix,
      factorial,
      runTuringMachine,
    };`;

  const transformed = transformSync(combinedSource, {
    filename: "computational_theory_extracted.ts",
    presets: [
      ["@babel/preset-env", { targets: { node: "current" } }],
      "@babel/preset-typescript",
    ],
  });

  if (!transformed?.code) {
    throw new Error("Failed to transpile extracted TypeScript blocks from computational theory guide.");
  }

  const vmModule: { exports: Record<string, DynamicModuleValue> } = { exports: {} };
  const sandbox: Record<string, unknown> = { module: vmModule, exports: vmModule.exports };
  vm.runInNewContext(transformed.code, sandbox);
  return vmModule.exports;
}

function createRng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 0x100000000;
  };
}

function randInt(rng: () => number, min: number, max: number): number {
  return min + Math.floor(rng() * (max - min + 1));
}

const theory = loadTheoryExports();

describe("Computational Theory Guide: GitHub Markdown, Mermaid & Cross-File Parity", () => {
  test("all Markdown tables have consistent column counts and no HTML entities inside backticks", () => {
    const lines = THEORY_TEXT.split(/\r?\n/);
    let inCode = false;
    let currentTableCols: number | null = null;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (line.trim().startsWith("```")) {
        inCode = !inCode;
        currentTableCols = null;
        continue;
      }
      if (inCode) continue;

      for (const match of line.matchAll(/`[^`]*`/g)) {
        expect({ line: i + 1, code: match[0] }).not.toEqual(
          expect.objectContaining({ code: expect.stringMatching(/&#\d+;|&amp;|&lt;|&gt;/) })
        );
      }

      if (line.trim().startsWith("|")) {
        const unescapedPipes = (line.match(/(?<!\\)\|/g) ?? []).length;
        const cols = unescapedPipes - 1;
        if (currentTableCols === null) {
          currentTableCols = cols;
        } else {
          expect({ line: i + 1, cols }).toEqual({ line: i + 1, cols: currentTableCols });
        }
      } else {
        currentTableCols = null;
      }
    }
  });

  test("all internal TOC anchors and cross-file companion links resolve to valid GitHub slugs", () => {
    const localSlugs = collectSlugs(THEORY_TEXT);
    const studySlugs = collectSlugs(STUDY_GUIDE_TEXT);
    const antiFreezeSlugs = collectSlugs(ANTI_FREEZE_TEXT);

    const localAnchors = Array.from(THEORY_TEXT.matchAll(/\]\(#([^)]+)\)/g), (m) => m[1]);
    expect(localAnchors.length).toBeGreaterThanOrEqual(6);
    for (const anchor of localAnchors) {
      expect({ anchor, exists: localSlugs.has(anchor) }).toEqual({ anchor, exists: true });
    }

    const studyLinks = Array.from(
      THEORY_TEXT.matchAll(/\]\(\.\/algorithmic_problem_structures_study_guide\.md#([^)]+)\)/g),
      (m) => m[1]
    );
    expect(studyLinks.length).toBeGreaterThanOrEqual(4);
    for (const anchor of studyLinks) {
      expect({ anchor, exists: studySlugs.has(anchor) }).toEqual({ anchor, exists: true });
    }

    const antiFreezeLinks = Array.from(
      THEORY_TEXT.matchAll(/\]\(\.\/anti-freeze-interview-prep-guide\.md#([^)]+)\)/g),
      (m) => m[1]
    );
    expect(antiFreezeLinks.length).toBeGreaterThanOrEqual(1);
    for (const anchor of antiFreezeLinks) {
      expect({ anchor, exists: antiFreezeSlugs.has(anchor) }).toEqual({ anchor, exists: true });
    }
  });

  test("all Mermaid blocks avoid GitHub-breaking directives, raw <b> tags, and quoted inline dotted edges", () => {
    const mermaidBlocks = Array.from(THEORY_TEXT.matchAll(/```mermaid\n([\s\S]*?)```/g), (m) => m[1]);
    expect(mermaidBlocks.length).toBe(4);

    for (const block of mermaidBlocks) {
      expect(block).not.toMatch(/%%\{init:/);
      expect(block).not.toMatch(/<\/?b>/);
      expect(block).not.toMatch(/-\.\s*"[^"]*"\s*\.->/);
    }
  });

  test("all collapsible <details> diagnostic drills are balanced and complete", () => {
    const opens = (THEORY_TEXT.match(/^<details>$/gm) ?? []).length;
    const closes = (THEORY_TEXT.match(/^<\/details>$/gm) ?? []).length;
    expect(opens).toBe(6);
    expect(closes).toBe(opens);
  });
});

describe("Part 1: Stratification (Tortoise vs. Achilles) & Form vs. Meaning", () => {
  test("Tortoise infinite regress never materializes Z while Achilles meta-engine does", () => {
    let s = theory.initialState;
    for (let i = 0; i < 5; i++) {
      s = theory.tortoiseAppendRule(s);
    }
    expect(s.facts.has("Z")).toBe(false);
    expect(s.unevaluatedRules.length).toBe(5);

    const next = theory.achillesExecuteStep(s);
    expect(next.facts.has("Z")).toBe(true);
    expect(s.facts.has("Z")).toBe(false); // Original state preserved
  });

  test("Form engine (verifyProof) and Meaning engine (semanticallyValid) align on Soundness", () => {
    expect(theory.isSound).toBe(true);
    expect(theory.propEquals(theory.provenFormula, theory.Imp(theory.Var("P"), theory.Var("P")))).toBe(true);

    // Non-tautology P -> Q is rejected semantically
    expect(theory.semanticallyValid(theory.Imp(theory.Var("P"), theory.Var("Q")))).toBe(false);

    // Invalid Modus Ponens shape throws
    expect(() =>
      theory.verifyProof([
        { rule: "AxiomK", a: theory.Var("P"), b: theory.Var("Q") },
        { rule: "ModusPonens", premiseIdx: 0, impIdx: 0 },
      ])
    ).toThrow(/Modus Ponens shape mismatch/);
  });
});

describe("Part 2: Climbing the Expression Axis (Levels 0–9)", () => {
  test("Levels 0–1: DFA state transitions and bidirectional zero-simplification", () => {
    const s1 = theory.step(theory.q0, { type: "FETCH" });
    expect(s1).toEqual({ status: "loading" });
    const s2 = theory.step(s1, { type: "RESOLVE", data: "ok" });
    expect(s2).toEqual({ status: "success", data: "ok" });
    // Ignored event in idle stays idle
    expect(theory.step(theory.q0, { type: "RESOLVE", data: "nope" })).toEqual({ status: "idle" });

    const ast = {
      kind: "Add",
      left: { kind: "Num", val: 0 },
      right: { kind: "Add", left: { kind: "Var", name: "x" }, right: { kind: "Num", val: 0 } },
    };
    expect(theory.simplifyZero(ast)).toEqual({ kind: "Var", name: "x" });
  });

  test("Level 2: SKI combinators (I = S K K) and currying isomorphism", () => {
    expect(theory.K(42)("ignored")).toBe(42);
    expect(theory.I("hello")).toBe("hello");
    const add = (a: number, b: number) => a + b;
    const curried = theory.curry(add);
    expect(curried(3)(4)).toBe(7);
    expect(theory.uncurry(curried)(3, 4)).toBe(7);
  });

  test("Level 3: O(N) Dowling-Gallier Horn-SAT matches naive fixed-point oracle on random rule sets", () => {
    const naiveHorn = (init: string[], rules: Array<{ premises: string[]; conclusion: string }>): Set<string> => {
      const known = new Set(init);
      let changed = true;
      while (changed) {
        changed = false;
        for (const r of rules) {
          if (!known.has(r.conclusion) && r.premises.every((p) => known.has(p))) {
            known.add(r.conclusion);
            changed = true;
          }
        }
      }
      return known;
    };

    // Edge case: 0-premise rule + duplicate premises + cycles
    const edge = theory.solveHornSAT(
      ["A"],
      [
        { premises: [], conclusion: "B" },
        { premises: ["A", "A", "B"], conclusion: "C" },
        { premises: ["C"], conclusion: "A" },
        { premises: ["C", "D"], conclusion: "E" },
      ]
    );
    expect(Array.from(edge).sort()).toEqual(["A", "B", "C"]);

    const rng = createRng(3031);
    const symbols = ["p0", "p1", "p2", "p3", "p4", "p5", "p6", "p7"];
    for (let trial = 0; trial < 80; trial++) {
      const init = symbols.filter(() => rng() < 0.25);
      const ruleCount = randInt(rng, 0, 14);
      const rules = Array.from({ length: ruleCount }, () => {
        const k = randInt(rng, 0, 3);
        const premises = Array.from({ length: k }, () => symbols[randInt(rng, 0, symbols.length - 1)]);
        const conclusion = symbols[randInt(rng, 0, symbols.length - 1)];
        return { premises, conclusion };
      });
      const fast = theory.solveHornSAT(init, rules);
      const oracle = naiveHorn(init, rules);
      expect(Array.from(fast).sort()).toEqual(Array.from(oracle).sort());
    }
  });

  test("Level 4: constructive contrapositive and curried NAND preserve implication behavior", () => {
    const abs = (n: number) => Math.abs(n);
    const fail = (x: number): never => {
      throw new Error(`contradiction:${x}`);
    };
    const contra = theory.contrapositive(abs)(fail);
    expect(() => contra(-5)).toThrow("contradiction:5");

    const nand = (a: string, b: number): never => {
      throw new Error(`${a}:${b}`);
    };
    expect(() => theory.nandToForwardImp(nand)("x")(7)).toThrow("x:7");
    expect(() => theory.nandToReverseImp(nand)(7)("x")).toThrow("x:7");
  });

  test("Level 5: TwoSATSolver matches brute-force truth-table oracle across random 2-CNF formulas", () => {
    // Unsatisfiable: (x0 ∨ x0) ∧ (¬x0 ∨ ¬x0)
    const unsat = new theory.TwoSATSolver(1);
    unsat.addClause(0, true, 0, true);
    unsat.addNand(0, 0);
    expect(unsat.solve()).toBeNull();

    const rng = createRng(5051);
    for (let trial = 0; trial < 100; trial++) {
      const n = randInt(rng, 1, 7);
      const m = randInt(rng, 1, 2 * n + 2);
      const solver = new theory.TwoSATSolver(n);
      const clauses: Array<[number, boolean, number, boolean]> = [];

      for (let i = 0; i < m; i++) {
        const v1 = randInt(rng, 0, n - 1);
        const t1 = rng() < 0.5;
        const v2 = randInt(rng, 0, n - 1);
        const t2 = rng() < 0.5;
        clauses.push([v1, t1, v2, t2]);
        solver.addClause(v1, t1, v2, t2);
      }

      // Brute-force truth-table check
      let oracleSat = false;
      for (let mask = 0; mask < 1 << n; mask++) {
        const ok = clauses.every(([v1, t1, v2, t2]) => {
          const b1 = Boolean((mask >> v1) & 1);
          const b2 = Boolean((mask >> v2) & 1);
          return b1 === t1 || b2 === t2;
        });
        if (ok) {
          oracleSat = true;
          break;
        }
      }

      const sol: boolean[] | null = solver.solve();
      if (!oracleSat) {
        expect(sol).toBeNull();
      } else {
        expect(sol).not.toBeNull();
        for (const [v1, t1, v2, t2] of clauses) {
          expect(sol![v1] === t1 || sol![v2] === t2).toBe(true);
        }
      }
    }
  });

  test("Level 6: solveDifferenceLogic satisfies all constraints or detects negative cycles", () => {
    // Contradiction: x0 - x1 <= -1 and x1 - x0 <= -1 (sum: 0 <= -2)
    expect(
      theory.solveDifferenceLogic(2, [
        { x: 0, y: 1, c: -1 },
        { x: 1, y: 0, c: -1 },
      ])
    ).toBeNull();

    // Random satisfiable systems generated from a hidden ground-truth solution
    const rng = createRng(6061);
    for (let trial = 0; trial < 80; trial++) {
      const n = randInt(rng, 2, 10);
      const truth = Array.from({ length: n }, () => randInt(rng, -20, 20));
      const constraints = Array.from({ length: randInt(rng, 1, 20) }, () => {
        const x = randInt(rng, 0, n - 1);
        const y = randInt(rng, 0, n - 1);
        const slack = randInt(rng, 0, 10);
        return { x, y, c: truth[x] - truth[y] + slack };
      });
      const sol: number[] | null = theory.solveDifferenceLogic(n, constraints);
      expect(sol).not.toBeNull();
      for (const { x, y, c } of constraints) {
        expect(sol![x] - sol![y]).toBeLessThanOrEqual(c);
      }
    }
  });

  test("Level 7: evalFOL evaluates quantifiers and verifies quantifier duality on finite domains", () => {
    const domain = [1, 2, 3, 4];
    const isEven = { kind: "Pred", eval: (env: Record<string, number>) => env.x % 2 === 0 };
    const forAllEven = { kind: "ForAll", varName: "x", body: isEven };
    const existsNotEven = { kind: "Exists", varName: "x", body: { kind: "Not", body: isEven } };

    expect(theory.evalFOL(forAllEven, domain)).toBe(false);
    expect(theory.evalFOL({ kind: "Not", body: forAllEven }, domain)).toBe(
      theory.evalFOL(existsNotEven, domain)
    );
  });

  test("Level 8: natInduction and appendVec preserve Peano and length invariants", () => {
    const three = theory.Succ(theory.Succ(theory.Succ(theory.Zero)));
    const toNumber = theory.natInduction(0, (_n: unknown, ih: number) => ih + 1, three);
    expect(toNumber).toBe(3);
    expect(theory.appendVec(["a", "b"], ["c"])).toEqual(["a", "b", "c"]);
  });

  test("Level 9: Z-combinator fix and Turing Machine simulator (binary increment + step bound)", () => {
    expect(theory.factorial(0)).toBe(1);
    expect(theory.factorial(6)).toBe(720);

    // Turing Machine that flips every '0' <-> '1' until blank '_' and halts
    const delta = new Map<string, { nextState: string; writeSymbol: string; move: "L" | "R" }>([
      ["flip:0", { nextState: "flip", writeSymbol: "1", move: "R" }],
      ["flip:1", { nextState: "flip", writeSymbol: "0", move: "R" }],
      ["flip:_", { nextState: "HALT", writeSymbol: "_", move: "L" }],
    ]);
    const res = theory.runTuringMachine(["1", "0", "1"], "flip", new Set(["HALT"]), delta);
    expect(res.halted).toBe(true);
    expect(res.tape.slice(0, 3)).toEqual(["0", "1", "0"]);

    // Non-halting loop hits maxSteps cleanly with halted = false
    const loopDelta = new Map([["loop:0", { nextState: "loop", writeSymbol: "0", move: "R" }], ["loop:_", { nextState: "loop", writeSymbol: "_", move: "R" }]]);
    const div = theory.runTuringMachine(["0"], "loop", new Set(["HALT"]), loopDelta, 25);
    expect(div.halted).toBe(false);
    expect(div.steps).toBe(25);
  });
});
