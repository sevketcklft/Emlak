"use client";

import { useEffect, useState } from 'react';
import axios from 'axios';

export default function CurrencyConverter() {
    const [amount, setAmount] = useState<number>(1);
    const [fromCurrency, setFromCurrency] = useState('USD');
    const [toCurrency, setToCurrency] = useState('TRY');
    const [rate, setRate] = useState<number | null>(null);
    const [loading, setLoading] = useState(false);
    const [convertedAmount, setConvertedAmount] = useState<number | null>(null);

    // Kurları çek
    useEffect(() => {
        const fetchRates = async () => {
            if (fromCurrency === toCurrency) {
                setRate(1);
                return;
            }

            setLoading(true);
            try {
                // Frankfurter API: base currency ile diğer kurları getirir
                const response = await axios.get(`https://api.frankfurter.dev/v1/latest?base=${fromCurrency}&symbols=${toCurrency}`);
                const fetchedRate = response.data.rates[toCurrency];
                setRate(fetchedRate);
            } catch (error) {
                console.error("Döviz kuru çekilemedi:", error);
                setRate(null);
            } finally {
                setLoading(false);
            }
        };

        fetchRates();
    }, [fromCurrency, toCurrency]);

    // Hesaplama
    useEffect(() => {
        if (rate !== null) {
            setConvertedAmount(amount * rate);
        }
    }, [amount, rate]);

    return (
        <div className="currency-converter" style={{
            backgroundColor: 'white',
            padding: '20px',
            borderRadius: '8px',
            boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
            border: '1px solid #eee',
            marginTop: '30px'
        }}>
            <h3 style={{ marginBottom: '15px', fontSize: '1.2rem', color: 'var(--primary-color)', borderBottom: '1px solid #eee', paddingBottom: '10px' }}>
                <i className="fa-solid fa-calculator" style={{ marginRight: '8px' }}></i> Döviz Çevirici
            </h3>

            <div className="converter-form" style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>

                {/* Miktar */}
                <div>
                    <label style={{ fontSize: '0.85rem', color: '#666', marginBottom: '5px', display: 'block' }}>Miktar</label>
                    <input
                        type="number"
                        value={amount}
                        onChange={(e) => setAmount(Number(e.target.value))}
                        className="form-control"
                        min="0"
                        style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ddd' }}
                    />
                </div>

                {/* Para Birimleri Seçimi */}
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <div style={{ flex: 1 }}>
                        <select
                            value={fromCurrency}
                            onChange={(e) => setFromCurrency(e.target.value)}
                            className="form-control"
                            style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ddd' }}
                        >
                            <option value="USD">USD</option>
                            <option value="EUR">EUR</option>
                            <option value="TRY">TRY</option>
                        </select>
                    </div>

                    <i className="fa-solid fa-arrow-right-arrow-left" style={{ color: '#999', fontSize: '0.9rem' }}></i>

                    <div style={{ flex: 1 }}>
                        <select
                            value={toCurrency}
                            onChange={(e) => setToCurrency(e.target.value)}
                            className="form-control"
                            style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ddd' }}
                        >
                            <option value="TRY">TRY</option>
                            <option value="USD">USD</option>
                            <option value="EUR">EUR</option>
                        </select>
                    </div>
                </div>

                {/* Sonuç Ekranı */}
                <div className="result-display" style={{
                    backgroundColor: 'var(--bg-light)',
                    padding: '15px',
                    borderRadius: '6px',
                    textAlign: 'center',
                    marginTop: '5px'
                }}>
                    {loading ? (
                        <span style={{ fontSize: '0.9rem', color: '#666' }}>Hesaplanıyor...</span>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                            <span style={{ fontSize: '0.9rem', color: '#666' }}>
                                {amount} {fromCurrency} =
                            </span>
                            <span style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary-color)' }}>
                                {convertedAmount?.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} {toCurrency}
                            </span>
                            <span style={{ fontSize: '0.75rem', color: '#999', marginTop: '5px' }}>
                                1 {fromCurrency} = {rate?.toFixed(4)} {toCurrency}
                            </span>
                        </div>
                    )}
                </div>

            </div>
        </div>
    );
}
