"use client";

import Link from 'next/link';
import ListingCard from './ListingCard';
import { useState, useEffect, useRef } from 'react';

interface Listing {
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

interface ListingSectionProps {
    title: string;
    listings: Listing[];
    linkTo: string;
    variant?: 'light' | 'white';
}

export default function ListingSection({ title, listings, linkTo, variant = 'white' }: ListingSectionProps) {
    const [startIndex, setStartIndex] = useState(0);
    const [itemsPerPage, setItemsPerPage] = useState(4);
    const [isDragging, setIsDragging] = useState(false);
    const [startPos, setStartPos] = useState(0);
    const [currentTranslate, setCurrentTranslate] = useState(0);
    const [prevTranslate, setPrevTranslate] = useState(0);
    const trackRef = useRef<HTMLDivElement>(null);
    const isDraggedRef = useRef(false);

    // Responsive ayarları
    useEffect(() => {
        const handleResize = () => {
            const width = window.innerWidth;
            if (width > 1200) setItemsPerPage(4);
            else if (width > 992) setItemsPerPage(3);
            else if (width > 768) setItemsPerPage(2);
            else setItemsPerPage(1);
        };

        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    // item sayısı değişince indexi sınırla
    useEffect(() => {
        const maxIndex = Math.max(0, listings.length - itemsPerPage);
        if (startIndex > maxIndex) {
            setStartIndex(maxIndex);
        }
    }, [itemsPerPage, listings.length, startIndex]);

    const nextSlide = () => {
        if (startIndex + itemsPerPage < listings.length) {
            setStartIndex(prev => prev + 1);
        }
    };

    const prevSlide = () => {
        if (startIndex > 0) {
            setStartIndex(prev => prev - 1);
        }
    };

    // --- Drag / Touch Logic ---
    const handleDragStart = (e: React.MouseEvent | React.TouchEvent) => {
        setIsDragging(true);
        isDraggedRef.current = false;
        const positionX = 'touches' in e ? e.touches[0].clientX : e.clientX;
        setStartPos(positionX);
        // Animasyon css'ini kaldır ki anlık tepki versin
        if (trackRef.current) {
            trackRef.current.style.transition = 'none';
        }
    };

    const handleDragMove = (e: React.MouseEvent | React.TouchEvent) => {
        if (!isDragging) return;
        const positionX = 'touches' in e ? e.touches[0].clientX : e.clientX;
        const currentPosition = positionX - startPos;

        if (Math.abs(currentPosition) > 5) {
            isDraggedRef.current = true;
        }

        const moveX = prevTranslate + currentPosition;
        setCurrentTranslate(currentPosition);
    };

    const handleDragEnd = () => {
        setIsDragging(false);
        const threshold = 50; // Minimum kaydırma mesafesi

        if (currentTranslate < -threshold) {
            // Sola kaydırıldı -> İleri git
            if (startIndex + itemsPerPage < listings.length) {
                setStartIndex(prev => prev + 1);
            }
        } else if (currentTranslate > threshold) {
            // Sağa kaydırıldı -> Geri git
            if (startIndex > 0) {
                setStartIndex(prev => prev - 1);
            }
        }

        setCurrentTranslate(0);
        // Animasyonu geri yükle
        if (trackRef.current) {
            trackRef.current.style.transition = 'transform 0.5s ease';
        }
    };

    const handleMouseLeave = () => {
        if (isDragging) {
            handleDragEnd();
        }
    };

    const handleCardClick = (e: React.MouseEvent) => {
        // Eğer kullanıcı tıkladığı yerde durmamış ve sağa/sola sürüklemişse tıklamayı iptal et
        if (isDraggedRef.current) {
            e.preventDefault();
            e.stopPropagation();
        }
    };

    return (
        <section className={`listing-section ${variant === 'light' ? 'bg-light' : 'bg-white'}`} style={{
            padding: '5rem 0',
            backgroundColor: variant === 'light' ? 'var(--bg-light)' : 'white',
            borderTop: '1px solid #eee',
            borderBottom: '1px solid #eee',
            userSelect: 'none' // Sürüklerken seçimi engelle
        }}>
            <div className="container">
                <div className="section-header" style={{
                    textAlign: 'center',
                    marginBottom: '3rem',
                    position: 'relative'
                }}>
                    <h2 style={{
                        fontSize: '2.5rem',
                        fontFamily: "'Roboto', sans-serif",
                        color: 'var(--primary-color)',
                        marginBottom: '10px'
                    }}>{title}</h2>

                    <Link href={linkTo} style={{
                        color: 'var(--secondary-color)',
                        fontWeight: 600,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '5px',
                        fontSize: '1rem'
                    }}>
                        Tümünü Gör <i className="fa-solid fa-arrow-right"></i>
                    </Link>
                </div>

                <div
                    className="slider-container"
                    style={{ position: 'relative', overflow: 'hidden', padding: '10px 0', cursor: isDragging ? 'grabbing' : 'grab' }}
                    onMouseDown={handleDragStart}
                    onMouseMove={handleDragMove}
                    onMouseUp={handleDragEnd}
                    onMouseLeave={handleMouseLeave}
                    onTouchStart={handleDragStart}
                    onTouchMove={handleDragMove}
                    onTouchEnd={handleDragEnd}
                >
                    <div
                        className="slider-track"
                        ref={trackRef}
                        style={{
                            display: 'flex',
                            width: '100%',
                            transition: isDragging ? 'none' : 'transform 0.5s ease',
                            flexWrap: 'nowrap',
                            // Calculate transform: - (index * percent) + currentDragPixelOffset (converted to roughly percent or just use px calc)
                            // Easier: Use calc() with percentage and pixel
                            transform: `translateX(calc(-${startIndex * (100 / itemsPerPage)}% + ${currentTranslate}px))`
                        }}
                    >
                        {listings.map((listing, index) => (
                            <div key={`${listing.id}-${index}`} className="slider-item" style={{
                                flex: `0 0 ${100 / itemsPerPage}%`, // Dinamik genişlik
                                padding: '0 15px',
                                boxSizing: 'border-box'
                            }}>
                                <div onClickCapture={handleCardClick} style={{ cursor: 'pointer' }}>
                                    <ListingCard listing={listing} />
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Navigation Buttons Below */}
                    {listings.length > itemsPerPage && (
                        <div className="slider-controls" style={{
                            display: 'flex',
                            justifyContent: 'center',
                            gap: '15px',
                            marginTop: '30px'
                        }}>
                            <button
                                onClick={prevSlide}
                                disabled={startIndex === 0}
                                className="slider-btn prev"
                                style={{
                                    backgroundColor: 'white',
                                    border: '1px solid #ddd',
                                    width: '50px',
                                    height: '50px',
                                    borderRadius: '50%',
                                    cursor: startIndex === 0 ? 'not-allowed' : 'pointer',
                                    opacity: startIndex === 0 ? 0.5 : 1,
                                    boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: 'var(--primary-color)',
                                    fontSize: '1.2rem',
                                    transition: 'all 0.3s'
                                }}
                            >
                                <i className="fa-solid fa-chevron-left"></i>
                            </button>

                            <button
                                onClick={nextSlide}
                                disabled={startIndex + itemsPerPage >= listings.length}
                                className="slider-btn next"
                                style={{
                                    backgroundColor: 'white',
                                    border: '1px solid #ddd',
                                    width: '50px',
                                    height: '50px',
                                    borderRadius: '50%',
                                    cursor: startIndex + itemsPerPage >= listings.length ? 'not-allowed' : 'pointer',
                                    opacity: startIndex + itemsPerPage >= listings.length ? 0.5 : 1,
                                    boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: 'var(--primary-color)',
                                    fontSize: '1.2rem',
                                    transition: 'all 0.3s'
                                }}
                            >
                                <i className="fa-solid fa-chevron-right"></i>
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
