/**
 * @param {number} num
 * @return {string}
 */
var intToRoman = function(num) {
    // 包含所有可能的罗马数字组合（从大到小）
    const values = [
        [1000, 'M'],
        [900, 'CM'],
        [500, 'D'],
        [400, 'CD'],
        [100, 'C'],
        [90, 'XC'],
        [50, 'L'],
        [40, 'XL'],
        [10, 'X'],
        [9, 'IX'],
        [5, 'V'],
        [4, 'IV'],
        [1, 'I']
    ];

    let result = '';
    for (const [value, symbol] of values) {
        // 重复减去当前值，直到 num 小于该值
        while (num >= value) {
            result += symbol;
            num -= value;
        }
        if (num === 0) break;
    }
    return result;
};