/**
 * // Definition for a Node.
 * function Node(val, neighbors) {
 *    this.val = val === undefined ? 0 : val;
 *    this.neighbors = neighbors === undefined ? [] : neighbors;
 * };
 */

/**
 * @param {Node} node
 * @return {Node}
 */
var cloneGraph = function(node) {
    // 处理空图的情况
    if (!node) return null;

    // key: 原节点, value: 克隆节点
    const map = new Map();

    const dfs = (n) => {
        // 如果已经克隆过，直接返回克隆节点
        if (map.has(n)) {
            return map.get(n);
        }

        // 创建新节点
        const cloneNode = new Node(n.val);
        map.set(n, cloneNode);

        // 递归克隆所有邻居
        for (const neighbor of n.neighbors) {
            cloneNode.neighbors.push(dfs(neighbor));
        }

        return cloneNode;
    };

    return dfs(node);
};