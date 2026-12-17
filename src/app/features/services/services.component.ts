import { Component, ChangeDetectionStrategy, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ServiceCategoryComponent } from './service-category/service-category.component';
import { SERVICES_DATA } from '../../data/static/services.data';
import { CASE_STUDIES_DATA } from '../../data/static/case-studies.data';
import { LucideAngularModule, Sparkles, ArrowRight } from 'lucide-angular';
import { CardSliderComponent } from '../../shared/card-slider/card-slider.component';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [ServiceCategoryComponent, LucideAngularModule, RouterLink, CardSliderComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="min-h-screen bg-surface">

      <!-- Hero -->
      <section class="relative overflow-hidden border-b border-white/10 px-6 pb-16 pt-24">
        <div class="pointer-events-none absolute inset-0 bg-grid-subtle [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" aria-hidden="true"></div>
        <div class="pointer-events-none absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-brand-primary/15 blur-3xl" aria-hidden="true"></div>
        <div class="pointer-events-none absolute -top-16 right-1/4 h-72 w-72 rounded-full bg-brand-accent/10 blur-3xl" aria-hidden="true"></div>

        <div class="relative mx-auto max-w-6xl text-center">
          <div class="mb-5 inline-flex items-center gap-2 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-indigo-300">
            <lucide-icon [img]="sparklesIcon" [size]="14" class="text-brand-accent" aria-hidden="true" />
            <span>14 Specialized Capabilities</span>
          </div>
          <h1 class="mb-5 font-display text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
            Services Built for
            <span class="bg-gradient-to-r from-indigo-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent"> Scale</span>
          </h1>
          <p class="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-slate-300">
            From cloud-native SaaS engineering to strategic IT consulting — every service is designed to move fast, stay secure, and deliver measurable value.
          </p>

          <!-- Category Filter Pills -->
          <div class="flex flex-wrap items-center justify-center gap-2.5" role="group" aria-label="Filter services by category">
            <button
              type="button"
              (click)="selectedCategory.set('all')"
              [attr.aria-pressed]="selectedCategory() === 'all'"
              [class]="selectedCategory() === 'all'
                ? 'rounded-full bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-md shadow-indigo-600/25 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400'
                : 'rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-slate-300 transition-all hover:border-indigo-400/40 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400'"
            >
              All Services ({{ totalCount }})
            </button>
            @for (cat of categories; track cat.id) {
              <button
                type="button"
                (click)="selectedCategory.set(cat.id)"
                [attr.aria-pressed]="selectedCategory() === cat.id"
                [class]="selectedCategory() === cat.id
                  ? 'rounded-full bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-md shadow-indigo-600/25 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400'
                  : 'rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-slate-300 transition-all hover:border-indigo-400/40 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400'"
              >
                {{ cat.label }} ({{ cat.services.length }})
              </button>
            }
          </div>
        </div>
      </section>

      <!-- Categories -->
      <section class="px-6 py-16">
        <div class="mx-auto max-w-6xl">
          @for (category of visibleCategories(); track category.id) {
            <app-service-category [category]="category" />
          }
        </div>
      </section>

      <!-- Case Studies -->
      <section class="overflow-hidden border-t border-white/10 px-4 py-16 sm:px-6 sm:py-20">
        <div class="mx-auto max-w-6xl">
          <p class="mb-3 text-center text-sm font-semibold uppercase tracking-widest text-brand-accent">Proven Work</p>
          <h2 class="mb-4 text-center text-2xl font-bold text-white sm:text-3xl">Explore Case Studies</h2>
          <p class="mx-auto mb-10 max-w-xl text-center text-slate-400">
            See how our engineering and consulting services translate into measurable production outcomes.
          </p>

          <app-card-slider
            [items]="caseStudies"
            [itemTemplate]="serviceCaseStudyCard"
            ariaLabel="Case studies"
            prevLabel="Previous case study"
            nextLabel="Next case study"
            [trackKey]="trackCaseStudy"
            [itemLabel]="caseStudyLabel"
          />
        </div>

        <ng-template #serviceCaseStudyCard let-study>
          <a
            [routerLink]="['/case-studies', study.slug]"
            class="premium-card premium-card-hover group flex h-full flex-col gap-3 rounded-2xl border border-white/10 p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
          >
            <p class="text-xs font-medium uppercase tracking-wider text-slate-400">{{ study.clientName }}</p>
            <h3 class="text-lg font-bold text-white group-hover:text-indigo-300 transition-colors">{{ study.projectTitle }}</h3>
            <p class="flex-1 text-sm leading-relaxed text-slate-400 line-clamp-3">{{ study.shortDescription }}</p>
            <span class="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-400 group-hover:text-brand-accent">
              <span>Read Case Study</span>
              <lucide-icon [img]="arrowRightIcon" [size]="14" class="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
            </span>
          </a>
        </ng-template>
      </section>

      <!-- Consultation CTA -->
      <section class="px-6 pb-20">
        <div class="mx-auto max-w-6xl">
          <div class="premium-card relative overflow-hidden rounded-3xl border border-white/10 px-8 py-12 text-center sm:px-14">
            <div class="pointer-events-none absolute inset-0 bg-grid-subtle opacity-60" aria-hidden="true"></div>
            <div class="relative z-10 flex flex-col items-center justify-between gap-6 lg:flex-row lg:text-left">
              <div class="max-w-xl">
                <p class="mb-2 text-xs font-semibold uppercase tracking-widest text-brand-accent">Tailored Engagement</p>
                <h2 class="mb-2 text-2xl font-bold text-white sm:text-3xl">Not sure which service fits your roadmap?</h2>
                <p class="text-sm leading-relaxed text-slate-300">
                  Tell us about your product goals and technical constraints — we will recommend a clear architecture and delivery plan.
                </p>
              </div>
              <div class="flex shrink-0 flex-wrap items-center justify-center gap-3">
                <a
                  routerLink="/contact"
                  class="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 transition-all hover:bg-indigo-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                >
                  <span>Request a Quote</span>
                  <lucide-icon [img]="arrowRightIcon" [size]="16" aria-hidden="true" />
                </a>
                <a
                  routerLink="/ai-approach"
                  class="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-200 transition-colors hover:border-indigo-400/50 hover:bg-indigo-500/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                >
                  Our AI Approach
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  `,
})
export class ServicesComponent {
  readonly categories = SERVICES_DATA;
  readonly caseStudies = CASE_STUDIES_DATA;
  readonly trackCaseStudy = (study: (typeof CASE_STUDIES_DATA)[number]) => study.id;
  readonly caseStudyLabel = (study: (typeof CASE_STUDIES_DATA)[number]) => study.projectTitle;
  readonly sparklesIcon = Sparkles;
  readonly arrowRightIcon = ArrowRight;
  readonly totalCount = SERVICES_DATA.reduce((sum, c) => sum + c.services.length, 0);
  readonly selectedCategory = signal<string>('all');
  readonly visibleCategories = computed(() => {
    const id = this.selectedCategory();
    return id === 'all' ? this.categories : this.categories.filter(c => c.id === id);
  });
}
