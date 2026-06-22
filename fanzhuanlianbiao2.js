/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} head
 * @param {number} left
 * @param {number} right
 * @return {ListNode}
 */
var reverseBetween = function(head, left, right) {
    const dummy = new ListNode();
    dummy.next = head;
    let prev = dummy;

    // 1. 找到反转区间的前驱节点（第 left-1 个节点）
    for (let i = 1; i < left; i++) {
        prev = prev.next;
    }

    const curr = prev.next;
    // 2. 头插法反转 right-left 次
    for (let i = 0; i < right - left; i++) {
        const next = curr.next;
        curr.next = next.next;
        next.next = prev.next;
        prev.next = next;
    }

    return dummy.next;
};