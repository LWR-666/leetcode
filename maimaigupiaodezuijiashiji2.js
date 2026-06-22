/**
 * @param {number[]} prices
 * @return {number}
 */
var maxProfit = function(prices) {
    let maxProfit = 0;
    // 遍历所有相邻两天的价格差
    for (let i = 1; i < prices.length; i++) {
        const diff = prices[i] - prices[i - 1];
        // 只要价格上涨，就把差价加入总利润
        if (diff > 0) {
            maxProfit += diff;
        }
    }
    return maxProfit;
};