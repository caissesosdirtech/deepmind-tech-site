import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RevealDirective } from '../shared/reveal.directive';
import { NetBg } from '../shared/net-bg';
import { LangService } from '../i18n/lang.service';
import { PROJECTS } from '../data/site-data';

/**
 * « Nos réalisations » en études de cas : une grande carte par projet, disposition alternée,
 * fenêtre de navigateur en perspective qui suit la souris, téléphone superposé avec le logo,
 * fonctionnalités clés et bouton vers le site. Textes dans i18n : projects.
 */
@Component({
  selector: 'app-projects',
  imports: [RevealDirective, NetBg],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="realisations" class="work has-net">
      <app-net-bg [intensity]="0.7" />
      <div class="container">
        <div class="head" appReveal>
          <p class="kicker">{{ t().projects.kicker }}</p>
          <h2 class="h2">{{ t().projects.h2 }}</h2>
          <p class="lead">{{ t().projects.lead }}</p>
        </div>

        <div class="cases">
          @for (p of projects(); track p.host; let i = $index) {
            <article class="case" [class.case--rev]="i % 2 === 1" [style.--brand]="p.screen" [style.--tint]="p.bg" appReveal>
              <!-- Visuel -->
              <a class="stage" [href]="p.url" target="_blank" rel="noopener" [attr.aria-label]="t().projects.visitBtn + ' ' + p.name"
                 (mousemove)="tilt($event)" (mouseleave)="untilt($event)">
                <span class="stage__glow" aria-hidden="true"></span>
                <span class="stage__dots" aria-hidden="true"></span>
                <div class="browser">
                  <div class="bar"><i></i><i></i><i></i><span class="url">🔒 {{ p.host }}</span></div>
                  <div class="screen" [class.screen--cover]="p.cover" [style.background]="p.screen">
                    @if (p.logo && !failed().has(p.name)) {
                      <img [src]="p.logo" [alt]="t().projects.logoAlt + ' ' + p.name" loading="lazy" (error)="fail(p.name)">
                    } @else {
                      <p class="screen__name" [style.color]="p.ink">{{ p.name }}</p>
                    }
                  </div>
                </div>
                <div class="phone" aria-hidden="true">
                  <span class="phone__notch"></span>
                  <div class="phone__screen" [style.background]="p.screen">
                    @if (p.logo && !p.cover && !failed().has(p.name)) { <img [src]="p.logo" alt=""> }
                    @else { <span class="phone__name">{{ p.name }}</span> }
                    <span class="phone__bar"></span><span class="phone__bar s"></span>
                    <span class="phone__btn"></span>
                  </div>
                </div>
                <span class="stage__cta">{{ t().projects.visitBtn }} ↗</span>
              </a>

              <!-- Texte -->
              <div class="info">
                <span class="num" aria-hidden="true">{{ (i + 1).toString().padStart(2, '0') }}</span>
                <div class="chips">
                  <span class="chip chip--type">{{ p.type }}</span>
                  <span class="chip">{{ p.category }}</span>
                </div>
                <h3>{{ p.name }}</h3>
                <p class="text">{{ p.text }}</p>
                <p class="ft">{{ t().projects.featuresTitle }}</p>
                <ul class="features">
                  @for (f of p.features; track f) {
                    <li><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg>{{ f }}</li>
                  }
                </ul>
                <div class="actions">
                  <a class="btn btn--navy go" [href]="p.url" target="_blank" rel="noopener">
                    {{ t().projects.visitBtn }}
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>
                  </a>
                  <span class="host">{{ p.host }}</span>
                </div>
              </div>
            </article>
          }
        </div>

        <!-- Bandeau final -->
        <div class="more" appReveal>
          <div>
            <p class="more__k">{{ t().projects.moreK }}</p>
            <p class="more__t">{{ t().projects.moreT }}</p>
            <p class="more__s">{{ t().projects.moreS }}</p>
          </div>
          <a class="btn btn--orange" href="#contact">{{ t().projects.moreBtn }}
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
          </a>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .work { background: var(--blue-soft); padding: 100px 0; overflow: hidden; }
    .head { text-align: center; max-width: 760px; margin: 0 auto 64px; display: flex; flex-direction: column; align-items: center; gap: 12px; }
    .cases { display: flex; flex-direction: column; gap: 40px; }

    .case {
      display: grid; grid-template-columns: 1.15fr 1fr; align-items: stretch; border-radius: 28px; overflow: hidden;
      background: #fff; border: 1px solid var(--line); box-shadow: 0 40px 80px -50px rgba(10,26,58,.45);
      transition: box-shadow .4s, transform .4s;
    }
    .case:hover { box-shadow: 0 50px 90px -46px rgba(10,26,58,.55); }
    .case--rev .stage { order: 2; }

    /* Scène visuelle */
    .stage {
      position: relative; min-height: 440px; display: grid; place-items: center; padding: 48px 56px 56px; overflow: hidden; perspective: 1400px;
      background: linear-gradient(150deg, var(--tint), color-mix(in srgb, var(--brand) 22%, var(--tint)));
      --rx: 0deg; --ry: -8deg;
    }
    .case--rev .stage { --ry: 8deg; }
    .stage__glow { position: absolute; width: 70%; aspect-ratio: 1; border-radius: 50%; background: radial-gradient(circle, color-mix(in srgb, var(--brand) 45%, transparent), transparent 65%); filter: blur(10px); opacity: .55; }
    .stage__dots { position: absolute; inset: 0; background-image: radial-gradient(color-mix(in srgb, var(--brand) 30%, transparent) 1.2px, transparent 1.3px); background-size: 22px 22px; opacity: .5;
      -webkit-mask-image: radial-gradient(ellipse at center, #000 30%, transparent 75%); mask-image: radial-gradient(ellipse at center, #000 30%, transparent 75%); }

    .browser {
      position: relative; z-index: 1; width: 100%; max-width: 560px; border-radius: 14px; overflow: hidden; background: #fff;
      box-shadow: 0 40px 70px -30px rgba(10,26,58,.55), 0 0 0 1px rgba(10,26,58,.06);
      transform: rotateX(var(--rx)) rotateY(var(--ry)); transition: transform .5s cubic-bezier(.2,.7,.2,1);
    }
    .bar { display: flex; align-items: center; gap: 6px; padding: 10px 14px; background: #F2F5FA; border-bottom: 1px solid var(--line);
      i { width: 10px; height: 10px; border-radius: 50%; background: #FF5F57; } i:nth-child(2) { background: #FEBC2E; } i:nth-child(3) { background: #28C840; } }
    .url { margin-left: 12px; flex: 1; max-width: 70%; padding: 4px 12px; border-radius: 7px; background: #fff; border: 1px solid var(--line); font-size: 11.5px; color: var(--muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .screen { aspect-ratio: 16 / 10; display: grid; place-items: center; padding: 28px; }
    .screen img { max-width: 78%; max-height: 100%; object-fit: contain; border-radius: 10px; filter: drop-shadow(0 16px 26px rgba(0,0,0,.35)); transition: transform .6s cubic-bezier(.2,.7,.2,1); }
    .screen--cover { padding: 0; }
    .screen--cover img { width: 100%; height: 100%; max-width: none; object-fit: cover; object-position: left top; border-radius: 0; filter: none; }
    .stage:hover .screen img { transform: scale(1.04); }
    .screen__name { font: 700 28px var(--font-display); }

    .phone {
      position: absolute; z-index: 2; right: 7%; bottom: 9%; width: 118px; height: 230px; border-radius: 24px; padding: 6px;
      background: #0B1734; box-shadow: 0 30px 50px -18px rgba(10,26,58,.6); transform: rotate(6deg); transition: transform .5s cubic-bezier(.2,.7,.2,1);
      animation: float 6s ease-in-out infinite;
    }
    .case--rev .phone { right: auto; left: 7%; transform: rotate(-6deg); animation-delay: -3s; }
    @keyframes float { 50% { translate: 0 -10px; } }
    .phone__notch { position: absolute; top: 6px; left: 50%; translate: -50% 0; width: 40px; height: 9px; border-radius: 0 0 8px 8px; background: #0B1734; z-index: 1; }
    .phone__screen { height: 100%; border-radius: 19px; display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 26px 10px 12px; overflow: hidden; }
    .phone__screen img { width: 82%; border-radius: 8px; }
    .phone__name { font: 700 13px var(--font-display); color: #fff; text-align: center; }
    .phone__bar { width: 80%; height: 6px; border-radius: 3px; background: rgba(255,255,255,.35); margin-top: 4px; } .phone__bar.s { width: 55%; margin-top: 0; }
    .phone__btn { margin-top: auto; width: 80%; height: 22px; border-radius: 7px; background: var(--orange); }

    .stage__cta { position: absolute; z-index: 3; left: 50%; bottom: 18px; translate: -50% 10px; opacity: 0; padding: 9px 16px; border-radius: 999px;
      background: var(--navy); color: #fff; font-size: 13.5px; font-weight: 600; transition: opacity .3s, translate .3s; white-space: nowrap; }
    .stage:hover .stage__cta, .stage:focus-visible .stage__cta { opacity: 1; translate: -50% 0; }

    /* Texte */
    .info { position: relative; padding: 48px 48px 44px; display: flex; flex-direction: column; justify-content: center; }
    .num { display: block; margin: -6px 0 10px; font: 700 84px/.9 var(--font-display); color: transparent; -webkit-text-stroke: 2px color-mix(in srgb, var(--brand) 22%, #E3E9F4); letter-spacing: -.04em; pointer-events: none; }
    .case--rev .info { padding-left: 48px; }
    .chips { position: relative; display: flex; flex-wrap: wrap; gap: 8px; }
    .chip { padding: 6px 12px; border-radius: 999px; font-size: 12.5px; font-weight: 700; color: var(--muted); background: var(--blue-soft); }
    .chip--type { color: #fff; background: var(--brand); }
    h3 { position: relative; margin-top: 16px; font-size: clamp(26px, 2.6vw, 34px); line-height: 1.1; }
    .text { margin-top: 12px; font-size: 16px; line-height: 1.65; color: var(--muted); }
    .ft { margin-top: 22px; font-size: 13px; font-weight: 700; letter-spacing: .02em; color: var(--navy); }
    .features { list-style: none; padding: 0; margin: 10px 0 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px 18px; }
    .features li { display: flex; align-items: flex-start; gap: 9px; font-size: 14.5px; font-weight: 600; color: var(--ink); }
    .features svg { flex: none; margin-top: 1px; width: 22px; height: 22px; padding: 3px; border-radius: 50%; color: #fff; background: var(--brand); }
    .actions { margin-top: 28px; display: flex; flex-wrap: wrap; align-items: center; gap: 12px 18px; }
    .go { min-height: 48px; }
    .go svg { transition: transform .25s; } .go:hover svg { transform: translate(2px, -2px); }
    .go:hover { background: var(--brand); }
    .host { font-size: 14px; color: var(--muted); }

    /* Bandeau final */
    .more { margin-top: 40px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 20px 40px; padding: 34px 40px; border-radius: 24px;
      background: var(--navy); color: #fff; background-image: radial-gradient(circle at 100% 0, rgba(255,122,0,.35), transparent 50%); }
    .more__k { font-size: 14px; font-weight: 700; color: #FFB066; }
    .more__t { margin-top: 4px; font: 700 clamp(22px, 2.4vw, 30px)/1.15 var(--font-display); }
    .more__s { margin-top: 6px; color: #B9C5DE; max-width: 560px; }

    @media (max-width: 960px) {
      .case { grid-template-columns: 1fr; }
      .case--rev .stage { order: 0; }
      .stage { min-height: 0; padding: 36px 28px 48px; }
      .info, .case--rev .info { padding: 32px 26px 30px; }
      .num { font-size: 60px; }
    }
    @media (max-width: 600px) {
      .work { padding: 72px 0; }
      .phone { width: 84px; height: 164px; border-radius: 18px; right: 4%; bottom: 6%; }
      .case--rev .phone { left: 4%; }
      .phone__screen { border-radius: 14px; padding-top: 20px; }
      .features { grid-template-columns: 1fr; }
      .more { padding: 26px 22px; }
    }
  `],
})
export class Projects {
  readonly t = inject(LangService).t;
  readonly projects = computed(() => PROJECTS.map((p, i) => ({ ...p, ...this.t().projects.items[i] })));
  readonly failed = signal(new Set<string>());
  fail(name: string): void { this.failed.update((s) => new Set(s).add(name)); }

  /** Inclinaison 3D de la fenêtre selon la position de la souris. */
  tilt(e: MouseEvent): void {
    const el = e.currentTarget as HTMLElement, r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    el.style.setProperty('--ry', `${x * 14}deg`);
    el.style.setProperty('--rx', `${-y * 10}deg`);
  }
  untilt(e: MouseEvent): void {
    const el = e.currentTarget as HTMLElement;
    el.style.removeProperty('--ry'); el.style.removeProperty('--rx');
  }
}
