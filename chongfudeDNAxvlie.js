/**
 * @param {string} s
 * @return {string[]}
 */
var findRepeatedDnaSequences = function(s) {
    const L = 10; // 目标子串长度
    const n = s.length;
    
    // 如果字符串长度不够，直接返回空数组
    if (n <= L) return [];

    // seen: 记录出现过的子串
    const seen = new Set();
    // repeated: 记录重复出现的子串 (使用 Set 自动去重)
    const repeated = new Set();

    // 遍历所有可能的起始位置
    // i 的范围是从 0 到 n - 10
    for (let i = 0; i <= n - L; i++) {
        // 截取长度为 10 的子串
        const sub = s.substring(i, i + L);

        // 如果 seen 中已经有了这个子串，说明它重复了
        if (seen.has(sub)) {
            repeated.add(sub);
        } else {
            // 否则将其标记为已见
            seen.add(sub);
        }
    }

    // 将 Set 转换为数组返回
    return Array.from(repeated);
};