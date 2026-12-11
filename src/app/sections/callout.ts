import { ChangeDetectionStrategy, Component, ElementRef, OnDestroy, afterNextRender, signal, viewChild, inject } from '@angular/core';
import { RevealDirective } from '../shared/reveal.directive';
import { NetBg } from '../shared/net-bg';
import { CONTACT, STATS } from '../data/site-data';
import { LangService } from '../i18n/lang.service';

/** Bandeau « Appelez-nous » + chiffres clés animés. */
@Component({
  selector: 'app-callout',
  imports: [RevealDirective, NetBg],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="call has-net">
      <app-net-bg tone="dark" [intensity]="0.7" [density]="9000" />
      <div class="container call__inner" appReveal>
        <div class="call__icon" aria-hidden="true">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>
        </div>
        <div class="call__text">
          <p class="call__k">{{ t().callout.k }}</p>
          <p class="call__t">{{ t().callout.t }}</p>
          <a class="call__num" [href]="c.phoneHref">{{ c.phone }}</a>
        </div>
        <a class="btn call__btn" [href]="c.whatsapp" target="_blank" rel="noopener">{{ t().callout.btn }}</a>
      </div>
    </section>

    <section class="stats has-net" #statsEl>
      <app-net-bg tone="dark" [intensity]="0.9" [density]="9000" />
      <div class="container stats__grid">
        @for (s of stats; track $index; let i = $index) {
          <div class="stat">
            <span class="stat__v">@if (s.prefix) { <em>{{ s.prefix }}</em> }{{ counters()[i] }}<em>{{ s.suffix }}</em></span>
            <span class="stat__l">{{ t().stats[i] }}</span>
          </div>
        }
      </div>
    </section>
  `,
  styles: [`
    .call { background: var(--orange); color: #fff; position: relative; overflow: hidden; }
    .call::before { content: ''; position: absolute; width: 420px; height: 420px; right: -120px; top: -200px; border-radius: 50%; border: 60px solid rgba(255,255,255,.1); }
    .call__inner { position: relative; display: flex; flex-wrap: wrap; align-items: center; gap: 24px 36px; padding: 48px 0; }
    .call__icon { flex: none; width: 84px; height: 84px; border-radius: 50%; background: #fff; color: var(--orange); display: grid; place-items: center; animation: ring 2.4s ease-in-out infinite; }
    @keyframes ring { 0%, 70%, 100% { transform: rotate(0); } 75% { transform: rotate(-12deg); } 80% { transform: rotate(12deg); } 85% { transform: rotate(-8deg); } 90% { transform: rotate(6deg); } }
    .call__text { flex: 1 1 320px; min-width: 0; }
    .call__k { font-size: 15px; font-weight: 600; color: #FFE3C7; }
    .call__t { font: 700 clamp(22px, 2.4vw, 28px)/1.2 var(--font-display); margin-top: 2px; }
    .call__num { display: inline-block; margin-top: 6px; font: 700 clamp(30px, 3.6vw, 42px) var(--font-display); white-space: nowrap; }
    .call__num:hover { text-decoration: underline; text-underline-offset: 6px; }
    .call__btn { background: var(--navy); color: #fff; }
    .call__btn:hover { background: var(--navy-deep); }

    .stats { background: var(--navy); color: #fff; }
    .stats__grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); }
    .stat { padding: 44px 20px; text-align: center; border-left: 1px solid rgba(255,255,255,.1); }
    .stat:first-child { border-left: 0; }
    .stat__v { display: block; font: 700 clamp(42px, 5vw, 58px)/1 var(--font-display); em { font-style: normal; color: var(--orange); } }
    .stat__l { display: block; margin-top: 10px; font-size: 15px; color: #B9C5DE; }
    @media (max-width: 640px) { .stat { border-left: 0; border-top: 1px solid rgba(255,255,255,.1); padding: 30px 20px; } .stat:first-child { border-top: 0; } }
  `],
})
export class Callout implements OnDestroy {
  readonly c = CONTACT;
  readonly t = inject(LangService).t;
  readonly stats = STATS;
  readonly counters = signal(STATS.map(() => 0));
  private readonly statsEl = viewChild.required<ElementRef<HTMLElement>>('statsEl');
  private io?: IntersectionObserver;

  constructor() {
    afterNextRender(() => {
      this.io = new IntersectionObserver(([e]) => {
        if (!e.isIntersecting) return;
        this.io?.disconnect();
        const t0 = performance.now();
        const tick = (t: number) => {
          const p = Math.min(1, (t - t0) / 1400);
          const k = 1 - Math.pow(1 - p, 3);
          this.counters.set(this.stats.map((s) => Math.round(s.value * k)));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }, { threshold: .4 });
      this.io.observe(this.statsEl().nativeElement);
    });
  }

  ngOnDestroy(): void { this.io?.disconnect(); }
}
