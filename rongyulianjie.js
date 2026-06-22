/**
 * @param {number[][]} edges
 * @return {number[]}
 */
var findRedundantConnection = function(edges) {
    const n = edges.length;
    // 初始化并查集：节点值是 1~n
    const parent = new Array(n + 1);
    for (let i = 0; i <= n; i++) {
        parent[i] = i;
    }

    // 带路径压缩的 find
    const find = (x) => {
        if (parent[x] !== x) {
            parent[x] = find(parent[x]);
        }
        return parent[x];
    };

    // 合并两个集合
    const union = (x, y) => {
        const rootX = find(x);
        const rootY = find(y);
        if (rootX === rootY) {
            // 两个节点已经连通，这条边就是冗余边
            return false;
        }
        // 合并
        parent[rootX] = rootY;
        return true;
    };

    // 遍历所有边，找到第一条（也是题目要求的最后出现的）冗余边
    for (const [u, v] of edges) {
        if (!union(u, v)) {
            return [u, v];
        }
    }

    return [];
};