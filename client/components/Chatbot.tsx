"use client";

import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Loader2, Bot } from 'lucide-react';

type Message = {
    role: 'user' | 'assistant';
    content: string;
};

export default function Chatbot() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        { role: 'assistant', content: 'Merhaba! Ben Yasin Emlak yapay zeka asistanıyım. Güncel satılık ve kiralık ilanlarımız hakkında size nasıl yardımcı olabilirim?' }
    ]);
    const [inputText, setInputText] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    // Otomatik aşağı kaydırma
    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isLoading]);

    const handleSendMessage = async (e?: React.FormEvent) => {
        if (e) e.preventDefault();

        const trimmedText = inputText.trim();
        if (!trimmedText) return;

        // Kullanıcı mesajını ekle
        const newMessages: Message[] = [...messages, { role: 'user', content: trimmedText }];
        setMessages(newMessages);
        setInputText('');
        setIsLoading(true);

        try {
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ messages: newMessages }),
            });

            const data = await response.json();

            if (response.ok) {
                // Asistan mesajını ekle
                setMessages((prev) => [...prev, { role: 'assistant', content: data.message }]);
            } else {
                // Hata mesajı (Örn: Kota aşımı veya API Key eksik)
                setMessages((prev) => [...prev, { role: 'assistant', content: data.error || 'Size şu an cevap veremiyorum.' }]);
            }
        } catch (error) {
            console.error('Chat API Error:', error);
            setMessages((prev) => [...prev, { role: 'assistant', content: 'Size şu an cevap veremiyorum.' }]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            {/* Sohbet Penceresi */}
            {isOpen && (
                <div style={{
                    position: 'fixed',
                    bottom: '90px',
                    right: '25px',
                    width: '350px',
                    maxWidth: 'calc(100vw - 40px)',
                    height: '500px',
                    maxHeight: 'calc(100vh - 120px)',
                    backgroundColor: '#ffffff',
                    borderRadius: '16px',
                    boxShadow: '0 10px 40px rgba(0,0,0,0.15)',
                    display: 'flex',
                    flexDirection: 'column',
                    overflow: 'hidden',
                    zIndex: 9999,
                    animation: 'fadeInUp 0.3s ease-out'
                }}>
                    {/* Header */}
                    <div style={{
                        backgroundColor: 'var(--primary-color, #1a365d)',
                        color: 'white',
                        padding: '16px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        borderBottom: '1px solid rgba(0,0,0,0.05)'
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <div style={{
                                width: '36px',
                                height: '36px',
                                borderRadius: '50%',
                                overflow: 'hidden',
                                flexShrink: 0,
                                backgroundColor: 'transparent'
                            }}>
                                <img src="/ai_button.webp" alt="AI" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            </div>
                            <div>
                                <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 600 }}>Yasin Emlak Asistanı</h3>
                            </div>
                        </div>
                        <button
                            onClick={() => setIsOpen(false)}
                            style={{
                                background: 'transparent',
                                border: 'none',
                                color: 'white',
                                cursor: 'pointer',
                                padding: '4px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                borderRadius: '50%'
                            }}
                            onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)'}
                            onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                        >
                            <X size={20} />
                        </button>
                    </div>

                    {/* Messages Area */}
                    <div style={{
                        flex: 1,
                        padding: '16px',
                        overflowY: 'auto',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '12px',
                        backgroundColor: '#f8fafc'
                    }}>
                        {messages.map((msg, index) => (
                            <div key={index} style={{
                                alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
                                maxWidth: '85%',
                            }}>
                                <div style={{
                                    backgroundColor: msg.role === 'user' ? 'var(--primary-color, #1a365d)' : '#ffffff',
                                    color: msg.role === 'user' ? '#ffffff' : '#334155',
                                    padding: '12px 16px',
                                    borderRadius: msg.role === 'user' ? '16px 16px 0 16px' : '16px 16px 16px 0',
                                    boxShadow: '0 2px 5px rgba(0,0,0,0.05)',
                                    fontSize: '0.95rem',
                                    lineHeight: '1.5',
                                    border: msg.role === 'user' ? 'none' : '1px solid #e2e8f0',
                                    wordBreak: 'break-word',
                                    whiteSpace: 'pre-wrap'
                                }}>
                                    {/* Render text with basic markdown styling for bolding */}
                                    {msg.content.split('**').map((part, i) =>
                                        i % 2 === 1 ? <strong key={i}>{part}</strong> : part
                                    )}
                                </div>
                            </div>
                        ))}
                        {isLoading && (
                            <div style={{
                                alignSelf: 'flex-start',
                                backgroundColor: '#ffffff',
                                border: '1px solid #e2e8f0',
                                padding: '12px 16px',
                                borderRadius: '16px 16px 16px 0',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px',
                                color: '#64748b'
                            }}>
                                <Loader2 size={16} className="animate-spin" style={{ animation: 'spin 1s linear infinite' }} />
                                <span style={{ fontSize: '0.9rem' }}>Düşünüyor...</span>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input Area */}
                    <div style={{
                        padding: '16px',
                        backgroundColor: '#ffffff',
                        borderTop: '1px solid #e2e8f0'
                    }}>
                        <form onSubmit={handleSendMessage} style={{ display: 'flex', gap: '10px' }}>
                            <input
                                type="text"
                                value={inputText}
                                onChange={(e) => setInputText(e.target.value)}
                                placeholder="Bir soru sorun..."
                                disabled={isLoading}
                                style={{
                                    flex: 1,
                                    padding: '12px 16px',
                                    border: '1px solid #cbd5e1',
                                    borderRadius: '24px',
                                    outline: 'none',
                                    fontSize: '0.95rem',
                                    transition: 'border-color 0.2s',
                                    backgroundColor: isLoading ? '#f8fafc' : '#ffffff'
                                }}
                                onFocus={(e) => e.target.style.borderColor = 'var(--primary-color, #1a365d)'}
                                onBlur={(e) => e.target.style.borderColor = '#cbd5e1'}
                            />
                            <button
                                type="submit"
                                disabled={!inputText.trim() || isLoading}
                                style={{
                                    backgroundColor: inputText.trim() && !isLoading ? 'var(--primary-color, #1a365d)' : '#cbd5e1',
                                    color: 'white',
                                    border: 'none',
                                    width: '46px',
                                    height: '46px',
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    cursor: inputText.trim() && !isLoading ? 'pointer' : 'not-allowed',
                                    transition: 'background-color 0.2s, transform 0.1s'
                                }}
                                onMouseDown={(e) => inputText.trim() && !isLoading && (e.currentTarget.style.transform = 'scale(0.95)')}
                                onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1)'}
                                onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                            >
                                <Send size={20} style={{ marginLeft: '2px' }} />
                            </button>
                        </form>
                    </div>
                </div>
            )}

            {/* Float Button */}
            {!isOpen && (
                <button
                    className="chatbot-fab"
                    onClick={() => setIsOpen(true)}
                    style={{
                        backgroundColor: 'transparent',
                        padding: 0,
                        border: 'none',
                        borderRadius: '50%',
                        boxShadow: '0 6px 20px rgba(0,0,0,0.2)',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        zIndex: 9998,
                        transition: 'transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
                    }}
                    onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                    onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                    aria-label="Yapay Zeka Asistanını Aç"
                >
                    <img
                        src="/ai_button.webp"
                        alt="AI Chatbot"
                        style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            borderRadius: '50%'
                        }}
                    />
                </button>
            )}

            {/* Global Keyframes for Spin/Fade and FAB Responsive */}
            <style dangerouslySetInnerHTML={{
                __html: `
                .chatbot-fab {
                    position: fixed;
                    bottom: 25px;
                    right: 25px;
                    width: 75px;
                    height: 75px;
                }
                @media (max-width: 768px) {
                    .chatbot-fab {
                        width: 60px;
                        height: 60px;
                        bottom: 15px;
                        right: 15px;
                    }
                }
                @media (max-width: 480px) {
                    .chatbot-fab {
                        width: 55px;
                        height: 55px;
                        bottom: 15px;
                        right: 15px;
                    }
                }
                @keyframes spin {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
                @keyframes fadeInUp {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}} />
        </>
    );
}
