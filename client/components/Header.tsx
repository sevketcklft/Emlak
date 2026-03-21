"use client";

import Link from 'next/link';
import { useState, useEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import { usePathname } from 'next/navigation';

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isHidden, setIsHidden] = useState(false);
    const lastScrollY = useRef(0);
    const pathname = usePathname();

    // Scroll Logic
    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;

            // Hero alanındaysak (örneğin < 600px) header her zaman görünür
            if (currentScrollY < 600) {
                setIsHidden(false);
            } else {
                // Hero'yu geçtikten sonra: Aşağı iniyorsa gizle, yukarı çıkıyorsa göster
                if (currentScrollY > lastScrollY.current) {
                    setIsHidden(true);
                } else {
                    setIsHidden(false);
                }
            }
            lastScrollY.current = currentScrollY;
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close menu when route changes or resizing to desktop
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth > 768) {
                setIsMenuOpen(false);
            }
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    return (
        <header className={`main-header ${isHidden ? 'header-hidden' : ''}`}>
            <div className="container header-container">
                <div className="logo">
                    <Link href="/">
                        <img className='header-logo' src="/splash_logo.webp" alt="Yasin Emlak" style={{ cursor: 'pointer' }} />
                    </Link>
                </div>

                {/* Desktop Navigation */}
                <nav className="main-nav desktop-nav">
                    <ul>
                        <li><Link href="/" className={pathname === '/' ? 'active' : ''}>Anasayfa</Link></li>
                        <li><Link href="/ilanlar" className={pathname?.startsWith('/ilanlar') ? 'active' : ''}>İlanlar</Link></li>
                        <li><Link href="/hakkimizda" className={pathname === '/hakkimizda' ? 'active' : ''}>Hakkımızda</Link></li>
                        <li><Link href="/ekibimiz" className={pathname === '/ekibimiz' ? 'active' : ''}>Ekibimiz</Link></li>
                        <li><Link href="/iletisim" className={pathname === '/iletisim' ? 'active' : ''}>İletişim</Link></li>
                    </ul>
                </nav>

                {/* Mobile Menu Button */}
                <button
                    className="mobile-menu-btn"
                    onClick={toggleMenu}
                    aria-label="Menüyü Aç/Kapat"
                >
                    {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>

                {/* Mobile Navigation Overlay */}
                <div className={`mobile-nav-overlay ${isMenuOpen ? 'active' : ''}`}>
                    <nav className="mobile-nav">
                        <ul>
                            <li><Link href="/" onClick={toggleMenu} className={pathname === '/' ? 'active' : ''}>Anasayfa</Link></li>
                            <li><Link href="/ilanlar" onClick={toggleMenu} className={pathname?.startsWith('/ilanlar') ? 'active' : ''}>İlanlar</Link></li>
                            <li><Link href="/hakkimizda" onClick={toggleMenu} className={pathname === '/hakkimizda' ? 'active' : ''}>Hakkımızda</Link></li>
                            <li><Link href="/ekibimiz" onClick={toggleMenu} className={pathname === '/ekibimiz' ? 'active' : ''}>Ekibimiz</Link></li>
                            <li><Link href="/iletisim" onClick={toggleMenu} className={pathname === '/iletisim' ? 'active' : ''}>İletişim</Link></li>
                        </ul>
                    </nav>
                </div>
            </div>
        </header>
    );
}
