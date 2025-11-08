import React from 'react';
import './Hero.css';

const Hero = () => {
    return (
        <section id="home" className="hero">
            <div className="hero-container">
                <div className="hero-content">
                    <h1 className="hero-title">Anilvarma Garrepelli</h1>
                    <h2 className="hero-subtitle">DevOps Engineer</h2>
                    <p className="hero-description">
                        Building scalable and reliable cloud solutions with modern DevOps practices
                    </p>
                    <div className="hero-contact">
                        <a href="mailto:garrepellianilvarma@gmail.com" className="contact-link">
                            <i className="icon">📧</i> garrepellianilvarma@gmail.com
                        </a>
                        <a href="tel:+919849416737" className="contact-link">
                            <i className="icon">📱</i> +91-9849416737
                        </a>
                        <span className="contact-link">
                            <i className="icon">📍</i> Hyderabad, India
                        </span>
                        <a
                            href="https://www.linkedin.com/in/anil-varma-garrepelli-611604274/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="contact-link linkedin"
                        >
                            <i className="icon">💼</i> LinkedIn
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;


