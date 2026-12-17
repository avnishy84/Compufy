import { routes } from './app.routes';

describe('app.routes', () => {
  const expectedLazyPaths = [
    '',
    'home',
    'services',
    'services/:id',
    'contact',
    'who-we-are',
    'careers',
    'ai-approach',
    'privacy-policy',
    'terms-of-service',
    'case-studies/:slug',
    'clients/:slug',
    'demo-unavailable',
    '404-game',
    '**',
  ];

  expectedLazyPaths.forEach(path => {
    it(`should have a lazy-loaded route for "${path}"`, () => {
      const route = routes.find(r => r.path === path);
      expect(route).toBeDefined();
      expect(route!.loadComponent).toBeDefined();
      expect(typeof route!.loadComponent).toBe('function');
    });
  });

  it('all routes should use loadComponent (lazy loading)', () => {
    routes.forEach(route => {
      expect(route.loadComponent).toBeDefined();
    });
  });
});
