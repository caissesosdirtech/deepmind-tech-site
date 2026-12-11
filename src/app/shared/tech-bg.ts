import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NetBg } from './net-bg';

interface Trace { d: string; len: number; ex: number; ey: number; sx: number; sy: number; delay: number; dur: number; }

/** Petit générateur pseudo-aléatoire déterministe (même dessin à chaque chargement). */
function rng(seed: number) {
  return () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
}

/** Génère des pistes de circuit imprimé (segments horizontaux / verticaux / à 45°) partant des bords. */
function makeTraces(): Trace[] {
  const r = rng(42);
  const W = 1440, H = 760, step = 24, out: Trace[] = [];
  const starts: Array<[number, number, number, number]> = [];
  for (let i = 0; i < 9; i++) starts.push([0, 60 + i * 74, 1, 0]);            // bord gauche → droite
  for (let i = 0; i < 8; i++) starts.push([80 + i * 120, H, 0, -1]);          // bas → haut
  for (let i = 0; i < 4; i++) starts.push([140 + i * 210, 0, 0, 1]);          // haut → bas
  for (const [x0, y0, dx0, dy0] of starts) {
    let x = x0, y = y0, dx = dx0, dy = dy0, len = 0;
    let d = `M${x} ${y}`;
    const segs = 2 + Math.floor(r() * 3);
    for (let s = 0; s < segs; s++) {
      const n = (2 + Math.floor(r() * 6)) * step;
      if (s > 0) {
        // virage à 45° puis reprise dans une direction orthogonale
        const turn = r() < .5 ? 1 : -1;
        const ndx = dx === 0 ? turn : 0, ndy = dy === 0 ? turn : 0;
        const k = step;
        x += (dx + ndx) * k; y += (dy + ndy) * k; len += Math.SQRT2 * k;
        d += ` L${x} ${y}`;
        dx = ndx; dy = ndy;
      }
      x += dx * n; y += dy * n; len += n;
      x = Math.max(0, Math.min(W, x)); y = Math.max(0, Math.min(H, y));
      d += ` L${x} ${y}`;
    }
    out.push({ d, len: Math.round(len), ex: x, ey: y, sx: x0, sy: y0, delay: +(r() * 6).toFixed(2), dur: +(3 + r() * 3).toFixed(2) });
  }
  return out;
}

/**
 * Arrière-plan « TIC » : circuit imprimé dont les pistes sont parcourues par des impulsions
 * de données + réseau de nœuds connectés qui réagit au curseur.
 */
@Component({
  selector: 'app-tech-bg',
  imports: [NetBg],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg class="pcb" viewBox="0 0 1440 760" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3"/></filter>
      </defs>
      <g class="tracks">
        @for (t of traces; track $index) {
          <path [attr.d]="t.d" />
        }
      </g>
      <g class="pads">
        @for (t of traces; track $index) {
          <circle [attr.cx]="t.ex" [attr.cy]="t.ey" r="5" />
          <circle class="hole" [attr.cx]="t.ex" [attr.cy]="t.ey" r="2" />
        }
      </g>
      <g class="pulses">
        @for (t of traces; track $index) {
          <path [attr.d]="t.d" [style.--len]="t.len" [style.animation-delay.s]="t.delay" [style.animation-duration.s]="t.dur" />
        }
      </g>
      <!-- puce centrale décorative -->
      <g class="chip" transform="translate(1090 560)">
        <rect x="-46" y="-46" width="92" height="92" rx="10" />
        <rect class="core" x="-26" y="-26" width="52" height="52" rx="6" />
        @for (i of [0,1,2,3,4]; track i) {
          <line [attr.x1]="-30 + i * 15" y1="-46" [attr.x2]="-30 + i * 15" y2="-62" />
          <line [attr.x1]="-30 + i * 15" y1="46" [attr.x2]="-30 + i * 15" y2="62" />
          <line x1="-46" [attr.y1]="-30 + i * 15" x2="-62" [attr.y2]="-30 + i * 15" />
          <line x1="46" [attr.y1]="-30 + i * 15" x2="62" [attr.y2]="-30 + i * 15" />
        }
      </g>
    </svg>
    <app-net-bg />
    <div class="code" aria-hidden="true">
      <span style="--x:6%;--y:18%;--d:0s">&lt;/&gt;</span>
      <span style="--x:44%;--y:12%;--d:-3s">01101</span>
      <span style="--x:30%;--y:86%;--d:-6s">{{ '{' }} api {{ '}' }}</span>
      <span style="--x:58%;--y:70%;--d:-2s">git push</span>
      <span style="--x:12%;--y:62%;--d:-8s">0x1F</span>
    </div>
  `,
  styles: [`
    :host { position: absolute; inset: 0; overflow: hidden; pointer-events: none; }
    .pcb { position: absolute; inset: 0; width: 100%; height: 100%; }
    .pcb, .code {
      -webkit-mask-image: radial-gradient(ellipse 42% 55% at 26% 58%, rgba(0,0,0,.28) 0%, rgba(0,0,0,.5) 55%, #000 100%);
      mask-image: radial-gradient(ellipse 42% 55% at 26% 58%, rgba(0,0,0,.28) 0%, rgba(0,0,0,.5) 55%, #000 100%); }
    .code { position: absolute; inset: 0; }
    .tracks path { fill: none; stroke: rgba(30,86,200,.13); stroke-width: 2; stroke-linejoin: round; }
    .pads circle { fill: #fff; stroke: rgba(30,86,200,.28); stroke-width: 2; }
    .pads .hole { fill: rgba(30,86,200,.28); stroke: none; }
    .pulses path {
      fill: none; stroke: var(--orange); stroke-width: 2.6; stroke-linecap: round;
      stroke-dasharray: 46 calc(var(--len) * 1px); stroke-dashoffset: 46;
      animation: pulse linear infinite; filter: drop-shadow(0 0 4px rgba(255,122,0,.8)); opacity: .85;
    }
    .pulses path:nth-child(3n) { stroke: var(--blue); filter: drop-shadow(0 0 4px rgba(47,111,228,.8)); }
    @keyframes pulse { to { stroke-dashoffset: calc(var(--len) * -1px); } }
    .chip rect { fill: rgba(255,255,255,.06); stroke: rgba(255,255,255,.28); stroke-width: 2; }
    .chip .core { fill: rgba(255,122,0,.22); stroke: rgba(255,122,0,.7); animation: core 3s ease-in-out infinite; }
    .chip line { stroke: rgba(255,255,255,.3); stroke-width: 3; stroke-linecap: round; }
    @keyframes core { 50% { fill: rgba(255,122,0,.45); } }
    .code span {
      position: absolute; left: var(--x); top: var(--y); font: 600 15px ui-monospace, monospace; color: rgba(30,86,200,.18);
      animation: drift 14s ease-in-out infinite; animation-delay: var(--d);
    }
    @keyframes drift { 50% { transform: translateY(-18px); opacity: .5; } }
    @media (prefers-reduced-motion: reduce) { .pulses { display: none; } }
    @media (max-width: 900px) { .chip, .code { display: none; } .pcb { -webkit-mask-image: linear-gradient(180deg, #000, rgba(0,0,0,.35) 30%, rgba(0,0,0,.35) 80%, #000); mask-image: linear-gradient(180deg, #000, rgba(0,0,0,.35) 30%, rgba(0,0,0,.35) 80%, #000); } }
  `],
})
export class TechBg {
  readonly traces = makeTraces();
}
