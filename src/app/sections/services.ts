import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { LangService } from '../i18n/lang.service';
import { Icon } from '../shared/icon';
import { RevealDirective } from '../shared/reveal.directive';
import { NetBg } from '../shared/net-bg';
import { SERVICE_ICONS } from '../data/site-data';

/** Nos services (grille de cartes) puis notre approche en 4 étapes numérotées. */
@Component({
  selector: 'app-services',
  imports: [Icon, RevealDirective, NetBg],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="services" class="services has-net">
      <app-net-bg [intensity]="0.8" />
      <div class="container">
        <div class="head" appReveal>
          <p class="kicker">{{ t().services.kicker }}</p>
          <h2 class="h2">{{ t().services.h2 }}</h2>
          <p class="lead">{{ t().services.lead }}</p>
        </div>
        <div class="grid">
          @for (s of services(); track s.n; let i = $index) {
            <article class="card" [appReveal]="(i % 4) * 80">
              <span class="card__icon"><app-icon [name]="s.icon" [size]="28" /></span>
              <h3><a href="#contact">{{ s.title }}</a></h3>
              <p>{{ s.text }}</p>
              <p class="card__tags">{{ s.tags }}</p>
              <span class="card__n" aria-hidden="true">{{ s.n }}</span>
            </article>
          }
          <a class="card card--cta" href="#contact" appReveal="240">
            <p class="cta__t">{{ t().services.ctaT }}</p>
            <p class="cta__s">{{ t().services.ctaS }}</p>
            <span class="cta__go">{{ t().services.ctaGo }}</span>
          </a>
        </div>
      </div>
    </section>

    <section id="methode" class="process has-net">
      <app-net-bg [intensity]="0.8" />
      <div class="container">
        <div class="head" appReveal>
          <p class="kicker">{{ t().process.kicker }}</p>
          <h2 class="h2">{{ t().process.h2 }}</h2>
        </div>
        <ol class="steps">
          @for (p of t().process.steps; track $index; let i = $index) {
            <li class="step" [appReveal]="i * 110">
              <span class="step__num">0{{ i + 1 }}</span>
              <h3>{{ p.title }}</h3>
              <p>{{ p.text }}</p>
            </li>
          }
        </ol>
        <div class="process__cta" appReveal>
          <a class="btn btn--orange" href="#contact">{{ t().process.cta }}</a>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .services { background: var(--blue-soft); padding: 100px 0; }
    .head { text-align: center; max-width: 720px; margin: 0 auto 48px; display: flex; flex-direction: column; align-items: center; gap: 12px; }
    .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 20px; }
    .card { position: relative; overflow: hidden; padding: 30px 26px; border-radius: 16px; background: #fff; display: flex; flex-direction: column; gap: 10px; min-height: 250px;
      transition: transform .35s, box-shadow .35s; }
    .card::after { content: ''; position: absolute; left: 0; right: 0; bottom: 0; height: 4px; background: var(--orange); transform: scaleX(0); transform-origin: left; transition: transform .4s; }
    .card:hover { transform: translateY(-6px); box-shadow: 0 30px 50px -30px rgba(10,26,58,.45); }
    .card:hover::after { transform: scaleX(1); }
    .card__icon { width: 64px; height: 64px; border-radius: 50%; display: grid; place-items: center; background: var(--blue-soft); color: var(--blue); transition: background .35s, color .35s, transform .35s; }
    .card:hover .card__icon { background: var(--orange); color: #fff; transform: rotateY(180deg); }
    .card h3 { margin-top: 10px; font-size: 21px; font-weight: 700; }
    .card h3 a:hover { color: var(--orange-ink); }
    .card p { font-size: 15px; color: var(--muted); }
    .card__tags { margin-top: auto; font-size: 13px !important; font-weight: 600; color: var(--orange-ink) !important; }
    .card__n { position: absolute; right: 18px; top: 10px; font: 700 54px var(--font-display); color: #F0F3F9; z-index: 0; transition: color .35s; }
    .card:hover .card__n { color: #FFEBD8; }
    .card > *:not(.card__n) { position: relative; z-index: 1; }
    .card--cta { background: var(--navy); color: #fff; justify-content: center; }
    .card .cta__t { font: 700 24px/1.15 var(--font-display); color: #fff !important; }
    .card .cta__s { color: #B9C5DE !important; }
    .cta__go { margin-top: 10px; font-weight: 600; color: #FFB066; }

    .process { padding: 100px 0; }
    .steps { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 28px; position: relative; }
    .step { text-align: center; padding: 0 10px; position: relative; }
    .step:not(:last-child)::after { content: ''; position: absolute; top: 44px; left: calc(50% + 56px); width: calc(100% - 112px + 28px); border-top: 2px dashed #C9D3E6; }
    .step__num { width: 88px; height: 88px; margin: 0 auto 20px; border-radius: 50%; display: grid; place-items: center; font: 700 28px var(--font-display);
      color: var(--navy); background: #fff; border: 2px solid var(--line); box-shadow: 0 0 0 8px var(--blue-soft); transition: .35s; }
    .step:hover .step__num { background: var(--orange); color: #fff; border-color: var(--orange); box-shadow: 0 0 0 8px var(--orange-soft); }
    .step h3 { font-size: 20px; }
    .step p { margin-top: 8px; font-size: 15px; color: var(--muted); }
    .process__cta { text-align: center; margin-top: 48px; }
    @media (max-width: 980px) { .step::after { display: none; } }
    @media (max-width: 600px) { .services, .process { padding: 72px 0; } }
  `],
})
export class Services {
  readonly t = inject(LangService).t;
  readonly services = computed(() => SERVICE_ICONS.map((icon, i) => ({ n: '0' + (i + 1), icon, ...this.t().services.items[i] })));
}
