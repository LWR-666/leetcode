/**
 * @param {string} s
 * @return {number}
 */
var countSubstrings = function(s) {
    let count = 0;
    const n = s.length;

    // 中心扩展函数：以 l 和 r 为中心，向两边扩展
    const expand = (l, r) => {
        while (l >= 0 && r < n && s[l] === s[r]) {
            count++;
            l--;
            r++;
        }
    };

    // 枚举所有可能的中心
    for (let i = 0; i < n; i++) {
        // 情况1：回文长度为奇数，中心是 i
        expand(i, i);
        // 情况2：回文长度为偶数，中心是 i 和 i+1
        expand(i, i + 1);
    }

    return count;
};