import { TestBed } from '@angular/core/testing';
import { TermsOfServiceComponent } from './terms-of-service.component';
import { routes } from '../../app.routes';

describe('TermsOfServiceComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TermsOfServiceComponent],
    }).compileComponents();
  });

  it('should create the terms of service component', () => {
    const fixture = TestBed.createComponent(TermsOfServiceComponent);
    expect(() => fixture.detectChanges()).not.toThrow();
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the heading and last updated date', () => {
    const fixture = TestBed.createComponent(TermsOfServiceComponent);
    fixture.detectChanges();

    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('h1')?.textContent).toContain('Terms of Service');
    expect(el.textContent).toContain('Last Updated: March 26, 2026');
  });

  it('should render all seven numbered terms sections', () => {
    const fixture = TestBed.createComponent(TermsOfServiceComponent);
    fixture.detectChanges();

    const headings = Array.from(fixture.nativeElement.querySelectorAll('h2')).map(
      (h: unknown) => (h as HTMLElement).textContent?.trim() ?? ''
    );
    expect(headings).toEqual([
      '1. Service Provision',
      '2. User Accounts',
      '3. Intellectual Property',
      '4. Payment and Taxes',
      '5. Limitation of Liability',
      '6. Governing Law & Jurisdiction',
      '7. Termination',
    ]);
  });

  it('should render governing jurisdiction and contact email link', () => {
    const fixture = TestBed.createComponent(TermsOfServiceComponent);
    fixture.detectChanges();

    const el: HTMLElement = fixture.nativeElement;
    expect(el.textContent).toContain('Kanpur, Uttar Pradesh');
    const emailLink: HTMLAnchorElement | null =
      el.querySelector('a[href="mailto:compufykanpur@gmail.com"]');
    expect(emailLink).toBeTruthy();
  });

  describe('route registration', () => {
    it('should register "terms-of-service" route that lazy-loads TermsOfServiceComponent', async () => {
      const route = routes.find(r => r.path === 'terms-of-service');
      expect(route?.loadComponent).toBeDefined();
      const resolved = await route!.loadComponent!();
      expect((resolved as { name?: string }).name).toBe('TermsOfServiceComponent');
    });
  });
});
