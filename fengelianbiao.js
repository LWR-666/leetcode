/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} head
 * @param {number} x
 * @return {ListNode}
 */
var partition = function(head, x) {
    // 两个虚拟头节点，分别存储小于x和大于等于x的节点
    const lessHead = new ListNode();
    const greaterHead = new ListNode();
    let less = lessHead;
    let greater = greaterHead;

    // 遍历原链表，将节点分到两个分区
    while (head) {
        if (head.val < x) {
            less.next = head;
            less = less.next;
        } else {
            greater.next = head;
            greater = greater.next;
        }
        head = head.next;
    }

    // 拼接两个链表：less 分区的尾节点连接 greater 分区的头节点
    less.next = greaterHead.next;
    // 将 greater 分区的尾节点 next 置为 null，避免循环
    greater.next = null;

    return lessHead.next;
};