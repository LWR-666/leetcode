/**
 * @param {number} n
 * @return {number[][]}
 */
var generateMatrix = function(n) {
    // 初始化 n x n 的矩阵
    const matrix = new Array(n).fill().map(() => new Array(n).fill(0));
    let num = 1;
    let top = 0;
    let bottom = n - 1;
    let left = 0;
    let right = n - 1;

    while (num <= n * n) {
        // 1. 从左到右填充上边界
        for (let i = left; i <= right; i++) {
            matrix[top][i] = num++;
        }
        top++; // 上边界下移

        // 2. 从上到下填充右边界
        for (let i = top; i <= bottom; i++) {
            matrix[i][right] = num++;
        }
        right--; // 右边界左移

        // 3. 从右到左填充下边界（需判断是否还有行）
        if (top <= bottom) {
            for (let i = right; i >= left; i--) {
                matrix[bottom][i] = num++;
            }
            bottom--; // 下边界上移
        }

        // 4. 从下到上填充左边界（需判断是否还有列）
        if (left <= right) {
            for (let i = bottom; i >= top; i--) {
                matrix[i][left] = num++;
            }
            left++; // 左边界右移
        }
    }

    return matrix;
};