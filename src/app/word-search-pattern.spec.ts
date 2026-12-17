import { buildWordSearchPattern } from './word-search-pattern';

function matches(phrase: string, word: string): boolean {
  return new RegExp(buildWordSearchPattern(phrase)).test(word);
}

describe('buildWordSearchPattern', () => {
  it('koir* täsmää koiraan ja koirakseen', () => {
    expect(matches('koir*', 'koira')).toBe(true);
    expect(matches('koir*', 'koiras')).toBe(true);
    expect(matches('koir*', 'koi')).toBe(false);
  });

  it('koir% täsmää vain yhden kirjaimen korvaukseen', () => {
    expect(matches('koir%', 'koira')).toBe(true);
    expect(matches('koir%', 'koiras')).toBe(false);
  });

  it('(k)uu ja k(v)tu toimivat villikortteina', () => {
    expect(matches('(k)uu', 'kuu')).toBe(true);
    expect(matches('(k)uu', 'puu')).toBe(true);
    expect(matches('(k)uu', 'auu')).toBe(false);
    expect(matches('k(v)tu', 'katu')).toBe(true);
    expect(matches('k(v)tu', 'kbtu')).toBe(false);
  });

  it('piste ja pelkkä sulku eivät ole operaattoreita', () => {
    expect(matches('koir.', 'koira')).toBe(false);
    expect(matches('koir.', 'koir.')).toBe(true);
    expect(() => matches('(', 'koira')).not.toThrow();
    expect(matches('(', 'koira')).toBe(false);
    expect(matches('(', '(')).toBe(true);
  });
});
