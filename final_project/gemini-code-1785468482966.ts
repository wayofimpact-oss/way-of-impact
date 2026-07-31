// app/sitemap.ts
import { MetadataRoute } from 'next';
import { articles } from '@/data/journal';
import { projects } from '@/data/work';
import { films } from '@/data/films';
import { episodes } from '@/data/podcasts';
import { books } from '@/data/books';
import { SITE_CONFIG } from '@/config/site';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SITE_CONFIG.domain;

  const staticRoutes = [
    '',
    '/manifesto',
    '/journey',
    '/films',
    '/podcasts',
    '/books',
    '/prayer',
    '/work',
    '/journal',
    '/contact',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1.0 : 0.8,
  }));

  const journalRoutes = articles.map((article) => ({
    url: `${baseUrl}/journal/${article.slug}`,
    lastModified: new Date(article.date),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  const workRoutes = projects.map((project) => ({
    url: `${baseUrl}/work/${project.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  const filmRoutes = films.map((film) => ({
    url: `${baseUrl}/films/${film.id}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  const podcastRoutes = episodes.map((ep) => ({
    url: `${baseUrl}/podcasts/${ep.id}`,
    lastModified: new Date(ep.date),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...journalRoutes, ...workRoutes, ...filmRoutes, ...podcastRoutes];
}