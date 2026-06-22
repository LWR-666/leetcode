/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var findKthLargest = function(nums, k) {
    // 转换为求第 (n - k) 个最小元素，方便索引处理
    const targetIndex = nums.length - k;

    const quickSelect = (left, right) => {
        // 随机选择基准元素，避免最坏情况
        const pivotIdx = Math.floor(Math.random() * (right - left + 1)) + left;
        // 将基准元素移到末尾
        [nums[pivotIdx], nums[right]] = [nums[right], nums[pivotIdx]];
        const pivot = nums[right];

        // 分区：小于等于 pivot 的放左边，大于的放右边
        let partitionIdx = left;
        for (let i = left; i < right; i++) {
            if (nums[i] <= pivot) {
                [nums[partitionIdx], nums[i]] = [nums[i], nums[partitionIdx]];
                partitionIdx++;
            }
        }
        // 将基准元素放回正确位置
        [nums[partitionIdx], nums[right]] = [nums[right], nums[partitionIdx]];

        // 判断目标位置在哪个分区
        if (partitionIdx === targetIndex) {
            return nums[partitionIdx];
        } else if (partitionIdx < targetIndex) {
            // 目标在右边分区，递归处理右边
            return quickSelect(partitionIdx + 1, right);
        } else {
            // 目标在左边分区，递归处理左边
            return quickSelect(left, partitionIdx - 1);
        }
    };

    return quickSelect(0, nums.length - 1);
};