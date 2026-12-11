import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { LangService } from '../i18n/lang.service';
import { Icon } from '../shared/icon';
import { RevealDirective } from '../shared/reveal.directive';
import { NetBg } from '../shared/net-bg';
import { CONTACT, COURSES, FORMATION_ICONS, TRAINING_SESSIONS } from '../data/site-data';

/** Formations TIC et calendrier des sessions. */
@Component({
  selector: 'app-work',
  imports: [Icon, RevealDirective, NetBg],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="formations" class="has-net">
      <app-net-bg [intensity]="0.8" />
      <div class="container formations">
      <div class="f__intro" appReveal>
        <p class="kicker">{{ t().formations.kicker }}</p>
        <h2 class="h2" style="margin-top: 10px">{{ t().formations.h2 }}</h2>
        <p class="lead" style="margin-top: 16px">{{ t().formations.lead }}</p>
        <a class="btn btn--navy" href="#contact" style="margin-top: 26px">{{ t().formations.btn }}</a>
      </div>
      <div class="f__grid">
        @for (f of formations(); track $index; let i = $index) {
          <div class="module" [appReveal]="i * 90">
            <span class="module__icon"><app-icon [name]="f.icon" [size]="26" /></span>
            <div>
              <h3>{{ f.title }}</h3><p>{{ f.text }}</p>
              <div class="links">
                <a class="enroll prog" [href]="'#' + courses[i].slug">{{ t().training.ui.seeProgram }}</a>
                <a class="enroll" [href]="waLink(t().formations.waEnroll + ' « ' + f.title + ' ».')" target="_blank" rel="noopener">{{ t().formations.enroll }} →</a>
              </div>
            </div>
          </div>
        }
      </div>
      <div class="sessions" appReveal>
        <div class="sessions__head">
          <span class="sessions__icon" aria-hidden="true">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4M8 14h2M14 14h2M8 17h2"/></svg>
          </span>
          <div><p class="kicker">{{ t().formations.sessionsKicker }}</p><h3>{{ t().formations.sessionsTitle }}</h3></div>
        </div>
        @if (sessions().length) {
          <ul class="sessions__list">
            @for (s of sessions(); track $index) {
              <li>
                <span class="date">{{ s.date }}</span>
                <span class="what"><b>{{ s.title }}</b><small>{{ s.place }}@if (s.seats) { · {{ s.seats }} {{ t().formations.seats }} }</small></span>
                <a class="btn btn--orange" [href]="waLink(t().formations.waEnroll + ' « ' + s.title + ' » (' + s.date + ').')" target="_blank" rel="noopener">{{ t().formations.enroll }}</a>
              </li>
            }
          </ul>
        } @else {
          <div class="sessions__empty">
            <p>{{ t().formations.sessionsEmpty }}</p>
            <a class="btn btn--navy" [href]="waLink(t().formations.waNotify)" target="_blank" rel="noopener">{{ t().formations.notify }}</a>
          </div>
        }
      </div>
      </div>
    </section>
  `,
  styles: [`
    .formations { display: flex; flex-wrap: wrap; gap: 48px; align-items: center; padding: 100px 0; }
    .f__intro { flex: 1 1 360px; min-width: 0; }
    .f__grid { flex: 1.3 1 520px; min-width: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 16px; }
    .module { display: flex; gap: 16px; padding: 22px; border-radius: 16px; border: 1px solid var(--line); background: #fff; transition: border-color .3s, transform .3s, box-shadow .3s; }
    .module:hover { border-color: var(--orange); transform: translateY(-4px); box-shadow: 0 20px 40px -28px rgba(10,26,58,.4); }
    .module__icon { flex: none; width: 52px; height: 52px; border-radius: 12px; display: grid; place-items: center; background: var(--orange-soft); color: var(--orange-ink); }
    .module h3 { font-size: 18px; }
    .module p { margin-top: 4px; font-size: 14.5px; color: var(--muted); }
    .links { display: flex; flex-wrap: wrap; gap: 4px 16px; }
    .prog { color: var(--blue) !important; }
    .enroll { display: inline-block; margin-top: 10px; font-size: 14px; font-weight: 700; color: var(--orange-ink); transition: transform .2s; }
    .enroll:hover { transform: translateX(3px); text-decoration: underline; }
    .sessions { flex-basis: 100%; padding: 26px; border-radius: 20px; background: #fff; border: 1px solid var(--line); box-shadow: 0 24px 50px -36px rgba(10,26,58,.5); }
    .sessions__head { display: flex; align-items: center; gap: 16px; margin-bottom: 18px; }
    .sessions__head h3 { font-size: 22px; margin-top: 2px; }
    .sessions__icon { flex: none; width: 54px; height: 54px; border-radius: 14px; display: grid; place-items: center; background: var(--navy); color: #fff; }
    .sessions__empty { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px 32px; padding: 18px 20px; border-radius: 14px; background: var(--blue-soft); }
    .sessions__empty p { flex: 1 1 380px; color: var(--muted); font-size: 15.5px; }
    .sessions__list { list-style: none; margin: 0; padding: 0; display: grid; gap: 10px; }
    .sessions__list li { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 20px; padding: 14px 16px; border-radius: 14px; border: 1px solid var(--line); }
    .date { min-width: 170px; font: 700 15px var(--font-display); color: var(--orange-ink); }
    .what { flex: 1 1 220px; display: flex; flex-direction: column; } .what small { color: var(--muted); }
    .sessions__list .btn { min-height: 44px; padding: 0 18px; font-size: 14.5px; }

    @media (max-width: 600px) { .formations { padding: 72px 0; } }
  `],
})
export class Work {
  readonly t = inject(LangService).t;
  readonly courses = COURSES;
  readonly formations = computed(() => FORMATION_ICONS.map((icon, i) => ({ icon, ...this.t().formations.items[i] })));
  private readonly i18n = inject(LangService);
  /** Sessions à venir, triées, avec dates formatées dans la langue du visiteur. */
  readonly sessions = computed(() => {
    const lang = this.i18n.lang(), t = this.t();
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const fmt = new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : 'fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
    const parse = (d: string) => { const [y, m, j] = d.split('-').map(Number); return new Date(y, m - 1, j); };
    return TRAINING_SESSIONS
      .filter((s) => parse(s.end ?? s.start) >= today)
      .sort((a, b) => a.start.localeCompare(b.start))
      .map((s) => ({
        title: t.formations.items[s.module]?.title ?? '',
        date: s.end ? `${fmt.format(parse(s.start))} → ${fmt.format(parse(s.end))}` : fmt.format(parse(s.start)),
        place: s.place[lang], seats: s.seats,
      }));
  });
  waLink(msg: string): string { return `${CONTACT.whatsapp}?text=${encodeURIComponent(msg)}`; }
}
