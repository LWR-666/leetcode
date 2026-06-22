/**
 * @param {string[]} words
 * @param {number} k
 * @return {string[]}
 */
var topKFrequent = function(words, k) {
    // 统计单词频率
    const freq = new Map();
    for (const word of words) {
        freq.set(word, (freq.get(word) || 0) + 1);
    }

    // 将单词按规则排序
    const uniqueWords = [...freq.keys()];
    uniqueWords.sort((a, b) => {
        const freqA = freq.get(a);
        const freqB = freq.get(b);
        if (freqA !== freqB) {
            // 频率高的在前
            return freqB - freqA;
        } else {
            // 频率相同，字典序升序
            return a.localeCompare(b);
        }
    });

    // 返回前 k 个
    return uniqueWords.slice(0, k);
};