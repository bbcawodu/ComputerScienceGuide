import { TrieNode } from './TrieNode';

/**
 * Prefix tree supporting O(m) insertion, exact lookup, and prefix matching for strings of length m.
 */
export class Trie {
  private root: TrieNode;

  constructor() {
    this.root = new TrieNode();
  }

  public insert(word: string): void {
    let currentNode = this.root;

    for (const char of word) {
      let nextNode = currentNode.children[char];
      if (!nextNode) {
        nextNode = new TrieNode();
        currentNode.children[char] = nextNode;
      }

      currentNode = nextNode;
    }

    currentNode.isFromInsertedWord = true;
  }

  public search(word: string): boolean {
    let currentNode = this.root;

    for (const char of word) {
      const nextNode = currentNode.children[char];
      if (!nextNode) {
        return false;
      }

      currentNode = nextNode;
    }

    return currentNode.isFromInsertedWord;
  }

  public startsWith(prefix: string): boolean {
    let currentNode = this.root;

    for (const char of prefix) {
      const nextNode = currentNode.children[char];
      if (!nextNode) {
        return false;
      }

      currentNode = nextNode;
    }

    return true;
  }
}
