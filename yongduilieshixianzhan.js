var MyStack = function() {
    this.queue1 = []; // 主队列，始终存储栈的元素，队首是栈顶
    this.queue2 = []; // 辅助队列，用于 push 时调整顺序
};

/** 
 * @param {number} x
 * @return {void}
 */
MyStack.prototype.push = function(x) {
    // 1. 把新元素加入空的 queue2
    this.queue2.push(x);
    // 2. 把 queue1 的所有元素依次转移到 queue2
    while (this.queue1.length > 0) {
        this.queue2.push(this.queue1.shift());
    }
    // 3. 交换 queue1 和 queue2，此时 queue1 的队首就是栈顶
    [this.queue1, this.queue2] = [this.queue2, this.queue1];
};

/**
 * @return {number}
 */
MyStack.prototype.pop = function() {
    return this.queue1.shift();
};

/**
 * @return {number}
 */
MyStack.prototype.top = function() {
    return this.queue1[0];
};

/**
 * @return {boolean}
 */
MyStack.prototype.empty = function() {
    return this.queue1.length === 0;
};