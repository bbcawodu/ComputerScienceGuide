import { describe, expect, it } from '@jest/globals';
import { performIterativeImplementationOfRecursion } from '../generalConvertRecursiveToIterative';

describe('performIterativeImplementationOfRecursion', () => {
  it('visits top-level elements in left-to-right order', () => {
    expect(performIterativeImplementationOfRecursion(['first', 'second', 'third'])).toEqual([
      'first',
      'second',
      'third',
    ]);
  });

  it('traverses nested structures in pre-order when an expander is supplied', () => {
    interface Node {
      readonly value: number;
      readonly children?: readonly Node[];
    }
    const root: Node = {
      value: 1,
      children: [
        { value: 2, children: [{ value: 4 }, { value: 5 }] },
        { value: 3, children: [{ value: 6 }] },
      ],
    };

    const result = performIterativeImplementationOfRecursion([root], (node) => node.children ?? []);
    expect(result.map((node) => node.value)).toEqual([1, 2, 4, 5, 3, 6]);
  });

  it('returns an empty array for an empty collection', () => {
    expect(performIterativeImplementationOfRecursion([])).toEqual([]);
  });
});
