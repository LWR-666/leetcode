/**
 * @param {number[][]} graph
 * @return {boolean}
 */
var isBipartite = function(graph) {
    const n = graph.length;
    // 0: 未染色, 1: 颜色A, -1: 颜色B
    const color = new Array(n).fill(0);

    for (let i = 0; i < n; i++) {
        // 已染色的节点跳过
        if (color[i] !== 0) continue;

        const queue = [i];
        color[i] = 1; // 初始染成颜色A

        while (queue.length > 0) {
            const u = queue.shift();
            // 遍历所有邻居
            for (const v of graph[u]) {
                if (color[v] === 0) {
                    // 未染色，染成相反颜色
                    color[v] = -color[u];
                    queue.push(v);
                } else if (color[v] === color[u]) {
                    // 邻居颜色相同，不是二分图
                    return false;
                }
            }
        }
    }

    return true;
};