import type { Queue } from './Queue';
import { QueueNode } from './QueueNode';

/**
 * FIFO queue backed by a singly-linked list of {@link QueueNode} elements.
 *
 * Time: O(1) enqueue and dequeue; Space: O(n).
 */
export class LinkedListQueue<T> implements Queue<T> {
  private frontNode: QueueNode<T> | null;
  private endNode: QueueNode<T> | null;
  public size: number;

  constructor() {
    this.frontNode = null;
    this.endNode = null;
    this.size = 0;
  }

  public enqueue(element: T): void {
    const newNode = new QueueNode<T>(element);
    const oldEndNode = this.endNode;
    this.endNode = newNode;
    this.size += 1;

    if (!this.frontNode) {
      this.frontNode = newNode;
    }
    if (!oldEndNode) {
      return;
    }

    oldEndNode.next = newNode;
  }

  public dequeue(): T | null {
    if (!this.frontNode) {
      return null;
    }

    const oldFront = this.frontNode;
    this.frontNode = oldFront.next;
    this.size -= 1;
    if (!this.frontNode) {
      this.endNode = null;
    }

    return oldFront.value;
  }

  public get front(): T | null {
    return this.frontNode?.value ?? null;
  }

  public get end(): T | null {
    return this.endNode?.value ?? null;
  }

  public get isEmpty(): boolean {
    return this.size === 0;
  }
}
