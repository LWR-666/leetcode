/**
 * Definition for a binary tree node.
 * function TreeNode(val) {
 *     this.val = val;
 *     this.left = this.right = null;
 * }
 */

/**
 * @param {TreeNode} root
 * @param {TreeNode} p
 * @param {TreeNode} q
 * @return {TreeNode}
 */
var lowestCommonAncestor = function(root, p, q) {
    // 终止条件：遇到 null 或找到 p 或 q
    if (root === null || root === p || root === q) {
        return root;
    }
    
    // 在左子树中查找 p 和 q
    const left = lowestCommonAncestor(root.left, p, q);
    // 在右子树中查找 p 和 q
    const right = lowestCommonAncestor(root.right, p, q);
    
    // 如果左右子树都不为空，说明 p 和 q 分别位于当前节点的两侧，当前节点即为最近公共祖先
    if (left !== null && right !== null) {
        return root;
    }
    // 否则，返回非空的那一侧
    return left !== null ? left : right;
};