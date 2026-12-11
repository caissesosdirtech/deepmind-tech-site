import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RevealDirective } from '../shared/reveal.directive';
import { NetBg } from '../shared/net-bg';
import { LangService } from '../i18n/lang.service';
import { CONTACT } from '../data/site-data';

/** FAQ en accordéon (questions / réponses dans i18n : faq.items). */
@Component({
  selector: 'app-faq',
  imports: [RevealDirective, NetBg],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="faq" class="faq has-net">
      <app-net-bg [intensity]="0.7" />
      <div class="container faq__inner">
        <div class="intro" appReveal>
          <p class="kicker">{{ t().faq.kicker }}</p>
          <h2 class="h2" style="margin-top: 10px">{{ t().faq.h2 }}</h2>
          <p class="lead" style="margin-top: 16px">{{ t().faq.lead }}</p>
          <div class="help">
            <a class="btn btn--orange" href="#contact">{{ t().faq.btn }}</a>
            <a class="help__wa" [href]="c.whatsapp" target="_blank" rel="noopener">WhatsApp · {{ c.phone }}</a>
          </div>
        </div>

        <div class="list" appReveal="120">
          @for (item of t().faq.items; track $index; let i = $index) {
            <div class="item" [class.open]="open() === i">
              <h3>
                <button type="button" [id]="'faq-q' + i" [attr.aria-expanded]="open() === i" [attr.aria-controls]="'faq-a' + i"
                        (click)="toggle(i)">
                  <span class="num">{{ i + 1 < 10 ? '0' + (i + 1) : i + 1 }}</span>
                  <span class="q">{{ item.q }}</span>
                  <span class="plus" aria-hidden="true"></span>
                </button>
              </h3>
              <div class="a" [id]="'faq-a' + i" role="region" [attr.aria-labelledby]="'faq-q' + i">
                <div><p>{{ item.a }}</p></div>
              </div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
  styles: [`
    .faq { background: var(--blue-soft); }
    .faq__inner { display: flex; flex-wrap: wrap; gap: 48px; align-items: flex-start; padding: 100px 0; }
    .intro { flex: 1 1 340px; min-width: 0; }
    @media (min-width: 980px) { .intro { position: sticky; top: 120px; } }
    .help { margin-top: 28px; display: flex; flex-direction: column; align-items: flex-start; gap: 12px; }
    .help__wa { font-weight: 600; color: #178A47; }
    .help__wa:hover { text-decoration: underline; }
    .list { flex: 1.5 1 520px; min-width: 0; display: flex; flex-direction: column; gap: 12px; }
    .item { border-radius: 16px; background: #fff; border: 1px solid var(--line); transition: border-color .3s, box-shadow .3s; }
    .item.open { border-color: #C7D6F3; box-shadow: 0 20px 40px -28px rgba(10,26,58,.45); }
    h3 { margin: 0; font-size: inherit; }
    button { width: 100%; display: flex; align-items: center; gap: 16px; min-height: 64px; padding: 16px 20px; border: 0; background: none; cursor: pointer; text-align: left; color: var(--navy); border-radius: 16px; }
    .num { flex: none; font: 700 14px var(--font-display); color: var(--orange-ink); width: 24px; }
    .q { flex: 1; font: 700 17px/1.35 var(--font-display); }
    .plus { position: relative; flex: none; width: 34px; height: 34px; border-radius: 50%; background: var(--blue-soft); transition: background .3s, transform .35s; }
    .plus::before, .plus::after { content: ''; position: absolute; left: 50%; top: 50%; width: 13px; height: 2px; border-radius: 2px; background: var(--navy); translate: -50% -50%; transition: transform .35s, background .3s; }
    .plus::after { transform: rotate(90deg); }
    .item.open .plus { background: var(--orange); transform: rotate(180deg); }
    .item.open .plus::before, .item.open .plus::after { background: #fff; }
    .item.open .plus::after { transform: rotate(0deg); }
    button:hover .q { color: var(--blue); }
    .a { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .4s cubic-bezier(.2,.8,.2,1); }
    .item.open .a { grid-template-rows: 1fr; }
    .a > div { overflow: hidden; }
    .a p { padding: 0 20px 20px 60px; font-size: 15.5px; line-height: 1.7; color: var(--muted); }
    @media (max-width: 600px) { .faq__inner { padding: 72px 0; } .a p { padding-left: 20px; } .q { font-size: 16px; } }
  `],
})
export class Faq {
  readonly t = inject(LangService).t;
  readonly c = CONTACT;
  readonly open = signal<number | null>(0);
  toggle(i: number): void { this.open.update((o) => (o === i ? null : i)); }
}
