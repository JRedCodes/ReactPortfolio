import React from 'react';
import '../../globalstyles.css';
import sacStateLogo from '../assets/SacStateLogo.png';
import basketballLogo from '../assets/BasketballLogo.png';

export default function AboutMe() {
    return (
        <div id="about-me-section" className="about-me-section">
            <div className="about-container">
                <h2 className="section-title">About Me</h2>
                
                <div className="about-content">
                    <div className="about-intro">
                        <p className="intro-text">
                            I'm Jacob Redding, an aspiring full stack engineer passionate about building 
                            beautiful, functional web applications. I love coding and continuously learning 
                            new technologies to enhance my craft and create amazing user experiences.
                        </p>
                    </div>

                    <div className="about-details">
                        <div className="detail-card">
                            <div className="detail-icon detail-icon-image">
                                <img src={sacStateLogo} alt="Sacramento State Logo" />
                            </div>
                            <h3>Education</h3>
                            <p>California State University, Sacramento</p>
                        </div>

                        <div className="detail-card">
                            <div className="detail-icon detail-icon-image">
                                <img src={basketballLogo} alt="Golden State Warriors Logo" />
                            </div>
                            <h3>Basketball</h3>
                            <p>I enjoy playing and watching basketball in my free time</p>
                        </div>

                        <div className="detail-card">
                            <div className="detail-icon">🌲</div>
                            <h3>Outdoors</h3>
                            <p>Love being outdoors, going on hikes, or spending time at the beach</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}