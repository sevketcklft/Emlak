"use client";

import { Home, Briefcase, MapPin, Building2, Palmtree, Building } from 'lucide-react';
import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function CategorySection() {
  const [stats, setStats] = useState<Record<string, number>>({});

  useEffect(() => {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';
    fetch(`${apiUrl}/listings/stats`)
      .then(res => res.ok ? res.json() : {})
      .then(data => setStats(data))
      .catch(console.error);
  }, []);

  const categories = [
    { name: 'Konut', code: 'konut', count: stats['Konut'] || 0, icon: <Home size={32} strokeWidth={1.5} /> },
    { name: 'İşyeri', code: 'isyeri', count: stats['İşyeri'] || 0, icon: <Briefcase size={32} strokeWidth={1.5} /> },
    { name: 'Arsa', code: 'arsa', count: stats['Arsa'] || 0, icon: <MapPin size={32} strokeWidth={1.5} /> },
    { name: 'Bina', code: 'bina', count: stats['Bina'] || 0, icon: <Building2 size={32} strokeWidth={1.5} /> },
    { name: 'Devremülk', code: 'devremulk', count: stats['Devremülk'] || 0, icon: <Palmtree size={32} strokeWidth={1.5} /> },
    { name: 'Turistik Tesis', code: 'turistik-tesis', count: stats['Turistik Tesis'] || 0, icon: <Building size={32} strokeWidth={1.5} /> },
  ];

  return (
    <section className="category-section">
      <div className="container">
        <div className="category-grid">
          {categories.map((cat) => (
            <Link href={`/ilanlar?cat=${cat.code}`} key={cat.name} className="category-card" style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className="category-icon-wrapper">
                {cat.icon}
              </div>
              <h3>{cat.name}</h3>
              <span className="listing-count">{cat.count} İlan</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
