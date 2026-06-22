var MyCircularQueue = function(k) {
    this.capacity = k;
    this.queue = new Array(k);
    this.front = 0; // 队首元素的索引
    this.rear = 0;  // 下一个插入位置的索引
    this.count = 0; // 当前元素个数
};

/**
 * @param {number} value
 * @return {boolean}
 */
MyCircularQueue.prototype.enQueue = function(value) {
    if (this.isFull()) return false;
    this.queue[this.rear] = value;
    this.rear = (this.rear + 1) % this.capacity;
    this.count++;
    return true;
};

/**
 * @return {boolean}
 */
MyCircularQueue.prototype.deQueue = function() {
    if (this.isEmpty()) return false;
    // 队首元素出队，front 后移
    this.front = (this.front + 1) % this.capacity;
    this.count--;
    return true;
};

/**
 * @return {number}
 */
MyCircularQueue.prototype.Front = function() {
    if (this.isEmpty()) return -1;
    return this.queue[this.front];
};

/**
 * @return {number}
 */
MyCircularQueue.prototype.Rear = function() {
    if (this.isEmpty()) return -1;
    // 队尾元素是 rear 的前一个位置
    const rearIndex = (this.rear - 1 + this.capacity) % this.capacity;
    return this.queue[rearIndex];
};

/**
 * @return {boolean}
 */
MyCircularQueue.prototype.isEmpty = function() {
    return this.count === 0;
};

/**
 * @return {boolean}
 */
MyCircularQueue.prototype.isFull = function() {
    return this.count === this.capacity;
};