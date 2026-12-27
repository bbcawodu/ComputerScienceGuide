/**
 * Internal singly-linked node storing an element for {@link LinkedListQueue}.
 */
export class QueueNode<T> {
  public next: QueueNode<T> | null;
  public value: T;

  constructor(val: T, next: QueueNode<T> | null = null) {
    this.value = val;
    this.next = next;
  }
}
