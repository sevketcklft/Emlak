import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { RotateCcw, AlertTriangle } from 'lucide-react';
import styles from './Detail.module.css';
import ImageGallery, { ListingActions } from './ImageGallery';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

async function getListing(id: string) {
    try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'}/listings/${id}`, { cache: 'no-store' });
        if (!res.ok) return null;
        return res.json();
    } catch {
        return null;
    }
}

// ─── Dinamik metadata üretimi ───────────────────────────
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
    const { id } = await params;
    const listing = await getListing(id);

    if (!listing) {
        return { title: 'İlan Bulunamadı | Yasin Emlak' };
    }

    const loc = listing.locationDetails || {};
    const locationStr = [loc.neighborhood, loc.district, loc.city].filter(Boolean).join(', ');
    const title = `${listing.title} | ${listing.price} ${listing.currency} | Yasin Emlak`;
    const description =
        listing.description
            ? listing.description.slice(0, 155) + (listing.description.length > 155 ? '...' : '')
            : `${locationStr} bölgesinde ${listing.type} ${listing.category} ilanı. ${listing.rooms || ''} ${listing.area ? listing.area + ' m²' : ''}. Fiyat: ${listing.price} ${listing.currency}.`.trim();

    const canonicalUrl = `${BASE_URL}/ilanlar/${id}`;

    return {
        title,
        description,
        alternates: { canonical: canonicalUrl },
        openGraph: {
            title,
            description,
            url: canonicalUrl,
            siteName: 'Yasin Emlak',
            images: listing.image ? [{ url: listing.image, alt: listing.title }] : [],
            locale: 'tr_TR',
            type: 'website',
        },
        twitter: {
            card: 'summary_large_image',
            title,
            description,
            images: listing.image ? [listing.image] : [],
        },
        keywords: [
            listing.type,
            listing.category,
            loc.city,
            loc.district,
            loc.neighborhood,
            'emlak',
            'ilan',
            'Yasin Emlak',
            ...(listing.rooms ? [listing.rooms + ' daire'] : []),
        ].filter(Boolean).join(', '),
    };
}

// ─── Sayfa bileşeni (Server Side) ──────────────────────
export default async function ListingDetail({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const listing = await getListing(id);

    if (!listing) notFound();

    // View count artır (fire-and-forget)
    fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'}/listings/${id}/view`, { method: 'POST', cache: 'no-store' }).catch(() => { });

    const images = listing.images && listing.images.length > 0 ? listing.images : [listing.image];
    const details = listing.details || {};
    const loc = listing.locationDetails || { city: listing.location, district: '', neighborhood: '' };
    const locationStr = [loc.neighborhood, loc.district, loc.city].filter(Boolean).join(', ');

    // ─── JSON-LD Yapısal Veri ──────────────────────────────
    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'RealEstateListing',
        name: listing.title,
        description: listing.description || `${locationStr} bölgesinde ${listing.type} ${listing.category} ilanı.`,
        url: `${BASE_URL} / ilanlar / ${id}`,
        image: images,
        offers: {
            '@type': 'Offer',
            price: listing.price?.replace(/\./g, ''),
            priceCurrency: 'TRY',
            availability: 'https://schema.org/InStock',
            name: listing.type,
        },
        address: {
            '@type': 'PostalAddress',
            addressLocality: loc.district || loc.city,
            addressRegion: loc.city,
            streetAddress: loc.neighborhood,
            addressCountry: 'TR',
        },
        numberOfRooms: listing.rooms || undefined,
        floorSize: listing.area ? { '@type': 'QuantitativeValue', value: listing.area, unitCode: 'MTK' } : undefined,
        category: listing.category,
    };

    return (
        <main className={`container ${styles.pageWrapper}`}>
            {/* JSON-LD — Google'ın arama sonuçlarında zengin içerik göstermesi için */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />

            {/* Breadcrumb — hem kullanıcı hem de arama motoru için */}
            <nav aria-label="Konum" style={{ marginBottom: '15px', fontSize: '14px', color: '#718096' }}>
                <Link href="/" style={{ color: '#4fd1c5', textDecoration: 'none' }}>Anasayfa</Link>
                <span style={{ margin: '0 8px' }}>/</span>
                <Link href="/ilanlar" style={{ color: '#4fd1c5', textDecoration: 'none' }}>İlanlar</Link>
                {loc.city && <><span style={{ margin: '0 8px' }}>/</span><span>{loc.city}</span></>}
                {loc.district && <><span style={{ margin: '0 8px' }}>/</span><span>{loc.district}</span></>}
                {loc.neighborhood && <><span style={{ margin: '0 8px' }}>/</span><span>{loc.neighborhood}</span></>}
            </nav>

            {/* Başlık — Google için en önemli alan */}
            <header className={styles.header}>
                <h1 className={styles.title}>{listing.title}</h1>
                <ListingActions />
            </header>

            <div className={styles.contentLayout}>
                {/* Sol: Görsel Galerisi (Client Bileşeni) */}
                <ImageGallery images={images} title={listing.title} />

                {/* Sağ: Detaylar — tamamen Server-Rendered, Google tarayabilir */}
                <div className={styles.detailsSection}>
                    <div className={styles.priceContainer}>
                        <h2 className={styles.price}>
                            {listing.price} <span>{listing.currency}</span>
                            <span title="Fiyat Geçmişi"><RotateCcw size={22} style={{ marginLeft: '10px', color: '#1A5F7A', cursor: 'pointer' }} /></span>
                        </h2>
                    </div>

                    {/* Lokasyon breadcrumb */}
                    <address className={styles.breadcrumb} style={{ fontStyle: 'normal' }}>
                        {loc.city && <span>{loc.city}</span>}
                        {loc.district && <><span className={styles.separator}>/</span><span>{loc.district}</span></>}
                        {loc.neighborhood && <><span className={styles.separator}>/</span><span>{loc.neighborhood}</span></>}
                    </address>

                    {/* Detay tablosu — Google bu tablodaki oda sayısı, m² vb. bilgileri tarar */}
                    {Object.keys(details).length > 0 && (
                        <div className={styles.tableContainer}>
                            <table className={styles.detailsTable}>
                                <tbody>
                                    {Object.entries(details).map(([key, value]) => (
                                        <tr key={key}>
                                            <td className={styles.tableKey}>{key}</td>
                                            <td className={`${styles.tableValue} ${key === 'İlan No' || key === 'Kimden' ? styles.highlightRed : ''} `}>
                                                {value as React.ReactNode}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}

                    {/* Açıklama — burada geçen konum kelimeleri SEO'ya katkı sağlar */}
                    {listing.description && (
                        <section className={styles.descriptionSection} style={{ marginTop: '20px' }}>
                            <h3>İlan Açıklaması</h3>
                            <p>{listing.description}</p>
                        </section>
                    )}

                    <div className={styles.actionLinks}>
                        <Link href="#" className={styles.linkAction}>Emlak Endeksi</Link>
                        <span className={styles.separator}>|</span>
                        <Link href="#" className={styles.linkAction}>Emlak Kiralama Rehberi</Link>
                    </div>

                    <div style={{ marginTop: '20px', textAlign: 'right' }}>
                        <Link href="#" className={styles.actionBtn} style={{ display: 'inline-flex' }}>
                            <AlertTriangle size={14} style={{ marginTop: '-2px' }} /> İlan İle İlgili Şikayetim Var
                        </Link>
                    </div>
                </div>
            </div>
        </main>
    );
}
