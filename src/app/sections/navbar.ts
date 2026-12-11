import {
  ChangeDetectionStrategy, Component, ElementRef, afterNextRender, computed, effect, inject, signal, viewChildren,
} from '@angular/core';
import { Logo } from '../shared/logo';
import { Icon } from '../shared/icon';
import { CONTACT, NAV_ANCHORS, SERVICE_ICONS } from '../data/site-data';
import { LangService } from '../i18n/lang.service';

/**
 * Barre de navigation :
 * - barre de contact en haut, qui disparaît au défilement ;
 * - barre principale qui devient une « pilule » flottante en verre dépoli ;
 * - indicateur orange qui glisse sous le lien survolé / actif ;
 * - méga-menu « Services » ;
 * - barre de progression de lecture ;
 * - menu mobile plein écran avec animations en cascade.
 */
@Component({
  selector: 'app-navbar',
  imports: [Logo, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(window:scroll)': 'onScroll()',
    '(window:resize)': 'moveInk(active())',
    '(document:keydown.escape)': 'closeAll()',
  },
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {
  readonly c = CONTACT;
  readonly i18n = inject(LangService);
  readonly t = this.i18n.t;
  readonly links = computed(() => NAV_ANCHORS.map((anchor) => ({ anchor, label: this.t().nav.links[anchor] })));
  readonly services = computed(() => SERVICE_ICONS.map((icon, i) => ({ n: '0' + (i + 1), icon, ...this.t().services.items[i] })));

  readonly scrolled = signal(false);
  readonly progress = signal(0);
  readonly active = signal('accueil');
  readonly mobileOpen = signal(false);
  readonly megaOpen = signal(false);
  readonly mobileServices = signal(false);
  readonly ink = signal({ left: 0, width: 0, visible: false });
  readonly inkStyle = computed(() => {
    const i = this.ink();
    return { transform: `translateX(${i.left}px)`, width: `${i.width}px`, opacity: i.visible ? 1 : 0 };
  });

  private readonly linkEls = viewChildren<ElementRef<HTMLElement>>('navLink');
  private megaTimer?: ReturnType<typeof setTimeout>;

  constructor() {
    afterNextRender(() => { this.onScroll(); setTimeout(() => this.moveInk(this.active()), 300); });
    // les libellés changent de largeur avec la langue : on replace l'indicateur
    effect(() => { this.i18n.lang(); setTimeout(() => this.moveInk(this.active()), 60); });
  }

  onScroll(): void {
    const y = window.scrollY;
    this.scrolled.set(y > 40);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    this.progress.set(max > 0 ? Math.min(1, y / max) : 0);

    const probe = y + window.innerHeight * 0.3;
    let current = this.links()[0].anchor;
    for (const l of this.links()) {
      if (l.anchor === 'contact') continue; // le formulaire est dans la bannière : pas une section à suivre
      const el = document.getElementById(l.anchor);
      if (el && el.getBoundingClientRect().top + y <= probe) current = l.anchor;
    }
    if (current !== this.active()) {
      this.active.set(current);
      this.moveInk(current);
    }
  }

  /** Place l'indicateur sous le lien demandé. */
  moveInk(anchor: string): void {
    const el = this.linkEls().find((r) => r.nativeElement.dataset['anchor'] === anchor)?.nativeElement;
    if (!el || !el.offsetParent) { this.ink.update((i) => ({ ...i, visible: false })); return; }
    this.ink.set({ left: el.offsetLeft + 12, width: el.offsetWidth - 24, visible: true });
  }

  openMega(): void { clearTimeout(this.megaTimer); this.megaOpen.set(true); }
  closeMega(delay = 160): void {
    clearTimeout(this.megaTimer);
    this.megaTimer = setTimeout(() => this.megaOpen.set(false), delay);
  }

  toggleMobile(): void {
    const open = !this.mobileOpen();
    this.mobileOpen.set(open);
    document.body.style.overflow = open ? 'hidden' : '';
  }

  closeAll(): void {
    this.megaOpen.set(false);
    if (this.mobileOpen()) this.toggleMobile();
  }
}
