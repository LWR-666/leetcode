/**
 * @param {number} n
 * @return {number}
 */
var nthUglyNumber = function(n) {
    // dp[i] 表示第 i+1 个丑数
    const dp = new Array(n);
    dp[0] = 1; // 第一个丑数是1

    // 三个指针，分别对应乘以2、3、5的位置
    let p2 = 0, p3 = 0, p5 = 0;

    for (let i = 1; i < n; i++) {
        // 计算下一个可能的丑数
        const next2 = dp[p2] * 2;
        const next3 = dp[p3] * 3;
        const next5 = dp[p5] * 5;

        // 取最小值作为当前丑数
        dp[i] = Math.min(next2, next3, next5);

        // 移动对应指针（避免重复）
        if (dp[i] === next2) p2++;
        if (dp[i] === next3) p3++;
        if (dp[i] === next5) p5++;
    }

    return dp[n - 1];
};