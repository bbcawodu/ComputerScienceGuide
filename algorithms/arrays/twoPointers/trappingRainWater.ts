/**
DESCRIPTION (inspired by Leetcode.com)
Write a function to calculate the total amount of water trapped between bars on an elevation map, where each bar's width is 1. The input is given as an array of n non-negative integers height representing the height of each bar.

Example:

3
4
1
2
2
5
1
0
2
2
1
3
6
5
4
8
7
10
9
Count:
10
height = [3, 4, 1, 2, 2, 5, 1, 0, 2]
Output:

10
*/

function trappingWater(height: number[]): number {
    let totalWater = 0;

    let left = 0;
    let right = height.length - 1;
    let leftOfLeftMax = 0;
    let rightOfRightMax = height.length - 1;

    while (left < right) {
        const leftMaxHeight = height[leftOfLeftMax] ?? 0;
        const rightMaxHeight = height[rightOfRightMax] ?? 0;
        if (leftMaxHeight < rightMaxHeight) {
            left++;
            const currentLeft = height[left] ?? 0;
            if (currentLeft >= leftMaxHeight) {
                leftOfLeftMax = left;
            } else {
                totalWater += leftMaxHeight - currentLeft;
            }
        } else {
            right--;
            const currentRight = height[right] ?? 0;
            if (currentRight >= rightMaxHeight) {
                rightOfRightMax = right;
            } else {
                totalWater += rightMaxHeight - currentRight;
            }
        }
    }

    return totalWater;
}

function trappingWaterSlow(height: number[]): number {
    if (height.length < 2) {
        return 0;
    }
    let totalWater = 0;

    let tallestIndex: number;
    let secondTallestIndex: number;
    if ((height[1] ?? 0) > (height[0] ?? 0)) {
        tallestIndex = 1;
        secondTallestIndex = 0;
    } else {
        tallestIndex = 0;
        secondTallestIndex = 1;
    }

    for (let i = 2; i < height.length; i++) {
        let indicesChanged = false;
        const currentH = height[i] ?? 0;
        const tallestH = height[tallestIndex] ?? 0;
        const secondH = height[secondTallestIndex] ?? 0;

        if (currentH === tallestH && currentH === secondH) {
            secondTallestIndex = Math.max(tallestIndex, secondTallestIndex);
            tallestIndex = i;
            indicesChanged = true;
        } else if (currentH >= tallestH) {
            secondTallestIndex = tallestIndex;
            tallestIndex = i;
            indicesChanged = true;
        } else if (currentH >= secondH) {
            secondTallestIndex = i;
            indicesChanged = true;
        }

        if (!indicesChanged) {
            continue;
        }

        const rightIndex = Math.max(tallestIndex, secondTallestIndex);
        const leftIndex = Math.min(tallestIndex, secondTallestIndex);
        if (rightIndex - leftIndex <= 1) {
            continue;
        }

        const updatedSecondH = height[secondTallestIndex] ?? 0;
        for (let j = leftIndex + 1; j < rightIndex; j++) {
            let newWater = updatedSecondH - (height[j] ?? 0);
            if (leftIndex === tallestIndex) {
                for (let k = rightIndex + 1; k < height.length; k++) {
                    if ((height[k] ?? 0) >= updatedSecondH) {
                        newWater = 0;
                        break;
                    }
                }
            }

            totalWater += newWater;
        }
    }

    void trappingWaterSlow;
    return totalWater;
}

let height = [5,2,1,2,1,3];
console.log(trappingWater(height));