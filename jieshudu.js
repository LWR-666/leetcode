/**
 * @param {character[][]} board
 * @return {void} Do not return anything, modify board in-place instead.
 */
var solveSudoku = function(board) {
    // 检查数字 num 是否可以填入 (row, col)
    const isValid = (row, col, num) => {
        // 检查行
        for (let i = 0; i < 9; i++) {
            if (board[row][i] === num) return false;
        }
        // 检查列
        for (let i = 0; i < 9; i++) {
            if (board[i][col] === num) return false;
        }
        // 检查 3x3 宫
        const startRow = Math.floor(row / 3) * 3;
        const startCol = Math.floor(col / 3) * 3;
        for (let i = 0; i < 3; i++) {
            for (let j = 0; j < 3; j++) {
                if (board[startRow + i][startCol + j] === num) return false;
            }
        }
        return true;
    };

    // 回溯函数
    const backtrack = () => {
        for (let row = 0; row < 9; row++) {
            for (let col = 0; col < 9; col++) {
                // 找到空格
                if (board[row][col] === '.') {
                    // 尝试填入 1-9
                    for (let num = 1; num <= 9; num++) {
                        const charNum = num.toString();
                        if (isValid(row, col, charNum)) {
                            board[row][col] = charNum;
                            // 递归填下一个空格
                            if (backtrack()) {
                                return true;
                            }
                            // 回溯：撤销填入
                            board[row][col] = '.';
                        }
                    }
                    // 1-9 都试过了，都不行，返回 false
                    return false;
                }
            }
        }
        // 所有空格都填完了，返回 true
        return true;
    };

    backtrack();
};