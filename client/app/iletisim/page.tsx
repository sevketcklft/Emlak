import { Metadata } from 'next';
import ContactForm from './ContactForm';
import Chatbot from '../../components/Chatbot';

export const metadata: Metadata = {
    title: 'İletişim - Yasin Emlak',
    description: 'Yasin Emlak ile iletişime geçin. Adresimiz: Bağlık Mahallesi, Kayalık Sokağı No:25/20, Ereğli Zonguldak. Satılık ve kiralık emlak soru ve talepleriniz için bizimle irtibata geçin.',
    openGraph: {
        title: 'İletişim | Yasin Emlak',
        description: 'Yasin Emlak ile iletişime geçin. Konut, işyeri ve arsa sorularınız için yanınızdayız.',
    },
};

export default function ContactPage() {
    return (
        <>
            <main className="container" style={{ padding: '60px 20px' }}>
                <div className="page-header" style={{ textAlign: 'center', marginBottom: '50px' }}>
                    <h1 className="section-title" style={{
                        fontSize: '2.5rem',
                        color: 'var(--primary-color)',
                        marginBottom: '15px'
                    }}>İletişim</h1>
                    <p style={{ color: '#666', fontSize: '1.1rem' }}>
                        Sorularınız için bizimle iletişime geçin.
                    </p>
                </div>

                <div className="contact-layout" style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '50px',
                    marginBottom: '60px'
                }}>
                    {/* İletişim Bilgileri */}
                    <div className="contact-info-container" style={{
                        backgroundColor: 'white',
                        padding: '30px',
                        borderRadius: 'var(--radius-lg)',
                        boxShadow: 'var(--shadow-md)',
                        border: '1px solid #eee',
                        height: 'fit-content',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        textAlign: 'center'
                    }}>
                        <h3 style={{ marginBottom: '20px', color: 'var(--primary-color)' }}>İletişim Bilgileri</h3>
                        <div className="info-item" style={{ marginBottom: '25px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '15px' }}>
                            <div style={{
                                width: '50px', height: '50px',
                                backgroundColor: 'var(--bg-light)',
                                borderRadius: '50%',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                color: 'var(--secondary-color)', fontSize: '1.2rem',
                                flexShrink: 0
                            }}>
                                <i className="fa-solid fa-location-dot"></i>
                            </div>
                            <div>
                                <h4 style={{ marginBottom: '5px' }}>Adres</h4>
                                <p style={{ color: '#666', lineHeight: '1.5' }}>
                                    Bağlık Mahallesi Kayalık sokağı,<br />
                                    NO: 25/20, Ereğli Zonguldak
                                </p>
                            </div>
                        </div>

                        <div className="info-item" style={{ marginBottom: '25px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '15px' }}>
                            <div style={{
                                width: '50px', height: '50px',
                                backgroundColor: 'var(--bg-light)',
                                borderRadius: '50%',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                color: 'var(--secondary-color)', fontSize: '1.2rem',
                                flexShrink: 0
                            }}>
                                <i className="fa-solid fa-phone"></i>
                            </div>
                            <div>
                                <h4 style={{ marginBottom: '5px' }}>Telefon</h4>
                                <p style={{ color: '#666' }}>
                                    <a href="tel:+905010566767" style={{ color: 'inherit' }}>+90 501 056 6767</a>
                                </p>
                            </div>
                        </div>

                        <div className="info-item" style={{ marginBottom: '25px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '15px' }}>
                            <div style={{
                                width: '50px', height: '50px',
                                backgroundColor: 'var(--bg-light)',
                                borderRadius: '50%',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                color: 'var(--secondary-color)', fontSize: '1.2rem',
                                flexShrink: 0
                            }}>
                                <i className="fa-solid fa-envelope"></i>
                            </div>
                            <div>
                                <h4 style={{ marginBottom: '5px' }}>E-posta</h4>
                                <p style={{ color: '#666' }}>
                                    <a href="mailto:yasinbozlar0@gmail.com" style={{ color: 'inherit' }}>yasinbozlar0@gmail.com</a>
                                </p>
                            </div>
                        </div>

                        <div className="social-connect" style={{ marginTop: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                            <h4 style={{ marginBottom: '15px' }}>Bizi Takip Edin</h4>
                            <div style={{ display: 'flex', gap: '15px' }}>
                                {/* Sosyal medya ikonları (örnek) */}
                                <a href="https://www.facebook.com/yasin.bozlar.3/" style={{ width: '40px', height: '40px', backgroundColor: '#3b5998', color: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><i className="fa-brands fa-facebook-f"></i></a>
                                <a href="https://www.instagram.com/yasin_bozlar?igsh=MXB5a21tbHdyZHA4" style={{ width: '40px', height: '40px', backgroundColor: '#E1306C', color: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><i className="fa-brands fa-instagram"></i></a>
                                <a href="https://www.linkedin.com/in/yasin-bozlar-235121170/" style={{ width: '40px', height: '40px', backgroundColor: '#0077b5', color: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><i className="fa-brands fa-linkedin-in"></i></a>
                            </div>
                        </div>
                    </div>

                    {/* İletişim Formu */}
                    <ContactForm />
                </div>

                {/* Harita */}
                <div className="map-section" style={{
                    width: '100%',
                    height: '450px',
                    backgroundColor: '#eee',
                    borderRadius: 'var(--radius-lg)',
                    overflow: 'hidden',
                    boxShadow: 'var(--shadow-md)'
                }}>
                    <iframe
                        src="https://maps.google.com/maps?q=Ba%C4%9Fl%C4%B1k+Mahallesi+Kayal%C4%B1k+soka%C4%9F%C4%B1%2C+NO%3A+25%2F20%2C+Ere%C4%9Fli+Zonguldak&t=&z=15&ie=UTF8&iwloc=&output=embed"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                </div>
            </main>
            <Chatbot />
        </>
    );
}
