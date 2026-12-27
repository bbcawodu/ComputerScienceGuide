import { describe, expect, it } from '@jest/globals';
import { RandomListNode } from '../RandomListNode';

describe('RandomListNode', () => {
  it('initializes val, next, and random pointers with sensible defaults', () => {
    const empty = new RandomListNode();
    expect(empty.val).toBe(0);
    expect(empty.next).toBeNull();
    expect(empty.random).toBeNull();

    const target = new RandomListNode(7);
    const head = new RandomListNode(3, target, target);
    expect(head.val).toBe(3);
    expect(head.next).toBe(target);
    expect(head.random).toBe(target);
  });
});
