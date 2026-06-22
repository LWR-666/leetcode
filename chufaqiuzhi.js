/**
 * @param {string[][]} equations
 * @param {number[]} values
 * @param {string[][]} queries
 * @return {number[]}
 */
var calcEquation = function(equations, values, queries) {
    // 并查集 parent: key=变量名, value=[父节点, 当前节点/父节点的值]
    const parent = new Map();

    // 查找函数，带路径压缩，同时更新权值
    const find = (x) => {
        if (!parent.has(x)) return null;

        // 路径压缩，递归更新权值
        const [p, val] = parent.get(x);
        if (p !== x) {
            const [root, rootVal] = find(p);
            parent.set(x, [root, val * rootVal]);
        }
        return parent.get(x);
    };

    // 初始化并查集
    for (let i = 0; i < equations.length; i++) {
        const [a, b] = equations[i];
        const v = values[i];

        // 如果变量不存在，初始化为自己，权值为1（自己/自己=1）
        if (!parent.has(a)) parent.set(a, [a, 1]);
        if (!parent.has(b)) parent.set(b, [b, 1]);

        const [rootA, valA] = find(a);
        const [rootB, valB] = find(b);

        // 合并两个集合，根据 a/b = v 建立关系
        if (rootA !== rootB) {
            parent.set(rootA, [rootB, v * valB / valA]);
        }
    }

    // 处理查询
    const res = [];
    for (const [c, d] of queries) {
        // 如果变量不存在，直接返回-1
        if (!parent.has(c) || !parent.has(d)) {
            res.push(-1.0);
            continue;
        }

        const [rootC, valC] = find(c);
        const [rootD, valD] = find(d);

        // 如果不在同一个连通分量，返回-1；否则用权值相除得到结果
        if (rootC !== rootD) {
            res.push(-1.0);
        } else {
            res.push(valC / valD);
        }
    }

    return res;
};