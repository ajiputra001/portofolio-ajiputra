import React, { useState, useEffect, useRef } from 'react';

const CommandPalette = ({ onNavigate }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [query, setQuery] = useState('');
    const [selectedIndex, setSelectedIndex] = useState(0);
    const overlayRef = useRef(null);
    const inputRef = useRef(null);

    const commandData = [
        { name: 'Navigasi: Beranda / Dashboard', category: 'Halaman', action: 'link', value: 'home', icon: 'fas fa-desktop', shortcut: 'G + H' },
        { name: 'Navigasi: Profil & Skill', category: 'Halaman', action: 'link', value: 'about', icon: 'fas fa-user-astronaut', shortcut: 'G + A' },
        { name: 'Navigasi: Galeri Proyek', category: 'Halaman', action: 'link', value: 'projects', icon: 'fas fa-rocket', shortcut: 'G + P' },
        { name: 'Navigasi: Pengalaman & Karir', category: 'Halaman', action: 'link', value: 'experience', icon: 'fas fa-history', shortcut: 'G + E' },
        { name: 'Navigasi: Hubungi Saya', category: 'Halaman', action: 'link', value: 'contact', icon: 'fas fa-paper-plane', shortcut: 'G + C' },
        
        { name: 'Proyek: Sistem Inventory Management', category: 'Proyek', action: 'anchor', value: 'project-inventory', icon: 'fas fa-boxes', shortcut: 'P + 1' },
        { name: 'Proyek: KirimInAja Shipping Aggregator', category: 'Proyek', action: 'anchor', value: 'project-kiriminaja', icon: 'fas fa-shipping-fast', shortcut: 'P + 2' },
        { name: 'Proyek: Cybersecurity & WiFi Hacking Toolkit', category: 'Proyek', action: 'anchor', value: 'project-cybersec', icon: 'fas fa-shield-alt', shortcut: 'P + 3' },
        { name: 'Proyek: GPS Vehicle Tracking (Traccar)', category: 'Proyek', action: 'anchor', value: 'project-gps', icon: 'fas fa-map-marked-alt', shortcut: 'P + 4' },
        { name: 'Proyek: Web Point of Sale (POS) System', category: 'Proyek', action: 'anchor', value: 'project-pos', icon: 'fas fa-cash-register', shortcut: 'P + 5' },
        { name: 'Proyek: Dealer Motor & CRM Management', category: 'Proyek', action: 'anchor', value: 'project-dealer', icon: 'fas fa-motorcycle', shortcut: 'P + 6' },
        { name: 'Proyek: NVR & CCTV Management Dashboard', category: 'Proyek', action: 'anchor', value: 'project-nvr', icon: 'fas fa-video', shortcut: 'P + 7' },
        { name: 'Proyek: E-Commerce Intelligence & Automation Platform', category: 'Proyek', action: 'anchor', value: 'project-scraper', icon: 'fas fa-robot', shortcut: 'P + 8' },
        { name: 'Proyek: Undangan Digital & RSVP Event', category: 'Proyek', action: 'anchor', value: 'project-undangan', icon: 'fas fa-envelope-open-text', shortcut: 'P + 9' },
        { name: 'Proyek: Studio Fotografi Gallery', category: 'Proyek', action: 'anchor', value: 'project-photografi', icon: 'fas fa-camera', shortcut: 'P + 10' },

        { name: 'Fitur: Nonaktifkan Efek Partikel Latar', category: 'Pengaturan', action: 'setting', value: 'toggle-particles', icon: 'fas fa-power-off', shortcut: 'T + P' }
    ];

    useEffect(() => {
        const handleKeyDown = (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                setIsOpen(prev => !prev);
            }
            if (e.key === 'Escape') {
                setIsOpen(false);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    useEffect(() => {
        if (isOpen) {
            setQuery('');
            setSelectedIndex(0);
            setTimeout(() => {
                if (inputRef.current) inputRef.current.focus();
            }, 50);
        }
    }, [isOpen]);

    const filteredCommands = commandData.filter(cmd => 
        cmd.name.toLowerCase().includes(query.toLowerCase()) ||
        cmd.category.toLowerCase().includes(query.toLowerCase())
    );

    const handleKeyDown = (e) => {
        if (filteredCommands.length === 0) return;

        if (e.key === 'ArrowDown') {
            e.preventDefault();
            setSelectedIndex(prev => (prev + 1) % filteredCommands.length);
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setSelectedIndex(prev => (prev - 1 + filteredCommands.length) % filteredCommands.length);
        } else if (e.key === 'Enter') {
            e.preventDefault();
            executeCommand(filteredCommands[selectedIndex]);
        }
    };

    const executeCommand = (cmd) => {
        setIsOpen(false);
        if (cmd.action === 'link') {
            onNavigate(cmd.value);
        } else if (cmd.action === 'anchor') {
            onNavigate('projects', cmd.value);
        } else if (cmd.action === 'setting') {
            if (cmd.value === 'toggle-particles') {
                const canvas = document.getElementById('particles-canvas');
                if (canvas) {
                    if (canvas.style.display === 'none') {
                        canvas.style.display = 'block';
                        alert('Efek partikel latar belakang AKTIF.');
                    } else {
                        canvas.style.display = 'none';
                        alert('Efek partikel latar belakang DEAKTIF.');
                    }
                }
            }
        }
    };

    if (!isOpen) return null;

    // Group items by category
    const categories = [...new Set(filteredCommands.map(cmd => cmd.category))];
    let flatIdx = 0;

    return (
        <div 
            className={`cmd-overlay ${isOpen ? 'active' : ''}`} 
            ref={overlayRef}
            onClick={(e) => { if (e.target === overlayRef.current) setIsOpen(false); }}
        >
            <div className="cmd-modal" onClick={(e) => e.stopPropagation()}>
                <div className="cmd-header">
                    <i className="fas fa-terminal"></i>
                    <input 
                        type="text" 
                        className="cmd-input" 
                        ref={inputRef}
                        value={query}
                        onChange={(e) => { setQuery(e.target.value); setSelectedIndex(0); }}
                        onKeyDown={handleKeyDown}
                        placeholder="Cari halaman, proyek, atau pintasan..." 
                        autoComplete="off"
                    />
                    <span className="cmd-esc" onClick={() => setIsOpen(false)} style={{ cursor: 'pointer' }}>ESC</span>
                </div>
                
                <div className="cmd-body">
                    {filteredCommands.length === 0 ? (
                        <div style={{ padding: '1.5rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.9rem;' }}>
                            Hasil tidak ditemukan untuk "{query}"
                        </div>
                    ) : (
                        categories.map(cat => {
                            const catCommands = filteredCommands.filter(cmd => cmd.category === cat);
                            return (
                                <div key={cat}>
                                    <div className="cmd-section-title">{cat}</div>
                                    <ul className="cmd-list">
                                        {catCommands.map(cmd => {
                                            const currentFlatIdx = flatIdx;
                                            flatIdx++;
                                            const isSelected = currentFlatIdx === selectedIndex;
                                            return (
                                                <li 
                                                    key={cmd.name}
                                                    className={`cmd-item ${isSelected ? 'selected' : ''}`}
                                                    onClick={() => executeCommand(cmd)}
                                                    onMouseEnter={() => setSelectedIndex(currentFlatIdx)}
                                                >
                                                    <div className="cmd-item-left">
                                                        <i className={cmd.icon}></i>
                                                        <span className="cmd-item-name">{cmd.name}</span>
                                                    </div>
                                                    <span className="cmd-item-shortcut">{cmd.shortcut}</span>
                                                </li>
                                            );
                                        })}
                                    </ul>
                                </div>
                            );
                        })
                    )}
                </div>
                
                <div className="cmd-footer">
                    <span>Pilih: <span className="cmd-footer-key">↑↓</span></span>
                    <span style={{ marginLeft: '10px' }}>Buka: <span className="cmd-footer-key">Enter</span></span>
                    <span style={{ marginLeft: '10px' }}>Tutup: <span className="cmd-footer-key">Esc</span></span>
                </div>
            </div>
        </div>
    );
};

export default CommandPalette;
