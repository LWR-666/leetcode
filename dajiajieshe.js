/**
 * @param {number[]} nums - 代表每个房屋存放金额的非负整数数组
 * @return {number} - 能够偷窃到的最高金额
 */
var rob = function(nums) {
    // 边界情况处理
    if (!nums || nums.length === 0) {
        return 0;
    }
    if (nums.length === 1) {
        return nums[0];
    }

    // prev2 代表 dp[i-2] (偷到前前家的最大金额)
    let prev2 = 0; 
    // prev1 代表 dp[i-1] (偷到前一家的最大金额)
    let prev1 = 0; 

    // 遍历每一个房屋
    for (let i = 0; i < nums.length; i++) {
        // 状态转移方程：
        // 当前最大值 = max(不偷这家: prev1, 偷这家: prev2 + nums[i])
        let current = Math.max(prev1, prev2 + nums[i]);
        
        // 更新变量，向后移动一位
        prev2 = prev1;
        prev1 = current;
    }

    return prev1;
};