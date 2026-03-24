import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Hakkımızda - Emlak',
    description: 'Emlak olarak uzun yıllara dayanan deneyimle satılık ve kiralık konut, işyeri, arsa ve villa konularında güvenilir hizmet sunuyoruz. Bizi tanıyın.',
    openGraph: {
        title: 'Hakkımızda | Emlak',
        description: 'Uzun yıllara dayanan deneyimle satılık ve kiralık emlak konularında güvenilir hizmet.',
    },
};

export default function KurumsalPage() {
    return (
        <main className="container" style={{ padding: '60px 20px' }}>
            <style>{`
                @media (max-width: 768px) {
                    .about-grid { gap: 30px !important; }
                    .stats-section { padding: 30px 15px !important; gap: 25px !important; }
                    .page-header h1 { font-size: 1.8rem !important; }
                }
            `}</style>
            <div className="page-header" style={{ textAlign: 'center', marginBottom: '60px' }}>
                <h1 className="section-title" style={{
                    fontSize: '2.5rem',
                    color: 'var(--primary-color)',
                    marginBottom: '20px'
                }}>Hakkımızda</h1>
                <p style={{
                    maxWidth: '700px',
                    margin: '0 auto',
                    fontSize: '1.1rem',
                    color: '#666',
                    lineHeight: '1.8'
                }}>
                    Emlak olarak uzun yıllardır güven, tecrübe ve müşteri memnuniyeti odağıyla hayallerinizdeki gayrimenkulü bulmanız için çalışıyoruz.
                </p>
            </div>

            <div className="about-grid" style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '50px',
                alignItems: 'center',
                marginBottom: '80px'
            }}>
                <div className="about-image" style={{
                    position: 'relative',
                    borderRadius: 'var(--radius-lg)',
                    overflow: 'hidden',
                    boxShadow: 'var(--shadow-lg)',
                    backgroundColor: '#f5f5f5'
                }}>
                    <img
                        src="https://via.placeholder.com/800x600?text=Ofisimiz"
                        alt="Ofisimiz"
                        style={{ width: '100%', height: 'auto', display: 'block', objectFit: 'contain' }}
                    />
                </div>

                <div className="about-content">
                    <h2 style={{
                        fontSize: '2rem',
                        color: 'var(--primary-dark)',
                        marginBottom: '20px',
                        fontFamily: "'Playfair Display', serif"
                    }}>
                        Güvenilir Çözüm Ortağınız
                    </h2>
                    <p style={{ marginBottom: '20px', color: '#555', lineHeight: '1.7' }}>
                        Gayrimenkul sektörü, sadece bina alıp satmaktan ibaret değildir. Bizim için her bir işlem, yeni bir yaşamın veya kazançlı bir yatırımın başlangıcıdır.
                    </p>
                    <p style={{ marginBottom: '20px', color: '#555', lineHeight: '1.7' }}>
                        Uzman kadromuz ve şeffaf çalışma prensiplerimizle; satılık/kiralık konut, işyeri, arsa ve proje danışmanlığı konularında yanınızdayız.
                    </p>
                    <ul style={{ display: 'grid', gap: '15px', marginTop: '30px' }}>
                        {[
                            'Müşteri Odaklı Hizmet',
                            'Geniş Portföy Ağı',
                            'Doğru Fiyatlandırma ve Ekspertiz',
                            'Satış Sonrası Destek'
                        ].map((item, index) => (
                            <li key={index} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontWeight: 500 }}>
                                <i className="fa-solid fa-check" style={{ color: 'var(--accent-color)' }}></i>
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            <div className="stats-section" style={{
                backgroundColor: 'var(--bg-white)',
                padding: '60px',
                borderRadius: 'var(--radius-lg)',
                boxShadow: 'var(--shadow-md)',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '40px',
                textAlign: 'center',
                border: '1px solid #eee'
            }}>
                {[
                    { number: '15+', label: 'Yıllık Tecrübe' },
                    { number: '1000+', label: 'Mutlu Müşteri' },
                    { number: '400+', label: 'Tamamlanan İşlem' },
                    { number: '7/24', label: 'Destek' }
                ].map((stat, i) => (
                    <div key={i} className="stat-item">
                        <div style={{
                            fontSize: '2.5rem',
                            fontWeight: 'bold',
                            color: 'var(--primary-color)',
                            marginBottom: '10px'
                        }}>{stat.number}</div>
                        <div style={{ color: '#666', fontWeight: 500 }}>{stat.label}</div>
                    </div>
                ))}
            </div>
        </main>
    );
}
