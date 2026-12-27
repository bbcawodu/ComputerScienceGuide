/*
DESCRIPTION
Given an array of integers nums and an integer k, find the maximum sum of any contiguous subarray of size k.

Constraints:
1 <= nums.length <= 100,000
-10,000 <= nums[i] <= 10,000
1 <= k <= nums.length
*/

function maxSumSlower(nums: readonly number[], k: number): number {
  let currentMaxSum = -Infinity;
  let currentMaxSubarray: number[] = [];

  for (let end = 0; end < nums.length; end++) {
    if (end < k - 1) {
      continue;
    }

    const currentSubarray: number[] = [];
    let currentSum = 0;

    for (let i = k - 1; i >= 0; i--) {
      const val = nums[end - i];
      if (val === undefined) continue;
      currentSubarray.push(val);
      currentSum += val;
    }

    if (currentSum > currentMaxSum) {
      currentMaxSum = currentSum;
      currentMaxSubarray = currentSubarray;
    }
  }

  console.log(`max subarray: ${currentMaxSubarray}`);
  return currentMaxSum;
}

function maxSum(nums: readonly number[], k: number): number {
  let currentMaxSum = -Infinity;
  let currentMaxSubarray: number[] = [];
  const currentSubarray: number[] = [];
  let currentSum = 0;

  for (let end = 0; end < nums.length; end++) {
    const endVal = nums[end];
    if (endVal === undefined) continue;
    currentSubarray.push(endVal);
    currentSum += endVal;

    if (end >= k - 1) {
      if (currentSum > currentMaxSum) {
        currentMaxSum = currentSum;
        currentMaxSubarray = [...currentSubarray];
      }

      if (end === nums.length - 1) {
        continue;
      }

      const startVal = nums[end - (k - 1)] ?? 0;
      currentSum -= startVal;
      currentSubarray.shift();
    }
  }

  console.log(`max subarray: ${currentMaxSubarray}`);
  return currentMaxSum;
}

function runExamples(): void {
  console.log(maxSum([5, 6, 1, 1, 23], 3));
  console.log(maxSum([1, 2, 3, 4, 5, 6], 5));
  console.log(maxSum([3, 0, 0, 3, 0, 0, 3], 2));
  console.log(maxSumSlower([2, 1, 5, 1, 3, 2], 3));
}

runExamples();
