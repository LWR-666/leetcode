/**
 * @param {string} s
 * @return {string}
 */
var longestPalindrome = function(s) {
    // 边界情况：长度为 0 或 1 时，直接返回原串
    if (s.length <= 1) return s;

    let start = 0;    // 记录最长回文子串的起始位置
    let maxLen = 1;   // 记录最长回文子串的长度

    // 从中心向两边扩展，返回以(left, right)为中心的最长回文长度
    const expand = (left, right) => {
        while (left >= 0 && right < s.length && s[left] === s[right]) {
            left--;
            right++;
        }
        // 退出循环时，左右已经不匹配，所以有效长度是 right - left - 1
        const len = right - left - 1;
        if (len > maxLen) {
            maxLen = len;
            start = left + 1; // 有效起始位置是 left+1
        }
    };

    // 遍历每个位置，分别处理奇数和偶数长度的回文
    for (let i = 0; i < s.length; i++) {
        expand(i, i);     // 奇数长度回文，中心是 i
        expand(i, i + 1); // 偶数长度回文，中心在 i 和 i+1 之间
    }

    // 根据 start 和 maxLen 截取结果
    return s.substring(start, start + maxLen);
};