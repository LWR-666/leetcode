/**
 * @param {number[]} coins - 硬币面额数组
 * @param {number} amount - 目标总金额
 * @return {number} - 最少硬币个数，无法凑成则返回 -1
 */
var coinChange = function(coins, amount) {
    // 1. 创建 dp 数组，长度为 amount + 1
    // 初始值设为 amount + 1 (这是一个比任何可能解都大的数，充当 Infinity 的作用)
    const dp = new Array(amount + 1).fill(amount + 1);

    // 2. 基础情况：金额为 0 时，需要 0 个硬币
    dp[0] = 0;

    // 3. 遍历从 1 到 amount 的每一个金额
    for (let i = 1; i <= amount; i++) {
        // 尝试每一种硬币
        for (let j = 0; j < coins.length; j++) {
            // 只有当硬币面额小于等于当前金额时，才能使用
            if (coins[j] <= i) {
                // 状态转移：取“不使用当前硬币”和“使用当前硬币”的最小值
                dp[i] = Math.min(dp[i], dp[i - coins[j]] + 1);
            }
        }
    }

    // 4. 如果 dp[amount] 仍为初始的大值，说明无法凑成
    return dp[amount] > amount ? -1 : dp[amount];
};