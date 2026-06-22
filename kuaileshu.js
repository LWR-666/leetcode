/**
 * @param {number} n
 * @return {boolean}
 */
var isHappy = function(n) {
    // 辅助函数：计算数字各位的平方和
    const getNext = (x) => {
        let sum = 0;
        while (x > 0) {
            let d = x % 10;
            sum += d * d;
            x = Math.floor(x / 10);
        }
        return sum;
    };

    const seen = new Set();
    while (n !== 1 && !seen.has(n)) {
        seen.add(n);
        n = getNext(n);
    }

    return n === 1;
};