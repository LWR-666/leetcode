/**
 * @param {number} n
 * @return {number}
 */
var numSquares = function(n) {
    // 创建 dp 数组，长度为 n+1
    // dp[i] 表示和为 i 的完全平方数的最少数量
    const dp = new Array(n + 1).fill(0);

    // 从 1 开始计算每个数的最少平方数数量
    for (let i = 1; i <= n; i++) {
        // 初始化为最大值，最坏的情况是 i 个 1 相加
        dp[i] = i; 
        
        // 尝试减去每一个可能的完全平方数 j*j
        for (let j = 1; j * j <= i; j++) {
            // 状态转移方程：
            // 当前数 i 的最小数量 = min(当前记录的值, 减去 j*j 后的最小数量 + 1)
            dp[i] = Math.min(dp[i], dp[i - j * j] + 1);
        }
    }

    return dp[n];
};