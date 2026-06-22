/**
 * @param {number[]} nums
 * @return {number}
 */
var findPeakElement = function(nums) {
    let left = 0;
    let right = nums.length - 1;

    while (left < right) {
        const mid = Math.floor((left + right) / 2);
        if (nums[mid] < nums[mid + 1]) {
            // 上升段，峰值在右边
            left = mid + 1;
        } else {
            // 下降段，峰值在左边（包括 mid 本身）
            right = mid;
        }
    }

    // left == right，即为峰值位置
    return left;
};