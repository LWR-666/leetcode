/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} head
 * @param {number} k
 * @return {ListNode}
 */
var reverseKGroup = function(head, k) {
    // 辅助函数：翻转 [head, tail) 之间的节点，返回新的头节点
    const reverse = (head, tail) => {
        let prev = null;
        let curr = head;
        while (curr !== tail) {
            const next = curr.next;
            curr.next = prev;
            prev = curr;
            curr = next;
        }
        return prev;
    };

    const dummy = new ListNode();
    dummy.next = head;
    let prev = dummy;

    while (head) {
        // 找到当前组的尾节点
        let tail = prev;
        for (let i = 0; i < k; i++) {
            tail = tail.next;
            // 如果不足 k 个节点，直接返回
            if (!tail) return dummy.next;
        }
        const next = tail.next; // 下一组的头节点

        // 翻转当前组
        const newHead = reverse(head, tail.next);
        // 连接前后链表
        prev.next = newHead;
        head.next = next;

        // 移动指针到下一组
        prev = head;
        head = next;
    }

    return dummy.next;
};