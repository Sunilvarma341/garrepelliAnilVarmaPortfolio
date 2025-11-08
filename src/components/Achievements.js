import React from 'react';
import './Achievements.css';

const Achievements = () => {
    const softSkills = [
        'Adaptability & Flexibility',
        'Communication',
        'Problem-Solving'
    ];

    return (
        <section id="achievements" className="achievements">
            <div className="container">
                <div className="achievements-grid">
                    <div className="soft-skills-section">
                        <h2 className="section-title">Soft Skills</h2>
                        <div className="soft-skills-list">
                            {softSkills.map((skill, index) => (
                                <div key={index} className="soft-skill-item">
                                    <span className="skill-icon">✓</span>
                                    <span>{skill}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="achievement-section">
                        <h2 className="section-title">Achievement</h2>
                        <div className="achievement-card">
                            <p className="achievement-text">
                                Completed Industrial training on Embedded System and VLSI Design
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Achievements;


