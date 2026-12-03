
// Problem 203: Unique By Key

/**
 * Removes duplicate items from an array based on a key
 * returned by the provided selector function.
 *
 * Keeps the first occurrence of each unique key and
 * preserves the original order of retained items.
 *
 * Key comparison follows Set's SameValueZero semantics:
 * - NaN is equal to NaN.
 * - 0 and -0 are considered equal.
 * - Object keys are compared by reference.
 *
 * The original input array is never mutated.
 *
 * @param items - Readonly array of items.
 * @param getKey - Function that extracts a unique key.
 * @returns A new array containing unique items.
 *
 * Time Complexity: O(n) average.
 * Space Complexity: O(n).
 */
export function uniqueBy<T, K>(
  items: readonly T[],
  getKey: (item: T) => K,
): T[] {
  const seen = new Set<K>();
  const result: T[] = [];

  for (const item of items) {
    const key = getKey(item);

    if (seen.has(key)) {
      continue;
    }

    seen.add(key);
    result.push(item);
  }

  return result;
}
