import {
  ChangeDetectionStrategy, Component, ElementRef, OnDestroy, afterNextRender, input, viewChild,
} from '@angular/core';

interface Dot { x: number; y: number; vx: number; vy: number; }

/**
 * Réseau de nœuds connectés qui suit le curseur (lignes du curseur vers les nœuds proches).
 * À placer en premier enfant d'une section : il se met en arrière-plan de son contenu.
 * - tone : 'light' pour les fonds clairs, 'dark' pour les fonds bleu marine / orange.
 * - intensity : 0 à 1, opacité globale de l'effet.
 * L'animation ne tourne que lorsque la section est visible à l'écran.
 */
@Component({
  selector: 'app-net-bg',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<canvas #cv aria-hidden="true"></canvas>`,
  styles: [`
    :host { position: absolute; inset: 0; z-index: 0; pointer-events: none; overflow: hidden; }
    canvas { width: 100%; height: 100%; display: block; }
  `],
})
export class NetBg implements OnDestroy {
  readonly tone = input<'light' | 'dark'>('light');
  readonly intensity = input(1);
  readonly density = input(12000);

  private readonly cv = viewChild.required<ElementRef<HTMLCanvasElement>>('cv');
  private raf = 0;
  private running = false;
  private cleanup: Array<() => void> = [];

  constructor() { afterNextRender(() => this.start()); }

  ngOnDestroy(): void { this.running = false; cancelAnimationFrame(this.raf); this.cleanup.forEach((f) => f()); }

  private start(): void {
    const canvas = this.cv().nativeElement;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const host = (canvas.closest('section, footer') ?? canvas.parentElement!) as HTMLElement;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dark = this.tone() === 'dark';
    const k = this.intensity();
    const line = dark ? '143,184,255' : '30,86,200';
    const dotCol = dark ? `rgba(180,205,255,${.55 * k})` : `rgba(30,86,200,${.45 * k})`;
    const LINK = 150, MOUSE = 210;
    const mouse = { x: -9999, y: -9999 };
    let dots: Dot[] = [], w = 0, h = 0;

    const resize = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      w = canvas.offsetWidth; h = canvas.offsetHeight;
      if (!w || !h) return;
      canvas.width = w * dpr; canvas.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.max(12, Math.min(110, Math.floor((w * h) / this.density())));
      dots = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .4, vy: (Math.random() - .5) * .4 }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const d of dots) {
        const mx = mouse.x - d.x, my = mouse.y - d.y, md = Math.hypot(mx, my);
        if (md < MOUSE && md > 30) { d.x += (mx / md) * .35; d.y += (my / md) * .35; }
        d.x += d.vx; d.y += d.vy;
        if (d.x < 0 || d.x > w) d.vx *= -1;
        if (d.y < 0 || d.y > h) d.vy *= -1;
      }
      for (let i = 0; i < dots.length; i++) {
        const a = dots[i];
        for (let j = i + 1; j < dots.length; j++) {
          const b = dots[j], dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < LINK) { ctx.strokeStyle = `rgba(${line},${(1 - dist / LINK) * .26 * k})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
        }
      }
      for (const a of dots) {
        const md = Math.hypot(a.x - mouse.x, a.y - mouse.y), near = md < MOUSE;
        if (near) { ctx.strokeStyle = `rgba(255,122,0,${(1 - md / MOUSE) * .85})`; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke(); }
        ctx.fillStyle = near ? '#FF7A00' : dotCol;
        ctx.beginPath(); ctx.arc(a.x, a.y, near ? 3 : 2.2, 0, Math.PI * 2); ctx.fill();
      }
      if (mouse.x > -1000) {
        ctx.fillStyle = 'rgba(255,122,0,.18)'; ctx.beginPath(); ctx.arc(mouse.x, mouse.y, 10, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#FF7A00'; ctx.beginPath(); ctx.arc(mouse.x, mouse.y, 3.5, 0, Math.PI * 2); ctx.fill();
      }
      if (this.running && !reduced) this.raf = requestAnimationFrame(draw);
    };

    const move = (e: MouseEvent) => { const r = canvas.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; };
    const leave = () => { mouse.x = mouse.y = -9999; };
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !this.running) { this.running = true; if (!dots.length) resize(); draw(); }
      else if (!e.isIntersecting) { this.running = false; cancelAnimationFrame(this.raf); }
    });
    const ro = new ResizeObserver(() => resize());

    resize();
    io.observe(canvas); ro.observe(canvas);
    host.addEventListener('mousemove', move);
    host.addEventListener('mouseleave', leave);
    this.cleanup.push(() => io.disconnect(), () => ro.disconnect(),
      () => host.removeEventListener('mousemove', move), () => host.removeEventListener('mouseleave', leave));
  }
}
