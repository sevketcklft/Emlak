import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Listing } from './listing.entity';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class ListingService {
    constructor(
        @InjectRepository(Listing)
        private listingRepository: Repository<Listing>,
    ) { }

    private generateSlug(title: string, details?: any, locationDetails?: any): string {
        const trMap: Record<string, string> = {
            'ç': 'c', 'ğ': 'g', 'ı': 'i', 'ö': 'o', 'ş': 's', 'ü': 'u',
            'Ç': 'c', 'Ğ': 'g', 'İ': 'i', 'Ö': 'o', 'Ş': 's', 'Ü': 'u',
        };
        const slugify = (str: string) => str
            .replace(/[çğıöşüÇĞİÖŞÜ]/g, match => trMap[match] || match)
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/(^-|-$)+/g, '');

        const slugifiedTitle = slugify(title);

        // Şehir ve ilçeyi slug'ın önüne ekle (SEO: lokasyon keyword'leri URL'de olsun)
        const locationPrefix = [
            locationDetails?.city,
            locationDetails?.district,
        ]
            .filter(Boolean)
            .map(slugify)
            .join('-');

        const uniqueIdentifier = details && details['İlan No']
            ? details['İlan No'].replace(/[^a-zA-Z0-9]/g, '').toLowerCase()
            : Date.now().toString(36);

        const base = locationPrefix ? `${locationPrefix}-${slugifiedTitle}` : slugifiedTitle;
        return `${base}-${uniqueIdentifier}`;
    }

    async onModuleInit() {
        // Eski ilanlara (slug'ı olmayanlara) slug eklemek için migration:
        const listingsWithoutSlug = await this.listingRepository
            .createQueryBuilder('listing')
            .where('listing.slug IS NULL')
            .getMany();
            
        for (const listing of listingsWithoutSlug) {
            listing.slug = this.generateSlug(listing.title, listing.details, listing.locationDetails);
            await this.listingRepository.save(listing);
        }

        const count = await this.listingRepository.count();
        if (count === 0) {
            console.log('Seeding initial mock listings...');

            const MOCK_DATA = [
                // Konut - Villa
                {
                    title: "İstanbul, Sarıyer'de Lüks Villa",
                    price: "12.500.000",
                    currency: "TL",
                    image: "https://yasin-emlak-backend.vercel.app/uploads/villa-1.jpg",
                    images: [
                        "https://yasin-emlak-backend.vercel.app/uploads/villa-1.jpg",
                        "https://yasin-emlak-backend.vercel.app/uploads/villa-1.jpg"
                    ],
                    type: "Satılık",
                    category: 'Konut',
                    rooms: "5+1",
                    area: "350",
                    baths: 3,
                    isDeal: true,
                    isNew: false,
                    location: "Sarıyer, İstanbul",
                    locationDetails: { city: "İstanbul", district: "Sarıyer", neighborhood: "Merkez" },
                    description: "Sarıyer'in en prestijli bölgesinde, doğa ile iç içe, modern mimarisiyle dikkat çeken tam müstakil lüks villa. Kendisine ait geniş bahçesi, açık yüzme havuzu ve kış bahçesi ile ailenizle huzurlu bir yaşam sunuyor. Akıllı ev sistemi, kapalı garaj ve üst düzey güvenlik önlemleri mevcut.",
                    details: {
                        "İlan No": "V-1001", "İlan Tarihi": "12.03.2026", "Emlak Tipi": "Satılık Villa",
                        "m² (Brüt)": "400", "m² (Net)": "350", "Oda Sayısı": "5+1", "Bina Yaşı": "0", "Kat Sayısı": "2",
                        "Isıtma": "Yerden Isıtma", "Banyo Sayısı": "3", "Eşyalı": "Hayır", "Kullanım Durumu": "Boş",
                        "Otopark": "Kapalı (2 Araçlık)", "Krediye Uygunluk": "Uygun", "Tapu Durumu": "Kat Mülkiyetli"
                    }
                },
                // Konut - Daire
                {
                    title: "Kadıköy Merkezde 2+1 Daire",
                    price: "35.000",
                    currency: "TL",
                    image: "https://yasin-emlak-backend.vercel.app/uploads/daire-1.jpg",
                    images: [
                        "https://yasin-emlak-backend.vercel.app/uploads/daire-1.jpg"
                    ],
                    type: "Kiralık",
                    category: 'Konut',
                    rooms: "2+1",
                    area: "95",
                    baths: 1,
                    isDeal: false,
                    isNew: true,
                    location: "Kadıköy, İstanbul",
                    locationDetails: { city: "İstanbul", district: "Kadıköy", neighborhood: "Moda" },
                    description: "Moda sahiline yürüme mesafesinde, tamamen yenilenmiş 2. kat aydınlık daire. Toplu taşımaya, kafelere ve sosyal hayata sıfır konumda. Yeni mutfak dolapları, ankastre set ve yeni boyanmış olarak teslim edilecektir. Memur veya kurumsal şirket çalışanlarına kiralıktır.",
                    details: {
                        "İlan No": "D-2041", "İlan Tarihi": "09.03.2026", "Emlak Tipi": "Kiralık Daire",
                        "m² (Brüt)": "105", "m² (Net)": "95", "Oda Sayısı": "2+1", "Bina Yaşı": "15", "Bulunduğu Kat": "2",
                        "Isıtma": "Doğalgaz (Kombi)", "Banyo Sayısı": "1", "Eşyalı": "Evet", "Kullanım Durumu": "Boş",
                        "Site İçerisinde": "Hayır", "Depozito (TL)": "70.000"
                    }
                },
                // İşyeri
                {
                    title: "Maslak Plaza Katı Ofis",
                    price: "45.000",
                    currency: "TL",
                    image: "https://yasin-emlak-backend.vercel.app/uploads/ofis-1.jpg",
                    images: [
                        "https://yasin-emlak-backend.vercel.app/uploads/ofis-1.jpg"
                    ],
                    type: "Kiralık",
                    category: 'İşyeri',
                    rooms: "Bölümlü",
                    area: "180",
                    baths: 2,
                    isDeal: false,
                    isNew: true,
                    location: "Maslak, İstanbul",
                    locationDetails: { city: "İstanbul", district: "Sarıyer", neighborhood: "Maslak" },
                    description: "Maslak'ın en bilindik plazalarından birinde, Vadi İstanbul ve Metroya çok yakın konumda harika ofis fırsatı. Mevcutta 4 oda ve 1 geniş toplantı odası şeklinde cam bölmelerle ayrılmıştır. Plaza yönetimi tarafından sunulan 7/24 güvenlik, resepsiyon hizmeti, jeneratör ve kapalı otopark kullanım hakkı bulunmaktadır.",
                    details: {
                        "İlan No": "O-3100", "İlan Tarihi": "05.03.2026", "Emlak Tipi": "Kiralık Ofis",
                        "m² (Net)": "180", "Bina Yaşı": "8", "Kat Sayısı": "24", "Bulunduğu Kat": "12",
                        "Isıtma": "Merkezi (Fancoil)", "Banyo/WC Sayısı": "2", "Otopark": "Kapalı Otopark (3 Araç)",
                        "Aidat": "8.500 TL"
                    }
                },
                // Arsa
                {
                    title: "Silivri'de İmarlı Arsa",
                    price: "3.200.000",
                    currency: "TL",
                    image: "https://yasin-emlak-backend.vercel.app/uploads/arsa-1.jpg",
                    images: [
                        "https://yasin-emlak-backend.vercel.app/uploads/arsa-1.jpg"
                    ],
                    type: "Satılık",
                    category: 'Arsa',
                    rooms: "-",
                    area: "500",
                    baths: 0,
                    isDeal: false,
                    isNew: true,
                    location: "Silivri, İstanbul",
                    locationDetails: { city: "İstanbul", district: "Silivri", neighborhood: "Gümüşyaka" },
                    description: "Gelişmekte olan Gümüşyaka bölgesinde, ana asfalta çok yakın mesafede, %25 imar iznine sahip yatırımlık veya villa yapımına tamamen uygun köşe parsel arsa. Altyapı, elektrik ve su sorunları bulunmamaktadır.",
                    details: {
                        "İlan No": "A-4402", "Emlak Tipi": "Satılık Arsa", "İmar Durumu": "Konut",
                        "m²": "500", "Ada No": "124", "Parsel No": "12", "Kaks (Emsal)": "0.20",
                        "Gabari": "6.50", "Tapu Durumu": "Müstakil Tapulu", "Krediye Uygunluk": "Uygun"
                    }
                }
            ];

            for (const item of MOCK_DATA) {
                const listing = this.listingRepository.create(item);
                listing.slug = this.generateSlug(listing.title, listing.details, listing.locationDetails);
                await this.listingRepository.save(listing);
            }
            console.log('Seeding completed.');
        }
    }

    async getLocations(): Promise<any[]> {
        const result = await this.listingRepository.find({ select: ['locationDetails'] });
        const locationMap = new Map<string, any>();

        result.forEach(r => {
            if (r.locationDetails && r.locationDetails.city) {
                const loc = r.locationDetails;
                const key = `${loc.city}-${loc.district}-${loc.neighborhood}`;
                if (!locationMap.has(key)) {
                    locationMap.set(key, loc);
                }
            }
        });

        return Array.from(locationMap.values());
    }

    async getStats(): Promise<any> {
        const qb = this.listingRepository.createQueryBuilder('listing');
        const stats = await qb.select('listing.category', 'category')
            .addSelect('COUNT(listing.id)', 'count')
            .groupBy('listing.category')
            .getRawMany();

        return stats.reduce((acc, row) => {
            acc[row.category] = Number(row.count);
            return acc;
        }, {});
    }

    async getDashboardStats(): Promise<any> {
        const totalListings = await this.listingRepository.count();
        const dealsCount = await this.listingRepository.count({ where: { isDeal: true } });

        const viewsResult = await this.listingRepository
            .createQueryBuilder("listing")
            .select("SUM(listing.viewsCount)", "totalViews")
            .getRawOne();

        return {
            totalListings,
            dealsCount,
            totalViews: parseInt(viewsResult.totalViews || '0', 10)
        };
    }

    findAll(query?: any): Promise<Listing[]> {
        const qb = this.listingRepository.createQueryBuilder('listing');

        if (query) {
            if (query.cat) {
                if (query.cat === 'firsatlar') {
                    qb.andWhere('listing.isDeal = :isDeal', { isDeal: true });
                } else if (['konut', 'isyeri', 'arsa', 'bina', 'devremulk', 'turistik-tesis'].includes(query.cat)) {
                    const categoryMap: any = {
                        'konut': 'Konut',
                        'isyeri': 'İşyeri',
                        'arsa': 'Arsa',
                        'bina': 'Bina',
                        'devremulk': 'Devremülk',
                        'turistik-tesis': 'Turistik Tesis'
                    };
                    qb.andWhere('listing.category = :cat', { cat: categoryMap[query.cat] || query.cat });
                }
            }

            if (query.sort === 'new') {
                qb.andWhere('listing.isNew = :isNew', { isNew: true });
            }

            if (query.type) {
                const types = query.type.split(',').map((t: string) => t.trim());
                const typeMap: Record<string, string> = { 'satilik': 'Satılık', 'kiralik': 'Kiralık' };
                const mappedTypes = types.map((t: string) => typeMap[t]).filter(Boolean);
                if (mappedTypes.length > 0) {
                    qb.andWhere('listing.type IN (:...types)', { types: mappedTypes });
                }
            }

            // Kelime ile arama
            if (query.q) {
                qb.andWhere('LOWER(listing.title) LIKE LOWER(:q)', { q: `%${query.q}%` });
            }

            // Lokasyon filtreleme
            if (query.city) {
                qb.andWhere(`LOWER("listing"."locationDetails"->>'city') = LOWER(:city)`, { city: query.city });
            }
            if (query.district) {
                qb.andWhere(`LOWER("listing"."locationDetails"->>'district') = LOWER(:district)`, { district: query.district });
            }
            if (query.neighborhood) {
                qb.andWhere(`LOWER("listing"."locationDetails"->>'neighborhood') = LOWER(:neighborhood)`, { neighborhood: query.neighborhood });
            }

            // Oda Sayısı filtreleme
            if (query.rooms) {
                const roomsArr = query.rooms.split(',').map((r: string) => r.trim());
                if (roomsArr.length > 0) {
                    qb.andWhere('listing.rooms IN (:...rooms)', { rooms: roomsArr });
                }
            }

            // Fiyat Aralığı
            if (query.min) {
                qb.andWhere(`CAST(NULLIF(REGEXP_REPLACE(listing.price, '[^0-9]', '', 'g'), '') AS BIGINT) >= :min`, { min: parseInt(query.min, 10) });
            }
            if (query.max) {
                qb.andWhere(`CAST(NULLIF(REGEXP_REPLACE(listing.price, '[^0-9]', '', 'g'), '') AS BIGINT) <= :max`, { max: parseInt(query.max, 10) });
            }
        }

        return qb.getMany();
    }

    findOne(id: number): Promise<Listing | null> {
        return this.listingRepository.findOneBy({ id });
    }

    findBySlug(slug: string): Promise<Listing | null> {
        return this.listingRepository.findOneBy({ slug });
    }

    create(listing: Listing): Promise<Listing> {
        listing.slug = this.generateSlug(listing.title, listing.details, listing.locationDetails);
        return this.listingRepository.save(listing);
    }

    async remove(id: number): Promise<void> {
        const listing = await this.findOne(id);
        if (listing) {
            // Tüm resimleri yerel uploads klasöründen sil (eğer local file ise)
            const allImages = new Set<string>();
            if (listing.image) allImages.add(listing.image);
            if (listing.images && Array.isArray(listing.images)) {
                listing.images.forEach(img => allImages.add(img));
            }

            for (const imageUrl of allImages) {
                if (imageUrl && imageUrl.includes('/uploads/')) {
                    try {
                        const urlObj = new URL(imageUrl);
                        const fileName = path.basename(urlObj.pathname);
                        if (fileName && fileName !== 'placeholder.jpg') {
                            const filePath = path.join(process.cwd(), 'uploads', fileName);
                            if (fs.existsSync(filePath)) {
                                fs.unlinkSync(filePath);
                            }
                        }
                    } catch (err) {
                        console.error(`Resim silinirken hata oluştu (${imageUrl}):`, err);
                    }
                } else if (imageUrl && imageUrl.includes('res.cloudinary.com')) {
                    try {
                        const parts = imageUrl.split('/');
                        const uploadIndex = parts.indexOf('upload');
                        if (uploadIndex !== -1 && parts.length > uploadIndex + 2) {
                            // "v12345/yasin_emlak/file.jpg" -> "yasin_emlak/file.jpg" -> "yasin_emlak/file"
                            const publicIdPath = parts.slice(uploadIndex + 2).join('/');
                            const publicId = publicIdPath.substring(0, publicIdPath.lastIndexOf('.')) || publicIdPath;
                            const cloudinaryObj = require('cloudinary').v2;
                            await cloudinaryObj.uploader.destroy(publicId);
                        }
                    } catch (err) {
                        console.error(`Cloudinary resim silinirken hata oluştu (${imageUrl}):`, err);
                    }
                }
            }

            // Veritabanından kaydı sil
            await this.listingRepository.delete(id);
        }
    }

    async update(id: number, updateData: Partial<Listing>): Promise<Listing | null> {
        const oldListing = await this.findOne(id);

        if (oldListing) {
            // Find images that exist in oldListing but NOT in updateData
            const oldImages = new Set<string>();
            if (oldListing.image) oldImages.add(oldListing.image);
            if (oldListing.images && Array.isArray(oldListing.images)) {
                oldListing.images.forEach(img => oldImages.add(img));
            }

            const newImages = new Set<string>();
            if (updateData.image) newImages.add(updateData.image);
            if (updateData.images && Array.isArray(updateData.images)) {
                updateData.images.forEach(img => newImages.add(img));
            }

            // Iterate and delete those that are not present in newImages
            for (const imageUrl of oldImages) {
                if (!newImages.has(imageUrl)) {
                    if (imageUrl && imageUrl.includes('/uploads/')) {
                        try {
                            const urlObj = new URL(imageUrl);
                            const fileName = path.basename(urlObj.pathname);
                            if (fileName && fileName !== 'placeholder.jpg') {
                                const filePath = path.join(process.cwd(), 'uploads', fileName);
                                if (fs.existsSync(filePath)) {
                                    fs.unlinkSync(filePath);
                                }
                            }
                        } catch (err) {
                            console.error(`Resim silinirken hata oluştu (${imageUrl}):`, err);
                        }
                    } else if (imageUrl && imageUrl.includes('res.cloudinary.com')) {
                        try {
                            const parts = imageUrl.split('/');
                            const uploadIndex = parts.indexOf('upload');
                            if (uploadIndex !== -1 && parts.length > uploadIndex + 2) {
                                const publicIdPath = parts.slice(uploadIndex + 2).join('/');
                                const publicId = publicIdPath.substring(0, publicIdPath.lastIndexOf('.')) || publicIdPath;
                                const cloudinaryObj = require('cloudinary').v2;
                                await cloudinaryObj.uploader.destroy(publicId);
                            }
                        } catch (err) {
                            console.error(`Cloudinary resim silinirken hata oluştu (${imageUrl}):`, err);
                        }
                    }
                }
            }
        }

        await this.listingRepository.update(id, updateData);
        return this.findOne(id);
    }

    async incrementViewCount(id: number): Promise<void> {
        await this.listingRepository.increment({ id }, 'viewsCount', 1);
    }

    async removeAll(): Promise<void> {
        const listings = await this.listingRepository.find();
        for (const listing of listings) {
            await this.remove(listing.id);
        }
    }
}
