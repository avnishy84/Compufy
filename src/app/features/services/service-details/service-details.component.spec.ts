import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router, provideRouter } from '@angular/router';
import { provideAnimations } from '@angular/platform-browser/animations';
import { ServiceDetailsComponent } from './service-details.component';
import { SERVICES_DATA } from '../../../data/static/services.data';
import { CASE_STUDIES_DATA } from '../../../data/static/case-studies.data';
import { SeoService } from '../../../core/seo.service';
import { appConfig } from '../../../app.config';
import { routes } from '../../../app.routes';

function createActivatedRouteStub(id: string) {
  return {
    snapshot: {
      paramMap: {
        get: (key: string) => (key === 'id' ? id : null),
      },
    },
  };
}

describe('ServiceDetailsComponent', () => {
  const sampleService = SERVICES_DATA[0].services[0];

  describe('when service slug is valid', () => {
    let seoSpy: jasmine.SpyObj<SeoService>;

    beforeEach(async () => {
      seoSpy = jasmine.createSpyObj<SeoService>('SeoService', ['setPage', 'setPageNotFound']);

      await TestBed.configureTestingModule({
        imports: [ServiceDetailsComponent],
        providers: [
          ...appConfig.providers,
          provideAnimations(),
          provideRouter([]),
          { provide: ActivatedRoute, useValue: createActivatedRouteStub(sampleService.slug) },
          { provide: SeoService, useValue: seoSpy },
        ],
      }).compileComponents();
    });

    it('should create and render service title, overview, features, benefits, and related case studies', () => {
      const fixture = TestBed.createComponent(ServiceDetailsComponent);
      fixture.detectChanges();

      const el: HTMLElement = fixture.nativeElement;
      expect(fixture.componentInstance.service()?.slug).toBe(sampleService.slug);
      expect(el.querySelector('h1')?.textContent).toContain(sampleService.title);
      expect(el.textContent).toContain(sampleService.overview!);

      for (const feat of sampleService.features ?? []) {
        expect(el.textContent).toContain(feat);
      }
      for (const benefit of sampleService.benefits ?? []) {
        expect(el.textContent).toContain(benefit);
      }
      for (const study of CASE_STUDIES_DATA) {
        expect(el.textContent).toContain(study.projectTitle);
      }
    });

    it('should configure SEO metadata for the service on init', () => {
      const fixture = TestBed.createComponent(ServiceDetailsComponent);
      fixture.detectChanges();

      expect(seoSpy.setPage).toHaveBeenCalledWith(
        jasmine.objectContaining({
          title: sampleService.title,
          canonicalPath: `/services/${sampleService.slug}`,
        })
      );
      expect(seoSpy.setPageNotFound).not.toHaveBeenCalled();
    });

    it('should navigate to /services on goBack() and /contact on navigateToContact()', () => {
      const fixture = TestBed.createComponent(ServiceDetailsComponent);
      const router = TestBed.inject(Router);
      const navigateSpy = spyOn(router, 'navigate').and.returnValue(Promise.resolve(true));
      fixture.detectChanges();

      fixture.componentInstance.goBack();
      expect(navigateSpy).toHaveBeenCalledWith(['/services']);

      fixture.componentInstance.navigateToContact();
      expect(navigateSpy).toHaveBeenCalledWith(['/contact']);
    });
  });

  describe('when service slug is unknown', () => {
    let seoSpy: jasmine.SpyObj<SeoService>;

    beforeEach(async () => {
      seoSpy = jasmine.createSpyObj<SeoService>('SeoService', ['setPage', 'setPageNotFound']);

      await TestBed.configureTestingModule({
        imports: [ServiceDetailsComponent],
        providers: [
          ...appConfig.providers,
          provideAnimations(),
          provideRouter([]),
          { provide: ActivatedRoute, useValue: createActivatedRouteStub('non-existent-service') },
          { provide: SeoService, useValue: seoSpy },
        ],
      }).compileComponents();
    });

    it('should render the not-found state and call SeoService.setPageNotFound', () => {
      const fixture = TestBed.createComponent(ServiceDetailsComponent);
      fixture.detectChanges();

      const el: HTMLElement = fixture.nativeElement;
      expect(fixture.componentInstance.service()).toBeNull();
      expect(el.querySelector('h1')?.textContent).toContain('Service not found');
      expect(seoSpy.setPageNotFound).toHaveBeenCalledWith('Service Not Found');
      expect(seoSpy.setPage).not.toHaveBeenCalled();
    });
  });

  describe('route registration', () => {
    it('should register "services/:id" route that lazy-loads ServiceDetailsComponent', async () => {
      const route = routes.find(r => r.path === 'services/:id');
      expect(route?.loadComponent).toBeDefined();
      const resolved = await route!.loadComponent!();
      expect((resolved as { name?: string }).name).toBe('ServiceDetailsComponent');
    });
  });
});
