/**
 * @param {string} s
 * @return {boolean}
 */
var checkValidString = function(s) {
    // 记录当前可能的左括号数量的最小值和最大值
    let min = 0; // 把 * 都当成右括号或空串时，左括号的最小可能数量
    let max = 0; // 把 * 都当成左括号时，左括号的最大可能数量

    for (const c of s) {
        if (c === '(') {
            min++;
            max++;
        } else if (c === ')') {
            min--;
            max--;
        } else { // c === '*'
            min--; // * 当作 )，左括号减少
            max++; // * 当作 (，左括号增加
        }

        // 如果最大值小于0，说明即使把所有 * 都当成左括号，也不够匹配右括号，直接失败
        if (max < 0) return false;

        // 最小值不能小于0，因为左括号数量不可能为负
        if (min < 0) min = 0;
    }

    // 遍历结束后，只要左括号数量的最小值 <= 0 <= 最大值，就说明存在一种合法情况
    return min <= 0 && 0 <= max;
};