/**
 * @param {number[][]} image
 * @param {number} sr
 * @param {number} sc
 * @param {number} color
 * @return {number[][]}
 */
var floodFill = function(image, sr, sc, color) {
    const oldColor = image[sr][sc];
    if (oldColor === color) return image; // 颜色相同，无需修改

    const m = image.length;
    const n = image[0].length;
    const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]]; // 上下左右

    const dfs = (i, j) => {
        // 越界或不是原始颜色，终止递归
        if (i < 0 || i >= m || j < 0 || j >= n || image[i][j] !== oldColor) {
            return;
        }
        // 修改为目标颜色
        image[i][j] = color;
        // 递归探索四个方向
        for (const [dx, dy] of dirs) {
            dfs(i + dx, j + dy);
        }
    };

    dfs(sr, sc);
    return image;
};