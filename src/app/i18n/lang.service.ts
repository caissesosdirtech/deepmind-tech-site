import { Injectable, computed, effect, signal } from '@angular/core';
import { FR, Dict } from './fr';
import { EN } from './en';

export type Lang = 'fr' | 'en';
const DICTS: Record<Lang, Dict> = { fr: FR, en: EN };
const KEY = 'dmt-lang';

/**
 * Langue du site (français par défaut). Le choix du visiteur est mémorisé.
 * Utilisation dans un composant : `readonly i18n = inject(LangService);` puis `i18n.t().hero.h1`.
 */
@Injectable({ providedIn: 'root' })
export class LangService {
  readonly lang = signal<Lang>(this.initial());
  readonly t = computed(() => DICTS[this.lang()]);

  constructor() {
    effect(() => {
      const l = this.lang(), t = this.t();
      if (typeof document === 'undefined') return;
      document.documentElement.lang = l;
      document.title = t.meta.title;
      document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description);
      try { localStorage.setItem(KEY, l); } catch { /* stockage indisponible */ }
    });
  }

  set(l: Lang): void { this.lang.set(l); }
  toggle(): void { this.lang.update((l) => (l === 'fr' ? 'en' : 'fr')); }

  private initial(): Lang {
    try {
      const saved = localStorage.getItem(KEY);
      if (saved === 'fr' || saved === 'en') return saved;
    } catch { /* ignore */ }
    return 'fr';
  }
}
