import { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo-config';

export default function sitemap(): MetadataRoute.Sitemap {
    return [
        {
            url: SITE_URL,
            lastModified: new Date(),
            changeFrequency: 'daily',
            priority: 1,
        },
        {
            url: `${SITE_URL}/chat`,
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 0.8,
        },
        {
            url: `${SITE_URL}/report`,
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 0.5,
        },
        // If we had dynamic product pages, we would fetch them here and map them.
        // For now, we stick to static routes requested.
    ];
}
