import { Component, ChangeDetectionStrategy, signal, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ActivatedRoute, Router } from '@angular/router';
import { CASE_STUDIES_BY_SLUG } from '../../../data/static/case-studies.data';
import { CaseStudy } from '../../../data/models/case-study.model';
import { SeoService } from '../../../core/seo.service';

@Component({
  selector: 'app-case-study-detail',
  standalone: true,
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (caseStudy(); as study) {
      <div class="min-h-screen bg-surface px-4 py-12 sm:px-6 sm:py-20">
        <div class="mx-auto max-w-4xl">

          <!-- Back link -->
          <a
            routerLink="/"
            class="mb-8 inline-flex min-h-[44px] items-center gap-2 rounded text-sm text-slate-400 hover:text-brand-accent transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 sm:mb-10"
          >
            ← Back to home
          </a>

          <!-- Header -->
          <header class="mb-10 sm:mb-12">
            <p class="mb-2 text-sm font-semibold uppercase tracking-widest text-brand-accent">
              {{ study.clientName }}
            </p>
            <h1 class="mb-4 text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
              {{ study.projectTitle }}
            </h1>
            <p class="text-base text-slate-400 sm:text-lg">{{ study.shortDescription }}</p>

            <!-- Tags -->
            <div class="mt-6 flex flex-wrap gap-2">
              @for (tag of study.tags; track tag) {
                <span class="rounded-full bg-brand-primary/10 px-3 py-1 text-xs font-medium text-brand-accent">
                  {{ tag }}
                </span>
              }
            </div>
          </header>

          <!-- Content sections -->
          <div class="space-y-6 sm:space-y-10">
            <section class="rounded-2xl border border-white/5 bg-surface-card p-5 sm:p-8">
              <h2 class="mb-4 text-xl font-semibold text-white">The Problem</h2>
              <p class="leading-relaxed text-slate-400">{{ study.problemStatement }}</p>
            </section>

            <section class="rounded-2xl border border-white/5 bg-surface-card p-5 sm:p-8">
              <h2 class="mb-4 text-xl font-semibold text-white">Our Solution</h2>
              <p class="leading-relaxed text-slate-400">{{ study.solution }}</p>
            </section>

            <section class="rounded-2xl border border-white/5 bg-surface-card p-5 sm:p-8">
              <h2 class="mb-4 text-xl font-semibold text-white">Technical Depth</h2>
              <p class="leading-relaxed text-slate-400">{{ study.technicalDepth }}</p>
            </section>
          </div>

          <!-- Live demo button -->
          @if (study.liveDemoUrl) {
            <div class="mt-12">
              <a
                [href]="study.liveDemoUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center justify-center rounded-lg bg-indigo-600 px-7 py-3.5 text-lg font-semibold text-white transition-colors duration-200 hover:bg-indigo-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
              >
                View Live Demo
              </a>
            </div>
          }

        </div>
      </div>
    }
  `,
})
export class CaseStudyDetailComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly seo = inject(SeoService);

  readonly caseStudy = signal<CaseStudy | null>(null);

  ngOnInit(): void {
    const slug = this.route.snapshot.paramMap.get('slug') ?? '';
    const study = CASE_STUDIES_BY_SLUG.get(slug);

    if (!study) {
      void this.router.navigate(['/']);
      return;
    }

    this.caseStudy.set(study);
    this.seo.setPage({
      title: `${study.projectTitle} — Case Study`,
      description: study.shortDescription.slice(0, 160),
      canonicalPath: `/case-studies/${study.slug}`,
      ogType: 'article',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: study.projectTitle,
        description: study.shortDescription,
        url: `https://compufytech.web.app/case-studies/${study.slug}`,
        author: {
          '@type': 'ProfessionalService',
          name: 'Compufy Technology',
        },
      },
    });
  }
}
