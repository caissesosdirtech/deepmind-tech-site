import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { CONTACT } from '../data/site-data';
import { LangService } from '../i18n/lang.service';

/** Au moins un moyen de recontacter le visiteur : e-mail ou téléphone. */
function emailOrPhone(g: AbstractControl): ValidationErrors | null {
  const v = g.value as { email: string; phone: string };
  return v.email?.trim() || v.phone?.trim() ? null : { contact: true };
}

/**
 * Formulaire « Prenez rendez-vous ».
 * Les demandes sont envoyées à Netlify Forms (voir public/__forms.html) :
 * elles arrivent dans le tableau de bord Netlify et par e-mail.
 * Si l'envoi échoue (site pas encore sur Netlify, pas de réseau…),
 * le visiteur peut envoyer le même message par WhatsApp ou par e-mail.
 */
@Component({
  selector: 'app-quote-form',
  imports: [ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="form">
      @if (status() === 'ok') {
        <div class="done" role="status">
          <span class="done__icon" aria-hidden="true">
            <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5 9-10"/></svg>
          </span>
          <h2 class="form__title">{{ t().form.thanks }}, {{ firstName() }} !</h2>
          <p>{{ t().form.doneText }}</p>
          <p class="done__alt">{{ t().form.urgent }} <a [href]="c.phoneHref">{{ c.phone }}</a>.</p>
          <button type="button" class="link" (click)="reset()">{{ t().form.again }}</button>
        </div>
      } @else {
        <form name="rendez-vous" [formGroup]="form" (ngSubmit)="submit()" novalidate>
          <h2 class="form__title">{{ t().form.title }}</h2>
          <p class="form__sub">{{ t().form.sub }}</p>

          <!-- Champ piège anti-spam : invisible pour les humains -->
          <p class="hp" aria-hidden="true"><label>{{ t().form.honeypot }} <input name="bot-field" tabindex="-1" autocomplete="off" #hp></label></p>

          <label><span class="sr">{{ t().form.name }}</span>
            <input type="text" formControlName="name" autocomplete="name" [placeholder]="t().form.name" [class.err]="bad('name')">
          </label>
          @if (bad('name')) { <em>{{ t().form.errName }}</em> }
          <div class="row">
            <label><span class="sr">{{ t().form.email }}</span>
              <input type="email" formControlName="email" autocomplete="email" [placeholder]="t().form.email" [class.err]="bad('email') || contactMissing()">
            </label>
            <label><span class="sr">{{ t().form.phone }}</span>
              <input type="tel" formControlName="phone" autocomplete="tel" [placeholder]="t().form.phone" [class.err]="contactMissing()">
            </label>
          </div>
          @if (bad('email')) { <em>{{ t().form.errEmail }}</em> }
          @else if (contactMissing()) { <em>{{ t().form.errContact }}</em> }
          <label><span class="sr">{{ t().form.topic }}</span>
            <select formControlName="topic">
              @for (opt of topics(); track $index) { <option [value]="$index">{{ opt }}</option> }
            </select>
          </label>
          <label><span class="sr">{{ t().form.message }}</span>
            <textarea formControlName="message" rows="3" [placeholder]="t().form.message" [class.err]="bad('message')"></textarea>
          </label>
          @if (bad('message')) { <em>{{ t().form.errMessage }}</em> }

          <button type="submit" class="btn btn--orange" [disabled]="status() === 'sending'">
            @if (status() === 'sending') { <span class="spin" aria-hidden="true"></span> {{ t().form.sending }} }
            @else {
              {{ t().form.submit }}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
            }
          </button>

          @if (status() === 'error') {
            <div class="fail" role="alert">
              <p>{{ t().form.failText }}</p>
              <div class="fail__btns">
                <button type="button" class="wa" (click)="sendVia('whatsapp')">{{ t().form.viaWa }}</button>
                <button type="button" class="mail" (click)="sendVia('email')">{{ t().form.viaEmail }}</button>
              </div>
            </div>
          } @else {
            <button type="button" class="link" (click)="sendVia('whatsapp')">{{ t().form.orWa }}</button>
          }
          <p class="consent">{{ t().form.consent }} <a href="#confidentialite">{{ t().form.privacy }}</a></p>
        </form>
      }
    </div>
  `,
  styles: [`
    .form { background: #fff; color: var(--ink); border-radius: 18px; padding: clamp(22px, 3vw, 32px);
      box-shadow: 0 40px 80px -40px rgba(0,0,0,.6); border-top: 5px solid var(--orange); }
    form { display: flex; flex-direction: column; gap: 12px; }
    .form__title { font-size: 26px; font-weight: 700; }
    .form__sub { font-size: 14.5px; color: var(--muted); margin-bottom: 6px; }
    .row { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 12px; }
    label { display: flex; }
    .sr, .hp { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
    input, select, textarea { width: 100%; font: 16px var(--font-body); color: var(--ink); min-height: 48px; padding: 0 14px; border-radius: 10px; border: 1.5px solid #D5DCE8; background: #F8FAFD; transition: border-color .2s, box-shadow .2s, background .2s; }
    textarea { padding: 12px 14px; resize: vertical; }
    input:focus, select:focus, textarea:focus { outline: none; border-color: var(--blue); background: #fff; box-shadow: 0 0 0 4px rgba(30,86,200,.12); }
    .err { border-color: #E24C4C; }
    em { font-style: normal; font-size: 13px; color: #C62828; margin-top: -6px; }
    .btn { width: 100%; margin-top: 4px; }
    .btn[disabled] { opacity: .8; cursor: wait; transform: none; }
    .spin { width: 18px; height: 18px; border-radius: 50%; border: 2.5px solid rgba(255,255,255,.4); border-top-color: #fff; animation: spin .8s linear infinite; }
    @keyframes spin { to { transform: rotate(360deg); } }
    .link { background: none; border: 0; color: var(--blue); font: 600 14px var(--font-body); cursor: pointer; min-height: 36px; }
    .link:hover { text-decoration: underline; }
    .consent { font-size: 12.5px; line-height: 1.45; color: var(--muted); text-align: center; }
    .consent a { color: var(--blue); font-weight: 600; text-decoration: underline; }
    .fail { padding: 12px; border-radius: 12px; background: #FFF4F2; border: 1px solid #F6C9C0; font-size: 14px; color: #8A2A1A; }
    .fail__btns { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 10px; }
    .fail__btns button { min-height: 44px; border-radius: 10px; border: 0; cursor: pointer; font: 600 14px var(--font-body); color: #fff; }
    .wa { background: #1FA855; } .mail { background: var(--navy); }
    .done { text-align: center; display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 18px 0 6px; animation: pop .5s cubic-bezier(.3,1.5,.5,1); }
    @keyframes pop { from { opacity: 0; transform: scale(.94); } }
    .done__icon { width: 72px; height: 72px; border-radius: 50%; display: grid; place-items: center; background: #E9F8EF; color: #1FA855; margin-bottom: 4px; }
    .done p { color: var(--muted); }
    .done__alt a { color: var(--navy); font-weight: 700; }
  `],
})
export class QuoteForm {
  readonly c = CONTACT;
  readonly t = inject(LangService).t;
  readonly topics = () => this.t().form.topics;
  /** Services en français, pour l'objet de l'e-mail reçu par Deep Mind Technologie. */
  private readonly topicsFr = ['Site ou application web', 'Application mobile', 'Logiciel sur mesure', 'Création multimédia', 'Formation TIC', 'Maintenance', 'Autre'];
  readonly status = signal<'idle' | 'sending' | 'ok' | 'error'>('idle');
  private readonly fb = inject(FormBuilder);
  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.email]],
    phone: [''],
    topic: ['0'],
    message: ['', [Validators.required, Validators.minLength(10)]],
  }, { validators: emailOrPhone });

  bad(field: 'name' | 'email' | 'message'): boolean {
    const ctl = this.form.controls[field];
    return ctl.invalid && (ctl.touched || ctl.dirty);
  }

  contactMissing(): boolean {
    const { email, phone } = this.form.controls;
    return this.form.hasError('contact') && (email.touched || phone.touched);
  }

  firstName(): string {
    return this.form.controls.name.value.trim().split(/\s+/)[0] || '';
  }

  /** Envoi à Netlify Forms (requête AJAX vers le fichier modèle statique). */
  async submit(): Promise<void> {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    const hp = (document.querySelector('input[name="bot-field"]') as HTMLInputElement | null)?.value ?? '';
    const v = this.form.getRawValue();
    const body = new URLSearchParams({
      'form-name': 'rendez-vous',
      'bot-field': hp,
      subject: `Nouvelle demande — ${this.topicsFr[+v.topic] ?? ''} — ${v.name}`,
      name: v.name, email: v.email, phone: v.phone, topic: this.topicsFr[+v.topic] ?? '', message: v.message,
      language: document.documentElement.lang || 'fr',
    });
    this.status.set('sending');
    try {
      const res = await fetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      });
      this.status.set(res.ok ? 'ok' : 'error');
    } catch {
      this.status.set('error');
    }
  }

  /** Solution de secours : même message par WhatsApp ou e-mail. */
  sendVia(channel: 'whatsapp' | 'email'): void {
    const v = this.form.getRawValue();
    const f = this.t().form, topic = f.topics[+v.topic] ?? '';
    const lines = [f.msgHello, ''];
    if (v.name) lines.push(`${f.msgName} : ${v.name}`);
    if (v.phone) lines.push(`${f.msgPhone} : ${v.phone}`);
    if (v.email) lines.push(`${f.msgEmail} : ${v.email}`);
    lines.push(`${f.msgTopic} : ${topic}`);
    if (v.message) lines.push('', v.message);
    const text = encodeURIComponent(lines.join('\n'));
    if (channel === 'whatsapp') window.open(`${this.c.whatsapp}?text=${text}`, '_blank', 'noopener');
    else window.location.href = `mailto:${this.c.email}?subject=${encodeURIComponent(f.mailSubject + ' — ' + topic)}&body=${text}`;
  }

  reset(): void {
    this.form.reset({ topic: '0' });
    this.status.set('idle');
  }
}
