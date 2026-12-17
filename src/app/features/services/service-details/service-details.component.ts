import { Component, ChangeDetectionStrategy, inject, signal, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { LucideAngularModule } from 'lucide-angular';
import { ButtonComponent } from '../../../shared/button/button.component';
import { SERVICES_BY_SLUG } from '../../../data/static/services.data';
import { CASE_STUDIES_DATA } from '../../../data/static/case-studies.data';
import { scrollReveal } from '../../../shared/animations/animations';
import { SeoService } from '../../../core/seo.service';

const WHY_COMPUFY = [
  {
    icon: 'zap',
    title: 'Modern Technology Expertise',
    description: 'We stay current with the latest frameworks, cloud platforms, and engineering practices so your product is built on solid, future-proof foundations.',
  },
  {
    icon: 'trending-up',
    title: 'Scalable by Design',
    description: 'Every solution is architected to grow with your business — from MVP to enterprise scale without costly rewrites.',
  },
  {
    icon: 'shield-check',
    title: 'Strong Support & Maintenance',
    description: 'We don\'t disappear after launch. Ongoing support, monitoring, and iterative improvements are part of how we work.',
  },
  {
    icon: 'users',
    title: 'Client-Focused Approach',
    description: 'Your goals drive every decision. We communicate clearly, deliver on time, and treat your success as our own.',
  },
];

@Component({
  selector: 'app-service-details',
  standalone: true,
  imports: [LucideAngularModule, ButtonComponent, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  animations: [scrollReveal],
  template: `
    @if (service()) {
      <div class="min-h-screen bg-surface">

        <!-- Hero -->
        <section class="relative overflow-hidden px-4 pb-12 pt-10 sm:px-6 sm:pb-16 sm:pt-20" [@scrollReveal]>
          <div class="pointer-events-none absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-brand-primary/10 blur-3xl"></div>
          <div class="pointer-events-none absolute right-1/4 top-0 h-64 w-64 rounded-full bg-brand-accent/10 blur-3xl"></div>

          <div class="relative mx-auto max-w-4xl">
            <!-- Back link -->
            <button
              type="button"
              class="mb-6 inline-flex min-h-[44px] items-center gap-2 rounded text-sm text-slate-400 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 sm:mb-8"
              (click)="goBack()"
            >
              <lucide-icon name="arrow-left" [size]="16" aria-hidden="true" />
              Back to Services
            </button>

            <!-- Category badge -->
            <div>
              <span class="mb-4 inline-block rounded-full border border-indigo-400/30 bg-brand-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-indigo-400">
                {{ categoryLabel() }}
              </span>
            </div>

            <div class="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-6">
              <div class="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand-primary/10 ring-1 ring-brand-primary/20 sm:h-16 sm:w-16">
                <lucide-icon [name]="service()!.iconName" [size]="28" class="text-indigo-400" aria-hidden="true" />
              </div>
              <div>
                <h1 class="mb-4 text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
                  {{ service()!.title }}
                </h1>
                <p class="max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
                  {{ service()!.overview ?? service()!.description }}
                </p>
              </div>
            </div>
          </div>
        </section>

        <div class="mx-auto max-w-4xl space-y-12 px-4 pb-20 sm:space-y-16 sm:px-6 sm:pb-24">

          <!-- Features -->
          @if (service()!.features?.length) {
            <section [@scrollReveal]>
              <h2 class="mb-8 text-2xl font-bold text-white">Key Features & Capabilities</h2>
              <ul class="grid gap-4 sm:grid-cols-2">
                @for (feature of service()!.features; track feature) {
                  <li class="flex items-start gap-3 rounded-xl border border-white/5 bg-slate-800/50 p-4">
                    <lucide-icon name="check-circle-2" [size]="18" class="mt-0.5 shrink-0 text-brand-accent" />
                    <span class="text-sm leading-relaxed text-slate-300">{{ feature }}</span>
                  </li>
                }
              </ul>
            </section>
          }

          <!-- Why Compufy -->
          <section [@scrollReveal]>
            <p class="mb-3 text-sm font-semibold uppercase tracking-widest text-brand-accent">Why Compufy</p>
            <h2 class="mb-8 text-2xl font-bold text-white">
              What Sets Us
              <span class="bg-gradient-to-r from-brand-primary to-brand-accent bg-clip-text text-transparent"> Apart</span>
            </h2>
            <div class="grid gap-5 sm:grid-cols-2">
              @for (item of whyCompufy; track item.title) {
                <div class="flex gap-4 rounded-2xl border border-white/5 bg-slate-800/40 p-5">
                  <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-secondary/10 ring-1 ring-brand-secondary/20">
                    <lucide-icon [name]="item.icon" [size]="18" class="text-brand-secondary" />
                  </div>
                  <div>
                    <h3 class="mb-1 text-sm font-semibold text-white">{{ item.title }}</h3>
                    <p class="text-sm leading-relaxed text-slate-400">{{ item.description }}</p>
                  </div>
                </div>
              }
            </div>
          </section>

          <!-- Benefits -->
          @if (service()!.benefits?.length) {
            <section [@scrollReveal]>
              <h2 class="mb-8 text-2xl font-bold text-white">Business Benefits</h2>
              <div class="grid gap-4 sm:grid-cols-2">
                @for (benefit of service()!.benefits; track benefit; let i = $index) {
                  <div class="flex items-start gap-4 rounded-xl border border-white/5 bg-slate-800/50 p-5">
                    <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-primary to-brand-accent text-xs font-bold text-white">
                      {{ i + 1 }}
                    </span>
                    <p class="text-sm leading-relaxed text-slate-300">{{ benefit }}</p>
                  </div>
                }
              </div>
            </section>
          }

          <!-- Related Case Studies -->
          <section [@scrollReveal]>
            <h2 class="mb-6 text-2xl font-bold text-white">Related Case Studies</h2>
            <div class="grid gap-4 sm:grid-cols-3">
              @for (study of caseStudies; track study.id) {
                <a
                  [routerLink]="['/case-studies', study.slug]"
                  class="premium-card premium-card-hover group flex flex-col gap-2 rounded-xl border border-white/10 p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                >
                  <span class="text-xs font-medium uppercase tracking-wider text-slate-400">{{ study.clientName }}</span>
                  <h3 class="text-sm font-semibold text-white group-hover:text-indigo-400">{{ study.projectTitle }}</h3>
                  <span class="mt-auto pt-2 text-xs font-medium text-indigo-400">Read Case Study →</span>
                </a>
              }
            </div>
          </section>

          <!-- CTA -->
          <section class="rounded-2xl border border-brand-primary/20 bg-gradient-to-br from-brand-primary/10 to-brand-secondary/10 p-6 text-center sm:p-10" [@scrollReveal]>
            <h2 class="mb-3 text-2xl font-bold text-white">Ready to get started?</h2>
            <p class="mx-auto mb-8 max-w-md text-slate-400">
              Tell us about your project and we'll get back to you within one business day.
            </p>
            <div class="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <app-button variant="primary" size="lg" (click)="navigateToContact()">
                Get a Quote
              </app-button>
              <app-button variant="secondary" size="lg" (click)="goBack()">
                View All Services
              </app-button>
            </div>
          </section>

        </div>
      </div>
    } @else {
      <!-- 404 state -->
      <div class="flex min-h-screen flex-col items-center justify-center gap-6 bg-surface px-6 text-center">
        <lucide-icon name="search-x" [size]="48" class="text-slate-400" aria-hidden="true" />
        <h1 class="text-2xl font-bold text-white">Service not found</h1>
        <p class="text-slate-400">The service you're looking for doesn't exist or may have moved.</p>
        <app-button variant="primary" (click)="goBack()">Back to Services</app-button>
      </div>
    }
  `,
})
export class ServiceDetailsComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly seo = inject(SeoService);

  readonly whyCompufy = WHY_COMPUFY;
  readonly caseStudies = CASE_STUDIES_DATA;

  // Read synchronously from snapshot so OnPush sees the value immediately
  private readonly slug = signal(this.route.snapshot.paramMap.get('id') ?? '');

  readonly service = signal(SERVICES_BY_SLUG.get(this.slug()) ?? null);

  readonly categoryLabel = signal(
    (this.service()?.category ?? '').replace(/-/g, ' ')
  );

  ngOnInit(): void {
    const svc = this.service();
    if (!svc) {
      this.seo.setPageNotFound('Service Not Found');
      return;
    }
    this.seo.setPage({
      title: svc.title,
      description: (svc.overview ?? svc.description).slice(0, 160),
      canonicalPath: `/services/${svc.slug}`,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: svc.title,
        description: svc.overview ?? svc.description,
        url: `https://compufytech.web.app/services/${svc.slug}`,
        provider: {
          '@type': 'ProfessionalService',
          name: 'Compufy Technology',
        },
      },
    });
  }

  goBack(): void {
    this.router.navigate(['/services']);
  }

  navigateToContact(): void {
    this.router.navigate(['/contact']);
  }
}
