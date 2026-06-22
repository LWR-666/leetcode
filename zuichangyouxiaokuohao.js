/**
 * @param {string} s
 * @return {number}
 */
var longestValidParentheses = function(s) {
    let maxLen = 0;
    // 栈底存一个初始边界 -1，方便计算长度
    const stack = [-1];

    for (let i = 0; i < s.length; i++) {
        if (s[i] === '(') {
            // 左括号，直接压入下标
            stack.push(i);
        } else {
            // 右括号，先弹出栈顶
            stack.pop();
            if (stack.length === 0) {
                // 栈空了，说明当前右括号无法匹配，更新边界
                stack.push(i);
            } else {
                // 栈不为空，计算当前有效长度
                const len = i - stack[stack.length - 1];
                maxLen = Math.max(maxLen, len);
            }
        }
    }

    return maxLen;
};