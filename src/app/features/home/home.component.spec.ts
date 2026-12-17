import { DeferBlockBehavior, DeferBlockState, TestBed } from '@angular/core/testing';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideRouter } from '@angular/router';
import { HomeComponent } from './home.component';
import { appConfig } from '../../app.config';
import { routes } from '../../app.routes';

describe('HomeComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeComponent],
      deferBlockBehavior: DeferBlockBehavior.Manual,
      providers: [
        ...appConfig.providers,
        provideAnimations(),
        provideRouter([]),
      ],
    }).compileComponents();
  });

  it('should create the home page component', () => {
    const fixture = TestBed.createComponent(HomeComponent);
    expect(() => fixture.detectChanges()).not.toThrow();
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the hero section heading and primary actions', () => {
    const fixture = TestBed.createComponent(HomeComponent);
    fixture.detectChanges();

    const el: HTMLElement = fixture.nativeElement;
    const h1 = el.querySelector('h1');
    expect(h1?.textContent).toContain('Powering the Future with');
    expect(h1?.textContent).toContain('Smart Technology');
    expect(el.textContent).toContain('Explore Our Services');
    expect(el.textContent).toContain('Start a Project');
  });

  it('should render the What We Do section with 3 capability cards', () => {
    const fixture = TestBed.createComponent(HomeComponent);
    fixture.detectChanges();

    const el: HTMLElement = fixture.nativeElement;
    expect(el.textContent).toContain('Built for the');
    expect(el.textContent).toContain('SaaS Engineering');
    expect(el.textContent).toContain('Growth Engines');
    expect(el.textContent).toContain('Strategic Advisory');
    expect(el.querySelectorAll('app-what-we-do-section app-card').length).toBe(3);
  });

  it('should render all deferred home sections when defer blocks complete', async () => {
    const fixture = TestBed.createComponent(HomeComponent);
    fixture.detectChanges();

    const deferBlocks = await fixture.getDeferBlocks();
    expect(deferBlocks.length).toBe(6);

    for (const block of deferBlocks) {
      await block.render(DeferBlockState.Complete);
    }
    fixture.detectChanges();

    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('app-stats-section')).toBeTruthy();
    expect(el.querySelector('app-ai-teaser-section')).toBeTruthy();
    expect(el.querySelector('app-how-we-work-section')).toBeTruthy();
    expect(el.querySelector('app-case-studies-section')).toBeTruthy();
    expect(el.querySelector('app-partners-section')).toBeTruthy();
    expect(el.querySelector('app-cta-section')).toBeTruthy();
    expect(el.textContent).toContain('Projects Delivered');
    expect(el.textContent).toContain('Neural Intelligence');
    expect(el.textContent).toContain('How We');
    expect(el.querySelector('app-partners-section')?.textContent).toContain('Partners');
    expect(el.querySelector('app-partners-section')?.textContent).toContain('Google Cloud');
  });

  describe('route registration', () => {
    it('should register "" and "home" routes that lazy-load HomeComponent', async () => {
      const rootRoute = routes.find(r => r.path === '');
      const homeRoute = routes.find(r => r.path === 'home');

      expect(rootRoute?.loadComponent).toBeDefined();
      expect(homeRoute?.loadComponent).toBeDefined();

      const resolvedRoot = await rootRoute!.loadComponent!();
      const resolvedHome = await homeRoute!.loadComponent!();
      expect((resolvedRoot as { name?: string }).name).toBe('HomeComponent');
      expect((resolvedHome as { name?: string }).name).toBe('HomeComponent');
    });
  });
});
