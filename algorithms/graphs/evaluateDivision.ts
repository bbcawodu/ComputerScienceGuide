interface GraphEdge {
  readonly node: string;
  readonly weight: number;
}

type VariableGraph = Map<string, GraphEdge[]>;

function calcEquation(
  equations: readonly (readonly [string, string])[],
  values: readonly number[],
  queries: readonly (readonly [string, string])[],
): number[] {
  const variableGraph = buildVariableGraph(equations, values);
  const queryResults: number[] = [];

  for (const [numerator, denominator] of queries) {
    queryResults.push(dfs(numerator, denominator, variableGraph));
  }

  return queryResults;
}

function buildVariableGraph(
  equations: readonly (readonly [string, string])[],
  values: readonly number[],
): VariableGraph {
  const variablesGraph: VariableGraph = new Map();

  for (let i = 0; i < equations.length; i++) {
    const equation = equations[i];
    const value = values[i];
    if (!equation || value === undefined) {
      continue;
    }

    const [firstVariable, secondVariable] = equation;
    const forwardEdge: GraphEdge = { node: secondVariable, weight: value };
    const forwardList = variablesGraph.get(firstVariable);
    if (forwardList) {
      forwardList.push(forwardEdge);
    } else {
      variablesGraph.set(firstVariable, [forwardEdge]);
    }

    const reverseEdge: GraphEdge = { node: firstVariable, weight: 1 / value };
    const reverseList = variablesGraph.get(secondVariable);
    if (reverseList) {
      reverseList.push(reverseEdge);
    } else {
      variablesGraph.set(secondVariable, [reverseEdge]);
    }
  }

  return variablesGraph;
}

function dfs(
  start: string,
  end: string,
  variableGraph: VariableGraph,
  visited = new Set<string>(),
): number {
  const neighbors = variableGraph.get(start);
  if (!neighbors || !variableGraph.has(end)) {
    return -1;
  }
  if (start === end) {
    return 1;
  }

  visited.add(start);

  for (const neighbor of neighbors) {
    if (!visited.has(neighbor.node)) {
      const product = dfs(neighbor.node, end, variableGraph, visited);
      if (product !== -1) {
        return product * neighbor.weight;
      }
    }
  }

  return -1;
}

const equations1: readonly [string, string][] = [
  ['a', 'b'],
  ['b', 'c'],
];
const values1 = [2.0, 3.0];
const queries1: readonly [string, string][] = [
  ['a', 'c'],
  ['b', 'a'],
  ['a', 'e'],
  ['a', 'a'],
  ['x', 'x'],
];
console.log(calcEquation(equations1, values1, queries1));

const equations2: readonly [string, string][] = [
  ['a', 'b'],
  ['b', 'c'],
  ['bc', 'cd'],
];
const values2 = [1.5, 2.5, 5.0];
const queries2: readonly [string, string][] = [
  ['a', 'c'],
  ['c', 'b'],
  ['bc', 'cd'],
  ['cd', 'bc'],
];
console.log(calcEquation(equations2, values2, queries2));
