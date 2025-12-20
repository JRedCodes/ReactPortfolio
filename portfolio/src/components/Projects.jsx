import React from 'react';
import '../../globalstyles.css';

export default function Projects() {
    const projects = [
        {
            id: 1,
            title: 'PlayersClubManagement',
            status: 'Completed',
            description: 'A comprehensive platform built for a client to sponsor partnered athletes in high school and college sports including basketball, baseball, football, and soccer. Features include player profile cards with detailed stats, a contact form for potential athletes and endorsement clients, and an admin portal for managing player data.',
            techStack: ['Angular', 'ASP.NET Core', 'Azure Cosmos DB', 'Git/GitHub'],
            features: [
                'Player profile cards with stats and information',
                'Contact form for athletes and endorsement clients',
                'Admin login and dashboard',
                'Database integration for player management'
            ]
        },
        {
            id: 2,
            title: 'HooperRank',
            status: 'In Progress',
            description: 'A mobile application connecting basketball players to find pickup games in real-time. The app tracks player stats, hosts tournaments, and provides a comprehensive gaming experience with multiple game modes and competitive features.',
            techStack: ['React Native', 'Supabase (PostgreSQL)', 'ExpoGO', 'Apple Maps API', 'Geocoding APIs'],
            features: [
                'Find games screen with real-time map and game markers',
                'Check-in system with proximity and time validation',
                'Player cards showing overall rating, physical metrics, and stats',
                'Tournament bracket system (March Madness style)',
                'Post-game stat tracking and verification system',
                'Casual and competitive game modes',
                'Light/dark mode and accessibility settings'
            ]
        }
    ];

    return (
        <div id="projects" className="projects-section">
            <div className="projects-container">
                <h2 className="section-title">Projects</h2>
                
                <div className="projects-grid">
                    {projects.map((project) => (
                        <div key={project.id} className={`project-card ${project.status.toLowerCase().replace(' ', '-')}`}>
                            <div className="project-header">
                                <h3 className="project-title">{project.title}</h3>
                                <span className={`project-status ${project.status.toLowerCase().replace(' ', '-')}`}>
                                    {project.status}
                                </span>
                            </div>
                            
                            <p className="project-description">{project.description}</p>
                            
                            <div className="project-features">
                                <h4>Key Features:</h4>
                                <ul>
                                    {project.features.map((feature, index) => (
                                        <li key={index}>{feature}</li>
                                    ))}
                                </ul>
                            </div>
                            
                            <div className="project-tech">
                                <h4>Tech Stack:</h4>
                                <div className="tech-tags">
                                    {project.techStack.map((tech, index) => (
                                        <span key={index} className="tech-tag">{tech}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

