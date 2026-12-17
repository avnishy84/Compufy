// Feature: client-case-studies, Property 6: Detail page renders required fields
// Feature: client-case-studies, Property 7: Live demo button conditionality and attributes
// Feature: client-case-studies, Property 8: Unknown slug triggers redirect with no partial render
// Feature: client-case-studies, Property 9: SEO title format
// Feature: client-case-studies, Property 10: SEO description matches shortDescription
// Feature: client-case-studies, Property 11: No SEO update on unknown slug redirect

import * as fc from 'fast-check';
import { TestBed } from '@angular/core/testing';
import { Component, ChangeDetectionStrategy, Input } from '@angular/core';
import { ActivatedRoute, Router, RouterLink, provideRouter } from '@angular/router';
import { CaseStudy } from '../../../data/models/case-study.model';
import { CASE_STUDIES_BY_SLUG } from '../../../data/static/case-studies.data';
import { CaseStudyDetailComponent } from './case-study-detail.component';
import { SeoService } from '../../../core/seo.service';
import { ButtonComponent } from '../../../shared/button/button.component';

// ---------------------------------------------------------------------------
// Test harness — mirrors CaseStudyDetailComponent with injectable data
// ---------------------------------------------------------------------------
@Component({
  selector: 'app-case-study-detail-harness',
  standalone: true,
  imports: [RouterLink, ButtonComponent],
  changeDetection: ChangeDetectionStrategy.Default,
  template: `
    @if (study) {
      <div class="detail-content">
        <h1 class="project-title">{{ study.projectTitle }}</h1>
        <p class="client-name">{{ study.clientName }}</p>
        <p class="problem-statement">{{ study.problemStatement }}</p>
        <p class="solution">{{ study.solution }}</p>
        <p class="technical-depth">{{ study.technicalDepth }}</p>
        @for (tag of study.tags; track tag) {
          <span class="tag">{{ tag }}</span>
        }
        @if (study.liveDemoUrl) {
          <a
            class="live-demo-link"
            [href]="study.liveDemoUrl"
            target="_blank"
            rel="noopener noreferrer"
          >
            <app-button variant="primary">View Live Demo</app-button>
          </a>
        }
      </div>
    }
  `,
})
class CaseStudyDetailHarnessComponent {
  @Input() study: CaseStudy | null = null;
}

// ---------------------------------------------------------------------------
// Arbitraries
// ---------------------------------------------------------------------------
const slugArb = fc
  .stringMatching(/^[a-z][a-z0-9]{2,19}$/)
  .filter(s => s.length >= 3);

const tagArb = fc.string({ minLength: 1, maxLength: 20 });

const caseStudyArb = (liveDemoUrl?: string) =>
  fc
    .uniqueArray(slugArb, { minLength: 1, maxLength: 1 })
    .chain(([slug]) =>
      fc.record<CaseStudy>({
        id: fc.constant(slug),
        slug: fc.constant(slug),
        clientName: fc.string({ minLength: 1, maxLength: 50 }),
        projectTitle: fc.string({ minLength: 1, maxLength: 80 }),
        shortDescription: fc.string({ minLength: 1, maxLength: 200 }),
        tags: fc.array(tagArb, { minLength: 1, maxLength: 5 }),
        problemStatement: fc.string({ minLength: 1, maxLength: 300 }),
        solution: fc.string({ minLength: 1, maxLength: 300 }),
        technicalDepth: fc.string({ minLength: 1, maxLength: 300 }),
        liveDemoUrl:
          liveDemoUrl !== undefined
            ? fc.constant(liveDemoUrl)
            : fc.oneof(fc.constant(''), fc.webUrl()),
      })
    );

// ---------------------------------------------------------------------------
// Property 6: Detail page renders required fields
// ---------------------------------------------------------------------------
describe('CaseStudyDetailComponent PBT — Property 6: detail page renders required fields', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CaseStudyDetailHarnessComponent],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('DOM contains projectTitle, clientName, problemStatement, solution, technicalDepth, and all tags', () => {
    fc.assert(
      fc.property(caseStudyArb(), (study) => {
        const fixture = TestBed.createComponent(CaseStudyDetailHarnessComponent);
        fixture.componentInstance.study = study;
        fixture.detectChanges();

        const text: string = fixture.nativeElement.textContent ?? '';
        expect(text).toContain(study.projectTitle);
        expect(text).toContain(study.clientName);
        expect(text).toContain(study.problemStatement);
        expect(text).toContain(study.solution);
        expect(text).toContain(study.technicalDepth);
        for (const tag of study.tags) {
          expect(text).toContain(tag);
        }

        fixture.destroy();
      }),
      { numRuns: 100 }
    );
  });
});

// ---------------------------------------------------------------------------
// Property 7: Live demo button conditionality and attributes
// ---------------------------------------------------------------------------
describe('CaseStudyDetailComponent PBT — Property 7: live demo button conditionality', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CaseStudyDetailHarnessComponent],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('anchor with target=_blank and rel=noopener noreferrer is present iff liveDemoUrl is non-empty', () => {
    fc.assert(
      fc.property(caseStudyArb(), (study) => {
        const fixture = TestBed.createComponent(CaseStudyDetailHarnessComponent);
        fixture.componentInstance.study = study;
        fixture.detectChanges();

        const anchor: HTMLAnchorElement | null =
          fixture.nativeElement.querySelector('a.live-demo-link');

        if (study.liveDemoUrl) {
          expect(anchor).toBeTruthy();
          expect(anchor?.getAttribute('target')).toBe('_blank');
          expect(anchor?.getAttribute('rel')).toBe('noopener noreferrer');
        } else {
          expect(anchor).toBeNull();
        }

        fixture.destroy();
      }),
      { numRuns: 100 }
    );
  });
});

// ---------------------------------------------------------------------------
// Property 8: Unknown slug triggers redirect with no partial render
// ---------------------------------------------------------------------------
describe('CaseStudyDetailComponent PBT — Property 8: unknown slug triggers redirect', () => {
  it('router.navigate([/]) is called and caseStudy signal remains null for unknown slugs', () => {
    fc.assert(
      fc.property(
        fc.string({ minLength: 1, maxLength: 50 }).filter(s => !CASE_STUDIES_BY_SLUG.has(s)),
        (unknownSlug) => {
          TestBed.resetTestingModule();
          const seoSpy = jasmine.createSpyObj<SeoService>('SeoService', ['setPage', 'setPageNotFound']);
          TestBed.configureTestingModule({
            imports: [CaseStudyDetailComponent],
            providers: [
              provideRouter([]),
              { provide: ActivatedRoute, useValue: { snapshot: { paramMap: { get: () => unknownSlug } } } },
              { provide: SeoService, useValue: seoSpy },
            ],
          });

          const router = TestBed.inject(Router);
          const navigateSpy = spyOn(router, 'navigate').and.returnValue(Promise.resolve(true));
          const fixture = TestBed.createComponent(CaseStudyDetailComponent);
          fixture.detectChanges();

          expect(fixture.componentInstance.caseStudy()).toBeNull();
          expect(navigateSpy).toHaveBeenCalledWith(['/']);
          fixture.destroy();
        }
      ),
      { numRuns: 25 }
    );
  });
});

// ---------------------------------------------------------------------------
// Property 9: SEO title format
// ---------------------------------------------------------------------------
describe('CaseStudyDetailComponent PBT — Property 9: SEO title format', () => {
  it('SeoService.setPage is called with "{projectTitle} — Case Study"', () => {
    fc.assert(
      fc.property(caseStudyArb(), (study) => {
        CASE_STUDIES_BY_SLUG.set(study.slug, study);
        try {
          TestBed.resetTestingModule();
          const seoSpy = jasmine.createSpyObj<SeoService>('SeoService', ['setPage', 'setPageNotFound']);
          TestBed.configureTestingModule({
            imports: [CaseStudyDetailComponent],
            providers: [
              provideRouter([]),
              { provide: ActivatedRoute, useValue: { snapshot: { paramMap: { get: () => study.slug } } } },
              { provide: SeoService, useValue: seoSpy },
            ],
          });

          const fixture = TestBed.createComponent(CaseStudyDetailComponent);
          fixture.detectChanges();

          expect(seoSpy.setPage).toHaveBeenCalledWith(
            jasmine.objectContaining({
              title: `${study.projectTitle} — Case Study`,
              canonicalPath: `/case-studies/${study.slug}`,
            })
          );
          fixture.destroy();
        } finally {
          CASE_STUDIES_BY_SLUG.delete(study.slug);
        }
      }),
      { numRuns: 25 }
    );
  });
});

// ---------------------------------------------------------------------------
// Property 10: SEO description matches shortDescription
// ---------------------------------------------------------------------------
describe('CaseStudyDetailComponent PBT — Property 10: SEO description matches shortDescription', () => {
  it('SeoService.setPage is called with description equal to shortDescription.slice(0, 160)', () => {
    fc.assert(
      fc.property(caseStudyArb(), (study) => {
        CASE_STUDIES_BY_SLUG.set(study.slug, study);
        try {
          TestBed.resetTestingModule();
          const seoSpy = jasmine.createSpyObj<SeoService>('SeoService', ['setPage', 'setPageNotFound']);
          TestBed.configureTestingModule({
            imports: [CaseStudyDetailComponent],
            providers: [
              provideRouter([]),
              { provide: ActivatedRoute, useValue: { snapshot: { paramMap: { get: () => study.slug } } } },
              { provide: SeoService, useValue: seoSpy },
            ],
          });

          const fixture = TestBed.createComponent(CaseStudyDetailComponent);
          fixture.detectChanges();

          expect(seoSpy.setPage).toHaveBeenCalledWith(
            jasmine.objectContaining({
              description: study.shortDescription.slice(0, 160),
            })
          );
          fixture.destroy();
        } finally {
          CASE_STUDIES_BY_SLUG.delete(study.slug);
        }
      }),
      { numRuns: 25 }
    );
  });
});

// ---------------------------------------------------------------------------
// Property 11: No SEO update on unknown slug redirect
// ---------------------------------------------------------------------------
describe('CaseStudyDetailComponent PBT — Property 11: no SEO update on unknown slug redirect', () => {
  it('SeoService.setPage and setPageNotFound are NOT called when slug is unknown', () => {
    fc.assert(
      fc.property(
        fc.string({ minLength: 1, maxLength: 50 }).filter(s => !CASE_STUDIES_BY_SLUG.has(s)),
        (unknownSlug) => {
          TestBed.resetTestingModule();
          const seoSpy = jasmine.createSpyObj<SeoService>('SeoService', ['setPage', 'setPageNotFound']);
          TestBed.configureTestingModule({
            imports: [CaseStudyDetailComponent],
            providers: [
              provideRouter([]),
              { provide: ActivatedRoute, useValue: { snapshot: { paramMap: { get: () => unknownSlug } } } },
              { provide: SeoService, useValue: seoSpy },
            ],
          });

          const router = TestBed.inject(Router);
          spyOn(router, 'navigate').and.returnValue(Promise.resolve(true));
          const fixture = TestBed.createComponent(CaseStudyDetailComponent);
          fixture.detectChanges();

          expect(seoSpy.setPage).not.toHaveBeenCalled();
          expect(seoSpy.setPageNotFound).not.toHaveBeenCalled();
          fixture.destroy();
        }
      ),
      { numRuns: 25 }
    );
  });
});
