/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var subarraySum = function(nums, k) {
    const map = new Map();
    // 初始化前缀和为 0 出现 1 次，处理前缀和本身等于 k 的情况
    map.set(0, 1);
    let currentSum = 0;
    let count = 0;

    for (const num of nums) {
        currentSum += num;
        // 查找是否存在前缀和为 currentSum - k
        if (map.has(currentSum - k)) {
            count += map.get(currentSum - k);
        }
        // 更新当前前缀和的出现次数
        map.set(currentSum, (map.get(currentSum) || 0) + 1);
    }

    return count;
};