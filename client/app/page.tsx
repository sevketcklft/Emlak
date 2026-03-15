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

  const deals = listings.filter(l => l.isDeal).slice(0, 3);
  const newListings = listings.filter(l => l.isNew).slice(0, 3);
  const residential = listings.filter(l => l.category === 'Konut').slice(0, 3);
  const commercial = listings.filter(l => l.category === 'İşyeri').slice(0, 3);
  const land = listings.filter(l => l.category === 'Arsa').slice(0, 3);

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
            <ListingSection title="AYIN FIRSATLARI" listings={[...deals, ...deals]} linkTo="/ilanlar?cat=firsatlar" variant="white" />
            <ListingSection title="YENİ İLANLAR" listings={[...newListings, ...newListings]} linkTo="/ilanlar?sort=new" variant="light" />
            <ListingSection title="KONUT İLANLARI" listings={[...residential, ...residential]} linkTo="/ilanlar?cat=konut" variant="white" />
            <ListingSection title="İŞYERİ İLANLARI" listings={[...commercial, ...commercial]} linkTo="/ilanlar?cat=isyeri" variant="light" />
            <ListingSection title="ARSA İLANLARI" listings={[...land, ...land]} linkTo="/ilanlar?cat=arsa" variant="white" />
          </div>
        </main>
      )}
    </>
  );
}
