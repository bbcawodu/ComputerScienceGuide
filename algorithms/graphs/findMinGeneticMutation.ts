/**
 * Minimum Genetic Mutation: BFS shortest path from startGene to endGene
 * where each single-character step must appear in the valid mutation bank.
 *
 * Time: O(B^2 * L) where B = bank.length + 1 and L = gene length (8); Space: O(B^2).
 */
function minMutation(startGene: string, endGene: string, bank: readonly string[]): number {
  const mutationsGraph = buildMutationGraphFromBank([startGene, ...bank]);
  const parents = bfsMutations(startGene, endGene, mutationsGraph);

  return parents.has(endGene) ? traceParents(startGene, endGene, parents) : -1;
}

function buildMutationGraphFromBank(bank: readonly string[]): Map<string, string[]> {
  const mutationGraph = new Map<string, string[]>();

  for (let i = 0; i < bank.length; i++) {
    const firstGene = bank[i];
    if (firstGene === undefined) continue;
    let adj = mutationGraph.get(firstGene);
    if (adj === undefined) {
      adj = [];
      mutationGraph.set(firstGene, adj);
    }

    for (let j = 0; j < bank.length; j++) {
      const secondGene = bank[j];
      if (i === j || secondGene === undefined) continue;

      if (findNucleotideDifference(firstGene, secondGene) === 1) {
        adj.push(secondGene);
      }
    }
  }

  return mutationGraph;
}

function findNucleotideDifference(startGene: string, endGene: string): number {
  let nucleotideDifference = 0;

  for (let i = 0; i < startGene.length; i++) {
    if (startGene[i] !== endGene[i]) {
      nucleotideDifference++;
    }
  }

  return nucleotideDifference;
}

function bfsMutations(
  startGene: string,
  endGene: string,
  mutationsGraph: ReadonlyMap<string, readonly string[]>,
): Map<string, string> {
  const parents = new Map<string, string>([[startGene, startGene]]);
  const traversalQueue: string[] = [startGene];

  while (traversalQueue.length > 0) {
    const currentGene = traversalQueue.shift();
    if (currentGene === undefined) continue;
    if (currentGene === endGene) {
      return parents;
    }

    const neighbors = mutationsGraph.get(currentGene) ?? [];
    for (const mutatedGene of neighbors) {
      if (!parents.has(mutatedGene)) {
        parents.set(mutatedGene, currentGene);
        traversalQueue.push(mutatedGene);
      }
    }
  }

  return parents;
}

function traceParents(
  startGene: string,
  endGene: string,
  parents: ReadonlyMap<string, string>,
): number {
  let mutationCount = 0;
  let currentGene = endGene;

  while (currentGene !== startGene) {
    const nextGene = parents.get(currentGene);
    if (nextGene === undefined) {
      return -1;
    }
    mutationCount++;
    currentGene = nextGene;
  }

  return mutationCount;
}

console.log(minMutation('AACCGGTT', 'AAACGGTA', ['AACCGGTA', 'AACCGCTA', 'AAACGGTA'])); // 2
console.log(minMutation('AACCGGTT', 'AACCGGTA', ['AACCGGTA'])); // 1
console.log(minMutation('AAAAACCC', 'AACCCCCC', ['AAAACCCC', 'AAACCCCC', 'AACCCCCC'])); // 3
