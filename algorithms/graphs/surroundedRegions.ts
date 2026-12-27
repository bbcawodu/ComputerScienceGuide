/*
You are given an m x n matrix board containing letters 'X' and 'O', capture regions that are surrounded:

Connect: A cell is connected to adjacent cells horizontally or vertically.
Region: To form a region connect every 'O' cell.
Surround: A region is surrounded if none of the 'O' cells in that region are on the edge of the board. Such regions are completely enclosed by 'X' cells.
To capture a surrounded region, replace all 'O's with 'X's in-place within the original board. You do not need to return anything.

 

Example 1:

Input: board = [["X","X","X","X"],["X","O","O","X"],["X","X","O","X"],["X","O","X","X"]]

Output: [["X","X","X","X"],["X","X","X","X"],["X","X","X","X"],["X","O","X","X"]]

Explanation:


In the above diagram, the bottom region is not captured because it is on the edge of the board and cannot be surrounded.

Example 2:

Input: board = [["X"]]

Output: [["X"]]

 

Constraints:

m == board.length
n == board[i].length
1 <= m, n <= 200
board[i][j] is 'X' or 'O'.
*/

/**
 Do not return anything, modify board in-place instead.
 */
function solve(board: string[][]): void {
    const boardLength = board.length;
    const boardWidth = board[0]?.length ?? 0;
    const visited = new Set<string>();

    function dfsForNotSurroundedRegions(r: number, c: number): void {
        const row = board[r];
        if (
            r < 0 ||
            c < 0 ||
            r >= boardLength ||
            c >= boardWidth ||
            !row ||
            row[c] === 'X' ||
            visited.has(`${r}, ${c}`)
        ) {
            return;
        }

        visited.add(`${r}, ${c}`);
        row[c] = 'NotSurroundedLand';

        dfsForNotSurroundedRegions(r - 1, c);
        dfsForNotSurroundedRegions(r + 1, c);
        dfsForNotSurroundedRegions(r, c - 1);
        dfsForNotSurroundedRegions(r, c + 1);
    }

    function bfsForNotSurroundedRegions(r: number, c: number): void {
        const searchQueue: [number, number][] = [];
        const startRow = board[r];
        if (!startRow) return;

        searchQueue.push([r, c]);
        visited.add(`${r}, ${c}`);
        startRow[c] = 'NotSurroundedLand';

        while (searchQueue.length > 0) {
            const current = searchQueue.shift();
            if (!current) continue;
            const [currentRow, currentColumn] = current;

            const directions: readonly (readonly [number, number])[] = [
                [1, 0],
                [-1, 0],
                [0, 1],
                [0, -1]
            ];

            for (const [dr, dc] of directions) {
                const newR = currentRow + dr;
                const newC = currentColumn + dc;
                const nextRow = board[newR];

                if (
                    newR >= 0 &&
                    newR < boardLength &&
                    newC >= 0 &&
                    newC < boardWidth &&
                    nextRow &&
                    !visited.has(`${newR}, ${newC}`) &&
                    nextRow[newC] === 'O'
                ) {
                    visited.add(`${newR}, ${newC}`);
                    nextRow[newC] = 'NotSurroundedLand';
                    searchQueue.push([newR, newC]);
                }
            }
        }
    }

    for (let i = 0; i < boardLength; i = i + 1) {
        for (let j = 0; j < boardWidth; j++) {
            if (
                !visited.has(`${i}, ${j}`) &&
                board[i]?.[j] === 'O' &&
                (i === 0 || j === 0 || i === boardLength - 1 || j === boardWidth - 1)
            ) {
                bfsForNotSurroundedRegions(i, j);
            }
        }
    }

    for (let i = 0; i < boardLength; i = i + 1) {
        const row = board[i];
        if (!row) continue;
        for (let j = 0; j < boardWidth; j++) {
            if (row[j] === 'NotSurroundedLand') {
                row[j] = 'O';
            } else {
                row[j] = 'X';
            }
        }
    }

    void dfsForNotSurroundedRegions;
}

var board = [["X","X","X","X"],["X","O","O","X"],["X","X","O","X"],["X","O","X","X"]];
solve(board);
console.log(board); // [["X","X","X","X"],["X","X","X","X"],["X","X","X","X"],["X","O","X","X"]]

board = [["X"]];
solve(board);
console.log(board); // [["X"]]