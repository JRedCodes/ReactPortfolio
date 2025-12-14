import React, { useState, useEffect } from "react";

export default function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState("home");

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
            
            // Update active section based on scroll position
            const sections = ['home', 'about-me-section', 'contact'];
            const current = sections.find(section => {
                const element = document.getElementById(section) || 
                                 document.querySelector(`.${section}`);
                if (element) {
                    const rect = element.getBoundingClientRect();
                    return rect.top <= 100 && rect.bottom >= 100;
                }
                return false;
            });
            if (current) setActiveSection(current);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleNavClick = (e, targetId) => {
        e.preventDefault();
        setIsMobileMenuOpen(false);
        const element = document.getElementById(targetId) || 
                       document.querySelector(`.${targetId}`) ||
                       document.querySelector(`#${targetId}`);
        if (element) {
            const offset = 80;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - offset;
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    };

    return (
        <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
            <nav className="nav-container">
                <a 
                    href="#home" 
                    className="logo"
                    onClick={(e) => handleNavClick(e, 'home')}
                >
                    <span className="logo-text">JRedCodes</span>
                </a>
                
                {/* Desktop Navigation */}
                <div className="nav-links">
                    <a 
                        href="#home"
                        className={activeSection === 'home' ? 'active' : ''}
                        onClick={(e) => handleNavClick(e, 'home')}
                    >
                        Home
                    </a>
                    <a 
                        href="#about-me-section"
                        className={activeSection === 'about-me-section' ? 'active' : ''}
                        onClick={(e) => handleNavClick(e, 'about-me-section')}
                    >
                        About
                    </a>
                    <a 
                        href="#contact"
                        className={activeSection === 'contact' ? 'active' : ''}
                        onClick={(e) => handleNavClick(e, 'contact')}
                    >
                        Contact
                    </a>
                </div>

                {/* Mobile Menu Button */}
                <button 
                    className={`mobile-menu-toggle ${isMobileMenuOpen ? 'open' : ''}`}
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    aria-label="Toggle menu"
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
            </nav>

            {/* Mobile Navigation */}
            <div className={`mobile-nav ${isMobileMenuOpen ? 'open' : ''}`}>
                <a 
                    href="#home"
                    className={activeSection === 'home' ? 'active' : ''}
                    onClick={(e) => handleNavClick(e, 'home')}
                >
                    Home
                </a>
                <a 
                    href="#about-me-section"
                    className={activeSection === 'about-me-section' ? 'active' : ''}
                    onClick={(e) => handleNavClick(e, 'about-me-section')}
                >
                    About
                </a>
                <a 
                    href="#contact"
                    className={activeSection === 'contact' ? 'active' : ''}
                    onClick={(e) => handleNavClick(e, 'contact')}
                >
                    Contact
                </a>
            </div>
        </header>
    );
}