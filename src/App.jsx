import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import CanvasParticles from './components/CanvasParticles';
import CommandPalette from './components/CommandPalette';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import Experience from './pages/Experience';
import Contact from './pages/Contact';

const App = () => {
    const [currentPage, setCurrentPage] = useState('home');
    const [activeAnchor, setActiveAnchor] = useState(null);
    const [pageLoaded, setPageLoaded] = useState(false);

    // Initial page load trigger
    useEffect(() => {
        const timer = setTimeout(() => {
            setPageLoaded(true);
        }, 500);
        return () => clearTimeout(timer);
    }, []);

    // Elegant SPA page transitions
    const handleNavigate = (targetPage, anchor = null) => {
        setPageLoaded(false);
        setTimeout(() => {
            setCurrentPage(targetPage);
            setActiveAnchor(anchor);
            setPageLoaded(true);
            window.scrollTo({ top: 0, behavior: 'instant' });
        }, 400); // matches transition opacity animation duration
    };

    const renderPage = () => {
        switch (currentPage) {
            case 'home':
                return <Home onNavigate={handleNavigate} />;
            case 'about':
                return <About />;
            case 'projects':
                return <Projects activeAnchor={activeAnchor} />;
            case 'experience':
                return <Experience />;
            case 'contact':
                return <Contact />;
            default:
                return <Home onNavigate={handleNavigate} />;
        }
    };

    return (
        <>
            {/* Background Canvas Particles */}
            <CanvasParticles />

            {/* Transition Loader overlay */}
            <div className={`page-transition ${pageLoaded ? 'loaded' : ''}`}>
                <div className="loader-spinner"></div>
            </div>

            {/* Navigation Header */}
            <Header 
                currentPage={currentPage} 
                setCurrentPage={setCurrentPage} 
                onPageTransition={handleNavigate}
            />

            {/* Active Content Frame */}
            <main style={{ minHeight: '85vh', display: 'flex', flexDirection: 'column' }}>
                {renderPage()}
            </main>

            {/* Command Palette trigger menu */}
            <CommandPalette onNavigate={handleNavigate} />

            {/* Footer Credits */}
            <Footer />
        </>
    );
};

export default App;
