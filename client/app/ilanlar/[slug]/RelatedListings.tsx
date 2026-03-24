import Link from 'next/link';
import ListingCard from '@/components/ListingCard';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://yasin-emlak-backend.vercel.app';

async function getRelatedListings(district: string, currentSlug: string) {
    try {
        const res = await fetch(
            `${API_URL}/listings?district=${encodeURIComponent(district)}`,
            { next: { revalidate: 60 } }
        );
        if (!res.ok) return [];
        const all: any[] = await res.json();

        return all
            .filter((l) => (l.slug || String(l.id)) !== currentSlug)
            .sort(() => Math.random() - 0.5)
            .slice(0, 4);
    } catch {
        return [];
    }
}

export default async function RelatedListings({
    district,
    currentSlug,
}: {
    district: string;
    currentSlug: string;
}) {
    const listings = await getRelatedListings(district, currentSlug);

    if (listings.length === 0) return null;

    return (
        <section style={{ marginTop: '60px', paddingTop: '40px', borderTop: '2px solid #eef2f7' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', marginBottom: '28px' }}>
                <h2 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#1a3c5e', margin: 0 }}>
                    <i className="fa-solid fa-location-dot" style={{ marginRight: '10px', color: '#4fd1c5' }}></i>
                    {district} Bölgesindeki Diğer İlanlara da Göz Atın
                </h2>
                <Link
                    href={`/ilanlar?district=${encodeURIComponent(district)}`}
                    style={{ fontSize: '0.9rem', fontWeight: 600, color: '#4fd1c5', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                >
                    Tümünü Gör <i className="fa-solid fa-arrow-right"></i>
                </Link>
            </div>

            <div className="listings-grid">
                {listings.map((listing: any) => (
                    <ListingCard key={listing.id} listing={listing} />
                ))}
            </div>
        </section>
    );
}
