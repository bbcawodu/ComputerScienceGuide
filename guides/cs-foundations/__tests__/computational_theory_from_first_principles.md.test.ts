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
    if (m?.[1]) slugs.add(slugify(m[1]));
  }
  return slugs;
}

interface DynamicModuleValue {
  (...args: readonly unknown[]): DynamicModuleValue;
  new (...args: readonly unknown[]): DynamicModuleValue;
  readonly [key: string]: DynamicModuleValue;
}

function getExport(mod: Readonly<Record<string, DynamicModuleValue>>, name: string): DynamicModuleValue {
  const value = mod[name];
  if (!value) {
    throw new Error(`Missing exported symbol: ${name}`);
  }
  return value;
}

function isIterable(value: unknown): value is Iterable<unknown> {
  return typeof value === "object" && value !== null && Symbol.iterator in value;
}

function loadTheoryExports(): Record<string, DynamicModuleValue> {
  const blocks = Array.from(THEORY_TEXT.matchAll(/```typescript\n([\s\S]*?)```/g), (m) => m[1] ?? "");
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
      lookupSpanPair,
      reconcileCospanPullback,
      verifyStage2Bootstrap,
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
      if (line === undefined) continue;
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

    const localAnchors = Array.from(THEORY_TEXT.matchAll(/\]\(#([^)]+)\)/g), (m) => m[1] ?? "");
    expect(localAnchors.length).toBeGreaterThanOrEqual(6);
    for (const anchor of localAnchors) {
      expect({ anchor, exists: localSlugs.has(anchor) }).toEqual({ anchor, exists: true });
    }

    const studyLinks = Array.from(
      THEORY_TEXT.matchAll(/\]\(\.\/algorithmic_problem_structures_study_guide\.md#([^)]+)\)/g),
      (m) => m[1] ?? ""
    );
    expect(studyLinks.length).toBeGreaterThanOrEqual(4);
    for (const anchor of studyLinks) {
      expect({ anchor, exists: studySlugs.has(anchor) }).toEqual({ anchor, exists: true });
    }

    const antiFreezeLinks = Array.from(
      THEORY_TEXT.matchAll(/\]\(\.\/anti-freeze-interview-prep-guide\.md#([^)]+)\)/g),
      (m) => m[1] ?? ""
    );
    expect(antiFreezeLinks.length).toBeGreaterThanOrEqual(1);
    for (const anchor of antiFreezeLinks) {
      expect({ anchor, exists: antiFreezeSlugs.has(anchor) }).toEqual({ anchor, exists: true });
    }
  });

  test("all Mermaid blocks avoid GitHub-breaking directives, raw <b> tags, and quoted inline dotted edges", () => {
    const mermaidBlocks = Array.from(THEORY_TEXT.matchAll(/```mermaid\n([\s\S]*?)```/g), (m) => m[1] ?? "");
    expect(mermaidBlocks.length).toBe(6);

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
    const tortoiseAppendRule = getExport(theory, "tortoiseAppendRule");
    const achillesExecuteStep = getExport(theory, "achillesExecuteStep");
    let s = getExport(theory, "initialState");
    for (let i = 0; i < 5; i++) {
      s = tortoiseAppendRule(s);
    }
    expect(s["facts"]?.["has"]?.("Z")).toBe(false);
    expect(s["unevaluatedRules"]).toHaveLength(5);

    const next = achillesExecuteStep(s);
    expect(next["facts"]?.["has"]?.("Z")).toBe(true);
    expect(s["facts"]?.["has"]?.("Z")).toBe(false);
  });

  test("Form engine (verifyProof) and Meaning engine (semanticallyValid) align on Soundness", () => {
    const Var = getExport(theory, "Var");
    const Imp = getExport(theory, "Imp");
    const propEquals = getExport(theory, "propEquals");
    const provenFormula = getExport(theory, "provenFormula");
    const semanticallyValid = getExport(theory, "semanticallyValid");
    const verifyProof = getExport(theory, "verifyProof");

    expect(getExport(theory, "isSound")).toBe(true);
    expect(propEquals(provenFormula, Imp(Var("P"), Var("P")))).toBe(true);
    expect(semanticallyValid(Imp(Var("P"), Var("Q")))).toBe(false);

    expect(() =>
      verifyProof([
        { rule: "AxiomK", a: Var("P"), b: Var("Q") },
        { rule: "ModusPonens", premiseIdx: 0, impIdx: 0 },
      ])
    ).toThrow(/Modus Ponens shape mismatch/);
  });
});

describe("Part 2: Climbing the Expression Axis (Levels 0–9)", () => {
  test("Levels 0–1: DFA state transitions and bidirectional zero-simplification", () => {
    const q0 = getExport(theory, "q0");
    const step = getExport(theory, "step");
    const simplifyZero = getExport(theory, "simplifyZero");

    const s1 = step(q0, { type: "FETCH" });
    expect(s1).toEqual({ status: "loading" });
    const s2 = step(s1, { type: "RESOLVE", data: "ok" });
    expect(s2).toEqual({ status: "success", data: "ok" });
    expect(step(q0, { type: "RESOLVE", data: "nope" })).toEqual({ status: "idle" });

    const ast = {
      kind: "Add",
      left: { kind: "Num", val: 0 },
      right: { kind: "Add", left: { kind: "Var", name: "x" }, right: { kind: "Num", val: 0 } },
    };
    expect(simplifyZero(ast)).toEqual({ kind: "Var", name: "x" });
  });

  test("Level 2: SKI combinators (I = S K K) and currying isomorphism", () => {
    const K = getExport(theory, "K");
    const I = getExport(theory, "I");
    const curry = getExport(theory, "curry");
    const uncurry = getExport(theory, "uncurry");

    expect(K(42)("ignored")).toBe(42);
    expect(I("hello")).toBe("hello");
    const add = (a: number, b: number): number => a + b;
    const curried = curry(add);
    expect(curried(3)(4)).toBe(7);
    expect(uncurry(curried)(3, 4)).toBe(7);
  });

  test("Level 3: O(N) Dowling-Gallier Horn-SAT matches naive fixed-point oracle on random rule sets", () => {
    const solveHornSAT = getExport(theory, "solveHornSAT");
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

    const edge: unknown = solveHornSAT(
      ["A"],
      [
        { premises: [], conclusion: "B" },
        { premises: ["A", "A", "B"], conclusion: "C" },
        { premises: ["C"], conclusion: "A" },
        { premises: ["C", "D"], conclusion: "E" },
      ]
    );
    expect(isIterable(edge)).toBe(true);
    if (isIterable(edge)) {
      expect(Array.from(edge).sort()).toEqual(["A", "B", "C"]);
    }

    const rng = createRng(3031);
    const symbols = ["p0", "p1", "p2", "p3", "p4", "p5", "p6", "p7"];
    for (let trial = 0; trial < 80; trial++) {
      const init = symbols.filter(() => rng() < 0.25);
      const ruleCount = randInt(rng, 0, 14);
      const rules = Array.from({ length: ruleCount }, () => {
        const k = randInt(rng, 0, 3);
        const premises = Array.from({ length: k }, () => symbols[randInt(rng, 0, symbols.length - 1)] ?? "p0");
        const conclusion = symbols[randInt(rng, 0, symbols.length - 1)] ?? "p0";
        return { premises, conclusion };
      });
      const fast: unknown = solveHornSAT(init, rules);
      const oracle = naiveHorn(init, rules);
      expect(isIterable(fast)).toBe(true);
      if (isIterable(fast)) {
        expect(Array.from(fast).sort()).toEqual(Array.from(oracle).sort());
      }
    }
  });

  test("Level 4: constructive contrapositive and curried NAND preserve implication behavior", () => {
    const contrapositive = getExport(theory, "contrapositive");
    const nandToForwardImp = getExport(theory, "nandToForwardImp");
    const nandToReverseImp = getExport(theory, "nandToReverseImp");

    const abs = (n: number): number => Math.abs(n);
    const fail = (x: number): never => {
      throw new Error(`contradiction:${x}`);
    };
    const contra = contrapositive(abs)(fail);
    expect(() => contra(-5)).toThrow("contradiction:5");

    const nand = (a: string, b: number): never => {
      throw new Error(`${a}:${b}`);
    };
    expect(() => nandToForwardImp(nand)("x")(7)).toThrow("x:7");
    expect(() => nandToReverseImp(nand)(7)("x")).toThrow("x:7");
  });

  test("Level 5: TwoSATSolver matches brute-force truth-table oracle across random 2-CNF formulas", () => {
    const TwoSATSolver = getExport(theory, "TwoSATSolver");
    const unsat = new TwoSATSolver(1);
    unsat["addClause"]?.(0, true, 0, true);
    unsat["addNand"]?.(0, 0);
    expect(unsat["solve"]?.()).toBeNull();

    const rng = createRng(5051);
    for (let trial = 0; trial < 100; trial++) {
      const n = randInt(rng, 1, 7);
      const m = randInt(rng, 1, 2 * n + 2);
      const solver = new TwoSATSolver(n);
      const clauses: Array<[number, boolean, number, boolean]> = [];

      for (let i = 0; i < m; i++) {
        const v1 = randInt(rng, 0, n - 1);
        const t1 = rng() < 0.5;
        const v2 = randInt(rng, 0, n - 1);
        const t2 = rng() < 0.5;
        clauses.push([v1, t1, v2, t2]);
        solver["addClause"]?.(v1, t1, v2, t2);
      }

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

      const sol: unknown = solver["solve"]?.();
      if (!oracleSat) {
        expect(sol).toBeNull();
      } else {
        expect(Array.isArray(sol)).toBe(true);
        if (Array.isArray(sol)) {
          for (const [v1, t1, v2, t2] of clauses) {
            expect(sol[v1] === t1 || sol[v2] === t2).toBe(true);
          }
        }
      }
    }
  });

  test("Level 6: solveDifferenceLogic satisfies all constraints or detects negative cycles", () => {
    const solveDifferenceLogic = getExport(theory, "solveDifferenceLogic");
    expect(
      solveDifferenceLogic(2, [
        { x: 0, y: 1, c: -1 },
        { x: 1, y: 0, c: -1 },
      ])
    ).toBeNull();

    const rng = createRng(6061);
    for (let trial = 0; trial < 80; trial++) {
      const n = randInt(rng, 2, 10);
      const truth = Array.from({ length: n }, () => randInt(rng, -20, 20));
      const constraints = Array.from({ length: randInt(rng, 1, 20) }, () => {
        const x = randInt(rng, 0, n - 1);
        const y = randInt(rng, 0, n - 1);
        const slack = randInt(rng, 0, 10);
        return { x, y, c: (truth[x] ?? 0) - (truth[y] ?? 0) + slack };
      });
      const sol: unknown = solveDifferenceLogic(n, constraints);
      expect(Array.isArray(sol)).toBe(true);
      if (Array.isArray(sol)) {
        for (const { x, y, c } of constraints) {
          const sx = sol[x];
          const sy = sol[y];
          expect(typeof sx === "number" && typeof sy === "number").toBe(true);
          if (typeof sx === "number" && typeof sy === "number") {
            expect(sx - sy).toBeLessThanOrEqual(c);
          }
        }
      }
    }
  });

  test("Level 7: evalFOL evaluates quantifiers and verifies quantifier duality on finite domains", () => {
    const evalFOL = getExport(theory, "evalFOL");
    const domain = [1, 2, 3, 4];
    const isEven = { kind: "Pred", eval: (env: Record<string, number>) => (env["x"] ?? 0) % 2 === 0 };
    const forAllEven = { kind: "ForAll", varName: "x", body: isEven };
    const existsNotEven = { kind: "Exists", varName: "x", body: { kind: "Not", body: isEven } };

    expect(evalFOL(forAllEven, domain)).toBe(false);
    expect(evalFOL({ kind: "Not", body: forAllEven }, domain)).toBe(
      evalFOL(existsNotEven, domain)
    );
  });

  test("Level 8: natInduction and appendVec preserve Peano and length invariants", () => {
    const Succ = getExport(theory, "Succ");
    const Zero = getExport(theory, "Zero");
    const natInduction = getExport(theory, "natInduction");
    const appendVec = getExport(theory, "appendVec");

    const three = Succ(Succ(Succ(Zero)));
    const toNumber = natInduction(0, (_n: unknown, ih: number) => ih + 1, three);
    expect(toNumber).toBe(3);
    expect(appendVec(["a", "b"], ["c"])).toEqual(["a", "b", "c"]);
  });

  test("Level 8b: CoupledSpan preserves total key pairs while Cospan pullback detects drift", () => {
    const lookupSpanPair = getExport(theory, "lookupSpanPair");
    const reconcileCospanPullback = getExport(theory, "reconcileCospanPullback");

    const span = {
      a: { AUTH_EXPIRED: 401, NOT_FOUND: 404 },
      b: { AUTH_EXPIRED: false, NOT_FOUND: false },
    };
    expect(lookupSpanPair(span, "AUTH_EXPIRED")).toEqual([401, false]);
    expect(lookupSpanPair(span, "NOT_FOUND")).toEqual([404, false]);

    const tableA = new Map<string, number>([
      ["AUTH_EXPIRED", 401],
      ["RATE_LIMITED", 429],
    ]);
    const tableB = new Map<string, boolean>([
      ["AUTH_EXPIRED", false],
      ["STALE_KEY", true],
    ]);
    const pullback = reconcileCospanPullback(tableA, tableB);
    expect(pullback["matched"]?.["get"]?.("AUTH_EXPIRED")).toEqual([401, false]);
    expect(pullback["matched"]?.["size"]).toBe(1);
    expect(pullback["missingInB"]).toEqual(["RATE_LIMITED"]);
    expect(pullback["missingInA"]).toEqual(["STALE_KEY"]);
  });

  test("Level 8c: verifyStage2Bootstrap confirms Check_new(Source_new) = PASS and Validate(Generate(x)) = PASS", () => {
    const verifyStage2Bootstrap = getExport(theory, "verifyStage2Bootstrap");

    const checkOld = (src: string) => src.includes("schema:v1") || src.includes("schema:v2");
    const buildTool = (src: string) => {
      const schemaVersion = src.includes("schema:v2") ? "v2" : "v1";
      return {
        version: schemaVersion,
        check: (s: string) => s.includes(`schema:${schemaVersion}`),
        generate: (x: string) => `${schemaVersion}:${x}`,
        validate: (artifact: string) => artifact.startsWith(`${schemaVersion}:`),
      };
    };

    const passReport = verifyStage2Bootstrap(checkOld, "schema:v2", buildTool, "route-table");
    expect(passReport).toEqual({
      stage0Passed: true,
      stage1CheckPassed: true,
      stage2GenerateValidated: true,
      fixedPointReached: true,
    });

    const brokenBuildTool = () => ({
      version: "v2",
      check: () => false, // Fails Check_new(Source_new)
      generate: (x: string) => `v1:${x}`,
      validate: (artifact: string) => artifact.startsWith("v2:"), // Fails Validate(Generate(x))
    });

    const failReport = verifyStage2Bootstrap(checkOld, "schema:v2", brokenBuildTool, "route-table");
    expect(failReport["fixedPointReached"]).toBe(false);
    expect(failReport["stage1CheckPassed"]).toBe(false);
    expect(failReport["stage2GenerateValidated"]).toBe(false);
  });

  test("Level 9: Z-combinator fix and Turing Machine simulator (binary increment + step bound)", () => {
    const factorial = getExport(theory, "factorial");
    const runTuringMachine = getExport(theory, "runTuringMachine");

    expect(factorial(0)).toBe(1);
    expect(factorial(6)).toBe(720);

    const delta = new Map<string, { nextState: string; writeSymbol: string; move: "L" | "R" }>([
      ["flip:0", { nextState: "flip", writeSymbol: "1", move: "R" }],
      ["flip:1", { nextState: "flip", writeSymbol: "0", move: "R" }],
      ["flip:_", { nextState: "HALT", writeSymbol: "_", move: "L" }],
    ]);
    const res = runTuringMachine(["1", "0", "1"], "flip", new Set(["HALT"]), delta);
    expect(res["halted"]).toBe(true);
    expect(res["tape"]?.["slice"]?.(0, 3)).toEqual(["0", "1", "0"]);

    const loopDelta = new Map([
      ["loop:0", { nextState: "loop", writeSymbol: "0", move: "R" }],
      ["loop:_", { nextState: "loop", writeSymbol: "_", move: "R" }],
    ]);
    const div = runTuringMachine(["0"], "loop", new Set(["HALT"]), loopDelta, 25);
    expect(div["halted"]).toBe(false);
    expect(div["steps"]).toBe(25);
  });
});
