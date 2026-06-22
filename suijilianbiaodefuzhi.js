/**
 * Definition for a Node.
 * function Node(val, next, random) {
 *    this.val = val;
 *    this.next = next;
 *    this.random = random;
 * };
 */

/**
 * @param {Node} head
 * @return {Node}
 */
var copyRandomList = function(head) {
    if (!head) return null;

    // 第一步：建立原节点到新节点的映射
    const map = new Map();
    let curr = head;
    while (curr) {
        map.set(curr, new Node(curr.val));
        curr = curr.next;
    }

    // 第二步：设置新节点的 next 和 random 指针
    curr = head;
    while (curr) {
        const newNode = map.get(curr);
        newNode.next = curr.next ? map.get(curr.next) : null;
        newNode.random = curr.random ? map.get(curr.random) : null;
        curr = curr.next;
    }

    return map.get(head);
};