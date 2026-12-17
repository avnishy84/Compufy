import { TestBed } from '@angular/core/testing';
import { PrivacyPolicyComponent } from './privacy-policy.component';
import { routes } from '../../app.routes';

describe('PrivacyPolicyComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PrivacyPolicyComponent],
    }).compileComponents();
  });

  it('should create the privacy policy component', () => {
    const fixture = TestBed.createComponent(PrivacyPolicyComponent);
    expect(() => fixture.detectChanges()).not.toThrow();
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the heading, last updated date, and DPDP Act compliance notice', () => {
    const fixture = TestBed.createComponent(PrivacyPolicyComponent);
    fixture.detectChanges();

    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('h1')?.textContent).toContain('Privacy Policy');
    expect(el.textContent).toContain('Last Updated: March 26, 2026');
    expect(el.textContent).toContain('Digital Personal Data Protection (DPDP) Act, 2023');
  });

  it('should render all six numbered policy sections', () => {
    const fixture = TestBed.createComponent(PrivacyPolicyComponent);
    fixture.detectChanges();

    const headings = Array.from(fixture.nativeElement.querySelectorAll('h2')).map(
      (h: unknown) => (h as HTMLElement).textContent?.trim() ?? ''
    );
    expect(headings).toEqual([
      '1. Data We Collect',
      '2. Basis of Processing (Consent)',
      '3. Purpose of Collection',
      '4. Data Principal Rights (India)',
      '5. Data Retention & Storage',
      '6. Grievance Officer',
    ]);
  });

  it('should render Grievance Officer email link', () => {
    const fixture = TestBed.createComponent(PrivacyPolicyComponent);
    fixture.detectChanges();

    const emailLink: HTMLAnchorElement | null =
      fixture.nativeElement.querySelector('a[href="mailto:compufykanpur@gmail.com"]');
    expect(emailLink).toBeTruthy();
    expect(emailLink?.textContent).toContain('compufykanpur@gmail.com');
  });

  describe('route registration', () => {
    it('should register "privacy-policy" route that lazy-loads PrivacyPolicyComponent', async () => {
      const route = routes.find(r => r.path === 'privacy-policy');
      expect(route?.loadComponent).toBeDefined();
      const resolved = await route!.loadComponent!();
      expect((resolved as { name?: string }).name).toBe('PrivacyPolicyComponent');
    });
  });
});
