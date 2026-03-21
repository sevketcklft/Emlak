"use client"; // 1. Bu satır en üstte mutlaka olmalı


import Hero from '@/components/Hero';
import CategorySection from '@/components/CategorySection';
import ListingSection from '@/components/ListingSection';
import { useState, useEffect } from 'react';
import SplashScreen from '@/components/SplashScreen'; // SplashScreen bileşenini import et

export default function Home() {

  const [isLoading, setIsLoading] = useState(true);
  const [listings, setListings] = useState<any[]>([]);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL || 'https://yasin-emlak-backend.vercel.app'}/listings`)
      .then(res => res.json())
      .then(data => setListings(data))
      .catch(console.error);
  }, []);

  const deals = listings.filter(l => l.isDeal).sort((a, b) => b.id - a.id).slice(0, 6);
  const newListings = [...listings].sort((a, b) => b.id - a.id).slice(0, 6);
  const residential = listings.filter(l => l.category === 'Konut').sort((a, b) => b.id - a.id).slice(0, 6);
  const commercial = listings.filter(l => l.category === 'İşyeri').sort((a, b) => b.id - a.id).slice(0, 6);
  const land = listings.filter(l => l.category === 'Arsa').sort((a, b) => b.id - a.id).slice(0, 6);

  const handleFinishLoading = () => {
    setIsLoading(false);
  };

  return (
    <>
      {isLoading ? (
        <SplashScreen finishLoading={handleFinishLoading} />
      ) : (
        <main className="fade-in-content"> {/* İçerik gelirken yumuşak bir geçiş için sınıf ekledik */}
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
      )}
    </>
  );
}
