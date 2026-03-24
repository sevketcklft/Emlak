import { Metadata } from 'next';
import ListingCard from '@/components/ListingCard';
import FilterSidebar from '@/components/FilterSidebar';
import CurrencyConverter from '@/components/CurrencyConverter';
import ResponsiveSidebar from '@/components/ResponsiveSidebar';
import { Suspense } from 'react';

const catLabels: Record<string, string> = {
    'firsatlar': 'Ayın Fırsatları',
    'konut': 'Satılık ve Kiralık Konut',
    'isyeri': 'Satılık ve Kiralık İşyeri',
    'arsa': 'Satılık Arsa',
    'bina': 'Satılık Bina',
    'devremulk': 'Devremülk',
    'turistik-tesis': 'Turistik Tesis',
};

export async function generateMetadata(
    props: { searchParams: Promise<{ [key: string]: string | string[] | undefined }> }
): Promise<Metadata> {
    const searchParams = await props.searchParams;
    const cat = searchParams?.cat as string;
    const q = searchParams?.q as string;
    const city = searchParams?.city as string;
    const district = searchParams?.district as string;
    const neighborhood = searchParams?.neighborhood as string;
    const typeParam = searchParams?.type as string;

    const locationParts = [neighborhood, district, city].filter(Boolean);
    const locationStr = locationParts.length > 0 ? locationParts.join(' ') + ' ' : '';
    const typeStr = typeParam === 'satilik' ? 'Satılık ' : typeParam === 'kiralik' ? 'Kiralık ' : '';
    const catStr = catLabels[cat] || 'Emlak';

    const title = q
        ? `"${q}" Araması - Emlak İlanları`
        : `${locationStr}${typeStr}${catStr} İlanları`;

    const description = `${title} - ${locationStr ? locationStr + 'bölgesindeki ' : ''}en güncel emlak ilanları. Emlak ile hayalinizdeki mülkü bulun.`;

    const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.emlak-demo.com';

    return {
        title,
        description,
        alternates: { canonical: `${BASE_URL}/ilanlar` },
        openGraph: { title, description },
    };
}

export default async function ListingsPage(props: { searchParams: Promise<{ [key: string]: string | string[] | undefined }> }) {
    const searchParams = await props.searchParams;
    const cat = searchParams?.cat as string;
    const sort = searchParams?.sort as string;
    const type = searchParams?.type as string;

    const queryParams = new URLSearchParams();
    if (searchParams) {
        Object.entries(searchParams).forEach(([key, value]) => {
            if (value) {
                if (Array.isArray(value)) {
                    queryParams.append(key, value.join(","));
                } else {
                    queryParams.append(key, value as string);
                }
            }
        });
    }

    let filteredListings = [];
    try {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';
        const res = await fetch(`${apiUrl}/listings?${queryParams.toString()}`, { next: { revalidate: 60 } });
        if (res.ok) {
            filteredListings = await res.json();
        }
    } catch (error) {
        console.error("Failed to fetch listings:", error);
    }

    return (
        <main className="container" style={{ padding: '40px 20px' }}>
            <div className="page-header" style={{ marginBottom: '30px' }}>
                <h1 className="section-title" style={{ textAlign: 'left', margin: 0 }}>
                    {cat === 'firsatlar' ? 'Ayın Fırsatları' :
                        cat === 'konut' ? 'Konut İlanları' :
                            cat === 'isyeri' ? 'İşyeri İlanları' :
                                cat === 'arsa' ? 'Arsa İlanları' :
                                    cat === 'bina' ? 'Bina İlanları' :
                                        cat === 'devremulk' ? 'Devremülk İlanları' :
                                            cat === 'turistik-tesis' ? 'Turistik Tesis İlanları' :
                                                sort === 'new' ? 'Yeni İlanlar' :
                                                    type === 'satilik' ? 'Satılık İlanlar' :
                                                        type === 'kiralik' ? 'Kiralık İlanlar' :
                                                            'Tüm İlanlar'}
                </h1>
            </div>

            <div className="listings-layout">
                <ResponsiveSidebar>
                    <Suspense fallback={<div>Filtreler yükleniyor...</div>}>
                        <FilterSidebar />
                    </Suspense>
                    <CurrencyConverter />
                </ResponsiveSidebar>

                <div className="listings-content">
                    <div className="listings-grid">
                        {filteredListings.length > 0 ? (
                            filteredListings.map((l: any) => <ListingCard key={l.id} listing={l} />)
                        ) : (
                            <p>Bu kriterlere uygun ilan bulunamadı.</p>
                        )}
                    </div>
                </div>
            </div>
        </main>
    );
}
