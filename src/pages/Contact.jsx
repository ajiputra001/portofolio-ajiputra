import React, { useState } from 'react';
import useTilt from '../hooks/useTilt';

const Contact = () => {
    const sidebarTiltRef = useTilt(8);
    const formTiltRef = useTilt(5);

    // Form states
    const [name, setName] = useState('');
    const [contact, setContact] = useState('');
    const [service, setService] = useState('Web App Development');
    const [message, setMessage] = useState('');

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [logs, setLogs] = useState([]);
    const [showLogs, setShowLogs] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setShowLogs(true);
        setLogs([]);

        const transmissionLogs = [
            { text: '> [sys] Menghubungkan ke secure gateway node...', color: '#64748b' },
            { text: '> [sys] Enkripsi paket payload AES-256... [OK]', color: '#64748b' },
            { text: `> [payload] Mengirim data kategori: ${service}`, color: 'var(--color-cyan)' },
            { text: '> [gateway] Menyampaikan pesan via API... [OK]', color: '#bd00ff' },
            { text: `> [sys] Sukses! Transmisi terkirim. Terima kasih, ${name}. Kami akan segera menghubungi Anda.`, color: '#10b981' }
        ];

        let idx = 0;
        const printNextLog = () => {
            if (idx < transmissionLogs.length) {
                const currentLog = transmissionLogs[idx];
                setLogs(prev => [...prev, currentLog]);
                idx++;
                setTimeout(printNextLog, 400);
            } else {
                setIsSubmitting(false);
                setName('');
                setContact('');
                setMessage('');
            }
        };

        printNextLog();
    };

    return (
        <section id="contact-sec">
            <div className="container">
                <div className="section-header">
                    <span className="section-tag">04 // COMMUNICATIONS PORT</span>
                    <h2 className="section-title">Mari <span>Terhubung</span></h2>
                    <p className="section-subtitle">Punya proyek menarik, kebutuhan konfigurasi jaringan, atau sekedar ingin menyapa? Kirimkan pesan di bawah ini.</p>
                </div>

                <div className="contact-grid">
                    
                    {/* Left Column: Sidebar Details */}
                    <div className="contact-sidebar">
                        <div className="contact-card-info glass-card" id="contact-details" ref={sidebarTiltRef}>
                            <h3>Saluran Informasi</h3>
                            <p>Saya selalu terbuka untuk mendiskusikan peluang kolaborasi, kontrak freelance baru, setup jaringan MikroTik, atau sistem otomatisasi bot.</p>
                            
                            <div className="contact-methods">
                                {/* Telegram */}
                                <div className="contact-method-item" id="method-tg">
                                    <div className="contact-method-icon"><i className="fab fa-telegram-plane"></i></div>
                                    <div className="contact-method-details">
                                        <h5>Telegram</h5>
                                        <a href="https://t.me/AjiPutra001" target="_blank" rel="noopener noreferrer">@AjiPutra001</a>
                                    </div>
                                </div>

                                {/* WhatsApp */}
                                <div className="contact-method-item" id="method-wa">
                                    <div className="contact-method-icon"><i className="fab fa-whatsapp"></i></div>
                                    <div className="contact-method-details">
                                        <h5>WhatsApp</h5>
                                        <a href="https://wa.me/6285641858425" target="_blank" rel="noopener noreferrer">085641858425</a>
                                    </div>
                                </div>
                                
                                {/* Email */}
                                <div className="contact-method-item" id="method-mail">
                                    <div className="contact-method-icon"><i className="fas fa-envelope"></i></div>
                                    <div className="contact-method-details">
                                        <h5>Surel Resmi</h5>
                                        <a href="mailto:ajiputradev@gmail.com">ajiputradev@gmail.com</a>
                                    </div>
                                </div>
                                
                                {/* Lokasi */}
                                <div className="contact-method-item" id="method-loc">
                                    <div className="contact-method-icon"><i className="fas fa-map-marker-alt"></i></div>
                                    <div className="contact-method-details">
                                        <h5>Domisili</h5>
                                        <span>Bandung Barat, Jawa Barat</span>
                                    </div>
                                </div>
                            </div>

                            {/* Social Buttons */}
                            <div className="contact-socials">
                                <a href="https://github.com/ajiputra001" target="_blank" rel="noopener noreferrer" className="social-icon-btn">
                                    <i className="fab fa-github"></i>
                                </a>
                                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-icon-btn">
                                    <i className="fab fa-linkedin-in"></i>
                                </a>
                                <a href="https://t.me/AjiPutra001" target="_blank" rel="noopener noreferrer" className="social-icon-btn">
                                    <i className="fab fa-telegram"></i>
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Contact Form */}
                    <div className="contact-form-wrapper">
                        <div className="tg-form-card glass-card" ref={formTiltRef}>
                            <h3><i className="fas fa-terminal"></i> Terminal Transmisi</h3>
                            
                            <form id="contact-form" onSubmit={handleSubmit}>
                                {/* Name */}
                                <div className="form-group">
                                    <label htmlFor="name-input">NAMA PENGIRIM (NAME)</label>
                                    <input 
                                        type="text" 
                                        id="name-input" 
                                        className="form-control" 
                                        placeholder="Masukkan nama Anda..." 
                                        required 
                                        autoComplete="off"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                    />
                                </div>
                                
                                {/* Email / Telegram */}
                                <div className="form-group">
                                    <label htmlFor="contact-input">KONTAK BALIK (EMAIL / TELEGRAM)</label>
                                    <input 
                                        type="text" 
                                        id="contact-input" 
                                        className="form-control" 
                                        placeholder="Surel atau username Telegram..." 
                                        required 
                                        autoComplete="off"
                                        value={contact}
                                        onChange={(e) => setContact(e.target.value)}
                                    />
                                </div>
                                
                                {/* Category */}
                                <div className="form-group">
                                    <label htmlFor="service-input">KATEGORI LAYANAN (PROJECT TYPE)</label>
                                    <select 
                                        id="service-input" 
                                        className="form-control" 
                                        style={{ backgroundColor: 'var(--bg-primary)' }}
                                        value={service}
                                        onChange={(e) => setService(e.target.value)}
                                    >
                                        <option value="Web App Development">Pengembangan Aplikasi Web (Vue/Express)</option>
                                        <option value="Network Optimization">Konfigurasi Jaringan & Router (MikroTik/OpenWRT)</option>
                                        <option value="Bot Automation">Otomatisasi Bot (Telegram / Scraper)</option>
                                        <option value="Cyber Security Audit">Audit Keamanan & Pen-testing</option>
                                        <option value="Other Project">Lainnya / Kolaborasi</option>
                                    </select>
                                </div>
                                
                                {/* Message */}
                                <div className="form-group">
                                    <label htmlFor="msg-input">DESKRIPSI KEBUTUHAN (MESSAGE PAYLOAD)</label>
                                    <textarea 
                                        id="msg-input" 
                                        className="form-control" 
                                        placeholder="Tulis rincian pesan Anda di sini..." 
                                        required
                                        value={message}
                                        onChange={(e) => setMessage(e.target.value)}
                                    ></textarea>
                                </div>
                                
                                <button 
                                    type="submit" 
                                    className="btn btn-primary" 
                                    style={{ width: '100%' }} 
                                    disabled={isSubmitting}
                                >
                                    {isSubmitting ? (
                                        <>
                                            <i className="fas fa-sync-alt fa-spin"></i> Mentransmisikan...
                                        </>
                                    ) : (
                                        <>
                                            <i className="fas fa-paper-plane"></i> Kirim Transmisi Aman
                                        </>
                                    )}
                                </button>
                                
                                {/* Status Terminal logs */}
                                {showLogs && (
                                    <div id="form-status-logs" className="form-status" style={{ display: 'block' }}>
                                        {logs.map((log, index) => (
                                            <div key={index} style={{ color: log.color, marginBottom: '4px' }}>
                                                {log.text}
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </form>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Contact;
