/**
 * @param {character[]} s
 * @return {void} Do not return anything, modify s in-place instead.
 */
var reverseString = function(s) {
    // 定义左右指针
    let left = 0;
    let right = s.length - 1;

    // 双指针向中间靠拢，交换字符
    while (left < right) {
        // 交换左右指针指向的字符
        [s[left], s[right]] = [s[right], s[left]];
        left++;
        right--;
    }
};