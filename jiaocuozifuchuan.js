/**
 * @param {string} s1
 * @param {string} s2
 * @param {string} s3
 * @return {boolean}
 */
var isInterleave = function(s1, s2, s3) {
    const len1 = s1.length;
    const len2 = s2.length;
    const len3 = s3.length;

    // 长度不匹配，直接返回 false
    if (len1 + len2 !== len3) return false;

    // dp[i][j] 表示 s1 前 i 个字符和 s2 前 j 个字符能否交错组成 s3 前 i+j 个字符
    const dp = Array.from({ length: len1 + 1 }, () => new Array(len2 + 1).fill(false));
    dp[0][0] = true; // 空串和空串可以组成空串

    // 初始化第一行：只用 s2
    for (let j = 1; j <= len2; j++) {
        dp[0][j] = dp[0][j - 1] && s2[j - 1] === s3[j - 1];
    }

    // 初始化第一列：只用 s1
    for (let i = 1; i <= len1; i++) {
        dp[i][0] = dp[i - 1][0] && s1[i - 1] === s3[i - 1];
    }

    // 填充 DP 表
    for (let i = 1; i <= len1; i++) {
        for (let j = 1; j <= len2; j++) {
            // 情况1：当前字符来自 s1
            const fromS1 = dp[i - 1][j] && s1[i - 1] === s3[i + j - 1];
            // 情况2：当前字符来自 s2
            const fromS2 = dp[i][j - 1] && s2[j - 1] === s3[i + j - 1];
            dp[i][j] = fromS1 || fromS2;
        }
    }

    return dp[len1][len2];
};