import { ListNode } from './ListNode';

/**
 * Linked-list node with an additional random pointer to any node in the list or null.
 */
export class RandomListNode extends ListNode {
  random: RandomListNode | null;
  override next: RandomListNode | null;

  constructor(
    val = 0,
    next: RandomListNode | null = null,
    random: RandomListNode | null = null,
  ) {
    super(val, next);
    this.next = next;
    this.random = random;
  }
}

/**
 * Prints each node's value alongside the value referenced by its random pointer.
 */
export const printRandomNodeList = (head: RandomListNode | null): void => {
  let currentNode: RandomListNode | null = head;
  while (currentNode !== null) {
    console.log(
      `Node value: ${currentNode.val}, Random points to: ${
        currentNode.random ? currentNode.random.val : 'null'
      }`,
    );
    currentNode = currentNode.next;
  }
};
