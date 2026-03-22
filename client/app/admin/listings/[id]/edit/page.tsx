"use client";

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { Trash2 } from 'lucide-react';
import { authFetch } from '@/lib/authFetch';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://yasin-emlak-backend.vercel.app';

export default function EditListing() {
    const router = useRouter();
    const params = useParams();
    const [loading, setLoading] = useState(false);
    const [uploadStatus, setUploadStatus] = useState('');
    const [draggedIdx, setDraggedIdx] = useState<number | null>(null);
    const [initialLoading, setInitialLoading] = useState(true);

    // Core fields
    const [title, setTitle] = useState('');
    const [price, setPrice] = useState('');
    const [category, setCategory] = useState('Konut');
    const [type, setType] = useState('Satılık');
    const [city, setCity] = useState('');
    const [district, setDistrict] = useState('');
    const [neighborhood, setNeighborhood] = useState('');
    const [description, setDescription] = useState('');
    const [isDeal, setIsDeal] = useState(false);

    // Details
    const [details, setDetails] = useState<Record<string, string>>({});

    const categoryFieldsMap: Record<string, string[]> = {
        'Konut': ['m² (Brüt)', 'm² (Net)', 'Oda Sayısı', 'Bina Yaşı', 'Bulunduğu Kat', 'Kat Sayısı', 'Isıtma', 'Banyo Sayısı', 'Eşyalı', 'Kullanım Durumu', 'Otopark', 'Krediye Uygunluk', 'Tapu Durumu'],
        'İşyeri': ['m² (Brüt)', 'm² (Net)', 'Oda Sayısı', 'Bina Yaşı', 'Bulunduğu Kat', 'Kat Sayısı', 'Isıtma', 'Banyo/WC Sayısı', 'Otopark', 'Aidat', 'Kullanım Durumu', 'Krediye Uygunluk'],
        'Arsa': ['m²', 'İmar Durumu', 'Ada No', 'Parsel No', 'Kaks (Emsal)', 'Gabari', 'Tapu Durumu', 'Krediye Uygunluk'],
        'Bina': ['m² (Brüt)', 'm² (Net)', 'Bina Yaşı', 'Kat Sayısı', 'Isıtma', 'Otopark', 'Krediye Uygunluk', 'Tapu Durumu'],
        'Devremülk': ['m²', 'Oda Sayısı', 'Kapasite', 'Dönem'],
        'Turistik Tesis': ['m² (Açık)', 'm² (Kapalı)', 'Oda Sayısı', 'Yatak Kapasitesi', 'Bina Yaşı', 'Otopark', 'Tapu Durumu']
    };

    // File upload
    const [photos, setPhotos] = useState<{ type: 'file' | 'url' | 'existing', value: any, preview: string }[]>([]);
    const [newPhotoUrl, setNewPhotoUrl] = useState('');

    useEffect(() => {
        if (!params?.id) return;

        fetch(`${API_URL}/listings/${params.id}`)
            .then(res => res.json())
            .then(data => {
                if (data) {
                    setTitle(data.title || '');
                    setPrice(data.price || '');
                    setCategory(data.category || 'Konut');
                    setType(data.type || 'Satılık');
                    setCity(data.locationDetails?.city || '');
                    setDistrict(data.locationDetails?.district || '');
                    setNeighborhood(data.locationDetails?.neighborhood || '');
                    setDescription(data.description || '');
                    setIsDeal(data.isDeal || false);
                    setDetails(data.details || {});

                    if (data.images && data.images.length > 0) {
                        setPhotos(data.images.map((img: string) => ({ type: 'existing', value: img, preview: img })));
                    } else if (data.image) {
                        setPhotos([{ type: 'existing', value: data.image, preview: data.image }]);
                    }
                }
                setInitialLoading(false);
            })
            .catch(err => {
                console.error(err);
                setInitialLoading(false);
            });
    }, [params?.id]);

    const handleDetailChange = (key: string, value: string) => {
        setDetails(prev => ({ ...prev, [key]: value }));
    };

    const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setCategory(e.target.value);
    };

    const addPhotoFile = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            const files = Array.from(e.target.files);
            const newPhotos = files.map(file => ({
                type: 'file' as const,
                value: file,
                preview: URL.createObjectURL(file)
            }));
            setPhotos([...photos, ...newPhotos]);
            e.target.value = '';
        }
    };

    const addPhotoUrl = () => {
        if (newPhotoUrl.trim()) {
            setPhotos([...photos, { type: 'url', value: newPhotoUrl, preview: newPhotoUrl }]);
            setNewPhotoUrl('');
        }
    };

    const removePhoto = (index: number) => {
        setPhotos(photos.filter((_, i) => i !== index));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const finalImageUrls: string[] = [];

            // Separate photos by type
            const filePhotos = photos.filter(p => p.type === 'file');
            const existingAndUrlPhotos = photos.filter(p => p.type !== 'file');

            // 1. Keep existing and URL photos in order
            existingAndUrlPhotos.forEach(photo => {
                finalImageUrls.push(photo.value);
            });

            // 2. Upload new files in chunks to avoid serverless timeout & 4.5MB limits
            if (filePhotos.length > 0) {
                const CHUNK_SIZE = 5;
                let uploadedCount = 0;
                setUploadStatus(`Fotoğraflar yükleniyor (${uploadedCount}/${filePhotos.length})...`);
                
                for (let i = 0; i < filePhotos.length; i += CHUNK_SIZE) {
                    const chunk = filePhotos.slice(i, i + CHUNK_SIZE);
                    
                    const uploadPromises = chunk.map(async (photo) => {
                        const formData = new FormData();
                        formData.append('file', photo.value);
                        
                        const res = await authFetch(`${API_URL}/upload/image`, {
                            method: 'POST',
                            body: formData
                        });
                        
                        if (!res.ok) throw new Error('Yükleme hatası');
                        return res.json();
                    });

                    try {
                        const results = await Promise.all(uploadPromises);
                        results.forEach(data => {
                            if (data && data.url) {
                                finalImageUrls.push(data.url);
                            }
                        });
                        
                        uploadedCount += chunk.length;
                        setUploadStatus(`Fotoğraflar yükleniyor (${Math.min(uploadedCount, filePhotos.length)}/${filePhotos.length})...`);
                    } catch (err) {
                        alert('Fotoğrafların bir kısmı yüklenirken hata oluştu. Lütfen dosya boyutlarını kontrol edin (Büyük dosyalar yüklenemez).');
                        setLoading(false);
                        setUploadStatus('');
                        return;
                    }
                }
            }
            setUploadStatus('İlan güncelleniyor...');

            const area = details['m² (Brüt)'] || details['m²'] || details['m² (Net)'] || '';
            const rooms = details['Oda Sayısı'] || '';

            // Update details
            const updatedDetails = {
                ...details,
                'Emlak Tipi': `${type} ${category}`,
            };

            const toTitleCaseTr = (text: string) => {
                if (!text) return '';
                return text.split(' ').map(word => {
                    if (!word) return '';
                    return word.charAt(0).toLocaleUpperCase('tr-TR') + word.slice(1).toLocaleLowerCase('tr-TR');
                }).join(' ');
            };

            const fCity = toTitleCaseTr(city);
            const fDistrict = toTitleCaseTr(district);
            const fNeighborhood = toTitleCaseTr(neighborhood);

            // 2. İlanı Güncelle
            const listingData = {
                title,
                price,
                category,
                type,
                rooms,
                area,
                location: `${fNeighborhood}, ${fDistrict}, ${fCity}`,
                locationDetails: { city: fCity, district: fDistrict, neighborhood: fNeighborhood },
                description,
                isDeal,
                image: finalImageUrls.length > 0 ? finalImageUrls[0] : `${API_URL}/uploads/placeholder.jpg`,
                images: finalImageUrls,
                details: updatedDetails
            };

            const res = await authFetch(`${API_URL}/listings/${params?.id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(listingData)
            });

            if (res.ok) {
                router.push('/admin/listings');
            } else {
                alert('İlan güncellenirken bir hata oluştu.');
            }
        } catch (error) {
            console.error(error);
            alert('Sunucu hatası');
        } finally {
            setLoading(false);
        }
    };

    if (initialLoading) return <div>İlan bilgileri yükleniyor...</div>;

    return (
        <div>
            <h1 style={{ fontSize: '2rem', marginBottom: '30px', color: '#1a1f36' }}>İlan Düzenle</h1>

            <div style={{ backgroundColor: 'white', padding: '30px', borderRadius: '10px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', maxWidth: '900px' }}>
                <form onSubmit={handleSubmit}>

                    <div className="responsive-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>İlan Başlığı</label>
                            <input required value={title} onChange={e => setTitle(e.target.value)} type="text" style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '5px' }} />
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Fiyat (TL)</label>
                            <input required value={price} onChange={e => setPrice(e.target.value)} type="text" placeholder="Örn: 2.500.000" style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '5px' }} />
                        </div>
                    </div>

                    <div className="responsive-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Kategori</label>
                            <select value={category} onChange={handleCategoryChange} style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '5px' }}>
                                <option>Konut</option>
                                <option>İşyeri</option>
                                <option>Arsa</option>
                                <option>Bina</option>
                                <option>Devremülk</option>
                                <option>Turistik Tesis</option>
                            </select>
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Durum</label>
                            <select value={type} onChange={e => setType(e.target.value)} style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '5px' }}>
                                <option>Satılık</option>
                                <option>Kiralık</option>
                            </select>
                        </div>
                    </div>

                    <div className="responsive-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '20px', marginBottom: '20px' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>İl</label>
                            <input required list="city-options" value={city} onChange={e => setCity(e.target.value)} type="text" placeholder="Örn: Zonguldak" style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '5px' }} />
                            <datalist id="city-options">
                                <option value="Zonguldak" />
                                <option value="Düzce" />
                                <option value="İstanbul" />
                                <option value="Ankara" />
                            </datalist>
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>İlçe</label>
                            <input required list="district-options" value={district} onChange={e => setDistrict(e.target.value)} type="text" placeholder="Örn: Kdz Ereğli" style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '5px' }} />
                            <datalist id="district-options">
                                <option value="Kdz Ereğli" />
                                <option value="Alaplı" />
                                <option value="Kozlu" />
                                <option value="Kilimli" />
                                <option value="Merkez" />
                            </datalist>
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Mahalle</label>
                            <input required value={neighborhood} onChange={e => setNeighborhood(e.target.value)} type="text" placeholder="Örn: Merkez Mah." style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '5px' }} />
                        </div>
                    </div>

                    <hr style={{ margin: '30px 0', border: '0', borderTop: '1px solid #eee' }} />
                    <h3 style={{ marginBottom: '15px' }}>{category} Detayları</h3>
                    <div className="responsive-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '20px', marginBottom: '20px' }}>
                        {categoryFieldsMap[category]?.map(field => (
                            <div key={field}>
                                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', fontSize: '14px' }}>{field}</label>
                                <input
                                    value={details[field] || ''}
                                    onChange={e => handleDetailChange(field, e.target.value)}
                                    type="text"
                                    style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '5px' }}
                                />
                            </div>
                        ))}
                    </div>
                    <hr style={{ margin: '30px 0', border: '0', borderTop: '1px solid #eee' }} />

                    <div style={{ marginBottom: '20px' }}>
                        <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Açıklama</label>
                        <textarea rows={5} value={description} onChange={e => setDescription(e.target.value)} style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '5px', resize: 'vertical' }}></textarea>
                    </div>

                    <div style={{ marginBottom: '30px', padding: '20px', border: '1px dashed #cbd5e0', borderRadius: '5px', backgroundColor: '#f7fafc' }}>
                        <h3 style={{ marginBottom: '15px' }}>Fotoğraflar</h3>
                        <p style={{ fontSize: '14px', color: '#718096', marginBottom: '15px' }}>Fotoğrafları sırasıyla görebilirsiniz, ilk fotoğraf kapak fotoğrafıdır.</p>

                        <div className="responsive-flex" style={{ display: 'flex', gap: '15px', marginBottom: '20px' }}>
                            <div style={{ flex: 1 }}>
                                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', fontSize: '14px' }}>Cihazdan Yeni Seç</label>
                                <input type="file" accept="image/*" multiple onChange={addPhotoFile} style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '5px', backgroundColor: 'white' }} />
                            </div>
                            <div className="responsive-flex" style={{ flex: 1, display: 'flex', alignItems: 'flex-end', gap: '10px' }}>
                                <div style={{ flex: 1 }}>
                                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', fontSize: '14px' }}>Veya Link Ekle</label>
                                    <input value={newPhotoUrl} onChange={e => setNewPhotoUrl(e.target.value)} type="text" placeholder="https://..." style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '5px' }} />
                                </div>
                                <button type="button" onClick={addPhotoUrl} style={{ padding: '9px 15px', backgroundColor: '#edf2f7', color: '#2d3748', border: '1px solid #ddd', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}>Ekle</button>
                            </div>
                        </div>

                        {photos.length > 0 && (
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '15px', marginTop: '10px' }}>
                                {photos.map((photo, idx) => (
                                    <div 
                                        key={idx} 
                                        draggable
                                        onDragStart={() => setDraggedIdx(idx)}
                                        onDragOver={(e) => e.preventDefault()}
                                        onDrop={(e) => {
                                            e.preventDefault();
                                            if (draggedIdx === null || draggedIdx === idx) return;
                                            const newPhotos = [...photos];
                                            const [draggedItem] = newPhotos.splice(draggedIdx, 1);
                                            newPhotos.splice(idx, 0, draggedItem);
                                            setPhotos(newPhotos);
                                            setDraggedIdx(null);
                                        }}
                                        style={{ position: 'relative', width: '120px', height: '90px', border: idx === 0 ? '3px solid #4fd1c5' : (draggedIdx === idx ? '2px dashed #a0aec0' : '1px solid #ddd'), borderRadius: '5px', overflow: 'hidden', cursor: 'grab', opacity: draggedIdx === idx ? 0.5 : 1 }}
                                    >
                                        {idx === 0 && <div style={{ position: 'absolute', top: 0, left: 0, backgroundColor: '#4fd1c5', color: 'white', fontSize: '12px', padding: '2px 6px', zIndex: 10 }}>Kapak</div>}
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img src={photo.preview} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: photo.type !== 'existing' ? 0.8 : 1 }} />
                                        {photo.type === 'file' && <span style={{ position: 'absolute', bottom: 2, right: 2, fontSize: '10px', background: 'rgba(0,0,0,0.5)', color: 'white', padding: '2px 4px', borderRadius: '2px' }}>Yeni</span>}
                                        <button type="button" onClick={() => removePhoto(idx)} style={{ position: 'absolute', top: '5px', right: '5px', backgroundColor: '#e53e3e', color: 'white', border: 'none', borderRadius: '50%', width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', zIndex: 10 }}>
                                            <Trash2 size={14} />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    <div style={{ marginBottom: '30px' }}>
                        <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', fontWeight: 'bold', color: '#de1e26' }}>
                            <input type="checkbox" checked={isDeal} onChange={e => setIsDeal(e.target.checked)} style={{ width: '20px', height: '20px' }} />
                            Bu ilanı anasayfada "Ayın Fırsatları" olarak işaretle
                        </label>
                    </div>

                    <button disabled={loading} type="submit" style={{ padding: '15px 30px', backgroundColor: '#4fd1c5', color: 'white', border: 'none', borderRadius: '5px', fontWeight: 'bold', fontSize: '1.1rem', cursor: loading ? 'not-allowed' : 'pointer', width: '100%' }}>
                        {loading ? (uploadStatus || 'Güncelleniyor...') : 'Değişiklikleri Kaydet'}
                    </button>
                </form>
            </div>
        </div>
    );
}
