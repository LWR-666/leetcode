/**
 * @param {number[]} nums
 * @param {number} k
 * @return {void} Do not return anything, modify nums in-place instead.
 */
var rotate = function(nums, k) {
    const n = nums.length;
    k %= n; // 简化轮转次数

    // 反转数组的 [start, end] 区间
    const reverse = (start, end) => {
        while (start < end) {
            [nums[start], nums[end]] = [nums[end], nums[start]];
            start++;
            end--;
        }
    };

    // 三次反转
    reverse(0, n - 1);   // 反转整个数组
    reverse(0, k - 1);   // 反转前 k 个元素
    reverse(k, n - 1);   // 反转后 n-k 个元素
};