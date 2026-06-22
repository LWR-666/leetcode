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
 * @param {number} key
 * @return {TreeNode}
 */
var deleteNode = function(root, key) {
    if (!root) return null;

    if (key < root.val) {
        root.left = deleteNode(root.left, key);
    } else if (key > root.val) {
        root.right = deleteNode(root.right, key);
    } else {
        // 找到要删除的节点
        // 情况1：没有左子节点
        if (!root.left) return root.right;
        // 情况2：没有右子节点
        if (!root.right) return root.left;
        // 情况3：有两个子节点，找到右子树的最小节点（后继）
        let minNode = root.right;
        while (minNode.left) {
            minNode = minNode.left;
        }
        root.val = minNode.val;
        root.right = deleteNode(root.right, minNode.val);
    }
    return root;
};