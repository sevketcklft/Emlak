import Link from 'next/link';

interface ListingCardProps {
    id: number;
    slug?: string;
    title: string;
    price: string;
    image: string;
    location: string;
    type: 'Satılık' | 'Kiralık';
    rooms: string;
    area: string;
    baths: number;
}

export default function ListingCard({ listing }: { listing: ListingCardProps }) {
    // Fotoğraf eğer Cloudinary'den geliyorsa (ki ağır filigranlı olabilir), bunu vitrin/kart için ufacık bir WebP boyutuna sıkıştır
    const optimizedImage = listing.image && listing.image.includes('res.cloudinary.com') 
        ? listing.image.replace('/upload/', '/upload/c_fill,w_600,h_400,q_auto:eco,f_webp/') 
        : listing.image;

    return (
        <Link href={`/ilanlar/${listing.slug || listing.id}`} className="listing-card">
            <div className="card-image">
                <span className={`status-badge ${listing.type === 'Satılık' ? 'sale' : 'rent'}`}>
                    {listing.type}
                </span>
                <img src={optimizedImage} alt={listing.title} loading="lazy" />
                <div className="price-tag">{listing.price} TL</div>
            </div>
            <div className="card-content">
                <h3>{listing.title}</h3>
                <p className="location"><i className="fa-solid fa-location-dot"></i> {listing.location}</p>
                <div className="features">
                    <span><i className="fa-solid fa-bed"></i> {listing.rooms}</span>
                    <span><i className="fa-solid fa-ruler-combined"></i> {listing.area}</span>
                    <span><i className="fa-solid fa-bath"></i> {listing.baths}</span>
                </div>
            </div>
            <div className="card-footer">
                <span className="btn-card">Detayları Gör</span>
            </div>
        </Link>
    );
}
