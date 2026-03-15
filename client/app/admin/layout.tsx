"use client";

import { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { authFetch } from '@/lib/authFetch';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://yasin-emlak-backend.vercel.app';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const router = useRouter();
    const pathname = usePathname();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const isLoginPage = pathname === '/admin/login';

    // Client-side auth kontrolü (hook'lar her zaman aynı sırada çağrılmalı)
    useEffect(() => {
        if (isLoginPage) return;
        const token = localStorage.getItem('auth_token');
        if (!token) {
            router.push('/admin/login');
        } else {
            setIsAuthenticated(true);
        }
    }, [router, isLoginPage]);

    // Login sayfasıysa menüsüz düz sayfa göster
    if (isLoginPage) {
        return <>{children}</>;
    }

    if (!isAuthenticated) {
        return <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>Yükleniyor...</div>;
    }

    return (
        <div className="admin-container">
            <style>{`
                .admin-container { display: flex; min-height: 100vh; background-color: #f4f6f8; position: relative; }
                .admin-sidebar { width: 250px; background-color: #1a1f36; color: white; display: flex; flex-direction: column; transition: transform 0.3s; z-index: 50; }
                .admin-main { flex: 1; padding: 30px; overflow-y: auto; width: 100%; max-width: 100vw; box-sizing: border-box; }
                .mobile-toggle { display: none; background: none; border: none; cursor: pointer; color: #1a1f36; }
                .mobile-header { display: none; align-items: center; justify-content: space-between; margin-bottom: 20px; }
                .mobile-overlay { display: none; position: fixed; inset: 0; background: rgba(0,0,0,0.5); z-index: 40; }
                
                @media (max-width: 768px) {
                    .admin-sidebar { position: fixed; top: 0; left: 0; height: 100vh; transform: translateX(-100%); }
                    .admin-sidebar.open { transform: translateX(0); }
                    .admin-main { padding: 15px; }
                    .mobile-toggle { display: block; }
                    .mobile-header { display: flex; }
                    .mobile-overlay.open { display: block; }
                    
                    /* Form grids for mobile responsiveness */
                    .responsive-grid { grid-template-columns: 1fr !important; }
                    
                    /* Button groups config */
                    .responsive-flex { flex-direction: column !important; align-items: flex-start !important; }
                    .responsive-flex button { width: 100% !important; margin-top: 10px !important; }
                }
            `}</style>

            {/* Mobile Overlay */}
            <div className={`mobile-overlay ${isMobileMenuOpen ? 'open' : ''}`} onClick={() => setIsMobileMenuOpen(false)}></div>

            {/* Admin Sidebar */}
            <aside className={`admin-sidebar ${isMobileMenuOpen ? 'open' : ''}`}>
                <div style={{ padding: '20px', fontSize: '1.5rem', fontWeight: 'bold', borderBottom: '1px solid #2a314d', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span>Yasin Emlak</span>
                    <button className="mobile-toggle" style={{ color: 'white', padding: 0 }} onClick={() => setIsMobileMenuOpen(false)}>
                        <X size={24} />
                    </button>
                </div>
                <nav style={{ flex: 1, padding: '20px 0' }}>
                    <Link href="/admin/dashboard" style={{ display: 'block', padding: '15px 20px', color: pathname?.startsWith('/admin/dashboard') ? '#4fd1c5' : '#a0aec0', textDecoration: 'none', backgroundColor: pathname?.startsWith('/admin/dashboard') ? '#2a314d' : 'transparent' }}>
                        📊 Dashboard
                    </Link>
                    <Link href="/admin/listings" style={{ display: 'block', padding: '15px 20px', color: pathname?.startsWith('/admin/listings') ? '#4fd1c5' : '#a0aec0', textDecoration: 'none', backgroundColor: pathname?.startsWith('/admin/listings') ? '#2a314d' : 'transparent' }}>
                        🏘️ İlan Yönetimi
                    </Link>
                    <Link href="/" target="_blank" style={{ display: 'block', padding: '15px 20px', color: '#a0aec0', textDecoration: 'none' }}>
                        🌐 Siteye Git
                    </Link>
                </nav>
                <div style={{ padding: '20px', borderTop: '1px solid #2a314d' }}>
                    <button
                        onClick={async () => {
                            await authFetch(`${API_URL}/auth/logout`, { method: 'POST' });
                            localStorage.removeItem('auth_token');
                            router.push('/admin/login');
                        }}
                        style={{ width: '100%', padding: '10px', backgroundColor: '#e53e3e', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}
                    >
                        Çıkış Yap
                    </button>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="admin-main">
                <div className="mobile-header">
                    <button className="mobile-toggle" style={{ padding: 0 }} onClick={() => setIsMobileMenuOpen(true)}>
                        <Menu size={28} />
                    </button>
                    <h2 style={{ fontSize: '1.2rem', margin: 0, color: '#1a1f36' }}>Yönetim</h2>
                    <div style={{ width: 28 }}></div> {/* Spacer */}
                </div>
                {children}
            </main>
        </div>
    );
}
