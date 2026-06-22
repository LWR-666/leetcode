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
var findMode = function(root) {
    let result = [];
    let maxCount = 0;
    let currentCount = 0;
    let prevVal = null;
    
    function inorder(node) {
        if (!node) return;
        inorder(node.left);
        
        // 处理当前节点
        if (prevVal !== null && node.val === prevVal) {
            currentCount++;
        } else {
            currentCount = 1;
        }
        
        if (currentCount > maxCount) {
            maxCount = currentCount;
            result = [node.val];
        } else if (currentCount === maxCount) {
            result.push(node.val);
        }
        
        prevVal = node.val;
        inorder(node.right);
    }
    
    inorder(root);
    return result;
};