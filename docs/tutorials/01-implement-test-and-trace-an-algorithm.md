<div align="center">

# Tutorial 01 — Implement, Test & Trace an Algorithm

**Go from a raw problem statement to a loop invariant, typed TypeScript implementation, adversarial Jest suite, and verified `Big-O` proof.**

![TypeScript](https://img.shields.io/badge/TypeScript-DSA%20Drill-3178C6.svg)
![Diataxis: Tutorial](https://img.shields.io/badge/Diataxis-Tutorial-22c55e.svg)

**Jump to:** &nbsp; [**📚 Docs Hub →**](../README.md) &nbsp;·&nbsp; [**🧭 Codebase Tour →**](../../CODEBASE_TOUR.md) &nbsp;·&nbsp; [**🤖 AI Tutor Playbook →**](../how-to/ai-assisted-development.md) &nbsp;·&nbsp; [**📘 Rigor Reference →**](../reference/repository-conventions-and-rigor-contract.md)

</div>

---

## Prerequisites

- **Node.js `>= 22.18.0`** and dependencies installed (`npm ci`).
- Verify the existing suite passes before making changes:

```bash
npx jest
```

---

## Step 1 — Classify the Problem Archetype First

Before typing code, open [Algorithmic Problem Structures](../../guides/cs-foundations/algorithmic_problem_structures_study_guide.md) and identify the matching family (sliding window, two pointers, monotonic stack, binary search on answer, graph traversal, or dynamic programming).

Write down three lines in plain English:

1. **State:** What variables capture all information needed so far?
2. **Invariant:** What property stays true before and after every loop iteration?
3. **Termination:** Why is the loop guaranteed to stop, and why does the invariant yield the exact answer at exit?

---

## Step 2 — Implement the Typed Function in `algorithms/<topic>/`

Create a single-purpose TypeScript file under the matching folder (for example `algorithms/arrays/` or `algorithms/graphs/`). Add explicit input and return types plus a short comment stating the `Big-O` time and space complexity.

```ts
/**
 * Finds the maximum sum of any contiguous subarray of length k.
 * Time: Big-O(n), Space: Big-O(1).
 */
export function maxWindowSum(nums: readonly number[], k: number): number {
  if (k <= 0 || k > nums.length) {
    throw new RangeError('Window size k must satisfy 1 <= k <= nums.length');
  }
  let windowSum = 0;
  for (let i = 0; i < k; i += 1) windowSum += nums[i] ?? 0;
  let best = windowSum;
  for (let right = k; right < nums.length; right += 1) {
    windowSum += (nums[right] ?? 0) - (nums[right - k] ?? 0);
    if (windowSum > best) best = windowSum;
  }
  return best;
}
```

---

## Step 3 — Write Happy, Boundary, and Adversarial Jest Tests

Place the test file in `algorithms/<topic>/__tests__/<name>.test.ts` and cover at least four cases:

1. **Standard happy path** (non-trivial mixed values).
2. **Minimum boundary** (single element or `k = 1`).
3. **All-negative or duplicate values** (catches wrong initializers like `best = 0`).
4. **Invalid input guard** (verifies clean error behavior instead of silent `NaN`).

---

## Step 4 — Run Jest and Hand-Trace One Edge Case

```bash
npx jest
```

Confirm all test suites pass, then hand-trace a 4-element negative array on paper to confirm your mental model matches the code line for line.

---

## Where to Go Next

- **Complete — you have built and verified a rigorous DSA module.**
- **Practice with an AI Tutor →** [Socratic AI Tutor Playbook](../how-to/ai-assisted-development.md)
- **Check formatting rules →** [Repository Conventions & Rigor Contract](../reference/repository-conventions-and-rigor-contract.md)
- **Hub →** [Documentation Hub](../README.md)
