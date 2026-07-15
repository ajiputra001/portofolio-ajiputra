import React, { useState, useEffect } from 'react';
import useTilt from '../hooks/useTilt';

const About = () => {
    const tiltNameRef = useTilt(10);
    const tiltRoleRef = useTilt(10);
    const tiltLocRef = useTilt(10);
    const tiltMailRef = useTilt(10);

    const [animated, setAnimated] = useState(false);
    const [imgError, setImgError] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setAnimated(true);
        }, 300);
        return () => clearTimeout(timer);
    }, []);

    const skillData = {
        frontend: [
            { name: 'HTML5 & CSS3 (Glassmorphism)', percent: 95 },
            { name: 'JavaScript ES6+ (Vanilla / Logic)', percent: 90 },
            { name: 'Vue.js 3 / Vite Framework', percent: 85 }
        ],
        backend: [
            { name: 'Node.js / Express API', percent: 88 },
            { name: 'Python / Automated Processing', percent: 80 },
            { name: 'Relational MySQL / Supabase', percent: 85 }
        ],
        network: [
            { name: 'MikroTik RouterOS (Routing/QoS)', percent: 90 },
            { name: 'Firmware Linux OpenWRT Modding', percent: 85 },
            { name: 'Linux Admin / Pen-Testing Shells', percent: 78 }
        ]
    };

    return (
        <section id="about-sec">
            <div className="container">
                <div className="section-header">
                    <span className="section-tag">01 // ABOUT ME</span>
                    <h2 class="section-title">Tentang <span>Saya</span></h2>
                    <p class="section-subtitle">Mengenal lebih dekat visi, latar belakang, dan spesifikasi keahlian teknis saya.</p>
                </div>
                
                <div className="about-grid">
                    
                    {/* Left Column: Glowing Avatar */}
                    <div className="about-img-container">
                        <div className="about-img-frame glass-card">
                            {!imgError ? (
                                <img 
                                    src="/avatar.jpg" 
                                    alt="Agung Maulana" 
                                    onError={() => setImgError(true)}
                                    style={{ 
                                        width: '75%', 
                                        height: '75%', 
                                        borderRadius: '50%', 
                                        objectFit: 'cover', 
                                        border: '2px solid var(--color-cyan)', 
                                        boxShadow: 'var(--cyan-glow)' 
                                    }}
                                />
                            ) : (
                                <div className="about-avatar-fallback">AM</div>
                            )}
                            <div className="about-img-decor">
                                <div className="about-img-corner top-left"></div>
                                <div className="about-img-corner top-right"></div>
                                <div className="about-img-corner bottom-left"></div>
                                <div className="about-img-corner bottom-right"></div>
                            </div>
                        </div>
                    </div>
                    
                    {/* Right Column: Bio details */}
                    <div className="about-bio">
                        <p>
                            Halo! Saya <strong>Agung Maulana</strong>. Saya adalah seorang developer multidisiplin yang memadukan keahlian pengembangan aplikasi web modern dengan otomasi infrastruktur jaringan dan cyber security. 
                        </p>
                        <p>
                            Sejak awal berkarir di dunia IT, saya berfokus pada pembangunan sistem yang efisien dan otomatis. Dari merakit arsitektur frontend dengan Vue 3 hingga merancang microservices backend Express.js. Saya percaya bahwa integrasi antara software yang tangguh dan jaringan yang andal adalah kunci kesuksesan ekosistem digital masa kini.
                        </p>
                        <p>
                            Selain ngoding web, saya sangat gemar bereksperimen dengan perangkat keras jaringan seperti MikroTik (QoS, Load Balancing, VPN) dan custom compile OS OpenWRT untuk optimalisasi router lokal.
                        </p>
                        
                        {/* Bio Grid Cards */}
                        <div className="about-details-grid">
                            <div className="about-detail-item glass-card" id="detail-name" ref={tiltNameRef}>
                                <div className="about-detail-icon"><i className="fas fa-id-card"></i></div>
                                <div className="about-detail-info">
                                    <div className="about-detail-label">Nama Lengkap</div>
                                    <div className="about-detail-val">Agung Maulana</div>
                                </div>
                            </div>
                            <div className="about-detail-item glass-card" id="detail-role" ref={tiltRoleRef}>
                                <div className="about-detail-icon"><i className="fas fa-briefcase"></i></div>
                                <div className="about-detail-info">
                                    <div className="about-detail-label">Spesialisasi</div>
                                    <div className="about-detail-val">Full-Stack & Automasi</div>
                                </div>
                            </div>
                            <div className="about-detail-item glass-card" id="detail-loc" ref={tiltLocRef}>
                                <div className="about-detail-icon"><i className="fas fa-map-marker-alt"></i></div>
                                <div className="about-detail-info">
                                    <div className="about-detail-label">Lokasi</div>
                                    <div className="about-detail-val">Bandung Barat, ID</div>
                                </div>
                            </div>
                            <div className="about-detail-item glass-card" id="detail-mail" ref={tiltMailRef}>
                                <div className="about-detail-icon"><i className="fas fa-envelope"></i></div>
                                <div className="about-detail-info">
                                    <div className="about-detail-label">Surel</div>
                                    <div className="about-detail-val">ajiputradev@gmail.com</div>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>

                {/* Skills Segment */}
                <div className="skills-container">
                    <h3 className="skills-title">&gt; Keterampilan Inti Sistem & Pemrograman</h3>
                    
                    <div className="skills-grid">
                        
                        {/* Category: Frontend */}
                        <div className="skill-category glass-card" id="skill-cat-front">
                            <h4 className="skill-cat-title"><i className="fas fa-laptop-code"></i> Frontend Web</h4>
                            <div className="skill-items">
                                {skillData.frontend.map(skill => (
                                    <div className="skill-bar-wrapper" key={skill.name}>
                                        <div className="skill-info">
                                            <span className="skill-name">{skill.name}</span>
                                            <span className="skill-percent">
                                                {animated ? `${skill.percent}%` : '0%'}
                                            </span>
                                        </div>
                                        <div className="skill-progress-bg">
                                            <div 
                                                className="skill-progress-bar" 
                                                style={{ width: animated ? `${skill.percent}%` : '0%' }}
                                            ></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Category: Backend */}
                        <div className="skill-category glass-card" id="skill-cat-back">
                            <h4 className="skill-cat-title"><i className="fas fa-server"></i> Backend & Database</h4>
                            <div className="skill-items">
                                {skillData.backend.map(skill => (
                                    <div className="skill-bar-wrapper" key={skill.name}>
                                        <div className="skill-info">
                                            <span className="skill-name">{skill.name}</span>
                                            <span className="skill-percent">
                                                {animated ? `${skill.percent}%` : '0%'}
                                            </span>
                                        </div>
                                        <div className="skill-progress-bg">
                                            <div 
                                                className="skill-progress-bar" 
                                                style={{ width: animated ? `${skill.percent}%` : '0%' }}
                                            ></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Category: Network */}
                        <div className="skill-category glass-card" id="skill-cat-net">
                            <h4 className="skill-cat-title"><i className="fas fa-shield-alt"></i> Jaringan & Keamanan</h4>
                            <div className="skill-items">
                                {skillData.network.map(skill => (
                                    <div className="skill-bar-wrapper" key={skill.name}>
                                        <div className="skill-info">
                                            <span className="skill-name">{skill.name}</span>
                                            <span className="skill-percent">
                                                {animated ? `${skill.percent}%` : '0%'}
                                            </span>
                                        </div>
                                        <div className="skill-progress-bg">
                                            <div 
                                                className="skill-progress-bar" 
                                                style={{ width: animated ? `${skill.percent}%` : '0%' }}
                                            ></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
