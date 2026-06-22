/**
 * @param {number} numCourses
 * @param {number[][]} prerequisites
 * @return {number[]}
 */
var findOrder = function(numCourses, prerequisites) {
    // 1. 构建邻接表和入度数组
    const adj = new Array(numCourses).fill(null).map(() => []);
    const inDegree = new Array(numCourses).fill(0);

    for (const [course, pre] of prerequisites) {
        adj[pre].push(course); // pre -> course 建立一条边
        inDegree[course]++;    // course 的入度 +1
    }

    // 2. 初始化队列：入度为 0 的课程可以先学
    const queue = [];
    for (let i = 0; i < numCourses; i++) {
        if (inDegree[i] === 0) {
            queue.push(i);
        }
    }

    // 3. 拓扑排序并记录学习顺序
    const result = [];
    while (queue.length > 0) {
        const current = queue.shift();
        result.push(current);

        // 遍历当前课程的所有后继课程
        for (const nextCourse of adj[current]) {
            inDegree[nextCourse]--;
            if (inDegree[nextCourse] === 0) {
                queue.push(nextCourse);
            }
        }
    }

    // 4. 如果排好的课程数等于总课程数，返回结果；否则返回空数组
    return result.length === numCourses ? result : [];
};