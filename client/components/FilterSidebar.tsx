
"use client";

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

export default function FilterSidebar() {
    const router = useRouter();
    const searchParams = useSearchParams();

    // Form states
    const [keyword, setKeyword] = useState(searchParams?.get("q") || "");
    const [category, setCategory] = useState(searchParams?.get("cat") || "");
    const [status, setStatus] = useState<string[]>(searchParams?.get("type") ? searchParams.get("type")!.split(',') : []);
    const [minPrice, setMinPrice] = useState(searchParams?.get("min") || "");
    const [maxPrice, setMaxPrice] = useState(searchParams?.get("max") || "");
    const [selectedRooms, setSelectedRooms] = useState<string[]>(searchParams?.get("rooms") ? searchParams.get("rooms")!.split(',') : []);

    // Location states
    const [locations, setLocations] = useState<any[]>([]);
    const [cities, setCities] = useState<string[]>([]);
    const [districts, setDistricts] = useState<string[]>([]);
    const [neighborhoods, setNeighborhoods] = useState<string[]>([]);

    const [selectedCity, setSelectedCity] = useState(searchParams?.get("city") || "");
    const [selectedDistrict, setSelectedDistrict] = useState(searchParams?.get("district") || "");
    const [selectedNeighborhood, setSelectedNeighborhood] = useState(searchParams?.get("neighborhood") || "");

    useEffect(() => {
        fetch('${process.env.NEXT_PUBLIC_API_URL}/listings/locations')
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

    const handleRoomChange = (room: string) => {
        setSelectedRooms(prev =>
            prev.includes(room) ? prev.filter(r => r !== room) : [...prev, room]
        );
    };

    const handleStatusChange = (val: string) => {
        setStatus(prev => prev.includes(val) ? prev.filter(v => v !== val) : [...prev, val]);
    };

    const handleFilter = () => {
        const params = new URLSearchParams();
        if (keyword) params.append("q", keyword);
        if (category) params.append("cat", category);
        if (status.length > 0 && category !== 'devremulk') params.append("type", status.join(","));
        if (minPrice) params.append("min", minPrice);
        if (maxPrice) params.append("max", maxPrice);
        if (selectedRooms.length > 0) params.append("rooms", selectedRooms.join(","));
        if (selectedCity) params.append("city", selectedCity);
        if (selectedDistrict) params.append("district", selectedDistrict);
        if (selectedNeighborhood) params.append("neighborhood", selectedNeighborhood);

        router.push(`/ilanlar?${params.toString()}`);
    };

    return (
        <div className="filter-sidebar" style={{
            backgroundColor: 'white',
            padding: '20px',
            borderRadius: '8px',
            boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
            border: '1px solid #eee'
        }}>
            <h3 style={{ marginBottom: '20px', fontSize: '1.2rem', color: 'var(--primary-color)' }}>Detaylı Filtrele</h3>

            <form onSubmit={(e) => { e.preventDefault(); handleFilter(); }}>
                {/* Kelime ile Ara */}
                <div className="filter-group" style={{ marginBottom: '20px' }}>
                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600, fontSize: '0.9rem' }}>Kelime Ara</label>
                    <input
                        type="text"
                        placeholder="İlan başlığında ara..."
                        className="form-control"
                        value={keyword}
                        onChange={e => setKeyword(e.target.value)}
                        style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ddd' }}
                    />
                </div>

                {/* Kategori */}
                <div className="filter-group" style={{ marginBottom: '20px' }}>
                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600, fontSize: '0.9rem' }}>Kategori</label>
                    <select
                        className="form-control"
                        style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ddd' }}
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                    >
                        <option value="">Tümü</option>
                        <option value="konut">Konut</option>
                        <option value="isyeri">İşyeri</option>
                        <option value="arsa">Arsa</option>
                        <option value="bina">Bina</option>
                        <option value="devremulk">Devremülk</option>
                        <option value="turistik-tesis">Turistik Tesis</option>
                    </select>
                </div>

                {/* İl - İlçe - Mahalle */}
                <div className="filter-group" style={{ marginBottom: '20px' }}>
                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600, fontSize: '0.9rem' }}>Konum</label>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        <select
                            className="form-control"
                            style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ddd' }}
                            value={selectedCity}
                            onChange={(e) => setSelectedCity(e.target.value)}
                        >
                            <option value="">İl Seçiniz</option>
                            {cities.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                        <select
                            className="form-control"
                            style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ddd' }}
                            value={selectedDistrict}
                            onChange={(e) => setSelectedDistrict(e.target.value)}
                            disabled={!selectedCity}
                        >
                            <option value="">İlçe Seçiniz</option>
                            {districts.map(d => <option key={d} value={d}>{d}</option>)}
                        </select>
                        <select
                            className="form-control"
                            style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ddd' }}
                            value={selectedNeighborhood}
                            onChange={(e) => setSelectedNeighborhood(e.target.value)}
                            disabled={!selectedDistrict}
                        >
                            <option value="">Mahalle Seçiniz</option>
                            {neighborhoods.map(n => <option key={n} value={n}>{n}</option>)}
                        </select>
                    </div>
                </div>

                {/* Durum */}
                {category !== 'devremulk' && (
                    <div className="filter-group" style={{ marginBottom: '20px' }}>
                        <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600, fontSize: '0.9rem' }}>Durum</label>
                        <div style={{ display: 'flex', gap: '10px' }}>
                            <label style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.9rem', cursor: 'pointer' }}>
                                <input type="checkbox" name="type" value="satilik" checked={status.includes('satilik')} onChange={() => handleStatusChange('satilik')} /> Satılık
                            </label>
                            <label style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.9rem', cursor: 'pointer' }}>
                                <input type="checkbox" name="type" value="kiralik" checked={status.includes('kiralik')} onChange={() => handleStatusChange('kiralik')} /> Kiralık
                            </label>
                        </div>
                    </div>
                )}

                {/* Fiyat Aralığı */}
                <div className="filter-group" style={{ marginBottom: '20px' }}>
                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600, fontSize: '0.9rem' }}>Fiyat Aralığı (TL)</label>
                    <div style={{ display: 'flex', gap: '10px' }}>
                        <input type="number" placeholder="Min" value={minPrice} onChange={e => setMinPrice(e.target.value)} style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ddd' }} />
                        <input type="number" placeholder="Max" value={maxPrice} onChange={e => setMaxPrice(e.target.value)} style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ddd' }} />
                    </div>
                </div>

                {/* Oda Sayısı */}
                <div className="filter-group" style={{ marginBottom: '20px' }}>
                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600, fontSize: '0.9rem' }}>Oda Sayısı</label>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                        {['1+0', '1+1', '2+1', '3+1', '4+1', '5+1'].map(room => (
                            <label key={room} style={{
                                display: 'inline-flex',
                                padding: '5px 10px',
                                border: '1px solid #ddd',
                                borderRadius: '4px',
                                fontSize: '0.85rem',
                                cursor: 'pointer',
                                backgroundColor: selectedRooms.includes(room) ? 'var(--primary-color)' : 'transparent',
                                color: selectedRooms.includes(room) ? 'white' : 'inherit'
                            }}>
                                <input
                                    type="checkbox"
                                    style={{ display: 'none' }}
                                    checked={selectedRooms.includes(room)}
                                    onChange={() => handleRoomChange(room)}
                                /> {room}
                            </label>
                        ))}
                    </div>
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Sonuçları Filtrele</button>
            </form>
        </div>
    );
}
