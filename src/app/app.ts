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
import { Projects } from './sections/projects';
import { Faq } from './sections/faq';
import { Legal } from './sections/legal';
import { TrainingPage } from './sections/training-page';
import { BackToTop } from './shared/back-to-top';
import { WhatsappFloat } from './shared/whatsapp-float';

@Component({
  selector: 'app-root',
  imports: [Navbar, Hero, About, Services, Callout, Work, Projects, Testimonials, Clients, Faq, Footer, Legal, TrainingPage, BackToTop, WhatsappFloat],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-navbar />
    <main>
      <app-hero />
      <app-about />
      <app-services />
      <app-callout />
      <app-work />
      <app-projects />
      <app-testimonials />
      <app-clients />
      <app-faq />
    </main>
    <app-footer />
    <app-back-to-top />
    <app-whatsapp-float />
    <app-legal />
    <app-training-page />
  `,
})
export class App {}
