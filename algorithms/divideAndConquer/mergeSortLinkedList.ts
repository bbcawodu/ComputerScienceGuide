/**
 * Sort List: sorts a singly linked list in O(n log n) time using top-down merge sort.
 */

class ListNode {
  val: number;
  next: ListNode | null;
  constructor(val = 0, next: ListNode | null = null) {
    this.val = val;
    this.next = next;
  }
}

function sortList(head: ListNode | null): ListNode | null {
  if (!head || !head.next) {
    return head;
  }

  let slow: ListNode | null = head;
  let fast: ListNode | null = head;
  let prev: ListNode | null = null;
  while (fast && fast.next && slow) {
    prev = slow;
    slow = slow.next;
    fast = fast.next.next;
  }
  if (prev) {
    prev.next = null;
  }

  const sortedFirstHead = sortList(head);
  const sortedSecondHead = sortList(slow);
  return merge(sortedFirstHead, sortedSecondHead);
}

function merge(firstHead: ListNode | null, secondHead: ListNode | null): ListNode | null {
  const dummy = new ListNode();
  let tail: ListNode = dummy;
  let left = firstHead;
  let right = secondHead;

  while (left && right) {
    if (left.val < right.val) {
      tail.next = left;
      left = left.next;
    } else {
      tail.next = right;
      right = right.next;
    }
    tail = tail.next;
  }

  tail.next = left ?? right;
  return dummy.next;
}

let head: ListNode | null = new ListNode(4, new ListNode(2, new ListNode(1, new ListNode(3))));
console.log(sortList(head));

head = new ListNode(-1, new ListNode(5, new ListNode(3, new ListNode(4, new ListNode(0)))));
console.log(sortList(head));

head = null;
console.log(sortList(head));
