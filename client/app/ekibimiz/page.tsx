export default function TeamPage() {
    const agent = {
        name: "John Doe",
        title: "Gayrimenkul Uzmanı",
        image: "https://via.placeholder.com/600x800?text=John+Doe",
        phone: "+90 212 000 00 00",
        email: "john@emlak-demo.com",
        bio: "Gayrimenkul sektöründe uzun yıllara dayanan deneyimimizle, müşterilerimize en doğru yatırımı yapmaları konusunda rehberlik ediyoruz. İstanbul genelindeki konut piyasasında uzmanlaşmış kadromuzla, her ihtiyaca özel ve kazançlı çözümler sunuyoruz."
    };

    return (
        <main className="container" style={{ padding: '60px 20px' }}>
            <style>{`
                @media (max-width: 768px) {
                    .agent-details { padding: 25px 20px !important; }
                    .agent-details h2 { font-size: 1.5rem !important; }
                    .agent-details h3 { font-size: 0.9rem !important; }
                    .agent-details p { font-size: 0.95rem !important; }
                    .page-header h1 { font-size: 1.8rem !important; }
                }
            `}</style>
            <div className="page-header" style={{ textAlign: 'center', marginBottom: '50px' }}>
                <h1 className="section-title" style={{
                    fontSize: '2.5rem',
                    color: 'var(--primary-color)',
                    marginBottom: '15px'
                }}>Eklibimiz</h1>
                <p style={{ color: '#666', fontSize: '1.1rem' }}>
                    Size en iyi hizmeti sunmak için buradayız.
                </p>
            </div>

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
                <div className="agent-image-container" style={{
                    width: '100%',
                    position: 'relative',
                    borderBottom: '4px solid var(--secondary-color)',
                    backgroundColor: '#f5f5f5'
                }}>
                    <img
                        src={agent.image}
                        alt={agent.name}
                        style={{
                            width: '100%',
                            height: 'auto',
                            display: 'block',
                            objectFit: 'contain'
                        }}
                    />
                </div>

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
                    </div>
                </div>
            </div>
        </main>
    );
}
