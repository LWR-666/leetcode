class FreqStack {
    constructor() {
        this.freqMap = new Map();          // 记录每个值的频率
        this.freqStacks = new Map();       // 频率 -> 栈（数组），存储该频率的值
        this.maxFreq = 0;                  // 当前最大频率
    }

    push(val) {
        // 获取当前频率
        const freq = (this.freqMap.get(val) || 0) + 1;
        this.freqMap.set(val, freq);
        // 更新最大频率
        if (freq > this.maxFreq) {
            this.maxFreq = freq;
        }
        // 将值压入对应频率的栈
        if (!this.freqStacks.has(freq)) {
            this.freqStacks.set(freq, []);
        }
        this.freqStacks.get(freq).push(val);
    }

    pop() {
        // 从最大频率的栈中弹出
        const stack = this.freqStacks.get(this.maxFreq);
        const val = stack.pop();
        // 更新该值的频率
        const newFreq = this.maxFreq - 1;
        this.freqMap.set(val, newFreq);
        // 如果当前最大频率的栈空了，减少最大频率
        if (stack.length === 0) {
            this.maxFreq--;
        }
        return val;
    }
}