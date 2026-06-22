/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} head
 * @return {void} Do not return anything, modify head in-place instead.
 */
var reorderList = function(head) {
    if (!head || !head.next) return;

    // 1. 快慢指针找到链表中点
    let slow = head;
    let fast = head;
    while (fast && fast.next && fast.next.next) {
        slow = slow.next;
        fast = fast.next.next;
    }

    // 2. 反转后半部分链表
    let prev = null;
    let curr = slow.next;
    slow.next = null; // 断开前后两部分
    while (curr) {
        const next = curr.next;
        curr.next = prev;
        prev = curr;
        curr = next;
    }

    // 3. 交叉合并两个链表
    let first = head;
    let second = prev;
    while (second) {
        const next1 = first.next;
        const next2 = second.next;
        first.next = second;
        second.next = next1;
        first = next1;
        second = next2;
    }
};