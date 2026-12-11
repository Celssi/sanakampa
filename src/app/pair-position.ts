import { PairPosition } from './MinimumPair';

/** Laskee sanan alkuperäisen indeksin paikaksi: alku, keski tai loppu. */
export function pairPosition(word: string, index: number, length: number): PairPosition {
  if (index === 0) {
    return 'alku';
  }

  if (length > 0 && index === length - 1) {
    return 'loppu';
  }

  return 'keski';
}
