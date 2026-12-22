import type { MetadataRoute } from 'next';
import { isoDate, publishedArticles } from '@/app/data/knowledgeArticles';
import { caseStudiesLastUpdated, publishedCaseStudies } from '@/app/data/caseStudies';
import { siteConfig } from '@/site/site-config';

// Change a page's date only when its content really changes, so search engines can trust lastModified.
// Each page keeps its own date: change it only when that page's content really changes.
const RELEASE = '2026-11-10';
const NOV17 = '2026-11-17'; // wording, rating and 1P/3P updates
const NOV19 = '2026-11-19'; // Our Model copy, negotiated price, audit fixes
const LAUNCH = '2026-12-14'; // Dec 14 launch: Contact us buttons, final-check copy fixes, new hero description
const staticRoutes = [
  { path: '/', priority: 1, updated: '2026-12-22' }, // brand strip, map, link to brand protection and analytics
  { path: '/about', priority: 0.9, updated: '2026-12-18' }, // founded 2014, on Amazon since 2015, ~40 countries
  { path: '/our-model', priority: 0.9, updated: '2026-12-22' }, // link to brand protection and analytics
  { path: '/intelligence', priority: 0.8, updated: '2026-12-22' }, // brand protection steps and reporting added
  { path: '/case-studies', priority: 0.8, updated: LAUNCH },
  // /knowledge-base gets the newest published article's date in sitemap() below.
  { path: '/knowledge-base', priority: 0.8, updated: LAUNCH },
  { path: '/faq', priority: 0.7, updated: '2026-12-22' }, // seven new answers (Dec 16 and 22)
  { path: '/contact', priority: 0.6, updated: '2026-12-03' }, // new Contact page with the HubSpot form
  { path: '/privacy', priority: 0.4, updated: RELEASE },
  { path: '/terms', priority: 0.4, updated: RELEASE },
];

// Made on each request, so scheduled articles join the sitemap at midnight Utah time on their publish day.
export const dynamic = 'force-dynamic';

export default function sitemap(): MetadataRoute.Sitemap {
  const newestArticle = publishedArticles()
    .map((article) => isoDate(article.lastUpdated))
    .sort()
    .pop();
  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${siteConfig.url}${route.path}`,
    lastModified:
      route.path === '/knowledge-base' && newestArticle && newestArticle > route.updated ? newestArticle
      : route.path === '/case-studies' && caseStudiesLastUpdated && caseStudiesLastUpdated > route.updated ? caseStudiesLastUpdated
      : route.updated,
    changeFrequency: route.path === '/' ? 'weekly' : 'monthly',
    priority: route.priority,
  }));

  // Published articles only (drafts, articles in review and scheduled ones stay out until their day).
  // lastModified is the article's last real edit, the same date as its schema dateModified.
  const articleEntries: MetadataRoute.Sitemap = publishedArticles()
    .map((article) => ({
      url: `${siteConfig.url}/knowledge-base/${article.slug}`,
      lastModified: isoDate(article.lastUpdated),
      changeFrequency: 'monthly',
      priority: article.featured ? 0.7 : 0.6,
    }));

  // Published case studies only (drafts and studies in review stay out). No study date yet, so the release date.
  const caseStudyEntries: MetadataRoute.Sitemap = publishedCaseStudies.map((study) => ({
    url: `${siteConfig.url}/case-studies/${study.slug}`,
    lastModified: study.updated ?? study.published ?? RELEASE,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [...staticEntries, ...articleEntries, ...caseStudyEntries];
}
