/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var shortestSubarray = function(nums, k) {
    const n = nums.length;
    const prefix = new Array(n + 1).fill(0);
    // 计算前缀和
    for (let i = 0; i < n; i++) {
        prefix[i + 1] = prefix[i] + nums[i];
    }

    let minLen = Infinity;
    const deque = []; // 存储前缀和的索引，保持 prefix 单调递增

    for (let j = 0; j <= n; j++) {
        // 1. 检查队首，满足条件则更新长度并弹出
        while (deque.length && prefix[j] - prefix[deque[0]] >= k) {
            minLen = Math.min(minLen, j - deque[0]);
            deque.shift();
        }

        // 2. 保持队列单调递增，队尾元素大于等于当前前缀和则弹出
        while (deque.length && prefix[j] <= prefix[deque[deque.length - 1]]) {
            deque.pop();
        }

        // 3. 当前索引入队
        deque.push(j);
    }

    return minLen === Infinity ? -1 : minLen;
};