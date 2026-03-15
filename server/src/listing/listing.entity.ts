import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('listings')
export class Listing {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ unique: true, nullable: true })
    slug: string;

    @Column()
    title: string;

    @Column()
    price: string;

    @Column({ default: 'TL' })
    currency: string;

    @Column()
    image: string; // Ana görsel

    @Column('simple-array', { nullable: true })
    images: string[]; // Fotoğraf galerisi

    @Column({ nullable: true })
    location: string; // Veya string, proje city/district olarak kullanıyorsa jsonb de olabilir, şimdilik string tutuyoruz

    // Mock datada detaylı lokasyon bilgisi de var. Şimdilik varolan "location" üzerinden devam ediyoruz
    // ama ek olarak bir JSON veya obje tanımı yapılabilir
    @Column({ type: 'jsonb', nullable: true })
    locationDetails: {
        city: string;
        district: string;
        neighborhood: string;
    };

    @Column()
    type: string; // 'Satılık' | 'Kiralık'

    @Column()
    category: string; // 'konut' | 'isyeri' | 'arsa'

    @Column({ nullable: true })
    rooms: string;

    @Column()
    area: string;

    @Column({ default: 0 })
    baths: number;

    @Column({ default: false })
    isDeal: boolean;

    @Column({ default: false })
    isNew: boolean;

    @Column({ type: 'jsonb', nullable: true })
    details: Record<string, any>; // İlanın ekstra özellikleri için dinamik alan

    @Column({ type: 'text', nullable: true })
    description: string; // İlan açıklaması

    @Column({ default: 0 })
    viewsCount: number; // Görüntülenme Sayısı

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    createdAt: Date;
}
