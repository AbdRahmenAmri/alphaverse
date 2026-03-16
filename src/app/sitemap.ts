import { MetadataRoute } from 'next'

const locales = ['en', 'fr', 'ar'];
const pages = ['', '/privacy', '/terms'];
const baseUrl = 'https://alphaverse.tn';

export default function sitemap(): MetadataRoute.Sitemap {
    const sitemapEntries: MetadataRoute.Sitemap = [];

    locales.forEach((locale) => {
        pages.forEach((page) => {
            sitemapEntries.push({
                url: `${baseUrl}/${locale}${page}`,
                lastModified: new Date(),
                changeFrequency: page === '' ? 'daily' : 'monthly',
                priority: page === '' ? 1 : 0.8,
            });
        });
    });

    return sitemapEntries;
}
