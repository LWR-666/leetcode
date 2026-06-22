/**
 * @param {string} s
 * @return {boolean}
 */
var validPalindrome = function(s) {
    // 辅助函数：判断字符串 s 在 [l, r] 区间内是否为回文
    const isPalindrome = (l, r) => {
        while (l < r) {
            if (s[l] !== s[r]) return false;
            l++;
            r--;
        }
        return true;
    };

    let left = 0, right = s.length - 1;
    while (left < right) {
        if (s[left] !== s[right]) {
            // 不相等时，尝试两种删除方式
            return isPalindrome(left + 1, right) || isPalindrome(left, right - 1);
        }
        left++;
        right--;
    }
    // 本身就是回文串
    return true;
};