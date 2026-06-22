/**
 * @param {number} numCourses
 * @param {number[][]} prerequisites
 * @return {boolean}
 */
var canFinish = function(numCourses, prerequisites) {
    // 1. 初始化邻接表和入度数组
    const adj = new Array(numCourses).fill(null).map(() => []);
    const inDegree = new Array(numCourses).fill(0);

    // 2. 构建图
    for (const [course, pre] of prerequisites) {
        adj[pre].push(course); // pre -> course 建立一条边
        inDegree[course]++;    // course 的入度 +1
    }

    // 3. 队列：入度为 0 的课程可以先学
    const queue = [];
    for (let i = 0; i < numCourses; i++) {
        if (inDegree[i] === 0) {
            queue.push(i);
        }
    }

    // 4. 拓扑排序
    let count = 0; // 统计已学课程数
    while (queue.length > 0) {
        const current = queue.shift();
        count++;

        // 遍历当前课程的所有后继课程
        for (const nextCourse of adj[current]) {
            inDegree[nextCourse]--; // 入度减1
            if (inDegree[nextCourse] === 0) {
                queue.push(nextCourse);
            }
        }
    }

    // 5. 如果学完的课程数等于总课程数，说明无环
    return count === numCourses;
};