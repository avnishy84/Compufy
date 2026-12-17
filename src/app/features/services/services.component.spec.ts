import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ServicesComponent } from './services.component';
import { SERVICES_DATA } from '../../data/static/services.data';
import { CASE_STUDIES_DATA } from '../../data/static/case-studies.data';
import { appConfig } from '../../app.config';
import { routes } from '../../app.routes';

describe('ServicesComponent', () => {
  const totalServices = SERVICES_DATA.reduce((sum, c) => sum + c.services.length, 0);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ServicesComponent],
      providers: [
        ...appConfig.providers,
        provideRouter([]),
      ],
    }).compileComponents();
  });

  it('should create the services page component', () => {
    const fixture = TestBed.createComponent(ServicesComponent);
    expect(() => fixture.detectChanges()).not.toThrow();
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the hero heading and total capabilities count', () => {
    const fixture = TestBed.createComponent(ServicesComponent);
    fixture.detectChanges();

    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('h1')?.textContent).toContain('Services Built for');
    expect(el.textContent).toContain(`${totalServices} Specialized Capabilities`);
  });

  it('should render all service categories and service cards initially', () => {
    const fixture = TestBed.createComponent(ServicesComponent);
    fixture.detectChanges();

    const el: HTMLElement = fixture.nativeElement;
    expect(fixture.componentInstance.selectedCategory()).toBe('all');
    expect(el.querySelectorAll('app-service-category').length).toBe(SERVICES_DATA.length);
    expect(el.querySelectorAll('app-service-card').length).toBe(totalServices);

    for (const category of SERVICES_DATA) {
      expect(el.textContent).toContain(category.label);
    }
  });

  it('should filter categories when a category filter pill is clicked and reset with All Services', () => {
    const fixture = TestBed.createComponent(ServicesComponent);
    fixture.detectChanges();

    const el: HTMLElement = fixture.nativeElement;
    const filterButtons = Array.from(
      el.querySelectorAll('[role="group"][aria-label="Filter services by category"] button')
    ) as HTMLButtonElement[];

    expect(filterButtons.length).toBe(SERVICES_DATA.length + 1);
    expect(filterButtons[0].getAttribute('aria-pressed')).toBe('true');

    const targetCategory = SERVICES_DATA[1];
    const categoryButton = filterButtons.find(b => b.textContent?.includes(targetCategory.label));
    expect(categoryButton).toBeTruthy();

    categoryButton!.click();
    fixture.detectChanges();

    expect(fixture.componentInstance.selectedCategory()).toBe(targetCategory.id);
    expect(categoryButton!.getAttribute('aria-pressed')).toBe('true');
    expect(el.querySelectorAll('app-service-category').length).toBe(1);
    expect(el.querySelectorAll('app-service-card').length).toBe(targetCategory.services.length);

    filterButtons[0].click();
    fixture.detectChanges();

    expect(fixture.componentInstance.selectedCategory()).toBe('all');
    expect(el.querySelectorAll('app-service-category').length).toBe(SERVICES_DATA.length);
    expect(el.querySelectorAll('app-service-card').length).toBe(totalServices);
  });

  it('should render all case studies and consultation CTA links', () => {
    const fixture = TestBed.createComponent(ServicesComponent);
    fixture.detectChanges();

    const el: HTMLElement = fixture.nativeElement;
    for (const study of CASE_STUDIES_DATA) {
      expect(el.textContent).toContain(study.projectTitle);
      const studyLink = el.querySelector(`a[href="/case-studies/${study.slug}"]`);
      expect(studyLink).toBeTruthy();
    }

    expect(el.querySelector('a[href="/contact"]')).toBeTruthy();
    expect(el.querySelector('a[href="/ai-approach"]')).toBeTruthy();
  });

  describe('route registration', () => {
    it('should register "services" route that lazy-loads ServicesComponent', async () => {
      const route = routes.find(r => r.path === 'services');
      expect(route?.loadComponent).toBeDefined();
      const resolved = await route!.loadComponent!();
      expect((resolved as { name?: string }).name).toBe('ServicesComponent');
    });
  });
});
