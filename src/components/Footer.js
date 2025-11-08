import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer id="contact" className="footer">
            <div className="container">
                <div className="footer-content">
                    <h3>Get In Touch</h3>
                    <div className="footer-links">
                        <a href="mailto:garrepellianilvarma@gmail.com" className="footer-link">
                            📧 garrepellianilvarma@gmail.com
                        </a>
                        <a href="tel:+919849416737" className="footer-link">
                            📱 +91-9849416737
                        </a>
                        <a
                            href="https://www.linkedin.com/in/anil-varma-garrepelli-611604274/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="footer-link"
                        >
                            💼 LinkedIn Profile
                        </a>
                    </div>
                    <p className="footer-text">📍 Hyderabad, India</p>
                    <p className="footer-copyright">
                        © {new Date().getFullYear()} Anilvarma Garrepelli. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;


