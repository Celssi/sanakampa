import { signal, WritableSignal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { pairPosition } from './pair-position';
import { MinimumPair } from './MinimumPair';
import { ResultsListComponent } from './results-list/results-list.component';

describe('pairPosition', () => {
  it('palauttaa alku-indeksillä', () => {
    expect(pairPosition('kuva', 0, 4)).toBe('alku');
  });

  it('palauttaa loppu-indeksillä', () => {
    expect(pairPosition('kuva', 3, 4)).toBe('loppu');
  });

  it('palauttaa keski-indeksillä', () => {
    expect(pairPosition('kuva', 2, 4)).toBe('keski');
  });

  it('palauttaa alku-yhden kirjaimisen sanan kohdalla', () => {
    expect(pairPosition('a', 0, 1)).toBe('alku');
  });
});

describe('ResultsListComponent', () => {
  const alku: MinimumPair = { word: 'kuva', pair: 'kova', change: 'u->o', index: 0, position: 'alku' };
  const keski: MinimumPair = { word: 'kuva', pair: 'kuka', change: 'v->k', index: 2, position: 'keski' };
  const loppu: MinimumPair = { word: 'kuva', pair: 'kuvat', change: 'a->t', index: 3, position: 'loppu' };

  function createComponent(pairs: MinimumPair[]): ResultsListComponent {
    TestBed.configureTestingModule({ imports: [ResultsListComponent] });
    const fixture = TestBed.createComponent(ResultsListComponent);
    const component = fixture.componentInstance as unknown as { minimumPairs: WritableSignal<MinimumPair[]> };
    component.minimumPairs = signal(pairs);
    return fixture.componentInstance;
  }

  it('näyttää oletuksena kaikki parit', () => {
    const component = createComponent([alku, keski, loppu]);
    expect(component.filteredPairs()).toEqual([alku, keski, loppu]);
  });

  it('suodattaa vain sanaa alusta alkavat parit', () => {
    const component = createComponent([alku, keski, loppu]);
    component.selectPosition('alku');
    expect(component.filteredPairs()).toEqual([alku]);
  });

  it('suodattaa keski- ja loppupaikan', () => {
    const component = createComponent([alku, keski, loppu]);
    component.selectPosition('keski');
    expect(component.filteredPairs()).toEqual([keski]);
    component.selectPosition('loppu');
    expect(component.filteredPairs()).toEqual([loppu]);
  });

  it('laskee paikan indeksistä, jos paikkaa ei ole tallennettu', () => {
    const withoutPosition: MinimumPair = { word: 'kuva', pair: 'kova', change: 'u->o', index: 0 };
    const component = createComponent([withoutPosition]);
    component.selectPosition('alku');
    expect(component.filteredPairs()).toEqual([withoutPosition]);
  });
});
