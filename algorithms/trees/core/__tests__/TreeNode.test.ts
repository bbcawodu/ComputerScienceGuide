import { describe, expect, it, jest } from '@jest/globals';
import { TreeNode, printTree } from '../TreeNode';

describe('TreeNode and printTree', () => {
  it('initializes val, left, and right with null/zero defaults', () => {
    const empty = new TreeNode();
    expect(empty.val).toBe(0);
    expect(empty.left).toBeNull();
    expect(empty.right).toBeNull();

    const left = new TreeNode(2);
    const right = new TreeNode(3);
    const root = new TreeNode(1, left, right);
    expect(root.val).toBe(1);
    expect(root.left).toBe(left);
    expect(root.right).toBe(right);
  });

  it('prints level-order values including null placeholders', () => {
    const spy = jest.spyOn(console, 'log').mockImplementation(() => undefined);
    const root = new TreeNode(1, null, new TreeNode(2));
    printTree(root);
    expect(spy).toHaveBeenCalledWith([1, null, 2]);
    spy.mockRestore();
  });
});
