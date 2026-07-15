import React from 'react';
import useTilt from '../hooks/useTilt';

const TimelineCard = ({ role, company, period, children }) => {
    const cardRef = useTilt(8);

    return (
        <div className="timeline-item">
            <span className="timeline-badge">{period}</span>
            <div className="timeline-card glass-card" ref={cardRef}>
                <div className="timeline-card-header">
                    <h3 className="timeline-role">{role}</h3>
                    <div className="timeline-company">{company}</div>
                </div>
                <div className="timeline-desc">
                    {children}
                </div>
            </div>
        </div>
    );
};

const CertCard = ({ title, issuer, idText, iconClass }) => {
    const cardRef = useTilt(10);

    return (
        <div className="cert-card glass-card" ref={cardRef}>
            <div className="cert-icon"><i className={iconClass}></i></div>
            <div className="cert-info">
                <h4>{title}</h4>
                <div className="cert-issuer">{issuer}</div>
                <div className="cert-date">{idText}</div>
            </div>
        </div>
    );
};

const Experience = () => {
    return (
        <section id="experience-sec">
            <div className="container">
                <div className="section-header">
                    <span className="section-tag">03 // PROFESSIONAL TIMELINE</span>
                    <h2 className="section-title">Riwayat <span>Karir</span></h2>
                    <p className="section-subtitle">Perjalanan karir, peran pekerjaan, dan kontribusi proyek industri yang pernah saya lakukan.</p>
                </div>

                {/* Timeline */}
                <div className="experience-layout">
                    <div className="timeline">
                        
                        <TimelineCard 
                            role="Full-Stack Developer & Network Specialist"
                            company="> Kontraktor Independen / Freelancer"
                            period="2024 — SEKARANG"
                        >
                            <p>Mengembangkan dan memelihara aplikasi web terintegrasi serta setup infrastruktur jaringan lokal untuk klien bisnis:</p>
                            <ul>
                                <li>Merancang Sistem Inventory Management berbasis Vue 3 dan Express API dengan fitur barcode/QR dan shipping integrator KirimInAja.</li>
                                <li>Melakukan instalasi router MikroTik, optimalisasi bandwidth QoS, load balancing dual-WAN, dan konfigurasi VPN inter-koneksi kantor cabang.</li>
                                <li>Membangun bot otomatisasi server log (WhatsApp & Telegram) untuk deteksi cepat terjadinya anomali jaringan.</li>
                                <li>Mendeploy sistem CCTV terpusat dengan RTSP stream converting ke web view menggunakan FFmpeg.</li>
                            </ul>
                        </TimelineCard>

                        <TimelineCard 
                            role="IT Support & Network Engineer Assistant"
                            company="> Agensi Infrastruktur Teknologi Lokal"
                            period="2022 — 2024"
                        >
                            <p>Membantu tim senior dalam melakukan instalasi, administrasi, dan pemecahan masalah jaringan kantor dan server:</p>
                            <ul>
                                <li>Melakukan kompilasi custom OS OpenWRT untuk modifikasi router mini, meningkatkan daya pancar sinyal, dan bypass konektivitas internet.</li>
                                <li>Membantu proses hardening server Linux Ubuntu, pengaturan firewall iptables, dan setup reverse proxy Nginx.</li>
                                <li>Mengimplementasikan monitoring status server menggunakan platform Zabbix terintegrasi visualisasi dashboard Grafana.</li>
                                <li>Mengaudit celah keamanan WiFi lokal dengan teknik penetrasi nirkabel terkontrol.</li>
                            </ul>
                        </TimelineCard>

                    </div>
                </div>

                {/* Certifications Sub-Section */}
                <div className="certs-container">
                    <h3 className="skills-title" style={{ textAlign: 'center', marginBottom: '3rem' }}>
                        &gt; Lisensi & Sertifikasi Kompetensi
                    </h3>
                    
                    <div className="certs-grid">
                        <CertCard 
                            title="MikroTik Certified Network Associate (MTCNA)"
                            issuer="> MikroTik Latvia"
                            idText="Lisensi ID: 2503MTCN892 — Berlaku s/d 2028"
                            iconClass="fas fa-server"
                        />
                        <CertCard 
                            title="Fortinet Certified Fundamentals (FCF) - Security"
                            issuer="> Fortinet Training Academy"
                            idText="Lisensi ID: FCF-883719 — Berlaku s/d 2027"
                            iconClass="fas fa-shield-alt"
                        />
                        <CertCard 
                            title="Responsive Web Design Certification"
                            issuer="> freeCodeCamp.org"
                            idText="Verifikasi Online ID: fcc-web-9923841"
                            iconClass="fas fa-laptop-code"
                        />
                        <CertCard 
                            title="IT Automation with Python Professional"
                            issuer="> Google Certificate (Coursera)"
                            idText="Verifikasi ID: GOOG-PY-AUTO-912A"
                            iconClass="fas fa-robot"
                        />
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Experience;
