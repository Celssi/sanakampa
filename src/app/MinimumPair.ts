export type PairPosition = 'alku' | 'keski' | 'loppu';

export interface MinimumPair {
  word: string;
  pair: string;
  change: string;
  index?: number;
  position?: PairPosition;
}
