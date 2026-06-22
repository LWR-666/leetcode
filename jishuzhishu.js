/**
 * @param {number} n
 * @return {number}
 */
var countPrimes = function(n) {
    if (n <= 2) return 0;
    
    // 初始化布尔数组，默认所有数都是质数
    const isPrime = new Array(n).fill(true);
    isPrime[0] = false; // 0 不是质数
    isPrime[1] = false; // 1 不是质数
    
    // 埃拉托斯特尼筛法
    const limit = Math.sqrt(n);
    for (let i = 2; i <= limit; i++) {
        if (isPrime[i]) {
            // 从 i*i 开始标记，因为更小的倍数已经被之前的质数标记过了
            for (let j = i * i; j < n; j += i) {
                isPrime[j] = false;
            }
        }
    }
    
    // 统计质数的个数
    let count = 0;
    for (let i = 2; i < n; i++) {
        if (isPrime[i]) count++;
    }
    return count;
};