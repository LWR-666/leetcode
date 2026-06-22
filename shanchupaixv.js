/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} head
 * @return {ListNode}
 */
var deleteDuplicates = function(head) {
    const dummy = new ListNode();
    dummy.next = head;
    let prev = dummy;
    let curr = head;

    while (curr) {
        // 如果当前节点与下一个节点值相同，说明需要删除重复节点
        if (curr.next && curr.val === curr.next.val) {
            const duplicateVal = curr.val;
            // 跳过所有值为 duplicateVal 的节点
            while (curr && curr.val === duplicateVal) {
                curr = curr.next;
            }
            // 将 prev 直接连接到 curr（此时 curr 已指向第一个非重复节点）
            prev.next = curr;
        } else {
            // 无重复，正常移动指针
            prev = curr;
            curr = curr.next;
        }
    }

    return dummy.next;
};