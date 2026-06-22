/**
 * @param {number[][]} obstacleGrid
 * @return {number}
 */
var uniquePathsWithObstacles = function(obstacleGrid) {
    const m = obstacleGrid.length;
    const n = obstacleGrid[0].length;

    // 如果起点或终点本身就是障碍物，直接返回 0
    if (obstacleGrid[0][0] === 1 || obstacleGrid[m - 1][n - 1] === 1) {
        return 0;
    }

    // 初始化 dp 数组：dp[i][j] 表示到达 (i,j) 的路径数
    const dp = Array.from({ length: m }, () => new Array(n).fill(0));

    // 起点路径数为 1
    dp[0][0] = 1;

    // 初始化第一行：只能从左边来，遇到障碍物后面都是 0
    for (let j = 1; j < n; j++) {
        dp[0][j] = obstacleGrid[0][j] === 0 ? dp[0][j - 1] : 0;
    }

    // 初始化第一列：只能从上面来，遇到障碍物后面都是 0
    for (let i = 1; i < m; i++) {
        dp[i][0] = obstacleGrid[i][0] === 0 ? dp[i - 1][0] : 0;
    }

    // 填充 dp 表
    for (let i = 1; i < m; i++) {
        for (let j = 1; j < n; j++) {
            if (obstacleGrid[i][j] === 1) {
                // 障碍物，路径数为 0
                dp[i][j] = 0;
            } else {
                // 路径数 = 从上方来 + 从左方来
                dp[i][j] = dp[i - 1][j] + dp[i][j - 1];
            }
        }
    }

    return dp[m - 1][n - 1];
};