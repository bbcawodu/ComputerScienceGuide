/**
 * Singly-linked list node storing an integer value and pointer to the next node.
 */
export class ListNode {
  val: number;
  next: ListNode | null;

  constructor(val = 0, next: ListNode | null = null) {
    this.val = val;
    this.next = next;
  }
}

/**
 * Builds a singly-linked list from an array of numbers and returns the head node.
 */
export const buildLinkedList = (numbers: readonly number[]): ListNode | null => {
  const first = numbers[0];
  if (first === undefined) {
    return null;
  }

  const head = new ListNode(first, null);
  let previous = head;

  for (let i = 1; i < numbers.length; i++) {
    const value = numbers[i];
    if (value === undefined) {
      break;
    }
    const current = new ListNode(value, null);
    previous.next = current;
    previous = current;
  }

  return head;
};

/**
 * Prints the values of a singly-linked list from head to tail.
 */
export const printNodes = (head: ListNode | null): void => {
  let current = head;
  const nodes: number[] = [];

  while (current) {
    nodes.push(current.val);
    current = current.next;
  }

  console.log(`Nodes: ${nodes}`);
};
