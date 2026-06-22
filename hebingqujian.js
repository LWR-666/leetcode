/**
 * @param {number[][]} intervals
 * @return {number[][]}
 */
var merge = function(intervals) {
    if (intervals.length === 0) return [];

    // 按区间起点升序排序
    intervals.sort((a, b) => a[0] - b[0]);

    const result = [];
    for (const interval of intervals) {
        // 结果为空，或当前区间与最后一个区间不重叠，直接加入
        if (result.length === 0 || result[result.length - 1][1] < interval[0]) {
            result.push(interval);
        } else {
            // 重叠，更新最后一个区间的右端点
            result[result.length - 1][1] = Math.max(result[result.length - 1][1], interval[1]);
        }
    }

    return result;
};