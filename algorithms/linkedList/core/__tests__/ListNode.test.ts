import { describe, expect, it } from '@jest/globals';
import { ListNode, buildLinkedList } from '../ListNode';

describe('ListNode and buildLinkedList', () => {
  it('constructs a ListNode with defaults and explicit links', () => {
    const tail = new ListNode(5);
    const head = new ListNode(1, tail);
    expect(head.val).toBe(1);
    expect(head.next).toBe(tail);
    expect(new ListNode().val).toBe(0);
    expect(new ListNode().next).toBeNull();
  });

  it('builds a linked list preserving all values including zero', () => {
    const head = buildLinkedList([1, 0, 2, 3]);
    expect(head?.val).toBe(1);
    expect(head?.next?.val).toBe(0);
    expect(head?.next?.next?.val).toBe(2);
    expect(head?.next?.next?.next?.val).toBe(3);
    expect(head?.next?.next?.next?.next).toBeNull();
  });

  it('returns null for an empty input array', () => {
    expect(buildLinkedList([])).toBeNull();
  });
});
