/**
 * @param {number[]} prices
 * @return {number}
 */
var maxProfit = function(prices) {
    const n = prices.length;
    if (n <= 1) return 0;

    // left[i] 表示从 0~i 天，一次交易的最大利润
    const left = new Array(n).fill(0);
    let minPrice = prices[0];
    for (let i = 1; i < n; i++) {
        minPrice = Math.min(minPrice, prices[i]);
        left[i] = Math.max(left[i - 1], prices[i] - minPrice);
    }

    // right[i] 表示从 i~n-1 天，一次交易的最大利润
    const right = new Array(n).fill(0);
    let maxPrice = prices[n - 1];
    for (let i = n - 2; i >= 0; i--) {
        maxPrice = Math.max(maxPrice, prices[i]);
        right[i] = Math.max(right[i + 1], maxPrice - prices[i]);
    }

    // 找一个分割点 i，左右各一次交易，利润和最大
    let maxProfit = 0;
    for (let i = 0; i < n; i++) {
        maxProfit = Math.max(maxProfit, left[i] + right[i]);
    }

    return maxProfit;
};