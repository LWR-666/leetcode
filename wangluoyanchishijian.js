/**
 * @param {number[][]} times
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
var networkDelayTime = function(times, n, k) {
    // 1. 构建邻接表
    const graph = new Map();
    for (let i = 1; i <= n; i++) {
        graph.set(i, []);
    }
    for (const [u, v, w] of times) {
        graph.get(u).push([v, w]);
    }

    // 2. 初始化距离数组，无穷大表示不可达
    const dist = new Array(n + 1).fill(Infinity);
    dist[k] = 0; // 起点到自己的距离为0

    // 3. 优先队列（小顶堆）：[当前节点, 到当前节点的距离]
    // 这里用数组模拟，每次取最小距离的节点
    const heap = [[k, 0]];

    while (heap.length > 0) {
        // 取出距离最小的节点（模拟堆）
        heap.sort((a, b) => a[1] - b[1]);
        const [u, currentDist] = heap.shift();

        // 如果当前距离比已知距离大，跳过
        if (currentDist > dist[u]) continue;

        // 遍历所有邻居
        for (const [v, w] of graph.get(u)) {
            if (dist[v] > dist[u] + w) {
                dist[v] = dist[u] + w;
                heap.push([v, dist[v]]);
            }
        }
    }

    // 4. 找到所有节点中最大的距离
    let maxTime = 0;
    for (let i = 1; i <= n; i++) {
        if (dist[i] === Infinity) return -1; // 有节点不可达
        maxTime = Math.max(maxTime, dist[i]);
    }

    return maxTime;
};