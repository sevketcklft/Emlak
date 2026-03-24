import { MetadataRoute } from 'next';


export const dynamic = 'force-dynamic';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.emlak-demo.com';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    
    const staticPages: MetadataRoute.Sitemap = [
        {
            url: BASE_URL,
            lastModified: new Date(),
            changeFrequency: 'daily',
            priority: 1.0,
        },
        {
            url: `${BASE_URL}/ilanlar`,
            lastModified: new Date(),
            changeFrequency: 'hourly',
            priority: 0.9,
        },
        {
            url: `${BASE_URL}/hakkimizda`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.5,
        },
        {
            url: `${BASE_URL}/iletisim`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.5,
        },
        {
            url: `${BASE_URL}/ekibimiz`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.4,
        },
    ];

    
    let listingPages: MetadataRoute.Sitemap = [];
    try {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'https://api.emlak-demo.vercel.app';
        const res = await fetch(`${apiUrl}/listings`, { cache: 'no-store' });
        if (res.ok) {
            const listings = await res.json();
            listingPages = listings.map((listing: any) => ({
                url: `${BASE_URL}/ilanlar/${listing.slug || listing.id}`,
                lastModified: new Date(),
                changeFrequency: 'weekly' as const,
                priority: listing.isDeal ? 0.9 : 0.8,
            }));
        }
    } catch (err) {
        console.error('Sitemap: Listings fetch failed:', err);
    }

    return [...staticPages, ...listingPages];
}
