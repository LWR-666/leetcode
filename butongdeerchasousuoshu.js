/**
 * @param {number} n
 * @return {number}
 */
var numTrees = function(n) {
    // dp[i] 表示 i 个节点能组成的不同二叉搜索树数量
    const dp = new Array(n + 1).fill(0);
    dp[0] = 1; // 空树，视为 1 种情况
    dp[1] = 1; // 单个节点，只有 1 种情况

    for (let i = 2; i <= n; i++) {
        // 枚举每个数作为根节点
        for (let j = 1; j <= i; j++) {
            // 左子树有 j-1 个节点，右子树有 i-j 个节点
            dp[i] += dp[j - 1] * dp[i - j];
        }
    }

    return dp[n];
};