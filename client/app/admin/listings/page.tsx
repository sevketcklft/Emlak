"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Pencil, Trash2, Plus, Star } from 'lucide-react';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

export default function AdminListings() {
    const [listings, setListings] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [deletingId, setDeletingId] = useState<number | null>(null);

    const fetchListings = () => {
        setLoading(true);
        fetch(`${API_URL}/listings`)
            .then(res => res.json())
            .then(data => {
                setListings(data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    };

    useEffect(() => {
        fetchListings();
    }, []);

    const handleDelete = async (id: number) => {
        if (!confirm('Bu ilanı silmek istediğinize emin misiniz?')) return;

        setDeletingId(id);
        try {
            const res = await fetch(`${API_URL}/listings/${id}`, {
                method: 'DELETE',
                credentials: 'include'
            });
            if (res.ok) fetchListings();
            else alert('Silme işlemi başarısız');
        } catch (error) {
            console.error(error);
            alert('Silme sırasında hata oluştu');
        } finally {
            setDeletingId(null);
        }
    };

    const toggleDeal = async (id: number, currentStatus: boolean) => {
        const token = localStorage.getItem('admin_token');
        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/listings/${id}`, {
                method: 'PUT',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ isDeal: !currentStatus })
            });
            if (res.ok) fetchListings();
        } catch (error) {
            console.error(error);
        }
    };

    if (loading) return <div>Yükleniyor...</div>;

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px', flexWrap: 'wrap', gap: '15px' }}>
                <h1 style={{ fontSize: '2rem', color: '#1a1f36' }}>İlan Yönetimi</h1>
                <Link href="/admin/listings/create" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '10px 20px', backgroundColor: '#4fd1c5', color: 'white', textDecoration: 'none', borderRadius: '5px', fontWeight: 'bold' }}>
                    <Plus size={20} /> Yeni İlan
                </Link>
            </div>

            <div style={{ backgroundColor: 'white', borderRadius: '10px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', overflowX: 'auto' }}>
                <table style={{ width: '100%', minWidth: '800px', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead style={{ backgroundColor: '#f4f6f8', color: '#4a5568', borderBottom: '2px solid #e2e8f0' }}>
                        <tr>
                            <th style={{ padding: '15px' }}>Görsel</th>
                            <th style={{ padding: '15px' }}>İlan Başlığı</th>
                            <th style={{ padding: '15px' }}>Kategori</th>
                            <th style={{ padding: '15px' }}>Fiyat</th>
                            <th style={{ padding: '15px' }}>Lokasyon</th>
                            <th style={{ padding: '15px', textAlign: 'center' }}>Görüntülenme</th>
                            <th style={{ padding: '15px', textAlign: 'center' }}>Fırsat</th>
                            <th style={{ padding: '15px', textAlign: 'right' }}>İşlemler</th>
                        </tr>
                    </thead>
                    <tbody>
                        {listings.map(listing => (
                            <tr key={listing.id} style={{ borderBottom: '1px solid #e2e8f0', opacity: deletingId === listing.id ? 0.5 : 1 }}>
                                <td style={{ padding: '15px' }}>
                                    <img src={listing.image} alt="" style={{ width: '60px', height: '40px', objectFit: 'cover', borderRadius: '4px' }} />
                                </td>
                                <td style={{ padding: '15px', fontWeight: 500, color: '#1a1f36' }}>{listing.title}</td>
                                <td style={{ padding: '15px', color: '#4a5568' }}>{listing.category}</td>
                                <td style={{ padding: '15px', color: '#de1e26', fontWeight: 'bold' }}>{listing.price} {listing.currency}</td>
                                <td style={{ padding: '15px', color: '#4a5568' }}>{listing.location}</td>
                                <td style={{ padding: '15px', textAlign: 'center', fontWeight: 'bold', color: '#4a5568' }}>{listing.viewsCount || 0}</td>
                                <td style={{ padding: '15px', textAlign: 'center' }}>
                                    <button
                                        onClick={() => toggleDeal(listing.id, listing.isDeal)}
                                        style={{ background: 'none', border: 'none', cursor: 'pointer', color: listing.isDeal ? '#ecc94b' : '#cbd5e0' }}
                                        title="Ayın Fırsatı Yap / Çıkar"
                                    >
                                        <Star fill={listing.isDeal ? "#ecc94b" : "none"} />
                                    </button>
                                </td>
                                <td style={{ padding: '15px', textAlign: 'right' }}>
                                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                                        <Link href={`/admin/listings/${listing.id}/edit`} style={{ padding: '8px', backgroundColor: '#ebf8ff', color: '#3182ce', borderRadius: '5px', display: 'flex' }}>
                                            <Pencil size={18} />
                                        </Link>
                                        <button
                                            onClick={() => handleDelete(listing.id)}
                                            style={{ padding: '8px', backgroundColor: '#fff5f5', color: '#e53e3e', border: 'none', borderRadius: '5px', cursor: 'pointer', display: 'flex' }}
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        {listings.length === 0 && (
                            <tr>
                                <td colSpan={8} style={{ padding: '30px', textAlign: 'center', color: '#a0aec0' }}>Henüz ilan bulunmamaktadır.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
