class MedianFinder {
    constructor() {
        // 大顶堆：存前半部分数据（较小的一半），堆顶是前半部分的最大值
        this.leftMaxHeap = [];
        // 小顶堆：存后半部分数据（较大的一半），堆顶是后半部分的最小值
        this.rightMinHeap = [];
    }

    // 堆上浮操作
    bubbleUp(heap, index, isMaxHeap) {
        while (index > 0) {
            const parentIndex = Math.floor((index - 1) / 2);
            const parent = heap[parentIndex];
            const current = heap[index];

            if (
                (isMaxHeap && parent >= current) ||
                (!isMaxHeap && parent <= current)
            ) break;

            // 交换父子节点
            [heap[parentIndex], heap[index]] = [current, parent];
            index = parentIndex;
        }
    }

    // 堆下沉操作
    bubbleDown(heap, index, isMaxHeap) {
        const len = heap.length;
        while (true) {
            let leftChildIdx = 2 * index + 1;
            let rightChildIdx = 2 * index + 2;
            let targetIdx = index;

            if (leftChildIdx < len) {
                if (
                    (isMaxHeap && heap[leftChildIdx] > heap[targetIdx]) ||
                    (!isMaxHeap && heap[leftChildIdx] < heap[targetIdx])
                ) {
                    targetIdx = leftChildIdx;
                }
            }

            if (rightChildIdx < len) {
                if (
                    (isMaxHeap && heap[rightChildIdx] > heap[targetIdx]) ||
                    (!isMaxHeap && heap[rightChildIdx] < heap[targetIdx])
                ) {
                    targetIdx = rightChildIdx;
                }
            }

            if (targetIdx === index) break;

            // 交换节点
            [heap[index], heap[targetIdx]] = [heap[targetIdx], heap[index]];
            index = targetIdx;
        }
    }

    // 向大顶堆添加元素
    pushToMaxHeap(num) {
        this.leftMaxHeap.push(num);
        this.bubbleUp(this.leftMaxHeap, this.leftMaxHeap.length - 1, true);
    }

    // 向小顶堆添加元素
    pushToMinHeap(num) {
        this.rightMinHeap.push(num);
        this.bubbleUp(this.rightMinHeap, this.rightMinHeap.length - 1, false);
    }

    // 从大顶堆弹出堆顶元素
    popFromMaxHeap() {
        const maxVal = this.leftMaxHeap[0];
        const lastVal = this.leftMaxHeap.pop();
        if (this.leftMaxHeap.length > 0) {
            this.leftMaxHeap[0] = lastVal;
            this.bubbleDown(this.leftMaxHeap, 0, true);
        }
        return maxVal;
    }

    // 从小顶堆弹出堆顶元素
    popFromMinHeap() {
        const minVal = this.rightMinHeap[0];
        const lastVal = this.rightMinHeap.pop();
        if (this.rightMinHeap.length > 0) {
            this.rightMinHeap[0] = lastVal;
            this.bubbleDown(this.rightMinHeap, 0, false);
        }
        return minVal;
    }

    addNum(num) {
        // 1. 先根据数值大小，决定加入哪个堆
        if (this.leftMaxHeap.length === 0 || num <= this.leftMaxHeap[0]) {
            this.pushToMaxHeap(num);
        } else {
            this.pushToMinHeap(num);
        }

        // 2. 平衡两个堆的大小，始终保持：
        // 大顶堆的元素数量要么等于小顶堆，要么比小顶堆多1个
        while (this.leftMaxHeap.length > this.rightMinHeap.length + 1) {
            const val = this.popFromMaxHeap();
            this.pushToMinHeap(val);
        }
        while (this.rightMinHeap.length > this.leftMaxHeap.length) {
            const val = this.popFromMinHeap();
            this.pushToMaxHeap(val);
        }
    }

    findMedian() {
        // 总数为奇数时，中位数是大顶堆的堆顶
        if (this.leftMaxHeap.length > this.rightMinHeap.length) {
            return this.leftMaxHeap[0];
        }
        // 总数为偶数时，中位数是两个堆顶的平均值
        return (this.leftMaxHeap[0] + this.rightMinHeap[0]) / 2;
    }
}