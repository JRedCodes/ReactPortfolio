import React, { useState, useEffect } from "react";
import { useTheme } from "../context/ThemeContext";
import '../../globalstyles.css';

export default function Header() {
    const { theme, toggleTheme } = useTheme();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState("home");

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
            
            // Update active section based on scroll position
            const sections = ['home', 'about-me-section', 'projects', 'contact'];
            const offset = 150; // Offset from top of viewport
            
            // Find the section currently in viewport
            // Check which section has the most visible area in the viewport
            let current = 'home';
            let maxVisible = 0;
            
            for (let i = 0; i < sections.length; i++) {
                const section = sections[i];
                const element = document.getElementById(section);
                if (element) {
                    const rect = element.getBoundingClientRect();
                    const viewportHeight = window.innerHeight;
                    
                    // Calculate visible area of section in viewport
                    const visibleTop = Math.max(rect.top, offset);
                    const visibleBottom = Math.min(rect.bottom, viewportHeight);
                    const visibleHeight = Math.max(0, visibleBottom - visibleTop);
                    
                    // If section has significant visible area, consider it
                    if (visibleHeight > maxVisible && rect.top < viewportHeight) {
                        maxVisible = visibleHeight;
                        current = section;
                    }
                }
            }
            
            // Fallback: if no section has significant visible area, find the last one that scrolled past
            if (maxVisible === 0) {
                for (let i = sections.length - 1; i >= 0; i--) {
                    const section = sections[i];
                    const element = document.getElementById(section);
                    if (element) {
                        const rect = element.getBoundingClientRect();
                        if (rect.top <= offset) {
                            current = section;
                            break;
                        }
                    }
                }
            }
            
            setActiveSection(current);
        };

        // Throttle scroll events for better performance
        let ticking = false;
        const throttledHandleScroll = () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    handleScroll();
                    ticking = false;
                });
                ticking = true;
            }
        };

        // Initial check
        handleScroll();
        window.addEventListener('scroll', throttledHandleScroll);
        return () => window.removeEventListener('scroll', throttledHandleScroll);
    }, []);

    const handleNavClick = (e, targetId) => {
        e.preventDefault();
        setIsMobileMenuOpen(false);
        setActiveSection(targetId);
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
                    href="https://github.com/JRedCodes" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="logo"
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
                        href="#projects"
                        className={activeSection === 'projects' ? 'active' : ''}
                        onClick={(e) => handleNavClick(e, 'projects')}
                    >
                        Projects
                    </a>
                    <a 
                        href="#contact"
                        className={activeSection === 'contact' ? 'active' : ''}
                        onClick={(e) => handleNavClick(e, 'contact')}
                    >
                        Contact
                    </a>
                    <button 
                        className="theme-toggle"
                        onClick={toggleTheme}
                        aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
                        title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
                    >
                        {theme === 'light' ? (
                            <svg className="theme-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                            </svg>
                        ) : (
                            <svg className="theme-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="12" cy="12" r="5"></circle>
                                <line x1="12" y1="1" x2="12" y2="3"></line>
                                <line x1="12" y1="21" x2="12" y2="23"></line>
                                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                                <line x1="1" y1="12" x2="3" y2="12"></line>
                                <line x1="21" y1="12" x2="23" y2="12"></line>
                                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
                            </svg>
                        )}
                    </button>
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
                    href="#projects"
                    className={activeSection === 'projects' ? 'active' : ''}
                    onClick={(e) => handleNavClick(e, 'projects')}
                >
                    Projects
                </a>
                <a 
                    href="#contact"
                    className={activeSection === 'contact' ? 'active' : ''}
                    onClick={(e) => handleNavClick(e, 'contact')}
                >
                    Contact
                </a>
                <button 
                    className="theme-toggle mobile-theme-toggle"
                    onClick={toggleTheme}
                    aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
                    title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
                >
                    {theme === 'light' ? (
                        <svg className="theme-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                        </svg>
                    ) : (
                        <svg className="theme-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="12" cy="12" r="5"></circle>
                            <line x1="12" y1="1" x2="12" y2="3"></line>
                            <line x1="12" y1="21" x2="12" y2="23"></line>
                            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                            <line x1="1" y1="12" x2="3" y2="12"></line>
                            <line x1="21" y1="12" x2="23" y2="12"></line>
                            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
                        </svg>
                    )}
                    <span>{theme === 'light' ? 'Dark Mode' : 'Light Mode'}</span>
                </button>
      </div>
        </header>
    );
}