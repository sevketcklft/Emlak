import { Metadata } from 'next';
import ContactForm from './ContactForm';
import Chatbot from '../../components/Chatbot';

export const metadata: Metadata = {
    title: 'İletişim - Emlak',
    description: 'Emlak ile iletişime geçin. İstanbul merkezli ofisimizle satılık ve kiralık emlak soru ve talepleriniz için bizimle irtibata geçin.',
    openGraph: {
        title: 'İletişim | Emlak',
        description: 'Emlak ile iletişime geçin. Konut, işyeri ve arsa sorularınız için yanınızdayız.',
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
                                    Merkez Mahallesi, Atatürk Caddesi,<br />
                                    No: 100, Şişli / İstanbul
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
                                    <a href="tel:+902120000000" style={{ color: 'inherit' }}>+90 212 000 00 00</a>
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
                                    <a href="mailto:info@emlak-demo.com" style={{ color: 'inherit' }}>info@emlak-demo.com</a>
                                </p>
                            </div>
                        </div>
                    </div>

                    <ContactForm />
                </div>

                <div className="map-section" style={{
                    width: '100%',
                    height: '450px',
                    backgroundColor: '#eee',
                    borderRadius: 'var(--radius-lg)',
                    overflow: 'hidden',
                    boxShadow: 'var(--shadow-md)'
                }}>
                    <iframe
                        src="https://maps.google.com/maps?q=Istanbul&t=&z=12&ie=UTF8&iwloc=&output=embed"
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
