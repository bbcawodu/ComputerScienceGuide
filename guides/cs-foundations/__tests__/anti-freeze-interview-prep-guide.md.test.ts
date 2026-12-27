import * as fs from "fs";
import * as path from "path";
import * as vm from "vm";
import { transformSync } from "@babel/core";

const ANTI_FREEZE_PATH = path.join(__dirname, "..", "anti-freeze-interview-prep-guide.md");
const STUDY_GUIDE_PATH = path.join(__dirname, "..", "algorithmic_problem_structures_study_guide.md");

const ANTI_FREEZE_TEXT = fs.readFileSync(ANTI_FREEZE_PATH, "utf8");
const STUDY_GUIDE_TEXT = fs.readFileSync(STUDY_GUIDE_PATH, "utf8");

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
  (...args: readonly unknown[]): unknown;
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

function loadAntiFreezeExports(): Record<string, DynamicModuleValue> {
  const blocks = Array.from(ANTI_FREEZE_TEXT.matchAll(/```typescript\n([\s\S]*?)```/g), (m) => m[1]);
  const combinedSource =
    blocks.join("\n\n") +
    `\n\nmodule.exports = {
      solveByVerifierBaseline,
      minMeetingRooms,
    };`;

  const transformed = transformSync(combinedSource, {
    filename: "anti_freeze_extracted.ts",
    presets: [
      ["@babel/preset-env", { targets: { node: "current" } }],
      "@babel/preset-typescript",
    ],
  });

  if (!transformed?.code) {
    throw new Error("Failed to transpile extracted TypeScript blocks from anti-freeze guide.");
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

const antiFreeze = loadAntiFreezeExports();

describe("Anti-Freeze Guide: GitHub Markdown, Mermaid & Cross-File Parity", () => {
  test("all Markdown tables have consistent column counts and no HTML entities inside backticks", () => {
    const lines = ANTI_FREEZE_TEXT.split(/\r?\n/);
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

  test("all internal TOC anchors and cross-file study-guide anchors resolve to valid GitHub slugs", () => {
    const localSlugs = collectSlugs(ANTI_FREEZE_TEXT);
    const studySlugs = collectSlugs(STUDY_GUIDE_TEXT);

    const localAnchors = Array.from(ANTI_FREEZE_TEXT.matchAll(/\]\(#([^)]+)\)/g), (m) => m[1] ?? "");
    expect(localAnchors.length).toBeGreaterThanOrEqual(9);
    for (const anchor of localAnchors) {
      expect({ anchor, exists: localSlugs.has(anchor) }).toEqual({ anchor, exists: true });
    }

    const crossAnchors = Array.from(
      ANTI_FREEZE_TEXT.matchAll(/\]\(\.\/algorithmic_problem_structures_study_guide\.md#([^)]+)\)/g),
      (m) => m[1] ?? ""
    );
    expect(crossAnchors.length).toBeGreaterThanOrEqual(12);
    for (const anchor of crossAnchors) {
      expect({ anchor, exists: studySlugs.has(anchor) }).toEqual({ anchor, exists: true });
    }
  });

  test("all Mermaid blocks avoid GitHub-breaking directives, raw <b> tags, and quoted inline dotted edges", () => {
    const mermaidBlocks = Array.from(ANTI_FREEZE_TEXT.matchAll(/```mermaid\n([\s\S]*?)```/g), (m) => m[1]);
    expect(mermaidBlocks.length).toBe(3);

    for (const block of mermaidBlocks) {
      expect(block).not.toMatch(/%%\{init:/);
      expect(block).not.toMatch(/<\/?b>/);
      expect(block).not.toMatch(/-\.\s*"[^"]*"\s*\.->/);
    }
  });

  test("all collapsible <details> anti-freeze diagnostic scenarios are balanced and complete", () => {
    const opens = (ANTI_FREEZE_TEXT.match(/^<details>$/gm) ?? []).length;
    const closes = (ANTI_FREEZE_TEXT.match(/^<\/details>$/gm) ?? []).length;
    expect(opens).toBe(5);
    expect(closes).toBe(opens);
  });
});

describe("Anti-Freeze Guide: Executable Reference Implementations", () => {
  test("solveByVerifierBaseline cleanly separates Candidate Space, Verifier, and Query outputs", () => {
    const nums = [2, 7, 11, 15];
    const target = 9;
    const candidates: Array<[number, number]> = [];
    for (let i = 0; i < nums.length; i++) {
      for (let j = i + 1; j < nums.length; j++) {
        candidates.push([i, j]);
      }
    }

    const solveByVerifierBaseline = getExport(antiFreeze, "solveByVerifierBaseline");
    const res = solveByVerifierBaseline(
      { nums, target },
      candidates,
      (d: { nums: number[]; target: number }, [i, j]: [number, number]) =>
        i !== j && (d.nums[i] ?? 0) + (d.nums[j] ?? 0) === d.target,
      (_d: unknown, [i, j]: [number, number]) => Math.abs(j - i)
    );
    expect(res).toEqual({
      exists: true,
      firstWitness: [0, 1],
      count: 1,
      minScore: 1,
    });

    // Empty feasible set -> explicit null sentinels
    const impossible = solveByVerifierBaseline(
      { nums, target: 999 },
      candidates,
      (d: { nums: number[]; target: number }, [i, j]: [number, number]) =>
        (d.nums[i] ?? 0) + (d.nums[j] ?? 0) === d.target,
      (_d: unknown, [i, j]: [number, number]) => Math.abs(j - i)
    );
    expect(impossible).toEqual({
      exists: false,
      firstWitness: null,
      count: 0,
      minScore: null,
    });
  });

  test("minMeetingRooms handles edge cases, preserves caller input, and matches brute-force oracle", () => {
    const minMeetingRooms = getExport(antiFreeze, "minMeetingRooms");
    expect(minMeetingRooms([])).toBe(0);
    expect(minMeetingRooms([[5, 10]])).toBe(1);
    // Touching endpoints [0, 10] and [10, 20] share a room
    expect(minMeetingRooms([[10, 20], [0, 10]])).toBe(1);
    expect(minMeetingRooms([[0, 30], [5, 10], [15, 20]])).toBe(2);

    // Caller non-mutation check
    const raw: Array<[number, number]> = [[10, 20], [0, 5], [5, 15]];
    const snapshot = raw.map((x) => [...x]);
    expect(minMeetingRooms(raw)).toBe(2);
    expect(raw).toEqual(snapshot);

    // Randomized brute-force oracle: check peak overlap at every meeting start time
    const rng = createRng(4207);
    const brutePeakOverlap = (intervals: Array<[number, number]>): number => {
      let peak = 0;
      for (const [t] of intervals) {
        let active = 0;
        for (const [s, e] of intervals) {
          if (s <= t && t < e) active++;
        }
        if (active > peak) peak = active;
      }
      return peak;
    };

    for (let trial = 0; trial < 120; trial++) {
      const n = randInt(rng, 0, 25);
      const intervals: Array<[number, number]> = [];
      for (let i = 0; i < n; i++) {
        const s = randInt(rng, 0, 30);
        const e = s + randInt(rng, 1, 15);
        intervals.push([s, e]);
      }
      expect(minMeetingRooms(intervals)).toBe(brutePeakOverlap(intervals));
    }
  });
});
