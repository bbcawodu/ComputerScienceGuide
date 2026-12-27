import { describe, expect, it } from '@jest/globals';
import { QueueNode } from '../QueueNode';

describe('QueueNode', () => {
  it('stores value and defaults next pointer to null', () => {
    const node = new QueueNode(42);
    expect(node.value).toBe(42);
    expect(node.next).toBeNull();
  });

  it('links to a provided next node', () => {
    const tail = new QueueNode('b');
    const head = new QueueNode('a', tail);
    expect(head.value).toBe('a');
    expect(head.next).toBe(tail);
  });
});
