/**
 * // Definition for a Node.
 * function Node(val, left, right, next) {
 *    this.val = val === undefined ? null : val;
 *    this.left = left === undefined ? null : left;
 *    this.right = right === undefined ? null : right;
 *    this.next = next === undefined ? null : next;
 * }
 */

/**
 * @param {Node} root
 * @return {Node}
 */
var connect = function(root) {
    if (root === null) return null;
    // 连接当前节点的左右子节点
    if (root.left) {
        root.left.next = root.right;
        // 如果当前节点有 next，则连接右子节点到 next 的左子节点
        if (root.next) {
            root.right.next = root.next.left;
        }
        // 递归处理左右子树
        connect(root.left);
        connect(root.right);
    }
    return root;
};