import type { Queue } from './Queue';

/**
 * FIFO queue backed by a monotonically indexed `Map` with head/tail pointers.
 *
 * Time: O(1) enqueue and dequeue; Space: O(n).
 */
export class MapPointerQueue<T> implements Queue<T> {
  private elements: Map<number, T>;
  private frontIndex: number;
  private nextElementIndex: number;

  private get endIndex(): number {
    return this.nextElementIndex - 1;
  }

  constructor() {
    this.elements = new Map<number, T>();
    this.frontIndex = 0;
    this.nextElementIndex = 0;
  }

  public enqueue(element: T): void {
    this.elements.set(this.nextElementIndex, element);
    this.nextElementIndex += 1;
  }

  public dequeue(): T | null {
    if (this.isEmpty) {
      return null;
    }

    const frontElement = this.elements.get(this.frontIndex);
    this.elements.delete(this.frontIndex);
    this.frontIndex += 1;

    if (this.isEmpty) {
      this.frontIndex = 0;
      this.nextElementIndex = 0;
    }

    return frontElement ?? null;
  }

  public get front(): T | null {
    return this.elements.get(this.frontIndex) ?? null;
  }

  public get end(): T | null {
    return this.elements.get(this.endIndex) ?? null;
  }

  public get size(): number {
    return this.endIndex - this.frontIndex + 1;
  }

  public get isEmpty(): boolean {
    return this.size === 0;
  }
}
