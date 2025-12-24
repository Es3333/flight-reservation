import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-col">
                        <h3 className="footer-logo">
                            Aero<span className="text-accent">Flight</span>
                        </h3>
                        <p className="footer-desc">
                            Experience the world with premium flights at the best prices.
                            Your adventure starts here.
                        </p>
                    </div>

                    <div className="footer-col">
                        <h4>Company</h4>
                        <Link to="/about">About Us</Link>
                        <Link to="/careers">Careers</Link>
                        <Link to="/blog">Blog</Link>
                    </div>

                    <div className="footer-col">
                        <h4>Support</h4>
                        <Link to="/help">Help Center</Link>
                        <Link to="/terms">Terms of Service</Link>
                        <Link to="/privacy">Privacy Policy</Link>
                    </div>

                    <div className="footer-col">
                        <h4>Contact</h4>
                        <p>support@aeroflight.com</p>
                        <p>+1 (555) 123-4567</p>
                        <div className="social-links flex gap-sm">
                            {/* Social icons would go here */}
                            <span>IG</span>
                            <span>TW</span>
                            <span>FB</span>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom text-center">
                    <p>&copy; {new Date().getFullYear()} AeroFlight. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
