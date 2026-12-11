import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';

/**
 * Logo officiel Deep Mind Technologie (public/images/logo-dmt*.webp).
 * `card` : pose le logo sur un fond blanc arrondi (pour les fonds sombres).
 */
@Component({
  selector: 'app-logo',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span class="logo" [class.logo--card]="card()">
      @if (ok()) {
        <img src="images/logo-dmt-small.webp" alt="Deep Mind Technologie" width="440" height="164" [style.height.px]="height()" (error)="ok.set(false)">
      } @else {
        <span class="txt">Deep <em>Mind</em><br>Technologie</span>
      }
    </span>
  `,
  styles: [`
    .logo { display: inline-flex; align-items: center; }
    img { width: auto; display: block; transition: height .45s cubic-bezier(.2,.8,.2,1); }
    .txt { font: 700 18px/1.05 var(--font-display); color: var(--navy); } .txt em { font-style: normal; color: #E86A00; }
    .logo--card { background: #fff; padding: 10px 14px; border-radius: 14px; }
  `],
})
export class Logo {
  readonly height = input(54);
  readonly card = input(false);
  readonly ok = signal(true);
}
