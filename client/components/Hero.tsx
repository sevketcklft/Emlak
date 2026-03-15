"use client";

import { useState, useEffect } from 'react';
import Image from "next/image";
import { useRouter } from 'next/navigation';

export default function Hero() {
    const router = useRouter();
    const [activeTab, setActiveTab] = useState('');
    const tabs = ['Konut', 'İşyeri', 'Arsa', 'Bina', 'Devremülk', 'Turistik Tesis'];

    const tabToCatMap: Record<string, string> = {
        'Konut': 'konut',
        'İşyeri': 'isyeri',
        'Arsa': 'arsa',
        'Bina': 'bina',
        'Devremülk': 'devremulk',
        'Turistik Tesis': 'turistik-tesis'
    };

    // Form states
    const [keyword, setKeyword] = useState("");
    const [minPrice, setMinPrice] = useState("");
    const [maxPrice, setMaxPrice] = useState("");

    // Location states
    const [locations, setLocations] = useState<any[]>([]);
    const [cities, setCities] = useState<string[]>([]);
    const [districts, setDistricts] = useState<string[]>([]);
    const [neighborhoods, setNeighborhoods] = useState<string[]>([]);

    const [selectedCity, setSelectedCity] = useState("");
    const [selectedDistrict, setSelectedDistrict] = useState("");
    const [selectedNeighborhood, setSelectedNeighborhood] = useState("");

    useEffect(() => {
        fetch(`${process.env.NEXT_PUBLIC_API_URL || 'https://yasin-emlak-backend.vercel.app'}/listings/locations`)
            .then(res => res.json())
            .then(data => {
                setLocations(data);
                const uniqueCities = Array.from(new Set(data.map((l: any) => l.city)));
                setCities(uniqueCities as string[]);
            })
            .catch(console.error);
    }, []);

    useEffect(() => {
        if (selectedCity) {
            const filteredDistricts = locations.filter(l => l.city === selectedCity);
            const uniqueDistricts = Array.from(new Set(filteredDistricts.map(l => l.district)));
            setDistricts(uniqueDistricts as string[]);
        } else {
            setDistricts([]);
            if (selectedDistrict !== "") setSelectedDistrict("");
        }
    }, [selectedCity, locations]);

    useEffect(() => {
        if (selectedDistrict) {
            const filteredNeighbs = locations.filter(l => l.city === selectedCity && l.district === selectedDistrict);
            const uniqueNeighbs = Array.from(new Set(filteredNeighbs.map(l => l.neighborhood)));
            setNeighborhoods(uniqueNeighbs as string[]);
        } else {
            setNeighborhoods([]);
            if (selectedNeighborhood !== "") setSelectedNeighborhood("");
        }
    }, [selectedDistrict, selectedCity, locations]);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        const params = new URLSearchParams();

        const catValue = tabToCatMap[activeTab];
        if (catValue) params.append("cat", catValue);

        if (keyword) params.append("q", keyword);
        if (minPrice) params.append("min", minPrice);
        if (maxPrice) params.append("max", maxPrice);
        if (selectedCity) params.append("city", selectedCity);
        if (selectedDistrict) params.append("district", selectedDistrict);
        if (selectedNeighborhood) params.append("neighborhood", selectedNeighborhood);

        router.push(`/ilanlar?${params.toString()}`);
    };

    return (
        <section className="hero">
            {/* Resim Arkaplan */}
            <Image
                src="/hero.webp"
                alt="Yasin Emlak Hero"
                fill
                priority
                style={{ objectFit: 'cover', zIndex: 1 }}
            />

            {/* Karartma Katmanı (Video üzerinde metinlerin okunması için) */}
            <div className="hero-overlay"></div>

            <div className="container hero-content">
                {/* Tabs */}
                <div className="hero-tabs">
                    {tabs.map(tab => (
                        <button
                            key={tab}
                            className={`hero-tab ${activeTab === tab ? 'active' : ''}`}
                            onClick={() => setActiveTab(activeTab === tab ? '' : tab)}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* Detailed Search Box */}
                <div className="search-box-detailed">
                    <form onSubmit={handleSearch} className="detailed-search-form">
                        <div className="form-row top-row">
                            <input
                                type="text"
                                placeholder="İlan No, Anahtar kelime..."
                                className="form-control grow"
                                value={keyword}
                                onChange={(e) => setKeyword(e.target.value)}
                            />
                            <input
                                type="number"
                                placeholder="Min Fiyat"
                                className="form-control"
                                value={minPrice}
                                onChange={(e) => setMinPrice(e.target.value)}
                            />
                            <input
                                type="number"
                                placeholder="Max Fiyat"
                                className="form-control"
                                value={maxPrice}
                                onChange={(e) => setMaxPrice(e.target.value)}
                            />
                        </div>
                        <div className="form-row bottom-row">
                            <select
                                className="form-select"
                                value={selectedCity}
                                onChange={(e) => setSelectedCity(e.target.value)}
                            >
                                <option value="">İl Seçiniz</option>
                                {cities.map(c => <option key={c} value={c}>{c}</option>)}
                            </select>
                            <select
                                className="form-select"
                                value={selectedDistrict}
                                onChange={(e) => setSelectedDistrict(e.target.value)}
                                disabled={!selectedCity}
                            >
                                <option value="">İlçe Seçiniz</option>
                                {districts.map(d => <option key={d} value={d}>{d}</option>)}
                            </select>
                            <select
                                className="form-select"
                                value={selectedNeighborhood}
                                onChange={(e) => setSelectedNeighborhood(e.target.value)}
                                disabled={!selectedDistrict}
                            >
                                <option value="">Mahalle Seçiniz</option>
                                {neighborhoods.map(n => <option key={n} value={n}>{n}</option>)}
                            </select>
                            <button type="submit" className="btn btn-red">ARAMA</button>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
}
