export default function TeamPage() {
    // Danışman Bilgileri
    const agent = {
        name: "Yasin Emlak",
        title: "Kurucu & Kıdemli Gayrimenkul Danışmanı",
        image: "/photo.jpeg", // Profesyonel iş insanı görseli
        phone: "+90 501 056 6767",
        email: "info@yasinemlak.com",
        bio: "Gayrimenkul sektöründe 15 yılı aşkın deneyimimle, müşterilerime en doğru yatırımı yapmaları konusunda rehberlik ediyorum. Sarıyer ve çevresindeki lüks konut piyasasında uzmanlaşmış bulunmaktayım. Amacım, her müşterimin ihtiyaçlarını tam olarak anlayıp, onlara özel ve kazançlı çözümler sunmaktır."
    };

    return (
        <main className="container" style={{ padding: '60px 20px' }}>
            {/* Header Section */}
            <div className="page-header" style={{ textAlign: 'center', marginBottom: '50px' }}>
                <h1 className="section-title" style={{
                    fontSize: '2.5rem',
                    color: 'var(--primary-color)',
                    marginBottom: '15px'
                }}>Profesyonel Ekibimiz</h1>
                <p style={{ color: '#666', fontSize: '1.1rem' }}>
                    Size en iyi hizmeti sunmak için buradayız.
                </p>
            </div>

            {/* Agent Profile Card */}
            <div className="agent-profile" style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                maxWidth: '900px',
                margin: '0 auto',
                backgroundColor: 'var(--bg-white)',
                borderRadius: 'var(--radius-lg)',
                overflow: 'hidden',
                boxShadow: 'var(--shadow-lg)',
                border: '1px solid #eee'
            }}>
                {/* Büyük Görsel Alanı */}
                <div className="agent-image-container" style={{
                    width: '100%',
                    height: '500px', // Görseli oldukça büyük yaptık
                    position: 'relative',
                    borderBottom: '4px solid var(--secondary-color)'
                }}>
                    <img
                        src={agent.image}
                        alt={agent.name}
                        style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            objectPosition: 'top center' // Yüzün görünmesi için
                        }}
                    />
                </div>

                {/* Bilgi Alanı */}
                <div className="agent-details" style={{ padding: '40px', textAlign: 'center', width: '100%' }}>
                    <h2 style={{
                        fontSize: '2rem',
                        color: 'var(--primary-color)',
                        fontFamily: "'Playfair Display', serif",
                        marginBottom: '10px'
                    }}>{agent.name}</h2>

                    <h3 style={{
                        color: 'var(--text-light)',
                        fontSize: '1.1rem',
                        fontWeight: 500,
                        marginBottom: '30px',
                        textTransform: 'uppercase',
                        letterSpacing: '1px'
                    }}>{agent.title}</h3>

                    <p style={{
                        color: '#555',
                        lineHeight: '1.8',
                        fontSize: '1.05rem',
                        maxWidth: '700px',
                        margin: '0 auto 40px auto'
                    }}>
                        {agent.bio}
                    </p>

                    {/* İletişim Butonları / Bilgileri */}
                    <div className="agent-contact" style={{
                        display: 'flex',
                        justifyContent: 'center',
                        gap: '20px',
                        flexWrap: 'wrap'
                    }}>
                        <a href={`tel:${agent.phone.replace(/\s/g, '')}`} className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <i className="fa-solid fa-phone"></i>
                            {agent.phone}
                        </a>
                        <a href="https://wa.me/905010566767" className="btn" style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px',
                            backgroundColor: '#25D366',
                            color: 'white'
                        }}>
                            <i className="fa-brands fa-whatsapp" style={{ fontSize: '1.2rem' }}></i>
                            WhatsApp
                        </a>
                    </div>
                </div>
            </div>
        </main>
    );
}
