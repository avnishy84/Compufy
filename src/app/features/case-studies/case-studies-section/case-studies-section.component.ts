import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CLIENT_PROJECTS_DATA } from '../../../data/static/client-projects.data';
import { ClientProject } from '../../../data/models/client-project.model';
import { CASE_STUDIES_DATA } from '../../../data/static/case-studies.data';
import { CaseStudy } from '../../../data/models/case-study.model';
import { CardSliderComponent } from '../../../shared/card-slider/card-slider.component';

@Component({
  selector: 'app-case-studies-section',
  standalone: true,
  imports: [RouterLink, CardSliderComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (clients().length || caseStudies().length) {
      <section class="overflow-hidden bg-surface px-4 py-16 sm:px-6 sm:py-20">
        <div class="mx-auto max-w-6xl">
          @if (clients().length) {
            <p class="mb-3 text-center text-sm font-semibold uppercase tracking-widest text-brand-accent">
              Trusted By
            </p>
            <h2 class="mb-4 text-center text-3xl font-bold text-white sm:text-4xl">
              Clients We
              <span class="bg-gradient-to-r from-brand-primary to-brand-accent bg-clip-text text-transparent">
                Work For
              </span>
            </h2>
            <p class="mx-auto mb-10 max-w-xl text-center text-slate-400 sm:mb-14">
              Businesses that trust us to build and scale their digital products.
            </p>

            <app-card-slider
              [items]="clients()"
              [itemTemplate]="clientCard"
              ariaLabel="Client projects"
              prevLabel="Previous project"
              nextLabel="Next project"
              [trackKey]="trackClient"
              [itemLabel]="clientLabel"
            />
          }

          @if (caseStudies().length) {
            <!-- Featured Case Studies Slider -->
            <div class="mt-20 border-t border-white/10 pt-16">
              <p class="mb-3 text-center text-sm font-semibold uppercase tracking-widest text-brand-accent">
                Case Studies
              </p>
              <h3 class="mb-4 text-center text-2xl font-bold text-white sm:text-3xl">
                Real-World Engineering Outcomes
              </h3>
              <p class="mx-auto mb-10 max-w-xl text-center text-slate-400">
                Deep dives into how we solved scalability, routing, and reliability challenges.
              </p>

              <app-card-slider
                [items]="caseStudies()"
                [itemTemplate]="caseStudyCard"
                ariaLabel="Featured case studies"
                prevLabel="Previous case study"
                nextLabel="Next case study"
                [autoPlayMs]="4800"
                [trackKey]="trackCaseStudy"
                [itemLabel]="caseStudyLabel"
              />
            </div>
          }
          <!-- TODO: Add client testimonials section once verified client quotes and attributions are available -->
        </div>
      </section>

      <!-- Client card template -->
      <ng-template #clientCard let-client>
        <div class="premium-card premium-card-hover h-full rounded-2xl border border-white/10 p-6 backdrop-blur-glass flex flex-col gap-4">
          <div class="flex h-14 w-14 items-center justify-center rounded-xl border border-white/15 overflow-hidden bg-white/95 text-sm font-bold text-brand-accent shadow-sm flex-shrink-0">
            @if (client.logoUrl) {
              <img [src]="client.logoUrl" [alt]="client.name + ' logo'" width="40" height="40" loading="lazy" decoding="async" class="h-full w-full object-contain p-2" />
            } @else {
              <span class="flex h-full w-full items-center justify-center bg-gradient-to-br from-brand-primary/30 to-brand-accent/20">
                {{ client.initials }}
              </span>
            }
          </div>
          <div class="flex-1">
            <p class="mb-0.5 text-xs font-medium uppercase tracking-wider text-slate-400">{{ client.industry }}</p>
            <h3 class="mb-2 text-lg font-semibold text-white">{{ client.name }}</h3>
            <p class="text-sm text-slate-400 leading-relaxed line-clamp-3">{{ client.tagline }}</p>
          </div>
          <div class="flex flex-wrap gap-2">
            @for (tag of client.techTags.slice(0, 3); track tag) {
              <span class="rounded-full bg-brand-primary/10 px-3 py-1 text-xs font-medium text-brand-accent">{{ tag }}</span>
            }
          </div>
          <a
            [routerLink]="['/clients', client.slug]"
            class="text-sm font-medium text-indigo-400 hover:text-brand-accent transition-colors duration-200 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
          >
            View Project →
          </a>
        </div>
      </ng-template>

      <!-- Case study card template -->
      <ng-template #caseStudyCard let-study>
        <div class="premium-card premium-card-hover flex h-full flex-col gap-4 rounded-2xl border border-white/10 p-6">
          <div class="flex-1">
            <p class="mb-1 text-xs font-medium uppercase tracking-wider text-slate-400">{{ study.clientName }}</p>
            <h4 class="mb-2 text-lg font-semibold text-white">{{ study.projectTitle }}</h4>
            <p class="text-sm leading-relaxed text-slate-400 line-clamp-3">{{ study.shortDescription }}</p>
          </div>
          <div class="flex flex-wrap gap-2">
            @for (tag of study.tags.slice(0, 3); track tag) {
              <span class="rounded-full bg-brand-primary/10 px-3 py-1 text-xs font-medium text-brand-accent">{{ tag }}</span>
            }
          </div>
          <a
            [routerLink]="['/case-studies', study.slug]"
            class="text-sm font-medium text-indigo-400 hover:text-brand-accent transition-colors duration-200 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
          >
            Read Case Study →
          </a>
        </div>
      </ng-template>
    }
  `,
})
export class CaseStudiesSectionComponent {
  readonly clients = signal<ClientProject[]>(CLIENT_PROJECTS_DATA);
  readonly caseStudies = signal<CaseStudy[]>(CASE_STUDIES_DATA);

  readonly trackClient = (client: ClientProject) => client.id;
  readonly clientLabel = (client: ClientProject) => client.name;
  readonly trackCaseStudy = (study: CaseStudy) => study.id;
  readonly caseStudyLabel = (study: CaseStudy) => study.projectTitle;
}
