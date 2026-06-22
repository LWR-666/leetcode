/**
 * @param {string} s
 * @param {number} numRows
 * @return {string}
 */
var convert = function(s, numRows) {
    // 边界情况：只有一行时直接返回原字符串
    if (numRows === 1) return s;

    // 创建 numRows 个数组，分别存储每一行的字符
    const rows = new Array(numRows).fill().map(() => []);
    let row = 0;
    let goingDown = false;

    for (const c of s) {
        rows[row].push(c);
        // 到达第一行或最后一行时，反转方向
        if (row === 0 || row === numRows - 1) {
            goingDown = !goingDown;
        }
        // 根据方向更新行号
        row += goingDown ? 1 : -1;
    }

    // 拼接所有行的字符
    return rows.flat().join('');
};