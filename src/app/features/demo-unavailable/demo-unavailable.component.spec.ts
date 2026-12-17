import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { DemoUnavailableComponent } from './demo-unavailable.component';
import { routes } from '../../app.routes';

describe('DemoUnavailableComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DemoUnavailableComponent],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should create the demo unavailable component', () => {
    const fixture = TestBed.createComponent(DemoUnavailableComponent);
    expect(() => fixture.detectChanges()).not.toThrow();
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render heading, confidentiality message, and Back to Home link', () => {
    const fixture = TestBed.createComponent(DemoUnavailableComponent);
    fixture.detectChanges();

    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('h1')?.textContent).toContain('Live Demo Unavailable');
    expect(el.textContent).toContain('not publicly accessible');
    expect(el.textContent).toContain('confidentiality requirements');

    const homeLink: HTMLAnchorElement | null = el.querySelector('a[href="/"]');
    expect(homeLink).toBeTruthy();
    expect(homeLink?.textContent).toContain('Back to Home');
  });

  describe('route registration', () => {
    it('should register "demo-unavailable" route that lazy-loads DemoUnavailableComponent', async () => {
      const route = routes.find(r => r.path === 'demo-unavailable');
      expect(route?.loadComponent).toBeDefined();
      const resolved = await route!.loadComponent!();
      expect((resolved as { name?: string }).name).toBe('DemoUnavailableComponent');
    });
  });
});
