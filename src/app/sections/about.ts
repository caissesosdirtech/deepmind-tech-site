import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { LangService } from '../i18n/lang.service';
import { RevealDirective } from '../shared/reveal.directive';
import { NetBg } from '../shared/net-bg';

/** À propos : collage de trois visuels à gauche, texte et liste de domaines à droite. */
@Component({
  selector: 'app-about',
  imports: [RevealDirective, NetBg],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="apropos" class="has-net">
      <app-net-bg [intensity]="0.8" />
      <div class="container about">
      <div class="collage" aria-hidden="true" appReveal>
        <!-- Visuel 1 : photo public/images/about/photo-1.jpg (sinon illustration) -->
        <div class="tile t1">
          @if (!missing()[0]) {
            <img class="photo" src="images/about/photo-1.jpg" alt="" loading="lazy" (error)="fail(0)">
            <span class="chip">{{ t().about.chips[0] }}</span>
          } @else {
          <div class="bar"><i></i><i></i><i></i></div>
          <div class="dash">
            <div class="side"><b></b><span class="on"></span><span></span><span></span></div>
            <div class="main">
              <div class="kpis"><span>128</span><span>94</span><span class="o">7</span></div>
              <div class="chart"><i style="--h:40%"></i><i style="--h:70%"></i><i style="--h:55%"></i><i class="b" style="--h:85%"></i><i class="o" style="--h:95%"></i></div>
            </div>
          </div>
          }
        </div>
        <!-- Visuel 2 : photo public/images/about/photo-2.jpg (sinon illustration) -->
        <div class="tile t2">
          @if (!missing()[1]) {
            <img class="photo" src="images/about/photo-2.jpg" alt="" loading="lazy" (error)="fail(1)">
            <span class="chip">{{ t().about.chips[1] }}</span>
          } @else {
          <div class="phone">
            <span class="ph-head"></span><span class="ln"></span><span class="ln s"></span>
            <div class="ph-grid"><span></span><span class="o"></span><span class="o"></span><span></span></div>
          </div>
          }
        </div>
        <!-- Visuel 3 : photo public/images/about/photo-3.jpg (sinon illustration) -->
        <div class="tile t3" [class.t3--photo]="!missing()[2]">
          @if (!missing()[2]) {
            <img class="photo" src="images/about/photo-3.jpg" alt="" loading="lazy" (error)="fail(2)">
            <span class="chip">{{ t().about.chips[2] }}</span>
          } @else {
          <pre><b class="k">&lt;h1&gt;</b>{{ t().about.codeHello }}<b class="k">&lt;/h1&gt;</b>
<b class="k">&lt;p&gt;</b>{{ t().about.codeSite }}<b class="k">&lt;/p&gt;</b></pre>
          <span class="tag">{{ t().about.codeTag }}</span>
          }
        </div>
        <div class="badge"><strong>7</strong><span>{{ t().about.badge[0] }}<br>{{ t().about.badge[1] }}</span></div>
      </div>

      <div class="text" appReveal="120">
        <p class="kicker">{{ t().about.kicker }}</p>
        <h2 class="h2" style="margin-top: 10px">{{ t().about.h2 }}</h2>
        <p class="lead" style="margin-top: 18px">{{ t().about.lead }}</p>
        <ul class="points">
          @for (p of t().about.points; track p) {
            <li><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg>{{ p }}</li>
          }
        </ul>
        <a class="btn btn--navy" href="#services" style="margin-top: 30px">{{ t().about.btn }}</a>
      </div>
      </div>
    </section>
  `,
  styles: [`
    .about { display: flex; flex-wrap: wrap; align-items: center; gap: 64px; padding: 104px 0; }
    .collage { flex: 1 1 440px; min-width: 0; position: relative; height: 480px; }
    .tile { position: absolute; border-radius: 18px; overflow: hidden; box-shadow: var(--shadow); transition: transform .5s cubic-bezier(.2,.7,.2,1); }
    .collage:hover .t1 { transform: translate(-6px, -6px); }
    .collage:hover .t2 { transform: translate(6px, -8px); }
    .collage:hover .t3 { transform: translate(4px, 6px); }
    .t1 { left: 0; top: 0; width: 62%; height: 62%; background: #fff; border: 1px solid var(--line); }
    .bar { display: flex; gap: 5px; padding: 9px 12px; background: #F2F5FA; i { width: 9px; height: 9px; border-radius: 50%; background: #FF5F57; } i:nth-child(2) { background: #FEBC2E; } i:nth-child(3) { background: #28C840; } }
    .dash { display: flex; height: calc(100% - 27px); }
    .side { width: 48px; background: var(--navy); padding: 12px 8px; display: flex; flex-direction: column; gap: 8px;
      b { height: 14px; border-radius: 4px; background: #2F6FE4; } span { height: 6px; border-radius: 3px; background: #2B3D63; } .on { background: var(--orange); } }
    .main { flex: 1; padding: 12px; background: #F7F9FD; display: flex; flex-direction: column; gap: 10px; }
    .kpis { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px;
      span { background: #fff; border: 1px solid var(--line); border-radius: 8px; padding: 8px; font: 700 18px var(--font-display); } .o { color: #E86A00; } }
    .chart { flex: 1; display: flex; align-items: flex-end; gap: 8px; background: #fff; border: 1px solid var(--line); border-radius: 8px; padding: 10px;
      i { flex: 1; height: var(--h); background: #C9D8F5; border-radius: 3px; } .b { background: #2F6FE4; } .o { background: var(--orange); } }
    .t2 { right: 0; top: 8%; width: 34%; height: 58%; background: var(--orange); display: grid; place-items: center; }
    .phone { width: 72%; height: 82%; border-radius: 20px; border: 5px solid var(--navy); background: #fff; padding: 12px 8px; display: flex; flex-direction: column; gap: 7px; }
    .ph-head { height: 30px; border-radius: 8px; background: var(--navy); }
    .ln { height: 6px; width: 80%; border-radius: 3px; background: #D8E1F2; &.s { width: 55%; } }
    .ph-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 5px; span { height: 34px; border-radius: 6px; background: var(--blue-soft); } .o { background: var(--orange-soft); } }
    .t3 { left: 18%; bottom: 0; width: 64%; height: 32%; background: var(--navy-deep); color: #D8E3FF; padding: 18px 20px; display: flex; flex-direction: column; justify-content: space-between; }
    pre { margin: 0; font: 500 14px/1.7 ui-monospace, monospace; white-space: pre-wrap; .k { color: #FFB066; font-weight: 500; } }
    .tag { font-size: 12px; font-weight: 600; color: #8FA0C2; }
    .photo { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; transition: transform .8s cubic-bezier(.2,.7,.2,1); }
    .tile:hover .photo { transform: scale(1.06); }
    .chip { position: absolute; left: 12px; bottom: 12px; padding: 6px 12px; border-radius: 999px; background: rgba(10,26,58,.82); color: #fff; font-size: 12.5px; font-weight: 600; backdrop-filter: blur(6px); }
    .tile:has(.photo)::after { content: ''; position: absolute; inset: 0; border-radius: inherit; box-shadow: inset 0 0 0 1px rgba(255,255,255,.25); pointer-events: none; }
    .t3--photo { padding: 0; border: 4px solid #fff; }
    .t3--photo .photo { object-position: center 30%; }
    .t1 .photo { object-position: 40% center; }
    .t2 .photo { object-position: 52% center; }
    .badge { position: absolute; right: 2%; bottom: 10%; display: flex; align-items: center; gap: 10px; padding: 14px 18px; border-radius: 14px; background: #fff; box-shadow: var(--shadow);
      strong { font: 700 36px/1 var(--font-display); color: var(--orange); } span { font-size: 13px; font-weight: 600; line-height: 1.2; color: var(--muted); } }

    .text { flex: 1 1 440px; min-width: 0; }
    .points { list-style: none; padding: 0; margin: 26px 0 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 12px 20px; }
    .points li { display: flex; align-items: center; gap: 10px; font-weight: 600; font-size: 15.5px; }
    .points svg { flex: none; width: 28px; height: 28px; padding: 5px; border-radius: 50%; background: var(--orange-soft); color: var(--orange-ink); }
    @media (max-width: 600px) { .about { padding: 72px 0; gap: 40px; } .collage { height: 380px; } .badge { display: none; } pre { font-size: 12px; } }
  `],
})
export class About {
  readonly t = inject(LangService).t;
  /** Photos absentes : l'illustration de remplacement s'affiche. */
  readonly missing = signal([false, false, false]);
  fail(i: number): void { this.missing.update((m) => m.map((v, k) => (k === i ? true : v))); }
}
