import { describe, expect, it } from '@jest/globals';
import { LinkedListQueue } from '../LinkedListQueue';

describe('LinkedListQueue', () => {
  it('returns null when dequeuing from an empty queue and preserves FIFO order', () => {
    const queue = new LinkedListQueue<number>();
    expect(queue.dequeue()).toBeNull();
    expect(queue.front).toBeNull();
    expect(queue.end).toBeNull();

    queue.enqueue(10);
    queue.enqueue(20);
    expect(queue.front).toBe(10);
    expect(queue.end).toBe(20);
    expect(queue.dequeue()).toBe(10);
    expect(queue.dequeue()).toBe(20);
    expect(queue.isEmpty).toBe(true);
  });
});
