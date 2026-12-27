import { describe, expect, it } from '@jest/globals';
import { buildGraph, runKahns } from '../kahns';

describe('kahns topological sort', () => {
  it('builds a directed prerequisite graph and produces a valid topological ordering', () => {
    const graph = buildGraph(4, [
      [1, 0],
      [2, 0],
      [3, 1],
      [3, 2],
    ]);
    const order = runKahns(graph);
    expect(order).toHaveLength(4);
    expect(order.indexOf(0)).toBeLessThan(order.indexOf(1));
    expect(order.indexOf(0)).toBeLessThan(order.indexOf(2));
    expect(order.indexOf(1)).toBeLessThan(order.indexOf(3));
    expect(order.indexOf(2)).toBeLessThan(order.indexOf(3));
  });

  it('returns fewer nodes than numCourses when a cycle exists', () => {
    const graph = buildGraph(2, [
      [0, 1],
      [1, 0],
    ]);
    expect(runKahns(graph)).toEqual([]);
  });
});
