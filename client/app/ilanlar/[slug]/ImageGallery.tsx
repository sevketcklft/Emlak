"use client";

import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, Play, Share2, Check, X } from 'lucide-react';
import styles from './Detail.module.css';

interface ImageGalleryProps {
    images: string[];
    title: string;
}

export default function ImageGallery({ images, title }: ImageGalleryProps) {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isFullscreen, setIsFullscreen] = useState(false);

    
    
    const getOptimizedUrl = (url: string, type: 'thumb' | 'main' | 'full') => {
        if (!url || !url.includes('res.cloudinary.com')) return url;
        let transform = '';
        if (type === 'thumb') transform = 'c_fill,w_150,h_100,q_auto:eco,f_webp';
        else if (type === 'main') transform = 'c_limit,w_900,q_auto:good,f_webp';
        else transform = 'q_auto:best,f_webp';
        
        return url.replace(/(\/v\d+\/)/, `/${transform}$1`);
    };

    
    const preloadAdjacent = (idx: number) => {
        const nextIdx = (idx + 1) % images.length;
        const prevIdx = (idx - 1 + images.length) % images.length;
        [nextIdx, prevIdx].forEach(i => {
            const img = new Image();
            img.src = getOptimizedUrl(images[i], 'main');
        });
    };

    const nextImage = (e?: React.MouseEvent) => {
        if (e) e.stopPropagation();
        const next = (activeIndex + 1) % images.length;
        setActiveIndex(next);
        preloadAdjacent(next);
    };
    const prevImage = (e?: React.MouseEvent) => {
        if (e) e.stopPropagation();
        const prev = (activeIndex - 1 + images.length) % images.length;
        setActiveIndex(prev);
        preloadAdjacent(prev);
    };

    
    useEffect(() => {
        if (isFullscreen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => { document.body.style.overflow = ''; };
    }, [isFullscreen]);

    return (
        <div className={styles.gallerySection}>
            <div className={styles.mainImageContainer} onClick={() => setIsFullscreen(true)} style={{ cursor: 'pointer' }}>
                {}
                <img
                    src={getOptimizedUrl(images[activeIndex], 'main')}
                    alt={`${title} - Fotoğraf ${activeIndex + 1}`}
                    className={styles.mainImage}
                    loading="eager"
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
                        onClick={() => { setActiveIndex(idx); preloadAdjacent(idx); }}
                    >
                        {}
                        <img 
                            src={getOptimizedUrl(img, 'thumb')} 
                            alt={`${title} - Küçük Fotoğraf ${idx + 1}`} 
                            className={styles.thumbnail} 
                            loading="lazy" 
                        />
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

            {}
            {isFullscreen && (
                <div className={styles.fullscreenOverlay} onClick={() => setIsFullscreen(false)}>
                    <button className={styles.closeBtn} onClick={() => setIsFullscreen(false)} aria-label="Kapat">
                        <X size={32} />
                    </button>
                    
                    <div className={styles.fullscreenContent} onClick={(e) => e.stopPropagation()}>
                        {}
                        <img
                            src={getOptimizedUrl(images[activeIndex], 'full')}
                            alt={`${title} - Tam Ekran ${activeIndex + 1}`}
                            className={styles.fullscreenImage}
                            loading="lazy"
                        />

                        {images.length > 1 && (
                            <>
                                <button className={`${styles.navBtn} ${styles.prevBtn}`} onClick={prevImage} aria-label="Önceki">
                                    <ChevronLeft size={40} />
                                </button>
                                <button className={`${styles.navBtn} ${styles.nextBtn}`} onClick={nextImage} aria-label="Sonraki">
                                    <ChevronRight size={40} />
                                </button>
                            </>
                        )}
                        <div className={styles.fullscreenCounter}>
                            {activeIndex + 1} / {images.length}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export function ListingActions() {
    const [copied, setCopied] = useState(false);

    const handleShare = async () => {
        const url = window.location.href;
        const title = document.title;

        
        if (navigator.share) {
            try {
                await navigator.share({
                    title,
                    text: `${title} - Emlak'ta bu ilanı inceleyin`,
                    url,
                });
                return;
            } catch (err) {
                
                if ((err as DOMException)?.name === 'AbortError') return;
            }
        }

        
        try {
            await navigator.clipboard.writeText(url);
            setCopied(true);
            setTimeout(() => setCopied(false), 2500);
        } catch {
            
            window.prompt('İlan linkini kopyalayın:', url);
        }
    };

    return (
        <div style={{ display: 'flex', gap: '15px' }}>
            <button className={styles.actionBtn} onClick={handleShare} aria-label="İlanı paylaş">
                {copied ? (
                    <>
                        <Check size={20} style={{ color: '#25D366' }} /> Kopyalandı!
                    </>
                ) : (
                    <>
                        <Share2 size={20} /> Paylaş
                    </>
                )}
            </button>
        </div>
    );
}
