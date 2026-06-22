/**
 * @param {number[]} nums
 * @return {number}
 */
var maxProduct = function(nums) {
    if (nums.length === 0) return 0; // 边界情况：空数组（题目保证非空，可省略）
    
    let maxDP = nums[0]; // 以当前元素结尾的最大乘积
    let minDP = nums[0]; // 以当前元素结尾的最小乘积（处理负数）
    let result = nums[0]; // 全局最大乘积
    
    for (let i = 1; i < nums.length; i++) {
        const num = nums[i];
        // 临时保存之前的maxDP，避免被覆盖
        const tempMax = maxDP;
        
        // 计算新的maxDP：取三者最大值（当前数、前max*当前数、前min*当前数）
        maxDP = Math.max(num, tempMax * num, minDP * num);
        // 计算新的minDP：取三者最小值（当前数、前max*当前数、前min*当前数）
        minDP = Math.min(num, tempMax * num, minDP * num);
        
        // 更新全局最大乘积
        result = Math.max(result, maxDP);
    }
    
    return result;
};