import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { Router } from '@angular/router';
import { ButtonComponent } from '../../../shared/button/button.component';
import { scrollReveal } from '../../../shared/animations/animations';

@Component({
  selector: 'app-cta-section',
  standalone: true,
  imports: [ButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  animations: [scrollReveal],
  template: `
    <section class="relative overflow-hidden bg-surface px-6 py-24" [@scrollReveal]>
      <div class="relative z-10 mx-auto max-w-4xl">
        <div class="premium-card relative overflow-hidden rounded-3xl border border-white/10 px-8 py-16 text-center sm:px-14">
          <div class="pointer-events-none absolute inset-0 bg-grid-subtle opacity-70" aria-hidden="true"></div>
          <div class="pointer-events-none absolute left-1/2 top-0 h-64 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-primary/20 blur-3xl" aria-hidden="true"></div>

          <div class="relative z-10">
            <p class="mb-3 text-sm font-semibold uppercase tracking-widest text-brand-accent">Ready to Start?</p>
            <h2 class="mb-5 font-display text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
              Let's build something
              <span class="bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
                great together
              </span>
            </h2>
            <p class="mx-auto mb-10 max-w-lg text-slate-300">
              Whether you have a clear vision or just a rough idea, we're here to help you shape it into a product that works.
            </p>
            <div class="flex flex-col items-center justify-center gap-3.5 sm:flex-row">
              <app-button variant="primary" size="lg" (click)="navigateToContact()">
                Get in Touch
              </app-button>
              <app-button variant="outline" size="lg" (click)="navigateToServices()">
                Explore Services
              </app-button>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class CtaSectionComponent {
  private readonly router = inject(Router);

  navigateToContact(): void {
    this.router.navigate(['/contact']);
  }

  navigateToServices(): void {
    this.router.navigate(['/services']);
  }
}
