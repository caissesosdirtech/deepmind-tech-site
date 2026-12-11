import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { LangService } from '../i18n/lang.service';
import { Logo } from '../shared/logo';
import { NetBg } from '../shared/net-bg';
import { CONTACT, NAV_ANCHORS } from '../data/site-data';

/** Pied de page sombre en colonnes. */
@Component({
  selector: 'app-footer',
  imports: [Logo, NetBg],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="footer has-net">
      <app-net-bg tone="dark" [intensity]="0.9" />
      <div class="container cols">
        <div class="brand">
          <app-logo [card]="true" [height]="64" />
          <p>{{ t().footer.about }}</p>
          <p class="motto">{{ t().hero.motto }}</p>
        </div>
        <div>
          <h3>{{ t().footer.services }}</h3>
          <ul>@for (s of t().services.items; track $index) { <li><a href="#services">{{ s.title }}</a></li> }</ul>
        </div>
        <div>
          <h3>{{ t().footer.links }}</h3>
          <ul>@for (l of links(); track l.anchor) { <li><a [href]="'#' + l.anchor">{{ l.label }}</a></li> }</ul>
        </div>
        <div>
          <h3>{{ t().footer.contact }}</h3>
          <ul class="contact">
            <li><span>{{ t().footer.phone }}</span><a [href]="c.phoneHref">{{ c.phone }}</a></li>
            <li><span>{{ t().footer.wa }}</span><a [href]="c.whatsapp" target="_blank" rel="noopener">{{ t().footer.waLink }}</a></li>
            <li><span>{{ t().footer.email }}</span><a [href]="'mailto:' + c.email">{{ c.email }}</a></li>
            <li><span>{{ t().footer.locationLabel }}</span>{{ t().location }}</li>
          </ul>
        </div>
      </div>
      <div class="bottom">
        <div class="container bottom__inner">
          <p>© {{ year }} Deep Mind Technologie. {{ t().footer.rights }}</p>
          <nav class="legal-links" [attr.aria-label]="t().footer.legalAria">
            <a href="#mentions-legales">{{ t().footer.mentions }}</a>
            <a href="#confidentialite">{{ t().footer.privacy }}</a>
            <a href="#accueil">{{ t().footer.top }}</a>
          </nav>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    .footer { background: var(--navy); color: #A9B6D2; font-size: 15px; border-top: 4px solid var(--orange); }
    .cols { display: grid; grid-template-columns: 1.5fr 1fr 0.8fr 1.2fr; gap: 40px; padding: 72px 0 56px; }
    .brand p { margin-top: 18px; max-width: 330px; }
    .motto { font-weight: 600; color: var(--orange) !important; }
    h3 { color: #fff; font-size: 18px; margin-bottom: 18px; position: relative; padding-bottom: 10px; }
    h3::after { content: ''; position: absolute; left: 0; bottom: 0; width: 32px; height: 2px; background: var(--orange); }
    ul { list-style: none; padding: 0; margin: 0; display: grid; gap: 10px; }
    a { transition: color .2s, padding .2s; }
    ul a:hover { color: #fff; padding-left: 4px; }
    .contact li { display: flex; flex-direction: column; word-break: break-word; color: #fff; }
    .contact span { font-size: 12.5px; color: #8FA0C2; }
    .bottom { background: var(--navy-deep); }
    .bottom__inner { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 10px 24px; padding: 20px 0; font-size: 14px; }
    .bottom a:hover { color: #fff; }
    .legal-links { display: flex; flex-wrap: wrap; gap: 6px 22px; }
    @media (max-width: 900px) { .cols { grid-template-columns: 1fr 1fr; } }
    @media (max-width: 560px) { .cols { grid-template-columns: 1fr; padding: 56px 0 40px; } }
  `],
})
export class Footer {
  readonly c = CONTACT;
  readonly t = inject(LangService).t;
  readonly links = computed(() => [...NAV_ANCHORS.slice(0, -1), 'faq', 'contact'].map((anchor) => ({ anchor, label: this.t().nav.links[anchor] })));
  readonly year = new Date().getFullYear();
}
