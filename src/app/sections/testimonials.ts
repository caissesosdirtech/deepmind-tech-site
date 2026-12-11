import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RevealDirective } from '../shared/reveal.directive';
import { NetBg } from '../shared/net-bg';
import { LangService } from '../i18n/lang.service';
import { SHOW_DRAFT_TESTIMONIALS, TESTIMONIALS } from '../data/site-data';

/** Les brouillons sont visibles en local (npm start) ou si SHOW_DRAFT_TESTIMONIALS = true. */
function draftsVisible(): boolean {
  if (SHOW_DRAFT_TESTIMONIALS) return true;
  if (typeof location === 'undefined') return false;
  return ['localhost', '127.0.0.1'].includes(location.hostname);
}

/**
 * Témoignages clients. Seuls les témoignages validés par les clients
 * (validated: true dans site-data.ts) sont publiés sur le site en ligne.
 * Si aucun n'est validé, la section n'apparaît pas.
 */
@Component({
  selector: 'app-testimonials',
  imports: [RevealDirective, NetBg],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (items().length) {
      <section id="temoignages" class="testi has-net">
        <app-net-bg tone="dark" [intensity]="0.8" />
        <div class="container">
          <div class="head" appReveal>
            <p class="kicker k">{{ t().testimonials.kicker }}</p>
            <h2 class="h2">{{ t().testimonials.h2 }}</h2>
          </div>
          <div class="grid">
            @for (it of items(); track it.client; let i = $index) {
              <figure class="card" [style.--brand]="it.color" [appReveal]="i * 110">
                @if (!it.validated) { <span class="draft">{{ t().testimonials.draft }}</span> }
                <svg class="quote" width="44" height="44" viewBox="0 0 24 24" aria-hidden="true">
                  <path fill="currentColor" d="M10 7.5C7 8.4 5 10.8 5 14.2V18h5.2v-5.2H7.6c.1-1.9 1.2-3.2 3-3.8L10 7.5Zm9 0c-3 .9-5 3.3-5 6.7V18h5.2v-5.2h-2.6c.1-1.9 1.2-3.2 3-3.8L19 7.5Z"/>
                </svg>
                <blockquote>{{ it.text }}</blockquote>
                <figcaption>
                  @if (it.logo) { <img [src]="it.logo" [alt]="it.client" loading="lazy"> }
                  <span class="who">
                    <b>{{ it.author || it.client }}</b>
                    @if (it.author) { <small>{{ it.role ? it.role + ' · ' : '' }}{{ it.client }}</small> }
                  </span>
                  <a class="see" [href]="it.url" target="_blank" rel="noopener">{{ t().testimonials.visit }}</a>
                </figcaption>
              </figure>
            }
          </div>
        </div>
      </section>
    }
  `,
  styles: [`
    .testi { background: var(--navy); color: #fff; padding: 100px 0; overflow: hidden; }
    .head { text-align: center; max-width: 720px; margin: 0 auto 48px; display: flex; flex-direction: column; align-items: center; gap: 12px; }
    .k { color: #FFB066; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(290px, 1fr)); gap: 22px; }
    .card {
      position: relative; margin: 0; padding: 30px 28px 24px; border-radius: 20px; display: flex; flex-direction: column; gap: 18px;
      background: rgba(255,255,255,.06); border: 1px solid rgba(143,184,255,.18); backdrop-filter: blur(8px);
      transition: transform .35s cubic-bezier(.2,.7,.2,1), background .35s, border-color .35s;
    }
    .card:hover { transform: translateY(-6px); background: rgba(255,255,255,.1); border-color: rgba(255,122,0,.55); }
    .quote { color: var(--orange); opacity: .95; }
    blockquote { margin: 0; flex: 1; font-size: 16.5px; line-height: 1.7; color: #E3EAF8; }
    figcaption { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; padding-top: 18px; border-top: 1px solid rgba(143,184,255,.16); }
    figcaption img { height: 46px; width: auto; max-width: 96px; object-fit: contain; border-radius: 8px; background: #fff; padding: 2px; }
    .who { display: flex; flex-direction: column; line-height: 1.25; margin-right: auto; }
    .who b { font: 700 16px var(--font-display); }
    .who small { font-size: 13px; color: #A9B7D6; }
    .see { font-size: 13.5px; font-weight: 600; color: #FFB066; white-space: nowrap; }
    .see:hover { color: #fff; }
    .draft { position: absolute; top: -11px; right: 18px; padding: 4px 10px; border-radius: 999px; background: #FFD7A8; color: #7A3A00; font-size: 12px; font-weight: 700; }
    @media (max-width: 600px) { .testi { padding: 72px 0; } }
  `],
})
export class Testimonials {
  readonly t = inject(LangService).t;
  private readonly showDrafts = draftsVisible();
  readonly items = computed(() =>
    TESTIMONIALS
      .map((x, i) => ({ ...x, text: this.t().testimonials.items[i] }))
      .filter((x) => x.validated || this.showDrafts),
  );
}
