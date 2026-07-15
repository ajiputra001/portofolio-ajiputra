import React from 'react';
import Telemetry from '../components/Telemetry';
import useTilt from '../hooks/useTilt';

const Home = ({ onNavigate }) => {
    const tiltProjectsRef = useTilt(12);
    const tiltStackRef = useTilt(12);
    const tiltUptimeRef = useTilt(12);

    return (
        <section className="hero-wrapper" id="hero-sec">
            <div className="container">
                <div className="hero-grid">
                    
                    {/* Left Column: Info Texts */}
                    <div className="hero-info">
                        <h3>&gt; Hello, World. I am</h3>
                        <h1 className="glitch" data-text="AGUNG MAULANA">AGUNG <span>MAULANA</span></h1>
                        <p>
                            A passionate <strong>Full-Stack Web Developer & Network Automation Engineer</strong> specialized in building premium web infrastructures, router automation modules, IoT telemetry systems, and protected cloud architectures.
                        </p>
                        
                        <div className="hero-btns">
                            <button onClick={() => onNavigate('projects')} className="btn btn-primary" id="hero-btn-projects">
                                <i className="fas fa-rocket"></i> Lihat Proyek
                            </button>
                            <button onClick={() => onNavigate('contact')} className="btn btn-secondary" id="hero-btn-contact">
                                <i className="fas fa-paper-plane"></i> Hubungi Saya
                            </button>
                        </div>
                        
                        <div className="hero-shortcut-hint">
                            <span>Pintasan Cepat:</span>
                            <kbd>Ctrl + K</kbd>
                            <span>untuk membuka Command Palette</span>
                        </div>

                        {/* Quick Stats Grid */}
                        <div className="hero-stats">
                            <div className="stat-item glass-card" id="stat-projects" ref={tiltProjectsRef}>
                                <div className="stat-val highlight">10+</div>
                                <div className="stat-label">Proyek Inti</div>
                            </div>
                            <div className="stat-item glass-card" id="stat-stack" ref={tiltStackRef}>
                                <div className="stat-val">5+</div>
                                <div className="stat-label">Core Tech Stack</div>
                            </div>
                            <div className="stat-item glass-card" id="stat-uptime" ref={tiltUptimeRef}>
                                <div className="stat-val highlight">99.9%</div>
                                <div className="stat-label">Sistem Uptime</div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Console Widget */}
                    <div className="hero-console" id="console-widget">
                        <Telemetry />
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Home;
