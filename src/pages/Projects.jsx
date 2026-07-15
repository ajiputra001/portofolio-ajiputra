import React, { useState, useEffect } from 'react';
import useTilt from '../hooks/useTilt';

// Local ProjectCard component to cleanly useuseTilt internally
const ProjectCard = ({ project }) => {
    const cardRef = useTilt(10);

    return (
        <div 
            className="project-card glass-card" 
            data-category={project.category} 
            id={project.id}
            ref={cardRef}
        >
            <div className="project-card-header">
                <div className="project-card-icon"><i className={project.icon}></i></div>
                <div className="project-card-links">
                    {project.github && (
                        <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-card-link" title="Source Code">
                            <i className="fab fa-github"></i>
                        </a>
                    )}
                    {project.demo && (
                        <a href={project.demo} className="project-card-link" title="Demo Live">
                            <i className="fas fa-external-link-alt"></i>
                        </a>
                    )}
                </div>
            </div>
            <div className="project-card-body">
                <h4 className="project-card-title">{project.title}</h4>
                <p className="project-card-desc">{project.desc}</p>
                <div className="project-card-tags">
                    {project.tags.map(tag => (
                        <span key={tag} className="project-card-tag">{tag}</span>
                    ))}
                </div>
            </div>
        </div>
    );
};

const Projects = ({ activeAnchor }) => {
    const [filter, setFilter] = useState('all');

    const projectData = [
        {
            id: 'project-inventory',
            title: 'Sistem Inventory Management',
            icon: 'fas fa-boxes',
            category: 'web',
            github: 'https://github.com/ajiputra001',
            demo: '#',
            desc: 'Aplikasi manajemen stok gudang terintegrasi QR & Barcode generator otomatis, log mutasi barang (masuk/keluar), dashboard metrik, dan integrasi kurir.',
            tags: ['Vue 3', 'Node.js', 'Express', 'MySQL']
        },
        {
            id: 'project-kiriminaja',
            title: 'KirimInAja Shipping Gateway',
            icon: 'fas fa-shipping-fast',
            category: 'web',
            github: 'https://github.com/ajiputra001',
            desc: 'Modul integrasi API aggregator pengiriman KirimInAja untuk pencarian tarif ongkos kirim multiekspedisi dinamis, lookup nomor resi, dan pembuatan waybill pengiriman.',
            tags: ['Axios', 'Restful API', 'Vue 3']
        },
        {
            id: 'project-cybersec',
            title: 'Cybersecurity & Pentesting Toolkit',
            icon: 'fas fa-shield-alt',
            category: 'net',
            github: 'https://github.com/ajiputra001',
            desc: 'Sekumpulan skrip otomatisasi audit keamanan jaringan nirkabel (WiFi WPA/WPA2), de-autentikasi target, serta utilitas pelacakan koordinat fiktif perangkat seluler.',
            tags: ['Python', 'Bash', 'Aircrack', 'Linux']
        },
        {
            id: 'project-gps',
            title: 'GPS Vehicle Tracking (Traccar)',
            icon: 'fas fa-map-marked-alt',
            category: 'net',
            demo: '#',
            desc: 'Sistem pelacakan dan telemetri lokasi armada kendaraan logistik secara real-time yang terhubung ke server gateway GPS Traccar. Dilengkapi visualisasi Maps.',
            tags: ['Traccar API', 'LeafletJS', 'Node.js']
        },
        {
            id: 'project-pos',
            title: 'Web Point of Sale (POS) System',
            icon: 'fas fa-cash-register',
            category: 'web',
            github: 'https://github.com/ajiputra001',
            desc: 'Aplikasi mesin kasir ritel offline-first. Memiliki manajemen keranjang belanja cepat, cetak struk via thermal printer, diskon dinamis, dan laporan transaksi offline.',
            tags: ['HTML5 / CSS3', 'Vanilla JS', 'LocalStorage']
        },
        {
            id: 'project-dealer',
            title: 'Dealer Motor & CRM System',
            icon: 'fas fa-motorcycle',
            category: 'web',
            demo: '#',
            desc: 'Aplikasi internal dealer motor yang mengelola data inventaris motor baru/bekas, modul simulasi angsuran kredit multifinance, serta registrasi pemesanan (SPK).',
            tags: ['PHP', 'Laravel', 'MySQL', 'Chart.js']
        },
        {
            id: 'project-nvr',
            title: 'NVR & CCTV Management Portal',
            icon: 'fas fa-video',
            category: 'net',
            github: 'https://github.com/ajiputra001',
            desc: 'Dashboard monitoring IP Camera terpusat. Mengkonversi stream RTSP lokal ke format web HLS secara efisien, serta mengelola status penyimpanan disk perekam video.',
            tags: ['NodeFFmpeg', 'RTSP Gateway', 'Docker']
        },
        {
            id: 'project-scraper',
            title: 'E-Commerce Intelligence & Automation Platform',
            icon: 'fas fa-robot',
            category: 'auto',
            github: 'https://github.com/ajiputra001',
            desc: 'Program bot scraping e-commerce untuk memonitor harga kompetitor harian. Dilengkapi penjadwalan otomatis dan alert notifikasi instan via Bot Telegram.',
            tags: ['Python', 'BeautifulSoup', 'Telegram API', 'Cronjob']
        },
        {
            id: 'project-undangan',
            title: 'Digital Invitation & RSVP System',
            icon: 'fas fa-envelope-open-text',
            category: 'web',
            demo: '#',
            desc: 'Website undangan pernikahan digital interaktif dengan background music player, pelacak kehadiran tamu (RSVP) real-time, peta lokasi acara, dan kolom ucapan.',
            tags: ['HTML5 / CSS3', 'JavaScript', 'Supabase DB']
        },
        {
            id: 'project-photografi',
            title: 'Studio Fotografi Gallery & Booking',
            icon: 'fas fa-camera',
            category: 'web',
            github: 'https://github.com/ajiputra001',
            desc: 'Website katalog studio foto dengan gallery interaktif (Masonry Grid), sistem pemesanan paket foto, dan kalender penjadwalan booking slot kosong.',
            tags: ['CSS Grid', 'Lightbox JS', 'EmailJS']
        }
    ];

    useEffect(() => {
        if (activeAnchor) {
            const el = document.getElementById(activeAnchor);
            if (el) {
                setTimeout(() => {
                    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    el.style.boxShadow = '0 0 30px rgba(0, 240, 255, 0.4), 0 0 15px rgba(189, 0, 255, 0.3)';
                    el.style.borderColor = 'var(--color-cyan)';
                    setTimeout(() => {
                        el.style.boxShadow = '';
                        el.style.borderColor = '';
                    }, 3000);
                }, 400);
            }
        }
    }, [activeAnchor]);

    const filteredProjects = projectData.filter(proj => 
        filter === 'all' || proj.category === filter
    );

    return (
        <section id="projects-sec">
            <div className="container">
                <div className="section-header">
                    <span className="section-tag">02 // PORTFOLIO SHOWROOM</span>
                    <h2 className="section-title">Galeri <span>Proyek</span></h2>
                    <p className="section-subtitle">Menjelajahi hasil karya pengembangan perangkat lunak, sistem jaringan, dan otomasi server.</p>
                </div>

                {/* Filter Controls */}
                <div className="projects-filter-bar" id="filters-container">
                    <button 
                        className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
                        onClick={() => setFilter('all')}
                    >
                        Semua Kategori
                    </button>
                    <button 
                        className={`filter-btn ${filter === 'web' ? 'active' : ''}`}
                        onClick={() => setFilter('web')}
                    >
                        Web App
                    </button>
                    <button 
                        className={`filter-btn ${filter === 'auto' ? 'active' : ''}`}
                        onClick={() => setFilter('auto')}
                    >
                        Otomatisasi / Bot
                    </button>
                    <button 
                        className={`filter-btn ${filter === 'net' ? 'active' : ''}`}
                        onClick={() => setFilter('net')}
                    >
                        Jaringan & IoT
                    </button>
                </div>

                {/* Projects Grid */}
                <div className="projects-grid" id="projects-showroom">
                    {filteredProjects.map(project => (
                        <ProjectCard key={project.id} project={project} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
