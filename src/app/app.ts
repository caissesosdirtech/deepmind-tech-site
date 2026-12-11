import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Navbar } from './sections/navbar';
import { Hero } from './sections/hero';
import { About } from './sections/about';
import { Services } from './sections/services';
import { Callout } from './sections/callout';
import { Work } from './sections/work';
import { Clients } from './sections/clients';
import { Footer } from './sections/footer';
import { Testimonials } from './sections/testimonials';
import { Faq } from './sections/faq';
import { Legal } from './sections/legal';
import { BackToTop } from './shared/back-to-top';
import { WhatsappFloat } from './shared/whatsapp-float';

@Component({
  selector: 'app-root',
  imports: [Navbar, Hero, About, Services, Callout, Work, Testimonials, Clients, Faq, Footer, Legal, BackToTop, WhatsappFloat],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-navbar />
    <main>
      <app-hero />
      <app-about />
      <app-services />
      <app-callout />
      <app-work />
      <app-testimonials />
      <app-clients />
      <app-faq />
    </main>
    <app-footer />
    <app-back-to-top />
    <app-whatsapp-float />
    <app-legal />
  `,
})
export class App {}
