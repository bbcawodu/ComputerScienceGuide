import { describe, expect, it } from '@jest/globals';
import { Trie } from '../Trie';

describe('Trie', () => {
  it('inserts words and distinguishes exact matches from prefixes', () => {
    const trie = new Trie();
    trie.insert('apple');
    expect(trie.search('apple')).toBe(true);
    expect(trie.search('app')).toBe(false);
    expect(trie.startsWith('app')).toBe(true);

    trie.insert('app');
    expect(trie.search('app')).toBe(true);
    expect(trie.startsWith('banana')).toBe(false);
  });
});
