// Problem 202: Generic Group By

export function groupBy<T, K>(
  items: readonly T[],
  getKey: (item: T) => K,
): Map<K, T[]> {
  const result = new Map<K, T[]>();

  for (const item of items) {
    const key = getKey(item);
    const existingGroup = result.get(key);

    if (existingGroup) {
      existingGroup.push(item);
    } else {
      result.set(key, [item]);
    }
  }

  return result;
}