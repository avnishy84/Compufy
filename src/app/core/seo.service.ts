import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser, DOCUMENT } from '@angular/common';
import { Meta, Title } from '@angular/platform-browser';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs';
import { SeoConfig } from '../data/models/seo.model';

const SITE_NAME = 'Compufy Technology';
const BASE_URL  = 'https://compufytech.web.app';
const DEFAULT_OG_IMAGE = `${BASE_URL}/og-image.png`;
const LINKEDIN_URL = 'https://www.linkedin.com/in/avnishy84/';

const HOME_SEO: SeoConfig = {
  title: 'Compufy Technology — SaaS Engineering & IT Consulting',
  description: 'Architecting secure, multi-tenant SaaS platforms and aligning your tech strategy for scale. Compufy Technology delivers cutting-edge web development, cloud solutions, and professional IT consulting.',
  canonicalPath: '/',
  jsonLd: {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'Compufy Technology',
    url: BASE_URL,
    logo: `${BASE_URL}/favicon.webp`,
    image: DEFAULT_OG_IMAGE,
    email: 'compufykanpur@gmail.com',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Kanpur',
      addressRegion: 'Uttar Pradesh',
      addressCountry: 'IN',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      email: 'compufykanpur@gmail.com',
      contactType: 'customer service',
    },
    sameAs: [LINKEDIN_URL],
  },
};

const PAGE_SEO: Record<string, SeoConfig> = {
  '/': HOME_SEO,
  '/home': HOME_SEO,
  '/services': {
    title: 'Web & Mobile App Development Services — Kanpur',
    description: 'Custom web, mobile & cloud development services in Kanpur. Angular, React Native & AWS experts. Get a quote today.',
    canonicalPath: '/services',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'Software Development Services',
      provider: {
        '@type': 'ProfessionalService',
        name: 'Compufy Technology',
        address: { '@type': 'PostalAddress', addressLocality: 'Kanpur', addressRegion: 'Uttar Pradesh', addressCountry: 'IN' },
      },
      areaServed: { '@type': 'City', name: 'Kanpur' },
      serviceType: ['Web Development', 'Mobile App Development', 'Cloud Solutions', 'Digital Marketing'],
    },
  },
  '/who-we-are': {
    title: 'About Compufy Technology — IT Firm in Kanpur',
    description: 'Meet the Kanpur-based team behind Compufy Technology. Engineering modern digital solutions for businesses across India.',
    canonicalPath: '/who-we-are',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      name: 'About Compufy Technology',
      url: `${BASE_URL}/who-we-are`,
      description: 'Kanpur-based software engineering firm specializing in web, mobile and cloud solutions.',
    },
  },
  '/contact': {
    title: 'Contact Compufy Technology — Kanpur, UP',
    description: 'Reach Compufy Technology in Kanpur, UP. Get a free project quote for web, mobile or cloud development. We respond within 24h.',
    canonicalPath: '/contact',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      name: 'Contact Compufy Technology',
      url: `${BASE_URL}/contact`,
    },
  },
  '/careers': {
    title: 'Careers at Compufy Technology — Kanpur',
    description: 'Join Compufy Technology in Kanpur. Open roles for Angular, cloud & mobile developers. Build great products. Apply today.',
    canonicalPath: '/careers',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Careers at Compufy Technology',
      url: `${BASE_URL}/careers`,
    },
  },
  '/ai-approach': {
    title: 'AI-Powered Development — Compufy Technology',
    description: "Compufy Technology's AI-first approach to software in Kanpur. Smarter, faster, scalable digital products for modern businesses.",
    canonicalPath: '/ai-approach',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'AI-Powered Development — Compufy Technology',
      url: `${BASE_URL}/ai-approach`,
    },
  },
  '/privacy-policy': {
    title: 'Privacy Policy',
    description: 'Privacy Policy for Compufy Technology in compliance with India\'s Digital Personal Data Protection (DPDP) Act, 2023.',
    canonicalPath: '/privacy-policy',
  },
  '/terms-of-service': {
    title: 'Terms of Service',
    description: 'Terms of Service governing access to and use of Compufy Technology\'s website and software solutions.',
    canonicalPath: '/terms-of-service',
  },
  '/demo-unavailable': {
    title: 'Live Demo Unavailable',
    description: 'Live demo access details for confidential client engagements.',
    canonicalPath: '/demo-unavailable',
    noIndex: true,
  },
};

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly titleSvc = inject(Title);
  private readonly meta     = inject(Meta);
  private readonly router   = inject(Router);
  private readonly doc      = inject(DOCUMENT);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  // ── Router-driven init (used by AppComponent) ──────────────────────────────

  init(): void {
    this.router.events.pipe(
      filter((e): e is NavigationEnd => e instanceof NavigationEnd)
    ).subscribe((e) => {
      const url = e.urlAfterRedirects.split('?')[0];
      const config = PAGE_SEO[url];
      if (config) {
        this.setPage(config);
      }
    });
  }

  // ── Public imperative API (used directly by components & specs) ─────────────

  /**
   * Apply a full SEO configuration to the current page.
   * Sets title, meta description, OG tags, Twitter Card tags, canonical link,
   * robots tag, and optional JSON-LD structured data.
   */
  setPage(config: SeoConfig): void {
    // Title — avoid duplicating brand name if already included
    const fullTitle = config.title.includes(SITE_NAME)
      ? config.title
      : `${config.title} | ${SITE_NAME}`;
    this.titleSvc.setTitle(fullTitle);

    // Meta description
    this.meta.updateTag({ name: 'description', content: config.description });

    // Robots — remove any previous noindex, then set if needed
    this.meta.removeTag('name="robots"');
    if (config.noIndex) {
      this.meta.addTag({ name: 'robots', content: 'noindex, nofollow' });
    } else {
      this.meta.addTag({ name: 'robots', content: 'index, follow' });
    }

    const ogImage = config.ogImage
      ? (config.ogImage.startsWith('http') ? config.ogImage : `${BASE_URL}${config.ogImage}`)
      : DEFAULT_OG_IMAGE;
    const ogType  = config.ogType  ?? 'website';
    const canonicalUrl = `${BASE_URL}${config.canonicalPath}`;

    // Open Graph
    this.meta.updateTag({ property: 'og:title',       content: config.title });
    this.meta.updateTag({ property: 'og:description', content: config.description });
    this.meta.updateTag({ property: 'og:type',        content: ogType });
    this.meta.updateTag({ property: 'og:image',       content: ogImage });
    this.meta.updateTag({ property: 'og:url',         content: canonicalUrl });
    this.meta.updateTag({ property: 'og:site_name',   content: SITE_NAME });

    // Twitter Card
    this.meta.updateTag({ name: 'twitter:card',        content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:title',       content: config.title });
    this.meta.updateTag({ name: 'twitter:description', content: config.description });
    this.meta.updateTag({ name: 'twitter:image',       content: ogImage });

    // Canonical link element
    this.setCanonical(canonicalUrl);

    // JSON-LD structured data
    this.setJsonLd(config.jsonLd);
  }

  /**
   * Set a 404-style page: title with suffix + noindex robots tag.
   * Clears any JSON-LD and canonical link.
   */
  setPageNotFound(label: string): void {
    const fullTitle = label.includes(SITE_NAME) ? label : `${label} | ${SITE_NAME}`;
    this.titleSvc.setTitle(fullTitle);
    this.meta.removeTag('name="robots"');
    this.meta.addTag({ name: 'robots', content: 'noindex, nofollow' });
    // Clear canonical & JSON-LD for 404 pages
    this.doc.querySelector('link[rel="canonical"]')?.remove();
    this.setJsonLd(undefined);
  }

  // ── Private helpers ─────────────────────────────────────────────────────────

  private setCanonical(url: string): void {
    let link = this.doc.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!link) {
      link = this.doc.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.doc.head.appendChild(link);
    }
    link.id = 'seo-canonical';
    link.setAttribute('href', url);
  }

  private setJsonLd(schema: Record<string, unknown> | undefined): void {
    // Remove any previously injected JSON-LD script
    this.doc.getElementById('seo-json-ld')?.remove();

    if (!schema) return;

    const script = this.doc.createElement('script');
    script.id   = 'seo-json-ld';
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(schema);
    this.doc.head.appendChild(script);
  }
}
