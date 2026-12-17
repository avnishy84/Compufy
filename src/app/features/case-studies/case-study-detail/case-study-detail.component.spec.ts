import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router, provideRouter } from '@angular/router';
import { CaseStudyDetailComponent } from './case-study-detail.component';
import { CASE_STUDIES_DATA } from '../../../data/static/case-studies.data';
import { SeoService } from '../../../core/seo.service';
import { routes } from '../../../app.routes';

function createActivatedRouteStub(slug: string) {
  return {
    snapshot: {
      paramMap: {
        get: (key: string) => (key === 'slug' ? slug : null),
      },
    },
  };
}

describe('CaseStudyDetailComponent', () => {
  const studyWithDemo = CASE_STUDIES_DATA.find(s => s.liveDemoUrl !== '');
  const studyWithoutDemo = CASE_STUDIES_DATA.find(s => s.liveDemoUrl === '');

  describe('when slug is valid and liveDemoUrl is non-empty', () => {
    let seoSpy: jasmine.SpyObj<SeoService>;

    beforeEach(async () => {
      if (!studyWithDemo) return;
      seoSpy = jasmine.createSpyObj<SeoService>('SeoService', ['setPage', 'setPageNotFound']);

      await TestBed.configureTestingModule({
        imports: [CaseStudyDetailComponent],
        providers: [
          provideRouter([]),
          { provide: ActivatedRoute, useValue: createActivatedRouteStub(studyWithDemo.slug) },
          { provide: SeoService, useValue: seoSpy },
        ],
      }).compileComponents();
    });

    it('should render case study title, client, sections, tags, and live demo anchor', () => {
      if (!studyWithDemo) {
        pending('No case study with liveDemoUrl found');
        return;
      }

      const fixture = TestBed.createComponent(CaseStudyDetailComponent);
      fixture.detectChanges();

      const el: HTMLElement = fixture.nativeElement;
      expect(el.querySelector('h1')?.textContent).toContain(studyWithDemo.projectTitle);
      expect(el.textContent).toContain(studyWithDemo.clientName);
      expect(el.textContent).toContain(studyWithDemo.problemStatement);
      expect(el.textContent).toContain(studyWithDemo.solution);
      expect(el.textContent).toContain(studyWithDemo.technicalDepth);

      for (const tag of studyWithDemo.tags) {
        expect(el.textContent).toContain(tag);
      }

      const demoLink: HTMLAnchorElement | null = el.querySelector(`a[href="${studyWithDemo.liveDemoUrl}"]`);
      expect(demoLink).toBeTruthy();
      expect(demoLink?.getAttribute('target')).toBe('_blank');
      expect(demoLink?.getAttribute('rel')).toBe('noopener noreferrer');
      expect(demoLink?.textContent).toContain('View Live Demo');
    });

    it('should call SeoService.setPage with article metadata', () => {
      if (!studyWithDemo) {
        pending('No case study with liveDemoUrl found');
        return;
      }

      const fixture = TestBed.createComponent(CaseStudyDetailComponent);
      fixture.detectChanges();

      expect(seoSpy.setPage).toHaveBeenCalledWith(
        jasmine.objectContaining({
          title: `${studyWithDemo.projectTitle} — Case Study`,
          canonicalPath: `/case-studies/${studyWithDemo.slug}`,
          ogType: 'article',
        })
      );
    });
  });

  describe('when slug is valid and liveDemoUrl is empty', () => {
    it('should NOT render the live demo anchor', async () => {
      if (!studyWithoutDemo) {
        pending('No case study without liveDemoUrl found');
        return;
      }

      await TestBed.configureTestingModule({
        imports: [CaseStudyDetailComponent],
        providers: [
          provideRouter([]),
          { provide: ActivatedRoute, useValue: createActivatedRouteStub(studyWithoutDemo.slug) },
        ],
      }).compileComponents();

      const fixture = TestBed.createComponent(CaseStudyDetailComponent);
      fixture.detectChanges();

      const el: HTMLElement = fixture.nativeElement;
      expect(el.querySelector('h1')?.textContent).toContain(studyWithoutDemo.projectTitle);
      expect(el.querySelector('a[target="_blank"]')).toBeNull();
    });
  });

  describe('when slug is unknown', () => {
    it('should redirect to / and leave caseStudy null', async () => {
      const seoSpy = jasmine.createSpyObj<SeoService>('SeoService', ['setPage', 'setPageNotFound']);

      await TestBed.configureTestingModule({
        imports: [CaseStudyDetailComponent],
        providers: [
          provideRouter([]),
          { provide: ActivatedRoute, useValue: createActivatedRouteStub('unknown-case-study') },
          { provide: SeoService, useValue: seoSpy },
        ],
      }).compileComponents();

      const router = TestBed.inject(Router);
      const navigateSpy = spyOn(router, 'navigate').and.returnValue(Promise.resolve(true));

      const fixture = TestBed.createComponent(CaseStudyDetailComponent);
      fixture.detectChanges();

      expect(fixture.componentInstance.caseStudy()).toBeNull();
      expect(navigateSpy).toHaveBeenCalledWith(['/']);
      expect(seoSpy.setPage).not.toHaveBeenCalled();
    });
  });

  describe('route registration', () => {
    it('should register "case-studies/:slug" route that lazy-loads CaseStudyDetailComponent', async () => {
      const route = routes.find(r => r.path === 'case-studies/:slug');
      expect(route?.loadComponent).toBeDefined();
      const resolved = await route!.loadComponent!();
      expect((resolved as { name?: string }).name).toBe('CaseStudyDetailComponent');
    });
  });
});
