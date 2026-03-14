"use client";

import { useState } from 'react';
import { Filter, X } from 'lucide-react';

export default function ResponsiveSidebar({ children }: { children: React.ReactNode }) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <div className="mobile-filter-toggle">
                <button
                    className="btn btn-primary"
                    onClick={() => setIsOpen(!isOpen)}
                    style={{
                        width: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '10px',
                        marginBottom: '20px'
                    }}
                >
                    {isOpen ? <X size={20} /> : <Filter size={20} />}
                    {isOpen ? 'Filtreleri Gizle' : 'Detaylı Filtre & Araçlar'}
                </button>
            </div>

            <aside className={`listings-sidebar ${isOpen ? 'active' : ''}`}>
                {children}
            </aside>
        </>
    );
}
