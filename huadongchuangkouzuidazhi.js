/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
var maxSlidingWindow = function(nums, k) {
    const result = [];
    const deque = []; // 存储元素索引，保持队列中对应值单调递减

    for (let i = 0; i < nums.length; i++) {
        // 1. 移除队尾所有小于当前元素的索引
        while (deque.length && nums[deque[deque.length - 1]] <= nums[i]) {
            deque.pop();
        }
        // 2. 将当前索引加入队尾
        deque.push(i);

        // 3. 移除队首超出窗口左边界的索引
        while (deque[0] <= i - k) {
            deque.shift();
        }

        // 4. 窗口形成后，队首元素即为当前窗口最大值
        if (i >= k - 1) {
            result.push(nums[deque[0]]);
        }
    }

    return result;
};