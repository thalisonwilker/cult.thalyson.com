import type { MetadataRoute } from 'next';
import { getAllEssays } from '../src/infrastructure/content-repository';
import { getEssayUrl } from '../src/domain/routes';
import { absoluteUrl } from '../src/domain/site';

export const dynamic = 'force-static';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const essays = await getAllEssays();
  const latestDate = essays[0]?.data.pubDate ?? new Date();

  const essayEntries: MetadataRoute.Sitemap = essays.map((essay) => ({
    url: absoluteUrl(getEssayUrl(essay.data.category, essay.slug)),
    lastModified: essay.data.pubDate,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  return [
    {
      url: absoluteUrl('/'),
      lastModified: latestDate,
      changeFrequency: 'weekly',
      priority: 1,
    },
    ...essayEntries,
  ];
}
