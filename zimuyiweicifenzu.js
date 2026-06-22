/**
 * @param {string[]} strs
 * @return {string[][]}
 */
var groupAnagrams = function(strs) {
    // 用一个 Map 来分组，key 是排序后的字符串，value 是同组的异位词数组
    const map = new Map();

    for (const str of strs) {
        // 把字符串按字母排序，作为异位词的唯一标识
        const key = str.split('').sort().join('');
        
        // 如果 key 不存在，就新建一个数组
        if (!map.has(key)) {
            map.set(key, []);
        }
        // 把当前字符串加入对应的组
        map.get(key).push(str);
    }

    // 把所有分组转成数组返回
    return Array.from(map.values());
};