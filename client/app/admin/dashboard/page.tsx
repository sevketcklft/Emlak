"use client";

import { useEffect, useState } from 'react';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

export default function AdminDashboard() {
    const [stats, setStats] = useState<any>(null);

    useEffect(() => {
        fetch(`${API_URL}/admin/stats`, {
            credentials: 'include', // HttpOnly cookie otomatik gönderilir
        })
            .then(res => res.json())
            .then(data => setStats(data))
            .catch(console.error);
    }, []);

    if (!stats) return <div>Yükleniyor...</div>;

    return (
        <div>
            <h1 style={{ fontSize: '2rem', marginBottom: '30px', color: '#1a1f36' }}>Dashboard</h1>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
                <div style={{ backgroundColor: 'white', padding: '25px', borderRadius: '10px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
                    <h3 style={{ color: '#a0aec0', fontSize: '1rem', marginBottom: '10px' }}>Toplam İlan</h3>
                    <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#1a1f36' }}>{stats.totalListings}</div>
                </div>

                <div style={{ backgroundColor: 'white', padding: '25px', borderRadius: '10px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
                    <h3 style={{ color: '#a0aec0', fontSize: '1rem', marginBottom: '10px' }}>Ayın Fırsatları</h3>
                    <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#de1e26' }}>{stats.dealsCount}</div>
                </div>

                <div style={{ backgroundColor: 'white', padding: '25px', borderRadius: '10px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
                    <h3 style={{ color: '#a0aec0', fontSize: '1rem', marginBottom: '10px' }}>Toplam Görüntülenme</h3>
                    <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#4fd1c5' }}>{stats.totalViews}</div>
                </div>
            </div>

            <div style={{ marginTop: '40px', backgroundColor: 'white', padding: '25px', borderRadius: '10px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
                <h3 style={{ marginBottom: '20px', color: '#1a1f36' }}>Sistem Durumu</h3>
                <p>🚀 Tüm servisler aktif ve çalışıyor. Sol menüden ilan yönetimi sayfasına geçerek ilanlarınızı düzenleyebilir veya yeni ilan ekleyebilirsiniz.</p>
            </div>
        </div>
    );
}
