import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { LangService } from '../i18n/lang.service';

/**
 * Bouton rond « Retour en haut », fixé en bas à droite.
 * Apparaît après un peu de défilement ; l'anneau orange indique la progression de lecture.
 */
@Component({
  selector: 'app-back-to-top',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(window:scroll)': 'onScroll()' },
  template: `
    <button type="button" class="top" [class.is-visible]="visible()" (click)="goTop()"
            [attr.aria-label]="t().backTop.aria" [attr.tabindex]="visible() ? 0 : -1">
      <svg class="ring" viewBox="0 0 56 56" aria-hidden="true">
        <circle class="ring__track" cx="28" cy="28" r="25" />
        <circle class="ring__bar" cx="28" cy="28" r="25" [attr.stroke-dashoffset]="offset()" />
      </svg>
      <span class="top__inner">
        <svg class="arrow" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M12 19V5M6 11l6-6 6 6"/>
        </svg>
      </span>
      <span class="top__pct" aria-hidden="true">{{ percent() }}%</span>
    </button>
  `,
  styles: [`
    .top {
      position: fixed; right: 24px; bottom: 24px; z-index: 50; width: 60px; height: 60px; padding: 0; border: 0; border-radius: 50%;
      background: transparent; cursor: pointer; display: grid; place-items: center;
      opacity: 0; visibility: hidden; transform: translateY(20px) scale(.8);
      transition: opacity .35s, transform .45s cubic-bezier(.3,1.5,.5,1), visibility 0s .35s;
    }
    .top.is-visible { opacity: 1; visibility: visible; transform: none; transition: opacity .35s, transform .45s cubic-bezier(.3,1.5,.5,1), visibility 0s; }
    .ring { position: absolute; inset: 0; width: 100%; height: 100%; transform: rotate(-90deg); }
    .ring__track { fill: #fff; stroke: #E3E8F2; stroke-width: 3; }
    .ring__bar { fill: none; stroke: var(--orange); stroke-width: 3.5; stroke-linecap: round; stroke-dasharray: 157.08; transition: stroke-dashoffset .15s linear; }
    .top__inner {
      position: relative; width: 44px; height: 44px; border-radius: 50%; display: grid; place-items: center;
      background: var(--navy); color: #fff; box-shadow: 0 12px 24px -10px rgba(10,26,58,.6);
      transition: background .3s, transform .3s;
    }
    .top:hover .top__inner { background: var(--orange); transform: scale(1.06); }
    .arrow { transition: transform .3s; }
    .top:hover .arrow { animation: bump .8s ease-in-out infinite; }
    @keyframes bump { 50% { transform: translateY(-4px); } }
    .top__pct {
      position: absolute; right: calc(100% + 10px); top: 50%; translate: 6px -50%; padding: 4px 9px; border-radius: 8px;
      background: var(--navy); color: #fff; font: 600 12px var(--font-body); white-space: nowrap; opacity: 0; transition: opacity .25s, translate .25s; pointer-events: none;
    }
    .top:hover .top__pct, .top:focus-visible .top__pct { opacity: 1; translate: 0 -50%; }
    @media (max-width: 600px) { .top { right: 16px; bottom: 16px; width: 54px; height: 54px; } .top__inner { width: 40px; height: 40px; } .top__pct { display: none; } }
  `],
})
export class BackToTop {
  readonly t = inject(LangService).t;
  private readonly circ = 2 * Math.PI * 25; // 157.08
  readonly progress = signal(0);
  readonly visible = computed(() => this.progress() > 0.04);
  readonly offset = computed(() => this.circ * (1 - this.progress()));
  readonly percent = computed(() => Math.round(this.progress() * 100));

  onScroll(): void {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    this.progress.set(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
  }

  goTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (location.hash) history.replaceState(null, '', location.pathname + location.search);
  }
}
