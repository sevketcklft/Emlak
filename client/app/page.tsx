import Hero from '@/components/Hero';
import CategorySection from '@/components/CategorySection';
import ListingSection from '@/components/ListingSection';
import SplashScreenWrapper from '@/components/SplashScreenWrapper';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://yasin-emlak-backend.vercel.app';

async function getListings() {
  try {
    const res = await fetch(`${API_URL}/listings`, { next: { revalidate: 60 } });
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}

export default async function Home() {
  const listings = await getListings();

  const deals = listings.filter((l: any) => l.isDeal).sort((a: any, b: any) => b.id - a.id).slice(0, 6);
  const newListings = [...listings].sort((a: any, b: any) => b.id - a.id).slice(0, 6);
  const residential = listings.filter((l: any) => l.category === 'Konut').sort((a: any, b: any) => b.id - a.id).slice(0, 6);
  const commercial = listings.filter((l: any) => l.category === 'İşyeri').sort((a: any, b: any) => b.id - a.id).slice(0, 6);
  const land = listings.filter((l: any) => l.category === 'Arsa').sort((a: any, b: any) => b.id - a.id).slice(0, 6);

  return (
    <>
      {/* SplashScreen: position:fixed overlay — içerik HTML'de her zaman mevcut, Googlebot görebiliyor */}
      <SplashScreenWrapper />
      <main>
        <Hero />
        <CategorySection />

        <div style={{ paddingBottom: '0' }}>
          <ListingSection title="AYIN FIRSATLARI" listings={deals} linkTo="/ilanlar?cat=firsatlar" variant="white" />
          <ListingSection title="YENİ İLANLAR" listings={newListings} linkTo="/ilanlar" variant="light" />
          {residential.length > 0 && (
            <ListingSection title="KONUT İLANLARI" listings={residential} linkTo="/ilanlar?cat=konut" variant="white" />
          )}
          {commercial.length > 0 && (
            <ListingSection title="İŞYERİ İLANLARI" listings={commercial} linkTo="/ilanlar?cat=isyeri" variant="light" />
          )}
          {land.length > 0 && (
            <ListingSection title="ARSA İLANLARI" listings={land} linkTo="/ilanlar?cat=arsa" variant="white" />
          )}
        </div>
      </main>
    </>
  );
}
