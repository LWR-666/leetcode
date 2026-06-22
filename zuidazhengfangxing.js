/**
 * @param {character[][]} matrix
 * @return {number}
 */
var maximalSquare = function(matrix) {
    if (!matrix || matrix.length === 0 || matrix[0].length === 0) {
        return 0;
    }

    const rows = matrix.length;
    const cols = matrix[0].length;
    let maxSide = 0;

    // 创建 dp 数组，初始化为 0
    // dp[i][j] 代表以 (i,j) 为右下角的最大全1正方形边长
    const dp = Array.from({ length: rows }, () => new Array(cols).fill(0));

    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            // 只有当当前格子是 '1' 时才进行计算
            if (matrix[i][j] === '1') {
                if (i === 0 || j === 0) {
                    // 第一行或第一列，最大边长只能是 1
                    dp[i][j] = 1;
                } else {
                    // 状态转移方程：取左、上、左上三个方向的最小值 + 1
                    dp[i][j] = Math.min(
                        dp[i - 1][j],     // 上
                        dp[i][j - 1],     // 左
                        dp[i - 1][j - 1]  // 左上
                    ) + 1;
                }
                
                // 更新全局最大边长
                maxSide = Math.max(maxSide, dp[i][j]);
            }
        }
    }

    // 返回面积（边长的平方）
    return maxSide * maxSide;
};