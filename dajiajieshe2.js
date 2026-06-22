/**
 * @param {number[]} nums
 * @return {number}
 */
var rob = function(nums) {
    const n = nums.length;
    
    // 边界情况处理
    if (n === 0) return 0;
    if (n === 1) return nums[0];
    if (n === 2) return Math.max(nums[0], nums[1]);

    /**
     * 辅助函数：解决线性的打家劫舍问题
     * @param {number} start - 起始索引
     * @param {number} end - 结束索引 (包含)
     */
    const robLinear = (start, end) => {
        let prev2 = 0; // dp[i-2]
        let prev1 = 0; // dp[i-1]
        
        for (let i = start; i <= end; i++) {
            // 当前最大值 = max(不偷当前: prev1, 偷当前: prev2 + nums[i])
            let current = Math.max(prev1, prev2 + nums[i]);
            
            // 状态滚动更新
            prev2 = prev1;
            prev1 = current;
        }
        return prev1;
    };

    // 情况1：偷第1家，不偷最后一家 (范围 0 到 n-2)
    const case1 = robLinear(0, n - 2);
    
    // 情况2：不偷第1家，可以偷最后一家 (范围 1 到 n-1)
    const case2 = robLinear(1, n - 1);

    // 返回两种情况的最大值
    return Math.max(case1, case2);
};