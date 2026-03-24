export class Listing {
    id: number;
    slug: string;
    title: string;
    price: string;
    currency: string;
    image: string;
    images: string[];
    location: string;
    locationDetails: {
        city: string;
        district: string;
        neighborhood: string;
    };
    type: string;
    category: string;
    rooms: string;
    area: string;
    baths: number;
    isDeal: boolean;
    isNew: boolean;
    details: Record<string, any>;
    description: string;
    viewsCount: number;
    createdAt: Date;
}
