/**
 * @param {number[]} nums
 * @return {number}
 */
var firstMissingPositive = function(nums) {
    const n = nums.length;

    // 步骤1：原地交换，把数字放到正确的位置
    for (let i = 0; i < n; i++) {
        // 只要当前数字在 [1, n] 范围内，且没在正确的位置上，就一直交换
        while (
            nums[i] > 0 &&
            nums[i] <= n &&
            nums[nums[i] - 1] !== nums[i]
        ) {
            // 交换 nums[i] 和 nums[nums[i] - 1]
            const temp = nums[nums[i] - 1];
            nums[nums[i] - 1] = nums[i];
            nums[i] = temp;
        }
    }

    // 步骤2：遍历找第一个不匹配的位置
    for (let i = 0; i < n; i++) {
        if (nums[i] !== i + 1) {
            return i + 1;
        }
    }

    // 步骤3：如果 1~n 都存在，答案就是 n+1
    return n + 1;
};