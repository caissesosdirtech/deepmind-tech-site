import { ChangeDetectionStrategy, Component, OnDestroy, afterNextRender, computed, inject, signal } from '@angular/core';
import { LangService } from '../i18n/lang.service';
import { CONTACT } from '../data/site-data';

/**
 * Bouton WhatsApp flottant (en bas à gauche).
 * Une bulle « Besoin d'aide ? » apparaît une fois après quelques secondes ;
 * le visiteur peut la fermer.
 */
@Component({
  selector: 'app-whatsapp-float',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="wa">
      @if (bubble()) {
        <div class="bubble" role="status">
          <button type="button" class="bubble__x" [attr.aria-label]="t().wa.close" (click)="bubble.set(false)">×</button>
          <p class="bubble__t">{{ t().wa.t }}</p>
          <p class="bubble__s">{{ t().wa.s }}</p>
        </div>
      }
      <a class="btn-wa" [href]="link()" target="_blank" rel="noopener" [attr.aria-label]="t().wa.aria" (click)="bubble.set(false)">
        <span class="ping" aria-hidden="true"></span>
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M20.5 11.6a8.5 8.5 0 0 1-12.6 7.4L3.5 20.5l1.5-4.3A8.5 8.5 0 1 1 20.5 11.6Z"/>
          <path d="M9 8.4c.3-.5.6-.5.9-.5h.5c.2 0 .4.1.5.4l.6 1.5c.1.2 0 .5-.1.6l-.5.6c-.1.2-.1.4 0 .5a6 6 0 0 0 2.5 2.4c.2.1.4.1.5 0l.6-.7c.2-.2.4-.2.6-.1l1.4.7c.2.1.3.3.3.5v.4c0 .4-.2.8-.6 1-.6.3-1.4.5-2.6.1a9 9 0 0 1-4.7-4.2c-.6-1.1-.5-2.1-.1-2.7Z" fill="currentColor" stroke="none"/>
        </svg>
        <span class="label">WhatsApp</span>
      </a>
    </div>
  `,
  styles: [`
    .wa { position: fixed; left: 24px; bottom: 24px; z-index: 50; display: flex; flex-direction: column; align-items: flex-start; gap: 12px; }
    .btn-wa {
      position: relative; display: inline-flex; align-items: center; gap: 0; height: 60px; min-width: 60px; padding: 0 15px; border-radius: 30px;
      background: #1FA855; color: #fff; box-shadow: 0 16px 32px -12px rgba(31,168,85,.75); overflow: visible;
      transition: background .25s, transform .3s cubic-bezier(.3,1.5,.5,1), gap .3s;
      animation: enter .6s 1s cubic-bezier(.3,1.5,.5,1) both;
    }
    @keyframes enter { from { opacity: 0; transform: translateY(30px) scale(.6); } }
    .btn-wa:hover { background: #179247; transform: translateY(-3px); gap: 10px; }
    .label { max-width: 0; overflow: hidden; white-space: nowrap; font: 700 15px var(--font-body); transition: max-width .35s cubic-bezier(.2,.8,.2,1); }
    .btn-wa:hover .label, .btn-wa:focus-visible .label { max-width: 110px; }
    .ping { position: absolute; inset: 0; border-radius: inherit; border: 2px solid #1FA855; animation: ping 2.4s ease-out infinite; pointer-events: none; }
    @keyframes ping { 0% { opacity: .7; transform: scale(1); } 80%, 100% { opacity: 0; transform: scale(1.35); } }
    .bubble {
      position: relative; max-width: 250px; padding: 14px 34px 14px 16px; border-radius: 16px 16px 16px 4px; background: #fff; color: var(--ink);
      box-shadow: 0 24px 50px -20px rgba(10,26,58,.45); border: 1px solid var(--line); animation: bubble .45s cubic-bezier(.3,1.5,.5,1);
    }
    @keyframes bubble { from { opacity: 0; transform: translateY(10px) scale(.9); transform-origin: bottom left; } }
    .bubble__t { font: 700 15px var(--font-display); }
    .bubble__s { margin-top: 2px; font-size: 13.5px; line-height: 1.4; color: var(--muted); }
    .bubble__x { position: absolute; top: 4px; right: 4px; width: 32px; height: 32px; border: 0; background: none; font-size: 20px; line-height: 1; color: var(--muted); cursor: pointer; border-radius: 8px; }
    .bubble__x:hover { background: var(--blue-soft); color: var(--navy); }
    @media (max-width: 600px) { .wa { left: 16px; bottom: 16px; } .btn-wa { height: 54px; min-width: 54px; padding: 0 12px; } .bubble { max-width: 220px; } }
  `],
})
export class WhatsappFloat implements OnDestroy {
  readonly t = inject(LangService).t;
  readonly link = computed(() => `${CONTACT.whatsapp}?text=${encodeURIComponent(this.t().wa.msg)}`);
  readonly bubble = signal(false);
  private timers: ReturnType<typeof setTimeout>[] = [];

  constructor() {
    afterNextRender(() => {
      let seen = false;
      try { seen = sessionStorage.getItem('dmt-wa-bubble') === '1'; } catch { /* stockage indisponible */ }
      if (seen) return;
      this.timers.push(setTimeout(() => {
        this.bubble.set(true);
        try { sessionStorage.setItem('dmt-wa-bubble', '1'); } catch { /* ignore */ }
      }, 6000));
      this.timers.push(setTimeout(() => this.bubble.set(false), 16000));
    });
  }

  ngOnDestroy(): void { this.timers.forEach(clearTimeout); }
}
