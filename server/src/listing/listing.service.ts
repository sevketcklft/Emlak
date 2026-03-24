import { Injectable } from '@nestjs/common';
import { Listing } from './listing.entity';

@Injectable()
export class ListingService {
    private listings: Listing[] = [];

    constructor() {
        this.listings = [
            {
                id: 1,
                slug: "istanbul-sariyer_lüks-villa",
                title: "İstanbul, Sarıyer'de Lüks Villa",
                price: "12.500.000",
                currency: "TL",
                image: "/uploads/villa-1.jpg",
                images: ["/uploads/villa-1.jpg"],
                type: "Satılık",
                category: 'Konut',
                rooms: "5+1",
                area: "350",
                baths: 3,
                isDeal: true,
                isNew: false,
                location: "Sarıyer, İstanbul",
                locationDetails: { city: "İstanbul", district: "Sarıyer", neighborhood: "Merkez" },
                description: "Sarıyer'in en prestijli bölgesinde, doğa ile iç içe, modern mimarisiyle dikkat çeken tam müstakil lüks villa.",
                details: {
                    "İlan No": "V-1001", "İlan Tarihi": "12.03.2026", "Emlak Tipi": "Satılık Villa",
                    "m² (Brüt)": "400", "m² (Net)": "350", "Oda Sayısı": "5+1"
                },
                viewsCount: 1500,
                createdAt: new Date()
            },
            {
                id: 2,
                slug: "kadıkoy-moda_kiralik-daire",
                title: "Kadıköy Merkezde 2+1 Daire",
                price: "35.000",
                currency: "TL",
                image: "/uploads/daire-1.jpg",
                images: ["/uploads/daire-1.jpg"],
                type: "Kiralık",
                category: 'Konut',
                rooms: "2+1",
                area: "95",
                baths: 1,
                isDeal: false,
                isNew: true,
                location: "Kadıköy, İstanbul",
                locationDetails: { city: "İstanbul", district: "Kadıköy", neighborhood: "Moda" },
                description: "Moda sahiline yürüme mesafesinde, tamamen yenilenmiş 2. kat aydınlık daire.",
                details: {
                    "İlan No": "D-2041", "Oda Sayısı": "2+1", "Isıtma": "Doğalgaz (Kombi)"
                },
                viewsCount: 500,
                createdAt: new Date()
            },
            {
                id: 3,
                slug: "silivri-imarlı-arsa",
                title: "Silivri'de İmarlı Arsa",
                price: "3.200.000",
                currency: "TL",
                image: "/uploads/arsa-1.jpg",
                images: ["/uploads/arsa-1.jpg"],
                type: "Satılık",
                category: 'Arsa',
                rooms: "-",
                area: "500",
                baths: 0,
                isDeal: false,
                isNew: true,
                location: "Silivri, İstanbul",
                locationDetails: { city: "İstanbul", district: "Silivri", neighborhood: "Gümüşyaka" },
                description: "Gelişmekte olan Gümüşyaka bölgesinde yatırımlık köşe parsel arsa.",
                details: {
                    "İmar Durumu": "Konut", "m²": "500", "Tapu Durumu": "Müstakil Tapulu"
                },
                viewsCount: 120,
                createdAt: new Date()
            }
        ];
    }

    async getLocations(): Promise<any[]> {
        const locationMap = new Map<string, any>();
        this.listings.forEach(l => {
            if (l.locationDetails) {
                const key = `${l.locationDetails.city}-${l.locationDetails.district}-${l.locationDetails.neighborhood}`;
                if (!locationMap.has(key)) {
                    locationMap.set(key, l.locationDetails);
                }
            }
        });
        return Array.from(locationMap.values());
    }

    async getStats(): Promise<any> {
        const stats: Record<string, number> = {};
        this.listings.forEach(l => {
            stats[l.category] = (stats[l.category] || 0) + 1;
        });
        return stats;
    }

    async findAll(query?: any): Promise<Listing[]> {
        let results = [...this.listings];
        if (query) {
            if (query.cat === 'firsatlar') results = results.filter(r => r.isDeal);
            else if (query.cat) {
                 const categoryMap: any = {
                    'konut': 'Konut',
                    'isyeri': 'İşyeri',
                    'arsa': 'Arsa',
                    'bina': 'Bina',
                    'devremulk': 'Devremülk',
                    'turistik-tesis': 'Turistik Tesis'
                };
                results = results.filter(r => r.category === (categoryMap[query.cat] || query.cat));
            }

            if (query.sort === 'new') results = results.filter(r => r.isNew);
            
            if (query.type) {
                const types = query.type.split(',').map((t: string) => t.trim());
                const typeMap: Record<string, string> = { 'satilik': 'Satılık', 'kiralik': 'Kiralık' };
                const mappedTypes = types.map((t: string) => typeMap[t]).filter(Boolean);
                if (mappedTypes.length > 0) results = results.filter(r => mappedTypes.includes(r.type));
            }

            if (query.q) {
                const q = query.q.toLowerCase();
                results = results.filter(r => r.title.toLowerCase().includes(q));
            }
        }
        return results;
    }

    async findOne(id: number): Promise<Listing | null> {
        return this.listings.find(l => l.id === id) || null;
    }

    async findBySlug(slug: string): Promise<Listing | null> {
        return this.listings.find(l => l.slug === slug) || null;
    }

    async create(listing: Listing): Promise<Listing> {
        listing.id = this.listings.length + 1;
        listing.createdAt = new Date();
        listing.viewsCount = 0;
        this.listings.push(listing);
        return listing;
    }

    async remove(id: number): Promise<void> {
        this.listings = this.listings.filter(l => l.id !== id);
    }

    async update(id: number, updateData: Partial<Listing>): Promise<Listing | null> {
        const idx = this.listings.findIndex(l => l.id === id);
        if (idx !== -1) {
            this.listings[idx] = { ...this.listings[idx], ...updateData };
            return this.listings[idx];
        }
        return null;
    }

    async incrementViewCount(id: number): Promise<void> {
        const listing = await this.findOne(id);
        if (listing) {
            listing.viewsCount += 1;
        }
    }
}
