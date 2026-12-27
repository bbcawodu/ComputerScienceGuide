import { describe, expect, it } from '@jest/globals';
import { TrieNode } from '../TrieNode';

describe('TrieNode', () => {
  it('initializes with empty children map and non-terminal marker', () => {
    const node = new TrieNode();
    expect(node.children).toEqual({});
    expect(node.isFromInsertedWord).toBe(false);
  });
});
