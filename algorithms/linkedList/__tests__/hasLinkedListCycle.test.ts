import { describe, expect, it } from '@jest/globals';
import { ListNode } from '../core/ListNode';
import { hasCycleConstantSpace, hasCycleNSpace } from '../hasLinkedListCycle';

describe('hasLinkedListCycle', () => {
  it('detects cycles in multi-node and two-node cyclic lists', () => {
    const n4 = new ListNode(-4);
    const n0 = new ListNode(0, n4);
    const n2 = new ListNode(2, n0);
    const n3 = new ListNode(3, n2);
    n4.next = n2;

    expect(hasCycleConstantSpace(n3)).toBe(true);
    expect(hasCycleNSpace(n3)).toBe(true);

    const a = new ListNode(1);
    const b = new ListNode(2, a);
    a.next = b;

    expect(hasCycleConstantSpace(a)).toBe(true);
    expect(hasCycleNSpace(a)).toBe(true);
  });

  it('returns false for acyclic and empty lists', () => {
    expect(hasCycleConstantSpace(null)).toBe(false);
    expect(hasCycleNSpace(null)).toBe(false);

    const single = new ListNode(1);
    expect(hasCycleConstantSpace(single)).toBe(false);
    expect(hasCycleNSpace(single)).toBe(false);
  });
});
