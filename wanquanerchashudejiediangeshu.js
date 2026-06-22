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
 * @return {number}
 */
var countNodes = function(root) {
    if (!root) return 0;
    
    // 计算左子树高度
    let leftHeight = 0;
    let leftNode = root;
    while (leftNode) {
        leftHeight++;
        leftNode = leftNode.left;
    }
    
    // 计算右子树高度
    let rightHeight = 0;
    let rightNode = root;
    while (rightNode) {
        rightHeight++;
        rightNode = rightNode.right;
    }
    
    // 如果左右子树高度相等，说明是完全二叉树，节点数为 2^h - 1
    if (leftHeight === rightHeight) {
        return Math.pow(2, leftHeight) - 1;
    }
    
    // 否则递归计算左右子树节点数 + 1
    return 1 + countNodes(root.left) + countNodes(root.right);
};