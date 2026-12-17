import { readFileSync, writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const BASE_URL = 'https://compufytech.web.app';
const TODAY = new Date().toISOString().slice(0, 10);

function extractSlugs(relativePath) {
  const content = readFileSync(resolve(root, relativePath), 'utf8');
  return [...content.matchAll(/slug:\s*['"]([^'"]+)['"]/g)].map(m => m[1]);
}

const serviceSlugs = extractSlugs('src/app/data/static/services.data.ts');
const clientSlugs = extractSlugs('src/app/data/static/client-projects.data.ts');
const caseStudySlugs = extractSlugs('src/app/data/static/case-studies.data.ts');

const staticRoutes = [
  '/',
  '/home',
  '/services',
  '/who-we-are',
  '/contact',
  '/ai-approach',
  '/careers',
  '/privacy-policy',
  '/terms-of-service',
  '/demo-unavailable',
  '/404-game',
];

const detailRoutes = [
  ...serviceSlugs.map(s => `/services/${s}`),
  ...clientSlugs.map(s => `/clients/${s}`),
  ...caseStudySlugs.map(s => `/case-studies/${s}`),
];

const allPrerenderRoutes = [...staticRoutes, ...detailRoutes];
writeFileSync(
  resolve(root, 'prerender-routes.txt'),
  allPrerenderRoutes.join('\n') + '\n',
  'utf8'
);

// Exclude /home (duplicate of /), /demo-unavailable, and /404-game from sitemap.xml
const sitemapEntries = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  { path: '/services', changefreq: 'weekly', priority: '0.9' },
  { path: '/who-we-are', changefreq: 'monthly', priority: '0.8' },
  { path: '/contact', changefreq: 'monthly', priority: '0.8' },
  { path: '/ai-approach', changefreq: 'monthly', priority: '0.7' },
  { path: '/careers', changefreq: 'weekly', priority: '0.7' },
  ...serviceSlugs.map(s => ({ path: `/services/${s}`, changefreq: 'monthly', priority: '0.8' })),
  ...clientSlugs.map(s => ({ path: `/clients/${s}`, changefreq: 'monthly', priority: '0.7' })),
  ...caseStudySlugs.map(s => ({ path: `/case-studies/${s}`, changefreq: 'monthly', priority: '0.7' })),
  { path: '/privacy-policy', changefreq: 'yearly', priority: '0.3' },
  { path: '/terms-of-service', changefreq: 'yearly', priority: '0.3' },
];

const urlXml = sitemapEntries
  .map(
    e => `  <url>
    <loc>${BASE_URL}${e.path}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${e.changefreq}</changefreq>
    <priority>${e.priority}</priority>
  </url>`
  )
  .join('\n\n');

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">

${urlXml}

</urlset>
`;

writeFileSync(resolve(root, 'public/sitemap.xml'), sitemapXml, 'utf8');
console.log(
  `Generated prerender-routes.txt (${allPrerenderRoutes.length} routes) and public/sitemap.xml (${sitemapEntries.length} URLs).`
);
