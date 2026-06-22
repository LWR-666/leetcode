/**
 * @param {number[]} nums
 * @return {number}
 */
var lengthOfLIS = function(nums) {
    if (nums.length === 0) return 0;

    // dp[i] 表示以 nums[i] 结尾的最长递增子序列的长度
    const dp = new Array(nums.length).fill(1);
    
    let maxLen = 1; // 记录全局最大长度

    for (let i = 1; i < nums.length; i++) {
        // 遍历 i 之前的所有元素
        for (let j = 0; j < i; j++) {
            // 如果当前元素大于之前的某个元素，说明可以接在它后面
            if (nums[i] > nums[j]) {
                dp[i] = Math.max(dp[i], dp[j] + 1);
            }
        }
        // 更新全局最大值
        maxLen = Math.max(maxLen, dp[i]);
    }

    return maxLen;
};