import { filterByLength } from './filter-by-length';
import { MinimumPair } from './MinimumPair';

describe('filterByLength', () => {
  describe('word list', () => {
    const words = ['koira', 'kissa', 'kala', 'koira2'];

    it('returns everything when both bounds are empty', () => {
      expect(filterByLength(words, null, null)).toEqual(words);
      expect(filterByLength(words, undefined, undefined)).toEqual(words);
    });

    it('drops words shorter than min', () => {
      expect(filterByLength(words, 4, null)).toEqual(words);
      expect(filterByLength(words, 5, null)).toEqual(['koira', 'kissa', 'koira2']);
      expect(filterByLength(words, 6, null)).toEqual(['koira2']);
      expect(filterByLength(words, 7, null)).toEqual([]);
    });

    it('drops words longer than max', () => {
      expect(filterByLength(words, null, 5)).toEqual(['koira', 'kissa', 'kala']);
      expect(filterByLength(words, null, 3)).toEqual([]);
    });

    it('applies both bounds at once', () => {
      expect(filterByLength(words, 4, 5)).toEqual(words.filter((w) => w.length >= 4 && w.length <= 5));
    });

    it('returns an empty list when min is greater than max', () => {
      expect(filterByLength(words, 5, 3)).toEqual([]);
    });

    it('returns a copy, not the original array', () => {
      const copy = filterByLength(words, null, null);
      expect(copy).not.toBe(words);
    });
  });

  describe('minimum pairs', () => {
    const pairs: MinimumPair[] = [
      { word: 'koira', pair: 'koiraa', change: 'l->j' },
      { word: 'kala', pair: 'pala', change: 'k->p' },
      { word: 'kissa', pair: 'kissaa', change: 'a->aa' }
    ];

    it('returns everything when both bounds are empty', () => {
      expect(filterByLength(pairs, null, null)).toEqual(pairs);
    });

    it('keeps pairs where both words are within bounds', () => {
      expect(filterByLength(pairs, 5, null).map((p) => p.word)).toEqual(['koira', 'kissa']);
    });

    it('drops a pair when one of the words is too long', () => {
      expect(filterByLength(pairs, null, 5).map((p) => p.word)).toEqual(['kala']);
    });

    it('drops a pair when one of the words is too short', () => {
      expect(filterByLength(pairs, 5, null).length).toBe(2);
      expect(filterByLength(pairs, 6, null).length).toBe(0);
    });

    it('returns an empty list when min is greater than max', () => {
      expect(filterByLength(pairs, 6, 3)).toEqual([]);
    });
  });
});
