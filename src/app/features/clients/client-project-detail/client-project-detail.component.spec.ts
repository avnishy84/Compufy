import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router, provideRouter } from '@angular/router';
import { ClientProjectDetailComponent } from './client-project-detail.component';
import { CLIENT_PROJECTS_DATA } from '../../../data/static/client-projects.data';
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

describe('ClientProjectDetailComponent', () => {
  const projectWithDemo = CLIENT_PROJECTS_DATA.find(p => p.liveDemoAvailable && p.liveDemoUrl)!;
  const projectWithoutDemo = CLIENT_PROJECTS_DATA.find(p => !p.liveDemoAvailable)!;

  describe('when slug is valid and live demo is available', () => {
    let seoSpy: jasmine.SpyObj<SeoService>;

    beforeEach(async () => {
      seoSpy = jasmine.createSpyObj<SeoService>('SeoService', ['setPage', 'setPageNotFound']);

      await TestBed.configureTestingModule({
        imports: [ClientProjectDetailComponent],
        providers: [
          provideRouter([]),
          { provide: ActivatedRoute, useValue: createActivatedRouteStub(projectWithDemo.slug) },
          { provide: SeoService, useValue: seoSpy },
        ],
      }).compileComponents();
    });

    it('should render project details, tags, features, tech stack, and external demo link', () => {
      const fixture = TestBed.createComponent(ClientProjectDetailComponent);
      fixture.detectChanges();

      const el: HTMLElement = fixture.nativeElement;
      expect(el.querySelector('h1')?.textContent).toContain(projectWithDemo.name);
      expect(el.textContent).toContain(projectWithDemo.industry);
      expect(el.textContent).toContain(projectWithDemo.tagline);
      expect(el.textContent).toContain(projectWithDemo.overview);

      for (const tag of projectWithDemo.techTags) {
        expect(el.textContent).toContain(tag);
      }

      const demoLink: HTMLAnchorElement | null =
        el.querySelector(`a[href="${projectWithDemo.liveDemoUrl}"]`);
      expect(demoLink).toBeTruthy();
      expect(demoLink?.getAttribute('target')).toBe('_blank');
      expect(demoLink?.getAttribute('rel')).toBe('noopener noreferrer');
    });

    it('should configure SEO metadata for the client project', () => {
      const fixture = TestBed.createComponent(ClientProjectDetailComponent);
      fixture.detectChanges();

      expect(seoSpy.setPage).toHaveBeenCalledWith(
        jasmine.objectContaining({
          title: `${projectWithDemo.name} — Client Project`,
          canonicalPath: `/clients/${projectWithDemo.slug}`,
          ogType: 'article',
        })
      );
    });
  });

  describe('when slug is valid and live demo is unavailable', () => {
    beforeEach(async () => {
      const seoSpy = jasmine.createSpyObj<SeoService>('SeoService', ['setPage', 'setPageNotFound']);

      await TestBed.configureTestingModule({
        imports: [ClientProjectDetailComponent],
        providers: [
          provideRouter([]),
          { provide: ActivatedRoute, useValue: createActivatedRouteStub(projectWithoutDemo.slug) },
          { provide: SeoService, useValue: seoSpy },
        ],
      }).compileComponents();
    });

    it('should render privacy notice instead of an external demo link', () => {
      const fixture = TestBed.createComponent(ClientProjectDetailComponent);
      fixture.detectChanges();

      const el: HTMLElement = fixture.nativeElement;
      expect(el.querySelector('h1')?.textContent).toContain(projectWithoutDemo.name);
      expect(el.textContent).toContain('not publicly accessible');
      expect(el.querySelector('a[target="_blank"]')).toBeNull();
    });
  });

  describe('when slug is unknown', () => {
    let seoSpy: jasmine.SpyObj<SeoService>;

    beforeEach(async () => {
      seoSpy = jasmine.createSpyObj<SeoService>('SeoService', ['setPage', 'setPageNotFound']);

      await TestBed.configureTestingModule({
        imports: [ClientProjectDetailComponent],
        providers: [
          provideRouter([]),
          { provide: ActivatedRoute, useValue: createActivatedRouteStub('unknown-client-slug') },
          { provide: SeoService, useValue: seoSpy },
        ],
      }).compileComponents();
    });

    it('should redirect to / and leave project signal null without updating SEO', () => {
      const fixture = TestBed.createComponent(ClientProjectDetailComponent);
      const router = TestBed.inject(Router);
      const navigateSpy = spyOn(router, 'navigate').and.returnValue(Promise.resolve(true));
      fixture.detectChanges();

      expect(fixture.componentInstance.project()).toBeNull();
      expect(navigateSpy).toHaveBeenCalledWith(['/']);
      expect(seoSpy.setPage).not.toHaveBeenCalled();
    });
  });

  describe('route registration', () => {
    it('should register "clients/:slug" route that lazy-loads ClientProjectDetailComponent', async () => {
      const route = routes.find(r => r.path === 'clients/:slug');
      expect(route?.loadComponent).toBeDefined();
      const resolved = await route!.loadComponent!();
      expect((resolved as { name?: string }).name).toBe('ClientProjectDetailComponent');
    });
  });
});
