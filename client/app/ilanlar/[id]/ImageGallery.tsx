"use client";

import { useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, Play, Share2, Heart, AlertTriangle } from 'lucide-react';
import styles from './Detail.module.css';

interface ImageGalleryProps {
    images: string[];
    title: string;
}

export default function ImageGallery({ images, title }: ImageGalleryProps) {
    const [activeIndex, setActiveIndex] = useState(0);

    const nextImage = () => setActiveIndex((prev) => (prev + 1) % images.length);
    const prevImage = () => setActiveIndex((prev) => (prev - 1 + images.length) % images.length);

    return (
        <div className={styles.gallerySection}>
            <div className={styles.mainImageContainer}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                    src={images[activeIndex]}
                    alt={`${title} - Fotoğraf ${activeIndex + 1}`}
                    className={styles.mainImage}
                />
                {images.length > 1 && (
                    <>
                        <button className={`${styles.navBtn} ${styles.prevBtn}`} onClick={prevImage} aria-label="Önceki fotoğraf">
                            <ChevronLeft size={30} />
                        </button>
                        <button className={`${styles.navBtn} ${styles.nextBtn}`} onClick={nextImage} aria-label="Sonraki fotoğraf">
                            <ChevronRight size={30} />
                        </button>
                    </>
                )}
            </div>

            <div className={styles.galleryTabs}>
                <button className={`${styles.tabBtn} ${styles.activeTab}`}><Maximize2 size={16} /> Büyük Fotoğraf</button>
                <button className={styles.tabBtn}><Play size={16} /> Video</button>
            </div>

            <div className={styles.thumbnailGrid}>
                {images.map((img, idx) => (
                    <div
                        key={idx}
                        className={`${styles.thumbnailWrapper} ${idx === activeIndex ? styles.activeThumbnail : ''}`}
                        onClick={() => setActiveIndex(idx)}
                    >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={img} alt={`${title} - Küçük Fotoğraf ${idx + 1}`} className={styles.thumbnail} />
                    </div>
                ))}
            </div>

            <div className={styles.galleryFooter}>
                <span>{activeIndex + 1}/{images.length} Fotoğraf</span>
                <div className={styles.galleryControls}>
                    <button onClick={prevImage} aria-label="Önceki"><ChevronLeft size={16} /></button>
                    <span className={styles.dots}>...</span>
                    <button onClick={nextImage} aria-label="Sonraki"><ChevronRight size={16} /></button>
                </div>
            </div>
        </div>
    );
}

export function ListingActions() {
    return (
        <div style={{ display: 'flex', gap: '15px' }}>
            <button className={styles.actionBtn}><Heart size={20} /> Favorilere Ekle</button>
            <button className={styles.actionBtn}><Share2 size={20} /> Paylaş</button>
            <button className={styles.actionBtn}><AlertTriangle size={20} /> İlanı Şikayet Et</button>
        </div>
    );
}
