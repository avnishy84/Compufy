import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CardSliderComponent } from '../../../shared/card-slider/card-slider.component';

interface Partner {
  name: string;
  description: string;
  logoUrl: string;
  bgClass: string;
  plateClass: string;
}

const PARTNERS: Partner[] = [
  {
    name: 'Google Cloud',
    description: 'Global Google Cloud Managed Services Provider',
    logoUrl: '/google-cloud-logo.svg',
    bgClass: 'from-blue-500/10 to-cyan-500/5',
    plateClass: 'border-white/15 bg-white/95 shadow-sm',
  },
  {
    name: 'AWS Partner Network',
    description: 'Advanced Consulting Partner for AWS',
    logoUrl: '/aws.webp',
    bgClass: 'from-orange-500/10 to-yellow-500/5',
    plateClass: 'border-white/10 bg-slate-900/90',
  },
  {
    name: 'Firebase',
    description: 'Certified Firebase & Google Cloud integration partner',
    logoUrl: '/firebase.webp',
    bgClass: 'from-yellow-500/10 to-orange-500/5',
    plateClass: 'border-white/10 bg-slate-900/90',
  },
  {
    name: 'Databricks',
    description: 'Consulting & SI Partner. On track to Select Tier partnership 2025.',
    logoUrl: '/databricks-logo.webp',
    bgClass: 'from-red-500/10 to-pink-500/5',
    plateClass: 'border-white/15 bg-white/95 shadow-sm',
  },
];

@Component({
  selector: 'app-partners-section',
  standalone: true,
  imports: [RouterLink, CardSliderComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="overflow-hidden bg-surface px-4 py-16 sm:px-6 sm:py-20">
      <div class="mx-auto max-w-6xl">

        <!-- Header -->
        <div class="mb-10 flex flex-col gap-6 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p class="mb-3 text-sm font-semibold uppercase tracking-widest text-brand-accent">
              Ecosystem
            </p>
            <h2 class="text-3xl font-bold text-white sm:text-4xl">
              Our
              <span class="bg-gradient-to-r from-brand-primary to-brand-accent bg-clip-text text-transparent">
                Partners
              </span>
            </h2>
            <p class="mt-3 max-w-md text-slate-400">
              We build on the world's leading cloud and developer platforms — certified and trusted.
            </p>
          </div>

          <a
            routerLink="/contact"
            class="inline-flex min-h-[44px] items-center gap-2 self-start rounded-xl border border-brand-primary/30 bg-brand-primary/10 px-5 py-2.5 text-sm font-medium text-brand-accent transition-all hover:bg-brand-primary/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 sm:self-auto"
          >
            Partner with us
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>

        <!-- Partner slider -->
        <app-card-slider
          [items]="partners"
          [itemTemplate]="partnerCard"
          ariaLabel="Technology partners"
          prevLabel="Previous partner"
          nextLabel="Next partner"
          [autoPlayMs]="4500"
          [trackKey]="trackPartner"
          [itemLabel]="partnerLabel"
        />

      </div>

      <ng-template #partnerCard let-partner>
        <div class="premium-card premium-card-hover group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 p-6">

          <!-- Gradient glow -->
          <div class="absolute inset-0 bg-gradient-to-br {{ partner.bgClass }} opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>

          <div class="relative flex flex-1 flex-col">
            <!-- Logo area -->
            <div class="mb-5 inline-flex h-14 self-start items-center justify-center rounded-xl border px-4 py-2 {{ partner.plateClass }}">
              <img
                [src]="partner.logoUrl"
                [alt]="partner.name + ' logo'"
                width="140"
                height="40"
                loading="lazy"
                decoding="async"
                class="max-h-10 w-auto max-w-[140px] object-contain"
              />
            </div>

            <!-- Divider -->
            <div class="mb-4 h-px bg-white/10"></div>

            <!-- Description -->
            <p class="text-sm leading-relaxed text-slate-400 group-hover:text-slate-200 transition-colors duration-200">
              {{ partner.description }}
            </p>
          </div>
        </div>
      </ng-template>
    </section>
  `,
})
export class PartnersSectionComponent {
  readonly partners = PARTNERS;
  readonly trackPartner = (partner: Partner) => partner.name;
  readonly partnerLabel = (partner: Partner) => partner.name;
}
