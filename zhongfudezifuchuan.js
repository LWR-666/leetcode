/**
 * @param {string} s
 * @return {boolean}
 */
var repeatedSubstringPattern = function(s) {
    const n = s.length;
    // 子串长度必须是 n 的约数，且不能等于 n
    for (let len = 1; len <= n / 2; len++) {
        if (n % len !== 0) continue; // 不是约数，跳过
        const repeatTimes = n / len;
        const subStr = s.substring(0, len);
        let builtStr = '';
        for (let i = 0; i < repeatTimes; i++) {
            builtStr += subStr;
        }
        if (builtStr === s) {
            return true;
        }
    }
    return false;
};