import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { LangService } from '../i18n/lang.service';
import { Icon } from '../shared/icon';
import { RevealDirective } from '../shared/reveal.directive';
import { NetBg } from '../shared/net-bg';
import { CLIENTS } from '../data/site-data';

/**
 * « Ils nous ont fait confiance » : une carte par client (sans doublon), logos en couleur.
 * Au survol : la carte se soulève, s'éclaire sous le curseur et affiche le lien du site.
 */
@Component({
  selector: 'app-clients',
  imports: [Icon, RevealDirective, NetBg],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="clients has-net" aria-labelledby="clients-title">
      <app-net-bg [intensity]="0.7" />
      <div class="container clients__head" appReveal>
        <p class="kicker">{{ t().clients.kicker }}</p>
        <h2 id="clients-title" class="clients__title">{{ t().clients.h2 }}</h2>
      </div>

      <!-- Défilement continu : 2 groupes identiques pour une boucle sans saut.
           L'espacement est assez large pour qu'un même logo n'apparaisse jamais deux fois à l'écran. -->
      <div class="container" appReveal="120">
        <div class="marquee">
          <div class="track">
            @for (g of [0, 1]; track g) {
              <div class="group" [attr.aria-hidden]="g === 1 ? 'true' : null">
                @for (c of clients(); track c.name; let i = $index) {
                  <a class="logo" [href]="c.url" target="_blank" rel="noopener" [style.--brand]="c.color"
                     [attr.tabindex]="g === 1 ? -1 : null"
                     [attr.aria-label]="g === 0 ? c.name + ', ' + t().clients.visit + ' ' + c.host : null"
                     (mousemove)="spot($event)">
                    @if (c.logo && !failed().has(c.name)) {
                      <img [src]="c.logo" [alt]="g === 0 ? c.name : ''" loading="lazy" (error)="fail(c.name)">
                    } @else {
                      <span class="logo__mark"><app-icon [name]="c.icon" [size]="24" /></span>
                      <span class="logo__text"><b>{{ c.name }}</b><small>{{ c.sub }}</small></span>
                    }
                    <span class="logo__visit">{{ c.host }} ↗</span>
                  </a>
                }
              </div>
            }
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .clients { padding: 88px 0 56px; background: #fff; overflow: hidden; }
    .clients__head { display: flex; flex-direction: column; align-items: center; text-align: center; gap: 10px; margin-bottom: 40px; }
    .clients__title { font-size: clamp(26px, 2.8vw, 36px); line-height: 1.1; font-weight: 700; text-wrap: balance; }

    /* Bande défilante */
    .marquee {
      --w: 300px; --gap: 220px; --speed: 26s;
      position: relative; overflow: hidden; padding: 22px 0 34px;
      -webkit-mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent);
      mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent);
    }
    .track { display: flex; width: max-content; animation: slide var(--speed) linear infinite; }
    .marquee:hover .track, .marquee:focus-within .track { animation-play-state: paused; }
    .group { display: flex; gap: var(--gap); padding-right: var(--gap); }
    @keyframes slide { to { transform: translateX(-50%); } }

    .logo {
      --mx: 50%; --my: 50%;
      position: relative; flex: none; width: var(--w); height: 120px; padding: 0 22px; justify-content: center;
      display: flex; align-items: center; gap: 14px; border-radius: 18px;
      background: #fff; border: 1.5px solid var(--line); box-shadow: 0 10px 30px -22px rgba(10,26,58,.35);
      transition: transform .35s cubic-bezier(.2,.7,.2,1), border-color .35s, box-shadow .35s, background .35s;
    }
    .logo::before { content: ''; position: absolute; inset: 0; border-radius: inherit; opacity: 0; transition: opacity .3s; pointer-events: none;
      background: radial-gradient(200px circle at var(--mx) var(--my), color-mix(in srgb, var(--brand) 16%, transparent), transparent 70%); }
    .logo:hover, .logo:focus-visible {
      transform: translateY(-8px) scale(1.03); background: #fff;
      border-color: var(--brand); box-shadow: 0 22px 40px -22px color-mix(in srgb, var(--brand) 70%, transparent);
    }
    .logo:hover::before, .logo:focus-visible::before { opacity: 1; }

    .logo__mark { position: relative; flex: none; width: 52px; height: 52px; display: grid; place-items: center; border-radius: 14px; color: #fff; background: var(--brand); transition: transform .35s; }
    .logo:hover .logo__mark { transform: rotate(-8deg); }
    .logo__text { position: relative; display: flex; flex-direction: column; min-width: 0; line-height: 1.15; filter: contrast(1.4);
      b { font: 700 19px var(--font-display); color: var(--brand); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      small { font-size: 13px; font-weight: 600; color: var(--muted); letter-spacing: .02em; } }
    img { position: relative; max-width: 100%; max-height: 92px; object-fit: contain; border-radius: 10px; }

    .logo__visit { position: absolute; left: 50%; bottom: -14px; translate: -50% 6px; opacity: 0; white-space: nowrap;
      padding: 5px 12px; border-radius: 999px; background: var(--navy); color: #fff; font-size: 12px; font-weight: 600;
      transition: opacity .25s, translate .25s; pointer-events: none; }
    .logo:hover .logo__visit, .logo:focus-visible .logo__visit { opacity: 1; translate: -50% 0; }

    @media (prefers-reduced-motion: reduce) { .track { width: auto; animation: none; } .group { flex-wrap: wrap; justify-content: center; gap: 20px; padding: 0; width: 100%; } .group[aria-hidden] { display: none; } }
    @media (max-width: 600px) { .clients { padding: 64px 0 32px; } .marquee { --w: 230px; --gap: 150px; --speed: 20s; } .logo { height: 100px; padding: 0 12px; } .logo__mark { display: none; } .logo__text b { font-size: 16px; white-space: normal; } }
  `],
})
export class Clients {
  readonly t = inject(LangService).t;
  readonly clients = computed(() => CLIENTS.map((c, i) => ({ ...c, sub: this.t().clients.subs[i] })));
  /** Logos introuvables : le logo typographique s'affiche à la place. */
  readonly failed = signal(new Set<string>());
  fail(name: string): void { this.failed.update((s) => new Set(s).add(name)); }

  spot(e: MouseEvent): void {
    const el = e.currentTarget as HTMLElement;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  }
}
