/**
 * @param {string} s
 * @return {string}
 */
var longestDupSubstring = function(s) {
    const n = s.length;
    if (n < 2) return "";

    // 使用两个模数减少碰撞概率
    const mod1 = 10**9 + 7;
    const mod2 = 10**9 + 9;
    const base = 131;  // 也可以取 26 或 127

    // 预处理幂
    const pow1 = new Array(n + 1);
    const pow2 = new Array(n + 1);
    pow1[0] = 1;
    pow2[0] = 1;
    for (let i = 1; i <= n; i++) {
        pow1[i] = Number((BigInt(pow1[i-1]) * BigInt(base)) % BigInt(mod1));
        pow2[i] = Number((BigInt(pow2[i-1]) * BigInt(base)) % BigInt(mod2));
    }

    // 计算每个前缀哈希
    const pre1 = new Array(n + 1);
    const pre2 = new Array(n + 1);
    pre1[0] = 0;
    pre2[0] = 0;
    for (let i = 0; i < n; i++) {
        const code = s.charCodeAt(i) - 97 + 1; // 1-26
        pre1[i+1] = Number((BigInt(pre1[i]) * BigInt(base) + BigInt(code)) % BigInt(mod1));
        pre2[i+1] = Number((BigInt(pre2[i]) * BigInt(base) + BigInt(code)) % BigInt(mod2));
    }

    // 获取子串 [l, r) 的哈希对
    function getHash(l, r) {
        const len = r - l;
        const h1 = (BigInt(pre1[r]) - BigInt(pre1[l]) * BigInt(pow1[len])) % BigInt(mod1);
        const h2 = (BigInt(pre2[r]) - BigInt(pre2[l]) * BigInt(pow2[len])) % BigInt(mod2);
        return {
            h1: Number(h1 < 0 ? h1 + BigInt(mod1) : h1),
            h2: Number(h2 < 0 ? h2 + BigInt(mod2) : h2)
        };
    }

    let bestStart = -1;
    let bestLen = 0;

    // 检查是否存在长度为 len 的重复子串
    function check(len) {
        const seen = new Map(); // key: "h1,h2" -> 起始位置
        for (let i = 0; i + len <= n; i++) {
            const hash = getHash(i, i + len);
            const key = `${hash.h1},${hash.h2}`;
            if (seen.has(key)) {
                // 可能存在碰撞，做一下验证
                const prevStart = seen.get(key);
                if (s.substr(prevStart, len) === s.substr(i, len)) {
                    bestStart = prevStart;
                    bestLen = len;
                    return true;
                }
            } else {
                seen.set(key, i);
            }
        }
        return false;
    }

    // 二分查找最长长度
    let left = 1, right = n - 1;
    while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        if (check(mid)) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }

    if (bestStart === -1) return "";
    return s.substr(bestStart, bestLen);
};