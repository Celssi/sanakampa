import { MinimumPair } from './MinimumPair';

export type LengthBounds = number | null | undefined;

function normalizeLength(value: LengthBounds): number | null {
  if (value === null || value === undefined) {
    return null;
  }
  const parsed = Number(value);
  return Number.isFinite(parsed) ? Math.floor(parsed) : null;
}

function isWithinBounds(word: string, min: number | null, max: number | null): boolean {
  if (min !== null && word.length < min) {
    return false;
  }
  if (max !== null && word.length > max) {
    return false;
  }
  return true;
}

function isMinimumPair(item: string | MinimumPair): item is MinimumPair {
  return typeof item !== 'string';
}

export function filterByLength(items: string[], min: LengthBounds, max: LengthBounds): string[];
export function filterByLength(items: MinimumPair[], min: LengthBounds, max: LengthBounds): MinimumPair[];
export function filterByLength<T extends string | MinimumPair>(items: T[], min: LengthBounds, max: LengthBounds): T[] {
  const minLen = normalizeLength(min);
  const maxLen = normalizeLength(max);

  if (minLen !== null && maxLen !== null && minLen > maxLen) {
    return [];
  }
  if (minLen === null && maxLen === null) {
    return [...items];
  }

  const pairs = items.filter(isMinimumPair);
  if (pairs.length > 0) {
    return items.filter(
      (item) => !isMinimumPair(item) || (isWithinBounds(item.word, minLen, maxLen) && isWithinBounds(item.pair, minLen, maxLen))
    ) as unknown as T[];
  }

  return (items as unknown as string[]).filter((word) => isWithinBounds(word, minLen, maxLen)) as unknown as T[];
}
