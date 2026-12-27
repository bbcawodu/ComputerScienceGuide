/**
 * Clone Graph: returns a deep copy of a connected undirected graph.
 *
 * Time: O(V + E); Space: O(V).
 */

class _Node {
    val: number
    neighbors: _Node[]

    constructor(val?: number, neighbors?: _Node[]) {
        this.val = (val===undefined ? 0 : val)
        this.neighbors = (neighbors===undefined ? [] : neighbors)
    }
}


function cloneGraph(node: _Node | null): _Node | null {
    return cloneGraphDFS(node);
};

function cloneGraphBFS(node: _Node | null): _Node | null {
    if (!node) {
        return null;
    }

    const traverseQueue: _Node[] = [node];
    const clonesMap = new Map<_Node, _Node>();
    clonesMap.set(node, new _Node(node.val));

    while (traverseQueue.length) {
        const currentNode = traverseQueue.shift();
        if (!currentNode) {
            continue;
        }
        const currentClone = clonesMap.get(currentNode);
        if (!currentClone) {
            continue;
        }

        for (const neighbor of currentNode.neighbors) {
            let neighborClone = clonesMap.get(neighbor);
            if (!neighborClone) {
                neighborClone = new _Node(neighbor.val);
                clonesMap.set(neighbor, neighborClone);
                traverseQueue.push(neighbor);
            }

            currentClone.neighbors.push(neighborClone);
        }
    }

    return clonesMap.get(node) ?? null;
}

function cloneGraphDFS(node: _Node | null, clonesMap = new Map<_Node, _Node>()): _Node | null {
    if (!node) {
        return null;
    }

    let clonedNode = clonesMap.get(node);
    if (!clonedNode) {
        clonedNode = new _Node(node.val);
        clonesMap.set(node, clonedNode);
    }

    for (const neighbor of node.neighbors) {
        if (!clonesMap.has(neighbor)) {
            cloneGraphDFS(neighbor, clonesMap);
        }

        const neighborClone = clonesMap.get(neighbor);
        if (neighborClone) {
            clonedNode.neighbors.push(neighborClone);
        }
    }

    return clonedNode;
}

let node1 = new _Node(1);
let node2 = new _Node(2);
let node3 = new _Node(3);
let node4 = new _Node(4);

node1.neighbors.push(node2, node4);
node2.neighbors.push(node1, node3);
node3.neighbors.push(node2, node4);
node4.neighbors.push(node1, node3);

const clonedRoot = cloneGraph(node1);
function printGraph(node: _Node | null, visited = new Set()) {
    if (!node || visited.has(node)) {
        return;
    }

    visited.add(node);
    console.log(`Node ${node.val} with neighbors: ${node.neighbors.map(n => n.val).join(', ')}`);

    for (let neighbor of node.neighbors) {
        printGraph(neighbor, visited);
    }
}

printGraph(clonedRoot); // [[2,4],[1,3],[2,4],[1,3]]