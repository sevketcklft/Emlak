import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="main-footer">
            <div className="container footer-content">
                <div className="footer-col">
                    <h3>Emlak</h3>
                    <p>Hayallerinizdeki yuvayı bizimle bulun.</p>
                </div>
                <div className="footer-col">
                    <h3>Hızlı Bağlantılar</h3>
                    <ul>
                        <li><Link href="/">Anasayfa</Link></li>
                        <li><Link href="/ilanlar">İlanlar</Link></li>
                        <li><Link href="/hakkimizda">Hakkımızda</Link></li>
                        <li><Link href="/ekibimiz">Ekibimiz</Link></li>
                        <li><Link href="/iletisim">İletişim</Link></li>
                    </ul>
                </div>
                <div className="footer-col">
                    <h3>İletişim Bilgileri</h3>
                    <ul>
                        <li><i className="fa-solid fa-location-dot"></i> İstanbul, Türkiye</li>
                        <li><i className="fa-solid fa-phone"></i> <a href="tel:+902120000000" style={{ color: 'inherit' }}>+90 212 000 00 00</a></li>
                        <li><i className="fa-solid fa-envelope"></i> info@emlak-demo.com</li>
                    </ul>
                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; 2026 Emlak. Tüm hakları saklıdır.</p>
            </div>
        </footer>
    );
}
