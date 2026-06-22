/**
 * @param {string} word1
 * @param {string} word2
 * @return {number}
 */
var minDistance = function(word1, word2) {
    const m = word1.length;
    const n = word2.length;

    // dp[i][j] 表示将 word1[0..i-1] 转换成 word2[0..j-1] 的最少操作数
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));

    // 初始化：将空串变成长度为 j 的串，需要 j 次插入
    for (let j = 0; j <= n; j++) {
        dp[0][j] = j;
    }
    // 初始化：将长度为 i 的串变成空串，需要 i 次删除
    for (let i = 0; i <= m; i++) {
        dp[i][0] = i;
    }

    // 填充 dp 表
    for (let i = 1; i <= m; i++) {
        for (let j = 1; j <= n; j++) {
            if (word1[i - 1] === word2[j - 1]) {
                // 字符相同，不需要操作，直接继承之前的结果
                dp[i][j] = dp[i - 1][j - 1];
            } else {
                // 字符不同，三种操作取最小值 +1
                const insert = dp[i][j - 1];      // 插入：word2[j-1]
                const del = dp[i - 1][j];         // 删除：word1[i-1]
                const replace = dp[i - 1][j - 1]; // 替换：word1[i-1] → word2[j-1]
                dp[i][j] = Math.min(insert, del, replace) + 1;
            }
        }
    }

    return dp[m][n];
};