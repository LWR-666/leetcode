/**
 * @param {character[]} chars
 * @return {number}
 */
var compress = function(chars) {
    // write 指针：负责在原数组上写入压缩后的字符
    let write = 0;
    // read 指针：负责遍历原数组
    let read = 0;
    const n = chars.length;

    while (read < n) {
        // 当前字符
        let currentChar = chars[read];
        // 统计当前字符的连续出现次数
        let count = 0;

        // 统计连续重复字符的数量
        while (read < n && chars[read] === currentChar) {
            read++;
            count++;
        }

        // 先写入当前字符
        chars[write] = currentChar;
        write++;

        // 如果次数大于1，需要把次数拆分成字符写入数组
        if (count > 1) {
            // 把数字转成字符串，再逐个写入
            const countStr = count.toString();
            for (let c of countStr) {
                chars[write] = c;
                write++;
            }
        }
    }

    // write 就是压缩后数组的新长度
    return write;
};