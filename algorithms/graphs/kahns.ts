export function buildGraph(numCourses: number, prerequisites: number[][]): Record<number, number[]> {
    const graph: Record<number, number[]> = {};

    for (let i = 0; i < numCourses; i++) {
        graph[i] = [];
    }

    for (const edge of prerequisites) {
        const course = edge[0];
        const prerequisite = edge[1];
        if (course === undefined || prerequisite === undefined) continue;
        const adj = (graph[prerequisite] ??= []);
        adj.push(course);
    }

    return graph;
}

export function runKahns(courseGraph: Record<number, number[]>): number[] {
    const indegrees: Record<number, number> = {};
    for (const node in courseGraph) {
        indegrees[node] = 0;
    }
    for (const node in courseGraph) {
        for (const neighbor of courseGraph[node] ?? []) {
            indegrees[neighbor] = (indegrees[neighbor] ?? 0) + 1;
        }
    }

    const traversalQueue: number[] = [];
    for (const node in courseGraph) {
        if (indegrees[node] === 0) {
            traversalQueue.push(Number(node));
        }
    }

    const ordering: number[] = [];
    while (traversalQueue.length > 0) {
        const top = traversalQueue.shift();
        if (top === undefined) continue;
        ordering.push(top);

        for (const neighbor of courseGraph[top] ?? []) {
            const nextIndegree = (indegrees[neighbor] ?? 0) - 1;
            indegrees[neighbor] = nextIndegree;
            if (nextIndegree === 0) {
                traversalQueue.push(neighbor);
            }
        }
    }

    return ordering;
}