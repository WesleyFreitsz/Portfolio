import type { MetadataRoute } from 'next';

const site = process.env.SITE_URL ?? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL ?? 'localhost:3109'}`;

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: site, changeFrequency: 'monthly' }];
}
