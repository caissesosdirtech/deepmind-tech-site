import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { LangService } from '../i18n/lang.service';
import { QuoteForm } from '../shared/quote-form';
import { TechBg } from '../shared/tech-bg';

/** Héro sombre : accroche à gauche, formulaire « Prenez rendez-vous » à droite. */
@Component({
  selector: 'app-hero',
  imports: [QuoteForm, TechBg],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="accueil" class="hero">
      <div class="hero__deco" aria-hidden="true">
        <span class="slab"></span>
        <app-tech-bg />
      </div>
      <div class="container hero__inner">
        <div class="hero__copy">
          @if (logoOk()) {
            <img class="brand" src="images/logo-dmt.webp" width="1400" height="521"
                 [attr.alt]="t().hero.alt" fetchpriority="high" (error)="logoOk.set(false)">
          } @else {
            <p class="brand-txt">Deep <span>Mind</span><br>Technologie<small>{{ t().hero.motto }}</small></p>
          }
          <p class="eyebrow"><span></span>{{ t().hero.eyebrow }}</p>
          <h1>{{ t().hero.h1 }}</h1>
          <p class="lead">{{ t().hero.lead }}</p>
          <div class="actions">
            <a class="btn btn--orange" href="#services">{{ t().hero.cta1 }}</a>
            <a class="btn btn--ghost" href="#realisations">{{ t().hero.cta2 }}</a>
          </div>
        </div>
        <div id="contact" class="hero__form"><app-quote-form /></div>
      </div>
    </section>
  `,
  styles: [`
    .hero { position: relative; overflow: hidden; color: var(--ink); background: radial-gradient(ellipse at 20% 0%, #EAF1FD 0%, #F6F9FE 45%, #FFFFFF 100%); border-bottom: 1px solid var(--line); }
    .hero__deco { position: absolute; inset: 0; pointer-events: none; }
    .slab { position: absolute; right: 0; top: 0; bottom: 0; width: 34%; background: radial-gradient(circle at 70% 80%, #16306A, var(--navy) 60%); clip-path: polygon(22% 0, 100% 0, 100% 100%, 0 100%); }
    @keyframes spin { to { transform: rotate(360deg); } }
    .hero__inner { position: relative; display: flex; flex-wrap: wrap; align-items: center; gap: 48px; padding: 56px 0 80px; }
    .hero__copy { flex: 1 1 500px; min-width: 0; animation: rise .8s cubic-bezier(.2,.7,.2,1) both; }
    .hero__form { flex: 0 1 430px; min-width: 0; animation: rise .8s .15s cubic-bezier(.2,.7,.2,1) both; scroll-margin-top: 100px; }
    @keyframes rise { from { opacity: 0; transform: translateY(26px); } }
    .brand { display: block; width: min(100%, 600px); height: auto; margin: 0 0 26px -8px; filter: drop-shadow(0 18px 30px rgba(10,26,58,.12)); }
    .brand-txt { font: 700 clamp(44px, 6vw, 72px)/1 var(--font-display); color: var(--navy); margin-bottom: 26px; letter-spacing: -.02em;
      span { color: var(--orange); } small { display: block; margin-top: 12px; font: 600 16px var(--font-body); color: var(--blue); letter-spacing: 0; } }
    .eyebrow { display: inline-flex; align-items: center; gap: 10px; font-size: 15px; font-weight: 600; color: var(--orange-ink); }
    .eyebrow span { width: 32px; height: 2px; background: var(--orange); }
    h1 { margin-top: 12px; font-size: clamp(30px, 3.6vw, 46px); line-height: 1.08; font-weight: 700; letter-spacing: -.02em; text-wrap: balance; }
    .lead { margin-top: 16px; font-size: 18px; color: var(--muted); max-width: 580px; }
    .actions { margin-top: 30px; display: flex; flex-wrap: wrap; gap: 12px; }
    .btn--ghost { border: 1.5px solid #CBD3E3; color: var(--ink); background: #fff; }
    .btn--ghost:hover { border-color: var(--navy); }
    @media (max-width: 900px) { .slab { display: none; } .hero__form { flex-basis: 100%; } .hero__inner { padding: 40px 0 64px; } .brand { margin-left: -4px; } }
  `],
})
export class Hero {
  readonly logoOk = signal(true);
  readonly t = inject(LangService).t;
}
