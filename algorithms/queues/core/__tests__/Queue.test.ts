import {
  QUEUE_IMPLEMENTATIONS,
  QUEUE_IMPLEMENTATION_NAMES,
  type Queue,
  type QueueImplementation,
} from '../Queue';
import { describe, expect, it } from '@jest/globals';

const executeQueueTests = (
  queueClassName: QueueImplementation,
  testSeedElements: readonly unknown[] = [12, 214, 1234, 12, 84, 89291, 1],
): void => {
  const queue: Queue<unknown> = new QUEUE_IMPLEMENTATIONS[queueClassName]<unknown>();
  let queueCount = 0;
  expect(queue.size).toBe(queueCount);
  expect(queue.isEmpty).toBe(true);

  for (const element of testSeedElements) {
    queue.enqueue(element);
    queueCount++;

    expect(queue.isEmpty).toBe(false);
    expect(queue.end).toBe(element);
    expect(queue.size).toBe(queueCount);
  }
  expect(queue.size).toBe(testSeedElements.length);
  expect(queue.isEmpty).toBe(testSeedElements.length === 0);
  expect(queue.front).toBe(testSeedElements[0] ?? null);
  expect(queue.end).toBe(testSeedElements[testSeedElements.length - 1] ?? null);

  const dequeuedElements: unknown[] = [];
  while (!queue.isEmpty) {
    const newElement = queue.dequeue();
    if (newElement === null) {
      throw new Error('Expected non-null element while draining non-empty queue');
    }
    queueCount--;

    expect(newElement).toBe(testSeedElements[testSeedElements.length - queueCount - 1]);
    expect(queue.size).toBe(queueCount);

    dequeuedElements.push(newElement);
  }
  expect(dequeuedElements).toEqual(testSeedElements);
  expect(queue.size).toBe(0);
  expect(queue.isEmpty).toBe(true);
};

describe('Queue', () => {
  for (const className of QUEUE_IMPLEMENTATION_NAMES) {
    describe(className, () => {
      it('should pass FIFO enqueue/dequeue invariants', () => {
        executeQueueTests(className);
        executeQueueTests(className, []);
        executeQueueTests(className, [210983, 213, 32]);
        executeQueueTests(className, [2]);
        executeQueueTests(className, [-1, 'apple', 'banana', {}, new Map()]);
      });
    });
  }
});
