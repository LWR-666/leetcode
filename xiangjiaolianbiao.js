/**
 * Definition for singly-linked list.
 * function ListNode(val) {
 *     this.val = val;
 *     this.next = null;
 * }
 */

/**
 * @param {ListNode} headA
 * @param {ListNode} headB
 * @return {ListNode}
 */
var getIntersectionNode = function(headA, headB) {
    let pA = headA;
    let pB = headB;

    while (pA !== pB) {
        // pA 走到 A 链表末尾，就去 B 链表头继续走
        pA = pA === null ? headB : pA.next;
        // pB 走到 B 链表末尾，就去 A 链表头继续走
        pB = pB === null ? headA : pB.next;
    }

    // 相遇时，pA/pB 要么是相交节点，要么是 null（无相交）
    return pA;
};