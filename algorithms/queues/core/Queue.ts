import { LinkedListQueue } from './LinkedListQueue';
import { MapPointerQueue } from './MapPointerQueue';

/**
 * Generic First-In, First-Out (FIFO) queue contract.
 */
export interface Queue<T> {
  readonly size: number;
  enqueue: (element: T) => void;
  dequeue: () => T | null;
  readonly front: T | null;
  readonly end: T | null;
  readonly isEmpty: boolean;
}

/** Supported concrete {@link Queue} implementation identifiers. */
export type QueueImplementation = 'MapPointerQueue' | 'LinkedListQueue';

/** Registry mapping queue implementation identifiers to their constructors. */
export const QUEUE_IMPLEMENTATIONS: Readonly<Record<QueueImplementation, new <T>() => Queue<T>>> = {
  MapPointerQueue,
  LinkedListQueue,
};

/** Ordered list of all available {@link QueueImplementation} names. */
export const QUEUE_IMPLEMENTATION_NAMES: readonly QueueImplementation[] = [
  'MapPointerQueue',
  'LinkedListQueue',
];

export { LinkedListQueue, MapPointerQueue };
