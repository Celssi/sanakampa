/** Consonant class used by the (k) wildcard. */
export const CONSONANTS = '[b-df-hj-np-tv-z]';

/** Vowel class used by the (v) wildcard (any char that is not a consonant). */
export const VOWELS = '(?![b-df-hj-np-tv-z]).';

const STAR = '\u0000STAR\u0000';
const PCT = '\u0000PCT\u0000';
const K = '\u0000K\u0000';
const V = '\u0000V\u0000';

/**
 * Build an anchored RegExp pattern from a search phrase.
 * Wildcards *, %, (k) and (v) stay operators; other regex metacharacters are literals.
 */
export function buildWordSearchPattern(searchPhrase: string): string {
  const escaped = searchPhrase
    .replace(/\*/g, STAR)
    .replace(/%/g, PCT)
    .replace(/\(k\)/g, K)
    .replace(/\(v\)/g, V)
    .replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    .replaceAll(STAR, '.*')
    .replaceAll(PCT, '.')
    .replaceAll(K, CONSONANTS)
    .replaceAll(V, VOWELS);

  return `^${escaped}$`;
}
