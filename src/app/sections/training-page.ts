import { ChangeDetectionStrategy, Component, afterNextRender, computed, inject, signal } from '@angular/core';
import { Logo } from '../shared/logo';
import { Icon } from '../shared/icon';
import { LangService } from '../i18n/lang.service';
import { COURSES, CONTACT, FORMATION_ICONS } from '../data/site-data';

/**
 * Pages « Programme de formation » des 4 formations.
 * S'ouvrent par l'adresse du site suivie de #formation-tic, #formation-maintenance,
 * #formation-bureautique ou #formation-web (bouton « Voir le programme »).
 * Textes dans i18n : training (ui + items). Durée, tarif et adresses dans site-data : COURSES.
 */
@Component({
  selector: 'app-training-page',
  imports: [Logo, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(window:hashchange)': 'sync()', '(document:keydown.escape)': 'close()' },
  template: `
    @if (idx() >= 0) {
      <div class="tp" role="dialog" aria-modal="true" [attr.aria-label]="d().title">
        <header class="bar">
          <div class="container bar__in">
            <a href="#formations" (click)="close(); $event.preventDefault()"><app-logo [height]="46" /></a>
            <nav class="tabs" [attr.aria-label]="u().othersAria">
              @for (c of tabs(); track c.slug) {
                <a [href]="'#' + c.slug" [class.on]="c.active" [attr.aria-current]="c.active ? 'page' : null">{{ c.title }}</a>
              }
            </nav>
            <button type="button" class="back" (click)="close()">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>
              {{ u().back }}
            </button>
          </div>
        </header>

        <!-- En-tête -->
        <section class="hero">
          <div class="container hero__in">
            <span class="hero__icon" aria-hidden="true"><app-icon [name]="icon()" [size]="34" /></span>
            <p class="kicker k">{{ u().kicker }}</p>
            <h1>{{ d().title }}</h1>
            <p class="sub">{{ d().subtitle }}</p>
            <dl class="facts">
              <div><dt>{{ u().facts.level }}</dt><dd>{{ d().levelV }}</dd></div>
              <div><dt>{{ u().facts.prereq }}</dt><dd>{{ d().prereqV }}</dd></div>
              <div><dt>{{ u().facts.format }}</dt><dd>{{ u().formatV }}</dd></div>
              @if (duration()) { <div><dt>{{ u().facts.duration }}</dt><dd>{{ duration() }}</dd></div> }
              @if (price()) { <div><dt>{{ u().facts.price }}</dt><dd>{{ price() }}</dd></div> }
            </dl>
            <a class="btn btn--orange" [href]="wa()" target="_blank" rel="noopener">{{ u().ctaWa }}</a>
          </div>
        </section>

        <div class="container body">
          <!-- Pour qui + objectifs -->
          <div class="two">
            <section class="block">
              <h2>{{ u().audienceTitle }}</h2>
              <ul class="tags">@for (a of d().audience; track a) { <li>{{ a }}</li> }</ul>
            </section>
            <section class="block">
              <h2>{{ u().goalsTitle }}</h2>
              <ul class="checks">
                @for (g of d().goals; track g) {
                  <li><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg>{{ g }}</li>
                }
              </ul>
            </section>
          </div>

          <!-- Programme -->
          <section class="program">
            <h2>{{ u().programTitle }}</h2>
            <ol class="modules">
              @for (m of d().modules; track $index; let i = $index) {
                <li class="mod">
                  <span class="mod__n">{{ i + 1 }}</span>
                  <div>
                    <h3>{{ m.title }}</h3>
                    <ul>@for (pt of m.points; track pt) { <li>{{ pt }}</li> }</ul>
                  </div>
                </li>
              }
            </ol>
          </section>

          <!-- Méthode + évaluation -->
          <section class="program">
            <h2>{{ u().methodTitle }}</h2>
            <div class="methods">
              @for (m of u().methods; track m.t) {
                <div class="method"><b>{{ m.t }}</b><p>{{ m.s }}</p></div>
              }
              <div class="method method--eval"><b>{{ u().evalTitle }}</b><p>{{ d().evalText }}</p></div>
            </div>
          </section>

          <!-- Autres formations -->
          <section class="others" [attr.aria-label]="u().othersTitle">
            <h2>{{ u().othersTitle }}</h2>
            <div class="others__grid">
              @for (o of others(); track o.slug) {
                <a class="other" [href]="'#' + o.slug">
                  <span class="other__ic"><app-icon [name]="o.icon" [size]="22" /></span>
                  <span class="other__txt">
                    <b>{{ o.title }}</b>
                    <small>{{ o.subtitle }}</small>
                    <em>{{ o.level }}</em>
                  </span>
                  <span class="other__go" aria-hidden="true">→</span>
                </a>
              }
            </div>
          </section>

          <!-- Appel à l'action -->
          <section class="cta">
            <div>
              <p class="cta__t">{{ u().ctaT }}</p>
              <p class="cta__s">{{ u().ctaS }}</p>
            </div>
            <div class="cta__btns">
              <a class="btn btn--orange" [href]="wa()" target="_blank" rel="noopener">{{ u().ctaWa }}</a>
              <a class="btn btn--ghost" href="#contact" (click)="toContact($event)">{{ u().ctaQuote }}</a>
            </div>
          </section>
        </div>
      </div>
    }
  `,
  styles: [`
    .tp { position: fixed; inset: 0; z-index: 100; overflow-y: auto; background: #fff; animation: in .35s cubic-bezier(.2,.8,.2,1); }
    @keyframes in { from { opacity: 0; transform: translateY(16px); } }
    .bar { position: sticky; top: 0; z-index: 2; background: rgba(255,255,255,.94); backdrop-filter: blur(12px); border-bottom: 1px solid var(--line); }
    .bar__in { display: flex; align-items: center; justify-content: space-between; gap: 16px; min-height: 76px; }
    .back { display: inline-flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 16px; border-radius: 12px; border: 1.5px solid #CBD3E3; background: #fff; font: 600 15px var(--font-body); color: var(--navy); cursor: pointer; }
    .back:hover { border-color: var(--navy); }

    .hero { background: var(--navy); color: #fff; background-image: radial-gradient(circle at 90% 10%, rgba(255,122,0,.3), transparent 45%), radial-gradient(circle at 0% 100%, rgba(47,111,228,.35), transparent 50%); }
    .hero__in { padding: 64px 0 56px; }
    .hero__icon { display: inline-grid; place-items: center; width: 64px; height: 64px; border-radius: 18px; background: var(--orange); color: #fff; margin-bottom: 18px; }
    .k { color: #FFB066; }
    h1 { margin-top: 8px; font-size: clamp(36px, 5vw, 58px); line-height: 1.02; }
    .sub { margin-top: 14px; font-size: 19px; color: #C3CEE6; max-width: 640px; }
    .facts { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 12px; margin: 32px 0 30px; }
    .facts div { padding: 14px 16px; border-radius: 14px; background: rgba(255,255,255,.07); border: 1px solid rgba(143,184,255,.2); }
    dt { font-size: 12.5px; font-weight: 700; color: #FFB066; }
    dd { margin: 4px 0 0; font-weight: 600; font-size: 15px; }

    .body { padding: 56px 0 72px; display: flex; flex-direction: column; gap: 56px; }
    h2 { font-size: clamp(24px, 2.6vw, 32px); margin-bottom: 20px; }
    .two { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(420px, 100%), 1fr)); gap: 32px; }
    .block { padding: 30px; border-radius: 20px; background: var(--blue-soft); }
    .tags { list-style: none; padding: 0; margin: 0; display: flex; flex-wrap: wrap; gap: 10px; }
    .tags li { padding: 9px 14px; border-radius: 999px; background: #fff; border: 1px solid var(--line); font-weight: 600; font-size: 14.5px; }
    .checks { list-style: none; padding: 0; margin: 0; display: grid; gap: 12px; }
    .checks li { display: flex; align-items: flex-start; gap: 10px; font-weight: 600; }
    .checks svg { flex: none; width: 26px; height: 26px; padding: 4px; border-radius: 50%; color: #fff; background: var(--orange); }

    .modules { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(340px, 100%), 1fr)); gap: 18px; counter-reset: m; }
    .mod { display: flex; gap: 16px; padding: 24px; border-radius: 18px; border: 1px solid var(--line); background: #fff; transition: border-color .3s, transform .3s, box-shadow .3s; }
    .mod:hover { border-color: var(--orange); transform: translateY(-4px); box-shadow: 0 24px 44px -30px rgba(10,26,58,.45); }
    .mod__n { flex: none; width: 48px; height: 48px; border-radius: 14px; display: grid; place-items: center; background: var(--navy); color: #fff; font: 700 20px var(--font-display); }
    .mod h3 { font-size: 18px; }
    .mod ul { margin: 10px 0 0; padding-left: 18px; display: grid; gap: 6px; }
    .mod li { font-size: 14.5px; color: var(--muted); }
    .mod li::marker { color: var(--orange); }

    .methods { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px; }
    .method { padding: 22px; border-radius: 16px; background: var(--blue-soft); }
    .method b { font: 700 17px var(--font-display); color: var(--navy); }
    .method p { margin-top: 6px; font-size: 14.5px; color: var(--muted); }
    .method--eval { background: var(--orange-soft); }

    .cta { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 20px 40px; padding: 34px 40px; border-radius: 24px; background: var(--navy); color: #fff;
      background-image: radial-gradient(circle at 100% 0, rgba(255,122,0,.35), transparent 50%); }
    .cta__t { font: 700 clamp(22px, 2.4vw, 30px)/1.15 var(--font-display); }
    .cta__s { margin-top: 6px; color: #B9C5DE; max-width: 560px; }
    .cta__btns { display: flex; flex-wrap: wrap; gap: 12px; }
    .btn--ghost { border: 1.5px solid rgba(255,255,255,.35); color: #fff; }
    .btn--ghost:hover { background: rgba(255,255,255,.1); }
    .tabs { display: flex; gap: 4px; padding: 4px; border-radius: 14px; background: #F1F4FA; }
    .tabs a { padding: 9px 14px; border-radius: 10px; font: 600 14px var(--font-body); color: #4A5570; text-decoration: none; white-space: nowrap; transition: background .2s, color .2s; }
    .tabs a:hover { color: var(--navy); background: #fff; }
    .tabs a.on { background: var(--navy); color: #fff; }
    @media (max-width: 1080px) { .tabs { display: none; } }
    .others h2 { margin: 0 0 18px; }
    .others__grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
    .other { display: flex; align-items: flex-start; gap: 14px; padding: 22px; border-radius: 18px; border: 1.5px solid var(--line); background: #fff; color: var(--navy); text-decoration: none; transition: transform .25s, box-shadow .25s, border-color .25s; }
    .other:hover { transform: translateY(-4px); border-color: var(--orange); box-shadow: 0 16px 34px -18px rgba(10,26,58,.35); }
    .other__ic { flex: none; display: grid; place-items: center; width: 46px; height: 46px; border-radius: 14px; background: var(--navy); color: #fff; }
    .other:hover .other__ic { background: var(--orange); }
    .other__txt { display: grid; gap: 6px; flex: 1; }
    .other__txt b { font: 700 17px var(--font-display); }
    .other__txt small { font-size: 14px; line-height: 1.5; color: #4A5570; }
    .other__txt em { font-style: normal; font-size: 12.5px; font-weight: 600; color: var(--orange); }
    .other__go { font-size: 20px; color: var(--orange); transition: transform .25s; }
    .other:hover .other__go { transform: translateX(4px); }
    @media (max-width: 900px) { .others__grid { grid-template-columns: 1fr; } }
    @media (max-width: 600px) { .hero__in { padding: 44px 0 40px; } .block { padding: 22px; } .cta { padding: 26px 22px; } .body { padding-top: 40px; gap: 40px; } }
  `],
})
export class TrainingPage {
  private readonly i18n = inject(LangService);
  /** Index de la formation affichée (-1 = aucune page ouverte). */
  readonly idx = signal(-1);
  readonly u = computed(() => this.i18n.t().training.ui);
  readonly d = computed(() => this.i18n.t().training.items[Math.max(0, this.idx())]);
  readonly icon = computed(() => FORMATION_ICONS[Math.max(0, this.idx())]);
  readonly duration = computed(() => COURSES[Math.max(0, this.idx())].duration[this.i18n.lang()]);
  readonly price = computed(() => COURSES[Math.max(0, this.idx())].price[this.i18n.lang()]);
  /** Les 4 formations pour les onglets de la barre. */
  readonly tabs = computed(() => this.i18n.t().training.items.map((it, i) => ({ slug: COURSES[i].slug, title: it.title, active: i === this.idx() })));
  /** Les 3 autres formations, proposées en bas de page. */
  readonly others = computed(() => this.i18n.t().training.items
    .map((it, i) => ({ slug: COURSES[i].slug, title: it.title, subtitle: it.subtitle, level: it.levelV, icon: FORMATION_ICONS[i], i }))
    .filter((o) => o.i !== this.idx()));
  readonly wa = computed(() => `${CONTACT.whatsapp}?text=${encodeURIComponent(this.d().waMsg)}`);
  private returnY = 0;

  constructor() { afterNextRender(() => this.sync()); }

  sync(): void {
    const i = COURSES.findIndex((c) => '#' + c.slug === location.hash);
    if (i >= 0 && this.idx() < 0) this.returnY = window.scrollY;
    this.idx.set(i);
    document.body.style.overflow = i >= 0 ? 'hidden' : '';
    if (i >= 0) setTimeout(() => document.querySelector('.tp')?.scrollTo(0, 0));
  }

  close(): void {
    if (this.idx() < 0) return;
    history.replaceState(null, '', location.pathname + location.search);
    this.idx.set(-1);
    document.body.style.overflow = '';
    window.scrollTo({ top: this.returnY, behavior: 'instant' as ScrollBehavior });
  }

  /** Ferme la page et descend jusqu'au formulaire de contact. */
  toContact(e: Event): void {
    e.preventDefault();
    this.close();
    setTimeout(() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }), 50);
  }
}
