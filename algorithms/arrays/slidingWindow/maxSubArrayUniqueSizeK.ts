/*
Maximum sum of a contiguous subarray of size k with distinct elements.
*/

function maxSumDuplicatesSetAndArraySlow(nums: readonly number[], k: number): number {
  let maxSum = -Infinity;
  let currentSum = 0;
  const currentSubArray: number[] = [];

  for (let subEnd = 0; subEnd < nums.length; subEnd++) {
    const endVal = nums[subEnd];
    if (endVal === undefined) continue;
    currentSum += endVal;
    currentSubArray.push(endVal);

    const subStart = subEnd - k + 1;
    if (subStart >= 0) {
      const subArraySet = new Set(currentSubArray);
      const hasDuplicates = subArraySet.size < currentSubArray.length;

      if (!hasDuplicates && currentSum >= maxSum) {
        maxSum = currentSum;
      }

      currentSum -= nums[subStart] ?? 0;
      currentSubArray.shift();
    }
  }

  return maxSum === -Infinity ? 0 : maxSum;
}

function maxSumDuplicatesSetAndArray(nums: readonly number[], k: number): number {
  let maxSum = -Infinity;
  let subStart = 0;
  let currentSum = 0;
  const subArraySet = new Set<number>();

  for (let subEnd = 0; subEnd < nums.length; subEnd++) {
    const endVal = nums[subEnd];
    if (endVal === undefined) continue;

    while (subArraySet.has(endVal)) {
      const startVal = nums[subStart] ?? 0;
      currentSum -= startVal;
      subArraySet.delete(startVal);
      subStart++;
    }

    currentSum += endVal;
    subArraySet.add(endVal);

    if (subEnd - subStart + 1 === k) {
      if (currentSum >= maxSum) {
        maxSum = currentSum;
      }

      const startVal = nums[subStart] ?? 0;
      currentSum -= startVal;
      subArraySet.delete(startVal);
      subStart++;
    }
  }

  return maxSum === -Infinity ? 0 : maxSum;
}

function maxSumDuplicatesHash(nums: readonly number[], k: number): number {
  let maxSum = -Infinity;
  let currentSum = 0;
  const currentSubArray: number[] = [];
  const subArrayHash = new Map<number, number>();

  for (let subEnd = 0; subEnd < nums.length; subEnd++) {
    const endVal = nums[subEnd];
    if (endVal === undefined) continue;
    currentSum += endVal;
    currentSubArray.push(endVal);
    subArrayHash.set(endVal, (subArrayHash.get(endVal) ?? 0) + 1);

    const subStart = subEnd - k + 1;
    if (subStart >= 0) {
      const hasDuplicates = subArrayHash.size < currentSubArray.length;

      if (!hasDuplicates && currentSum >= maxSum) {
        maxSum = currentSum;
      }

      const startVal = nums[subStart] ?? 0;
      currentSum -= startVal;
      currentSubArray.shift();
      const remaining = (subArrayHash.get(startVal) ?? 0) - 1;
      if (remaining <= 0) {
        subArrayHash.delete(startVal);
      } else {
        subArrayHash.set(startVal, remaining);
      }
    }
  }

  return maxSum === -Infinity ? 0 : maxSum;
}

function runExamples(): void {
  console.log(maxSumDuplicatesHash([1, 2, 1, 3], 3));
  console.log(maxSumDuplicatesHash([5, 2, 2, 8], 4));
  console.log(maxSumDuplicatesSetAndArray([1, 5, 4, 2, 9, 9, 9], 3));
  console.log(maxSumDuplicatesSetAndArraySlow([1, 5, 4, 2, 9, 9, 9], 3));
}

runExamples();
