// Stack Overflow Link: https://stackoverflow.com/questions/159590/convert-recursion-to-iteration
// In general, a good approach to converting a recursive algorithm into an iterative one is by
// pushing the parameters that would normally be passed to the recursive calls onto a stack.
// This can be seen as replacing the program call stack with a manually created one.
// Note: if you have more than one recursive call inside and you want to preserve the order
// of invocation, you have to push the objects to invoke in reverse order of invocation.

/**
 * Simulates recursive call-stack traversal iteratively by pushing child states in reverse order.
 *
 * Time: O(n) for the visited collection; Space: O(n) for the explicit stack.
 */
export function performIterativeImplementationOfRecursion<T>(
  collection: readonly T[],
  expand?: (item: T) => readonly T[],
): T[] {
  const stack: T[] = [];
  for (let i = collection.length - 1; i >= 0; i--) {
    const item = collection[i];
    if (item !== undefined) {
      stack.push(item);
    }
  }

  const visited: T[] = [];
  while (stack.length > 0) {
    const current = stack.pop();
    if (current === undefined) {
      continue;
    }

    visited.push(current);

    if (expand) {
      const children = expand(current);
      for (let i = children.length - 1; i >= 0; i--) {
        const child = children[i];
        if (child !== undefined) {
          stack.push(child);
        }
      }
    }
  }

  return visited;
}

// Reference: Stacks and Recursion Elimination
// (https://web.archive.org/web/20120227170843/http://cs.saddleback.edu/rwatkins/CS2B/Lab%20Exercises/Stacks%20and%20Recursion%20Lab.pdf)
