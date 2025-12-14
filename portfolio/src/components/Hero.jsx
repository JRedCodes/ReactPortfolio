import React from "react";
import '../../globalstyles.css';
import hikingSelfie from '../assets/hikingselfie.jpeg';

export default function Hero() {
    const handleNavClick = (e, targetId) => {
        e.preventDefault();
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
        <div id="home" className="hero-section">
            <div className="hero-container">
                <div className="hero-content">
                    <div className="hero-text">
                        <p className="hero-greeting">Hello, I'm</p>
                        <h1 className="hero-name">
                            <span className="name-letters">
                                {'Jacob Redding'.split('').map((char, index) => (
                                    <span 
                                        key={index} 
                                        className="name-letter"
                                    >
                                        {char === ' ' ? '\u00A0' : char}
                                    </span>
                                ))}
                            </span>
                        </h1>
                        <h2 className="hero-title">Aspiring Full Stack Engineer</h2>
                        <p className="hero-description">
                            Passionate about building beautiful, functional web applications 
                            and continuously learning new technologies to create amazing user experiences.
                        </p>
                        <div className="hero-buttons">
                            <a 
                                href="#contact" 
                                className="btn btn-primary"
                                onClick={(e) => handleNavClick(e, 'contact')}
                            >
                                Get In Touch
                            </a>
                            <a 
                                href="#about-me-section" 
                                className="btn btn-secondary"
                                onClick={(e) => handleNavClick(e, 'about-me-section')}
                            >
                                Learn More
                            </a>
                        </div>
                    </div>
                    <div className="hero-image-wrapper">
                        <div className="hero-image-container">
                            <img 
                                src={hikingSelfie} 
                                alt="Jacob Redding" 
                                className="hero-image"
                            />
                            <div className="hero-image-decoration"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}