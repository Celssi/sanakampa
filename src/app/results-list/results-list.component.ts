import { Component, computed, input, signal } from '@angular/core';
import { NgClass } from '@angular/common';
import { MinimumPair } from '../MinimumPair';
import { filterByLength } from '../filter-by-length';

type CopyStatus = 'none' | 'success' | 'error';

@Component({
  selector: 'app-results-list',
  standalone: true,
  imports: [NgClass],
  host: { class: 'block' },
  template: `
    @if (searchPhrase() && !loading() && !showError()) {
      <div class="flex flex-wrap items-end gap-4 mb-4">
        <ng-content select="[filters]" />
        <button
          type="button"
          (click)="copyToClipboard()"
          [disabled]="visibleItems().length === 0"
          class="inline-flex items-center px-4 py-2.5 rounded-xl font-medium text-white bg-gradient-to-r from-accent-500 to-accent-600 hover:from-accent-600 hover:to-accent-700 disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer"
        >
          Kopioi
        </button>
        @if (copyStatus() === 'success') {
          <p class="text-sm font-medium text-green-700">Kopioitu</p>
        }
        @if (copyStatus() === 'error') {
          <p class="text-sm font-medium text-red-600">Kopiointi epäonnistui</p>
        }
      </div>
    }

    @if (invalidRange()) {
      <p class="text-sm font-medium text-red-600 mb-4">Lyhin ei voi olla pidempi kuin pisin</p>
    }

    @if (showError()) {
      <div class="py-8 px-6 text-center rounded-xl bg-gradient-to-br from-red-50 to-rose-50 border border-red-100">
        <div class="inline-flex items-center justify-center w-12 h-12 rounded-full bg-red-100 text-red-500 mb-3">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
        </div>
        <p class="font-semibold text-red-700">Hakutapahtui virhe</p>
        <p class="text-sm mt-1 text-red-600">Yritä uudelleen.</p>
      </div>
    }
    @if (!loading() && !showError() && searchPhrase() && numberOfWordSlices() === 0 && visibleItems().length === 0 && hasNoResults()) {
      <div class="py-10 text-center">
        <p class="font-medium text-gray-700">Sanoja ei löytynyt</p>
        <p class="text-sm mt-2 text-gray-600">
          Kokeile villikortteja: <code class="bg-warm-100 px-2 py-0.5 rounded-lg text-accent-600 font-mono">*</code> (useita kirjaimia) tai
          <code class="bg-warm-100 px-2 py-0.5 rounded-lg text-accent-600 font-mono">%</code> (yksi kirjain)
        </p>
      </div>
    }
    @if (showMinimumPairs() && !loading() && visibleMinimumPairs().length > 0) {
      <p class="text-sm text-accent-600 mb-4 font-semibold">{{ visibleMinimumPairs().length }} minimiparia löytyi</p>
      @for (minimumPair of visibleMinimumPairs(); track minimumPair; let i = $index) {
        <div
          [ngClass]="i % 2 === 0 ? 'bg-warm-50' : 'bg-white'"
          class="px-4 py-3 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6 rounded-xl hover:bg-accent-50/60 transition-colors border-b border-warm-100 last:border-0"
        >
          <dt class="text-base font-medium text-gray-800">{{ minimumPair.word }}</dt>
          <dt class="text-base font-medium text-gray-800">{{ minimumPair.pair }}</dt>
          <dt class="text-base font-semibold text-accent-600">{{ minimumPair.change }}</dt>
        </div>
      }
    }
    @if (!showMinimumPairs() && !loading() && visibleWords().length > 0) {
      <p class="text-sm text-accent-600 mb-4 font-semibold">{{ visibleWords().length }} sanaa löytyi</p>
      @for (word of visibleWords(); track word; let i = $index) {
        <div
          [ngClass]="i % 2 === 0 ? 'bg-warm-50' : 'bg-white'"
          class="px-4 py-3 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6 rounded-xl hover:bg-accent-50/60 transition-colors border-b border-warm-100 last:border-0"
        >
          <dt class="text-base font-medium text-gray-800">{{ word }}</dt>
        </div>
      }
    }
  `
})
export class ResultsListComponent {
  words = input<string[]>([]);
  minimumPairs = input<MinimumPair[]>([]);
  loading = input<boolean>(false);
  showError = input<boolean>(false);
  showMinimumPairs = input<boolean>(false);
  searchPhrase = input<string>('');
  numberOfWordSlices = input<number>(0);

  minLength = input<number | null>(null);
  maxLength = input<number | null>(null);
  copyStatus = signal<CopyStatus>('none');

  invalidRange = computed(() => {
    const min = this.minLength();
    const max = this.maxLength();
    return min !== null && max !== null && min > max;
  });

  visibleWords = computed(() => (this.invalidRange() ? [] : filterByLength(this.words(), this.minLength(), this.maxLength())));
  visibleMinimumPairs = computed(() => (this.invalidRange() ? [] : filterByLength(this.minimumPairs(), this.minLength(), this.maxLength())));
  visibleItems = computed(() => (this.showMinimumPairs() ? this.visibleMinimumPairs() : this.visibleWords()));

  hasNoResults(): boolean {
    if (this.numberOfWordSlices() > 0) return false;
    const showMin = this.showMinimumPairs();
    return (showMin && this.visibleMinimumPairs().length === 0) || (!showMin && this.visibleWords().length === 0);
  }

  async copyToClipboard(): Promise<void> {
    const items = this.visibleItems();
    if (items.length === 0) {
      return;
    }

    const text = items.map((item) => (typeof item === 'string' ? item : `${item.word}, ${item.pair}`)).join('\n');

    try {
      await navigator.clipboard.writeText(text);
      this.copyStatus.set('success');
    } catch {
      this.copyStatus.set('error');
    }
  }
}
