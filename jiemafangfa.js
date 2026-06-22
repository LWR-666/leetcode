/**
 * @param {string} s
 * @return {number}
 */
var numDecodings = function(s) {
    const n = s.length;
    // dp[i] 表示前 i 个字符的解码方法数
    const dp = new Array(n + 1).fill(0);
    dp[0] = 1; // 空字符串有一种解码方式（作为边界）

    for (let i = 1; i <= n; i++) {
        // 情况1：取当前单个字符
        if (s[i - 1] !== '0') {
            dp[i] += dp[i - 1];
        }

        // 情况2：取当前和前一个字符组成两位数
        if (i >= 2) {
            const twoDigit = parseInt(s.substring(i - 2, i), 10);
            if (twoDigit >= 10 && twoDigit <= 26) {
                dp[i] += dp[i - 2];
            }
        }
    }

    return dp[n];
};