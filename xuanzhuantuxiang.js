/**
 * @param {number[][]} matrix
 * @return {void} Do not return anything, modify matrix in-place instead.
 */
var rotate = function(matrix) {
    const n = matrix.length;

    // 步骤1：上下翻转
    for (let i = 0; i < Math.floor(n / 2); i++) {
        [matrix[i], matrix[n - 1 - i]] = [matrix[n - 1 - i], matrix[i]];
    }

    // 步骤2：主对角线翻转
    for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
            [matrix[i][j], matrix[j][i]] = [matrix[j][i], matrix[i][j]];
        }
    }
};