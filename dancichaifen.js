/**
 * @param {string} s
 * @param {string[]} wordDict
 * @return {boolean}
 */
var wordBreak = function(s, wordDict) {
    const wordSet = new Set(wordDict);
    const n = s.length;
    // dp[i] 表示 s 的前 i 个字符能否被拆分
    const dp = new Array(n + 1).fill(false);
    dp[0] = true; // 空字符串可以被拆分

    for (let i = 1; i <= n; i++) {
        // 检查所有可能的拆分点 j
        for (let j = 0; j < i; j++) {
            // 如果前 j 个字符能被拆分，且 j~i 的子串在字典中
            if (dp[j] && wordSet.has(s.substring(j, i))) {
                dp[i] = true;
                break; // 找到一种拆分方式即可
            }
        }
    }

    return dp[n];
};