/**
 * @param {number[][]} grid
 * @return {number}
 */
var maxAreaOfIsland = function(grid) {
    const m = grid.length;
    if (m === 0) return 0;
    const n = grid[0].length;
    let maxArea = 0;

    // 上下左右四个方向
    const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];

    const dfs = (i, j) => {
        // 越界或不是陆地，返回 0
        if (i < 0 || i >= m || j < 0 || j >= n || grid[i][j] === 0) {
            return 0;
        }
        // 标记为已访问
        grid[i][j] = 0;
        let area = 1;
        // 探索四个方向
        for (const [dx, dy] of dirs) {
            area += dfs(i + dx, j + dy);
        }
        return area;
    };

    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            if (grid[i][j] === 1) {
                const currentArea = dfs(i, j);
                maxArea = Math.max(maxArea, currentArea);
            }
        }
    }

    return maxArea;
};