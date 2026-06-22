var RecentCounter = function() {
    this.queue = [];
};

/** 
 * @param {number} t
 * @return {number}
 */
RecentCounter.prototype.ping = function(t) {
    // 1. 将当前请求时间加入队列
    this.queue.push(t);

    // 2. 移除所有超出 [t-3000, t] 范围的请求
    while (this.queue[0] < t - 3000) {
        this.queue.shift();
    }

    // 3. 队列长度就是当前范围内的请求数
    return this.queue.length;
};