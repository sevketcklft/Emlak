'use client';

import { useState, FormEvent } from 'react';

export default function ContactForm() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: '',
        _gotcha: '' // Honeypot - bot koruması
    });
    const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

    const formId = process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();

        // Basit validasyon
        if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
            alert('Lütfen zorunlu alanları doldurun.');
            return;
        }

        // Email format kontrolü
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            alert('Lütfen geçerli bir e-posta adresi girin.');
            return;
        }

        if (!formId) {
            console.error('Formspree Form ID tanımlı değil.');
            setStatus('error');
            return;
        }

        setStatus('sending');

        try {
            const response = await fetch(`https://formspree.io/f/${formId}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({
                    name: formData.name,
                    email: formData.email,
                    phone: formData.phone,
                    message: formData.message,
                    _gotcha: formData._gotcha // Honeypot alanı
                })
            });

            if (response.ok) {
                setStatus('success');
                setFormData({ name: '', email: '', phone: '', message: '', _gotcha: '' });
            } else {
                setStatus('error');
            }
        } catch {
            setStatus('error');
        }
    };

    return (
        <div className="contact-form-container" style={{
            backgroundColor: 'white',
            padding: '30px',
            borderRadius: 'var(--radius-lg)',
            boxShadow: 'var(--shadow-md)',
            border: '1px solid #eee'
        }}>
            <h3 style={{ marginBottom: '20px', color: 'var(--primary-color)' }}>Mesaj Gönderin</h3>

            {status === 'success' && (
                <div style={{
                    padding: '15px',
                    backgroundColor: '#d4edda',
                    color: '#155724',
                    borderRadius: '8px',
                    marginBottom: '20px',
                    textAlign: 'center',
                    border: '1px solid #c3e6cb'
                }}>
                    <i className="fa-solid fa-check-circle" style={{ marginRight: '8px' }}></i>
                    Mesajınız başarıyla gönderildi! En kısa sürede size dönüş yapacağız.
                </div>
            )}

            {status === 'error' && (
                <div style={{
                    padding: '15px',
                    backgroundColor: '#f8d7da',
                    color: '#721c24',
                    borderRadius: '8px',
                    marginBottom: '20px',
                    textAlign: 'center',
                    border: '1px solid #f5c6cb'
                }}>
                    <i className="fa-solid fa-exclamation-circle" style={{ marginRight: '8px' }}></i>
                    Bir hata oluştu. Lütfen daha sonra tekrar deneyin.
                </div>
            )}

            <form
                className="contact-form"
                onSubmit={handleSubmit}
                style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}
            >
                {/* Honeypot - botlara karşı gizli alan */}
                <input
                    type="text"
                    name="_gotcha"
                    value={formData._gotcha}
                    onChange={handleChange}
                    style={{ display: 'none' }}
                    tabIndex={-1}
                    autoComplete="off"
                />

                <div>
                    <label style={{ display: 'block', marginBottom: '5px', fontWeight: 500 }}>
                        Adınız Soyadınız <span style={{ color: 'red' }}>*</span>
                    </label>
                    <input
                        type="text"
                        name="name"
                        className="form-control"
                        placeholder="Adınız"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ddd' }}
                    />
                </div>
                <div>
                    <label style={{ display: 'block', marginBottom: '5px', fontWeight: 500 }}>
                        E-posta Adresiniz <span style={{ color: 'red' }}>*</span>
                    </label>
                    <input
                        type="email"
                        name="email"
                        className="form-control"
                        placeholder="ornek@email.com"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ddd' }}
                    />
                </div>
                <div>
                    <label style={{ display: 'block', marginBottom: '5px', fontWeight: 500 }}>Telefon Numaranız</label>
                    <input
                        type="tel"
                        name="phone"
                        className="form-control"
                        placeholder="0555 ..."
                        value={formData.phone}
                        onChange={handleChange}
                        style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ddd' }}
                    />
                </div>
                <div>
                    <label style={{ display: 'block', marginBottom: '5px', fontWeight: 500 }}>
                        Mesajınız <span style={{ color: 'red' }}>*</span>
                    </label>
                    <textarea
                        name="message"
                        className="form-control"
                        rows={5}
                        placeholder="Mesajınız..."
                        value={formData.message}
                        onChange={handleChange}
                        required
                        style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ddd' }}
                    ></textarea>
                </div>
                <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={status === 'sending'}
                    style={{
                        marginTop: '10px',
                        opacity: status === 'sending' ? 0.7 : 1,
                        cursor: status === 'sending' ? 'not-allowed' : 'pointer'
                    }}
                >
                    {status === 'sending' ? (
                        <>
                            <i className="fa-solid fa-spinner fa-spin" style={{ marginRight: '8px' }}></i>
                            Gönderiliyor...
                        </>
                    ) : (
                        'Gönder'
                    )}
                </button>
            </form>
        </div>
    );
}
