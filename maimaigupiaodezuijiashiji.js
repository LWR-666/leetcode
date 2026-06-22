/**
 * @param {number[]} prices
 * @return {number}
 */
var maxProfit = function(prices) {
    let minPrice = Infinity; // 记录到当前为止的最低买入价
    let maxProfit = 0;      // 记录最大利润

    for (const price of prices) {
        // 更新最低买入价
        if (price < minPrice) {
            minPrice = price;
        } else {
            // 计算当前卖出能获得的利润，并更新最大利润
            maxProfit = Math.max(maxProfit, price - minPrice);
        }
    }

    return maxProfit;
};