import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="main-footer">
            <div className="container footer-content">
                <div className="footer-col">
                    <h3>Yasin Emlak</h3>
                    <p>Dert sahibi değil mülk sahibi olun.</p>
                    <div className="social-links">
                        <Link href="https://www.facebook.com/yasin.bozlar.3/"><i className="fa-brands fa-facebook"></i></Link>
                        <Link href="https://www.instagram.com/yasin_bozlar?igsh=MXB5a21tbHdyZHA4"><i className="fa-brands fa-instagram"></i></Link>
                        <Link href="https://www.linkedin.com/in/yasin-bozlar-235121170/"><i className="fa-brands fa-linkedin"></i></Link>
                    </div>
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
                        <li><i className="fa-solid fa-location-dot"></i> Zonguldak - Ereğli, Türkiye</li>
                        <li><i className="fa-solid fa-phone"></i> <a href="tel:+905010566767" style={{ color: 'inherit' }}>+90 501 056 6767</a></li>
                        <li><i className="fa-solid fa-envelope"></i> yasinbozlar0@gmail.com</li>
                    </ul>
                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; 2026 Yasin Emlak. Tüm hakları saklıdır.</p>
            </div>
        </footer>
    );
}
