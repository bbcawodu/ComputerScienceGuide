import { describe, expect, it } from '@jest/globals';
import { MapPointerQueue } from '../MapPointerQueue';

describe('MapPointerQueue', () => {
  it('returns null when empty and resets indices after draining', () => {
    const queue = new MapPointerQueue<string>();
    expect(queue.dequeue()).toBeNull();
    expect(queue.isEmpty).toBe(true);

    queue.enqueue('first');
    queue.enqueue('second');
    expect(queue.size).toBe(2);
    expect(queue.dequeue()).toBe('first');
    expect(queue.dequeue()).toBe('second');
    expect(queue.isEmpty).toBe(true);
    expect(queue.front).toBeNull();
  });
});
