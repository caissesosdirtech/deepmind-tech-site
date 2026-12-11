import { ChangeDetectionStrategy, Component, afterNextRender, computed, inject, signal } from '@angular/core';
import { LangService } from '../i18n/lang.service';
import { Logo } from '../shared/logo';
import { CONTACT } from '../data/site-data';

type LegalPage = 'mentions-legales' | 'confidentialite';

/**
 * Pages « Mentions légales » et « Politique de confidentialité ».
 * Elles s'ouvrent par l'adresse du site suivie de #mentions-legales ou #confidentialite,
 * ce qui fonctionne sur n'importe quel hébergement, sans configuration.
 *
 * ⚠️ Complétez les champs surlignés en orange (« À compléter ») avant la mise en ligne.
 */
@Component({
  selector: 'app-legal',
  imports: [Logo],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(window:hashchange)': 'sync()', '(document:keydown.escape)': 'close()' },
  templateUrl: './legal.html',
  styleUrl: './legal.scss',
})
export class Legal {
  readonly c = CONTACT;
  readonly t = inject(LangService).t;
  readonly location = 'Sénégal';
  /** Date de dernière mise à jour affichée sur les deux pages. */
  readonly updated = computed(() => this.t().legal.frOnly ? 'December 9, 2026' : '9 décembre 2026');
  readonly page = signal<LegalPage | null>(null);
  readonly title = computed(() => this.page() === 'confidentialite' ? this.t().legal.privacyTitle : this.t().legal.mentions);
  private returnY = 0;

  constructor() { afterNextRender(() => this.sync()); }

  sync(): void {
    const h = location.hash.replace('#', '');
    const next = h === 'mentions-legales' || h === 'confidentialite' ? h : null;
    if (next && !this.page()) this.returnY = window.scrollY;
    this.page.set(next);
    document.body.style.overflow = next ? 'hidden' : '';
    if (next) document.querySelector('.legal')?.scrollTo(0, 0);
  }

  close(): void {
    if (!this.page()) return;
    history.replaceState(null, '', location.pathname + location.search);
    this.page.set(null);
    document.body.style.overflow = '';
    window.scrollTo({ top: this.returnY, behavior: 'instant' as ScrollBehavior });
  }
}
