import React, { useState, useEffect } from 'react';

const Header = ({ currentPage, setCurrentPage, onPageTransition }) => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleNavigate = (page) => {
        setIsMenuOpen(false);
        if (currentPage === page) return;
        onPageTransition(page);
    };

    return (
        <header className={isScrolled ? 'scrolled' : ''}>
            <div className="nav-container">
                <button onClick={() => handleNavigate('home')} className="logo" style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                    AM<span>DEV</span><div className="logo-dot"></div>
                </button>
                
                <div className="menu-toggle" id="mobile-menu" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                    <i className={isMenuOpen ? "fas fa-times" : "fas fa-bars"}></i>
                </div>
                
                <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`} id="nav-menu">
                    <li>
                        <button 
                            onClick={() => handleNavigate('home')} 
                            className={currentPage === 'home' ? 'active' : ''}
                        >
                            Beranda
                        </button>
                    </li>
                    <li>
                        <button 
                            onClick={() => handleNavigate('about')} 
                            className={currentPage === 'about' ? 'active' : ''}
                        >
                            Profil
                        </button>
                    </li>
                    <li>
                        <button 
                            onClick={() => handleNavigate('projects')} 
                            className={currentPage === 'projects' ? 'active' : ''}
                        >
                            Proyek
                        </button>
                    </li>
                    <li>
                        <button 
                            onClick={() => handleNavigate('experience')} 
                            className={currentPage === 'experience' ? 'active' : ''}
                        >
                            Pengalaman
                        </button>
                    </li>
                    <li>
                        <button 
                            onClick={() => handleNavigate('contact')} 
                            className={currentPage === 'contact' ? 'active' : ''}
                        >
                            Kontak
                        </button>
                    </li>
                </ul>
            </div>
        </header>
    );
};

export default Header;
