import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { NotFoundComponent } from './not-found.component';
import { SeoService } from '../../core/seo.service';
import { routes } from '../../app.routes';

describe('NotFoundComponent', () => {
  let seoSpy: jasmine.SpyObj<SeoService>;

  beforeEach(async () => {
    seoSpy = jasmine.createSpyObj<SeoService>('SeoService', ['setPage', 'setPageNotFound']);

    await TestBed.configureTestingModule({
      imports: [NotFoundComponent],
      providers: [
        provideRouter([]),
        { provide: SeoService, useValue: seoSpy },
      ],
    }).compileComponents();
  });

  it('should create and destroy cleanly', () => {
    const fixture = TestBed.createComponent(NotFoundComponent);
    expect(() => fixture.detectChanges()).not.toThrow();
    expect(fixture.componentInstance).toBeTruthy();
    expect(() => fixture.destroy()).not.toThrow();
  });

  it('should call SeoService.setPageNotFound on init', () => {
    const fixture = TestBed.createComponent(NotFoundComponent);
    fixture.detectChanges();

    expect(seoSpy.setPageNotFound).toHaveBeenCalledWith('Page Not Found');
    fixture.destroy();
  });

  it('should render 404 heading, accessible game canvas, and Back to Home link', () => {
    const fixture = TestBed.createComponent(NotFoundComponent);
    fixture.detectChanges();

    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('h1')?.textContent?.trim()).toBe('404');
    expect(el.textContent).toContain('Page not found');

    const canvas: HTMLCanvasElement | null = el.querySelector('canvas');
    expect(canvas).toBeTruthy();
    expect(canvas?.getAttribute('role')).toBe('img');
    expect(canvas?.getAttribute('aria-label')).toContain('jump');

    const homeLink: HTMLAnchorElement | null = el.querySelector('a[href="/"]');
    expect(homeLink).toBeTruthy();
    expect(homeLink?.textContent).toContain('Back to Home');
    fixture.destroy();
  });

  it('should handle Space/ArrowUp keydown and canvas click without throwing', () => {
    const fixture = TestBed.createComponent(NotFoundComponent);
    fixture.detectChanges();

    const canvas: HTMLCanvasElement = fixture.nativeElement.querySelector('canvas');
    expect(() => {
      window.dispatchEvent(new KeyboardEvent('keydown', { code: 'Space' }));
      window.dispatchEvent(new KeyboardEvent('keydown', { code: 'ArrowUp' }));
      canvas.click();
    }).not.toThrow();

    fixture.destroy();
  });

  describe('route registration', () => {
    it('should register "404-game" and "**" routes that lazy-load NotFoundComponent', async () => {
      const gameRoute = routes.find(r => r.path === '404-game');
      const wildcardRoute = routes.find(r => r.path === '**');

      expect(gameRoute?.loadComponent).toBeDefined();
      expect(wildcardRoute?.loadComponent).toBeDefined();

      const resolvedGame = await gameRoute!.loadComponent!();
      const resolvedWildcard = await wildcardRoute!.loadComponent!();
      expect((resolvedGame as { name?: string }).name).toBe('NotFoundComponent');
      expect((resolvedWildcard as { name?: string }).name).toBe('NotFoundComponent');
    });
  });
});
