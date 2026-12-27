/**
 * Prefix-tree node holding child transitions keyed by single character.
 */
export class TrieNode {
  public children: Record<string, TrieNode>;
  public isFromInsertedWord: boolean;

  constructor() {
    this.children = {};
    this.isFromInsertedWord = false;
  }
}
