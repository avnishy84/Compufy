import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ServiceCategoryComponent } from './service-category/service-category.component';
import { SERVICES_DATA } from '../../data/static/services.data';
import { CASE_STUDIES_DATA } from '../../data/static/case-studies.data';
import { LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [ServiceCategoryComponent, LucideAngularModule, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="min-h-screen bg-surface">

      <!-- Hero -->
      <section class="relative overflow-hidden px-6 pb-20 pt-28">
        <!-- Background blobs -->
        <div class="pointer-events-none absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-brand-primary/10 blur-3xl"></div>
        <div class="pointer-events-none absolute -top-16 right-1/4 h-64 w-64 rounded-full bg-brand-accent/10 blur-3xl"></div>

        <div class="relative mx-auto max-w-6xl text-center">
          <span class="mb-4 inline-block rounded-full border border-indigo-400/30 bg-brand-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-indigo-400">
            What We Offer
          </span>
          <h1 class="mb-5 text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
            Services Built for
            <span class="bg-gradient-to-r from-brand-primary to-brand-accent bg-clip-text text-transparent"> Scale</span>
          </h1>
          <p class="mx-auto max-w-2xl text-lg leading-relaxed text-slate-400">
            From cloud-native SaaS engineering to strategic IT consulting — every service is designed to move fast, stay secure, and deliver measurable value.
          </p>
        </div>
      </section>

      <!-- Categories -->
      <section class="px-6 pb-20">
        <div class="mx-auto max-w-6xl">
          @for (category of categories; track category.id) {
            <app-service-category [category]="category" />
          }
        </div>
      </section>

      <!-- Case Studies -->
      <section class="border-t border-white/10 px-6 py-20">
        <div class="mx-auto max-w-6xl">
          <p class="mb-3 text-center text-sm font-semibold uppercase tracking-widest text-brand-accent">Proven Work</p>
          <h2 class="mb-4 text-center text-2xl font-bold text-white sm:text-3xl">Explore Case Studies</h2>
          <p class="mx-auto mb-10 max-w-xl text-center text-slate-400">
            See how our engineering and consulting services translate into measurable production outcomes.
          </p>
          <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            @for (study of caseStudies; track study.id) {
              <a
                [routerLink]="['/case-studies', study.slug]"
                class="group flex flex-col gap-3 rounded-2xl border border-white/10 bg-surface-card p-6 transition-all duration-200 hover:border-brand-primary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
              >
                <p class="text-xs font-medium uppercase tracking-wider text-slate-400">{{ study.clientName }}</p>
                <h3 class="text-lg font-semibold text-white group-hover:text-indigo-400 transition-colors">{{ study.projectTitle }}</h3>
                <p class="flex-1 text-sm leading-relaxed text-slate-400">{{ study.shortDescription }}</p>
                <span class="text-sm font-medium text-indigo-400 group-hover:text-brand-accent">Read Case Study →</span>
              </a>
            }
          </div>
        </div>
      </section>

    </div>
  `,
})
export class ServicesComponent {
  readonly categories = SERVICES_DATA;
  readonly caseStudies = CASE_STUDIES_DATA;
}
