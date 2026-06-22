/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */

/**
 * @param {TreeNode} root
 * @return {number[]}
 */
var findFrequentTreeSum = function(root) {
    if (!root) return [];

    const freq = new Map();   // 和 -> 出现次数
    let maxFreq = 0;

    // 后序遍历计算子树和
    function dfs(node) {
        if (!node) return 0;
        const leftSum = dfs(node.left);
        const rightSum = dfs(node.right);
        const total = node.val + leftSum + rightSum;
        
        const count = (freq.get(total) || 0) + 1;
        freq.set(total, count);
        maxFreq = Math.max(maxFreq, count);
        
        return total;
    }

    dfs(root);

    // 收集出现次数等于 maxFreq 的和
    const result = [];
    for (const [sum, cnt] of freq) {
        if (cnt === maxFreq) result.push(sum);
    }
    return result;
};