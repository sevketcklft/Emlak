import Link from 'next/link';
import styles from './RelatedListings.module.css';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://yasin-emlak-backend.vercel.app';

interface Listing {
    id: number;
    slug?: string;
    title: string;
    price: string;
    image: string;
    type: 'Satılık' | 'Kiralık';
    rooms?: string;
    area?: string;
    currency?: string;
    locationDetails?: {
        city?: string;
        district?: string;
        neighborhood?: string;
    };
}

async function getRelatedListings(district: string, currentSlug: string): Promise<Listing[]> {
    try {
        const res = await fetch(
            `${API_URL}/listings?district=${encodeURIComponent(district)}`,
            { next: { revalidate: 60 } }
        );
        if (!res.ok) return [];
        const all: Listing[] = await res.json();

        // Mevcut ilanı filtrele, max 4 adet al, rastgele sırala
        const filtered = all
            .filter((l) => (l.slug || String(l.id)) !== currentSlug)
            .sort(() => Math.random() - 0.5)
            .slice(0, 4);

        return filtered;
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
        <section className={styles.section}>
            <div className={styles.header}>
                <h2 className={styles.title}>
                    <i className="fa-solid fa-location-dot" style={{ marginRight: '10px', color: '#4fd1c5' }}></i>
                    {district} Bölgesindeki Diğer İlanlara da Göz Atın
                </h2>
                <Link
                    href={`/ilanlar?district=${encodeURIComponent(district)}`}
                    className={styles.seeAll}
                >
                    Tümünü Gör <i className="fa-solid fa-arrow-right"></i>
                </Link>
            </div>

            <div className={styles.grid}>
                {listings.map((listing) => {
                    const href = `/ilanlar/${listing.slug || listing.id}`;
                    const loc = listing.locationDetails || {};
                    const locationStr = [loc.neighborhood, loc.district, loc.city].filter(Boolean).join(', ');

                    const optimizedImage =
                        listing.image && listing.image.includes('res.cloudinary.com')
                            ? listing.image.replace('/upload/', '/upload/c_fill,w_600,h_400,q_auto:eco,f_webp/')
                            : listing.image;

                    return (
                        <Link key={listing.id} href={href} className={styles.card}>
                            <div className={styles.imageWrapper}>
                                <span className={`${styles.badge} ${listing.type === 'Satılık' ? styles.badgeSale : styles.badgeRent}`}>
                                    {listing.type}
                                </span>
                                {listing.image && (
                                    <img
                                        src={optimizedImage}
                                        alt={listing.title}
                                        className={styles.image}
                                        loading="lazy"
                                    />
                                )}
                                <div className={styles.priceTag}>{listing.price} {listing.currency || 'TL'}</div>
                            </div>
                            <div className={styles.cardBody}>
                                <h3 className={styles.cardTitle}>{listing.title}</h3>
                                {locationStr && (
                                    <p className={styles.location}>
                                        <i className="fa-solid fa-location-dot"></i> {locationStr}
                                    </p>
                                )}
                                <div className={styles.features}>
                                    {listing.rooms && <span><i className="fa-solid fa-bed"></i> {listing.rooms}</span>}
                                    {listing.area && <span><i className="fa-solid fa-ruler-combined"></i> {listing.area} m²</span>}
                                </div>
                            </div>
                        </Link>
                    );
                })}
            </div>
        </section>
    );
}
